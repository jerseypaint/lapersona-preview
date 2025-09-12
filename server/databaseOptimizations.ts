import * as Sentry from "@sentry/node";
import { Pool } from '@neondatabase/serverless';
import { pool, getPoolStats } from "./db";
import NodeCache from "node-cache";

// Query result cache with TTL
const queryCache = new NodeCache({
  stdTTL: 60, // Default TTL: 60 seconds
  checkperiod: 120, // Check for expired keys every 2 minutes
  deleteOnExpire: true,
  useClones: false, // Don't clone for performance
  maxKeys: 10000 // Limit cache size
});

// Prepared statements cache
const preparedStatements = new Map<string, { sql: string; execCount: number }>();

// Query performance metrics
interface QueryMetrics {
  query: string;
  duration: number;
  timestamp: Date;
  cached: boolean;
  error?: string;
}

const queryMetrics: QueryMetrics[] = [];
const MAX_METRICS = 1000;

// Enhanced Circuit Breaker specifically for database operations
export class DatabaseCircuitBreaker {
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  private failureCount = 0;
  private successCount = 0;
  private nextAttempt = Date.now();
  private readonly failureThreshold = 5;
  private readonly successThreshold = 3;
  private readonly timeout = 60000; // 60 seconds
  private readonly halfOpenRequests = 3;
  
  async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN - Database temporarily unavailable');
      }
      this.state = 'HALF_OPEN';
      this.successCount = 0;
    }
    
    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  private onSuccess() {
    this.failureCount = 0;
    
    if (this.state === 'HALF_OPEN') {
      this.successCount++;
      if (this.successCount >= this.successThreshold) {
        this.state = 'CLOSED';
        console.log('Database circuit breaker: CLOSED (recovered)');
      }
    }
  }
  
  private onFailure() {
    this.failureCount++;
    
    if (this.failureCount >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.timeout;
      console.error(`Database circuit breaker: OPEN (will retry in ${this.timeout / 1000}s)`);
      
      // Report to Sentry
      if (process.env.SENTRY_DSN) {
        Sentry.captureException(new Error('Database circuit breaker opened'), {
          tags: {
            component: 'database',
            circuitBreaker: 'open'
          }
        });
      }
    }
  }
  
  getState() {
    return {
      state: this.state,
      failureCount: this.failureCount,
      successCount: this.successCount,
      nextAttempt: this.state === 'OPEN' ? new Date(this.nextAttempt).toISOString() : null
    };
  }
}

export const dbCircuitBreaker = new DatabaseCircuitBreaker();

// Prepared statement execution with automatic caching
export async function executePreparedStatement(
  sql: string,
  params: any[] = [],
  options: { cacheTTL?: number; cacheKey?: string } = {}
): Promise<any> {
  const start = Date.now();
  let cached = false;
  
  try {
    // Generate cache key
    const cacheKey = options.cacheKey || `${sql}_${JSON.stringify(params)}`;
    
    // Check cache first for SELECT queries
    if (sql.trim().toUpperCase().startsWith('SELECT') && options.cacheTTL !== 0) {
      const cachedResult = queryCache.get(cacheKey);
      if (cachedResult) {
        cached = true;
        recordMetrics(sql, Date.now() - start, true);
        return cachedResult;
      }
    }
    
    // Track prepared statement usage
    const stmtKey = sql.replace(/\$\d+/g, '?'); // Normalize parameters
    const stmt = preparedStatements.get(stmtKey);
    if (stmt) {
      stmt.execCount++;
    } else {
      preparedStatements.set(stmtKey, { sql, execCount: 1 });
    }
    
    // Execute query with circuit breaker
    const result = await dbCircuitBreaker.execute(async () => {
      return await pool.query(sql, params);
    });
    
    // Cache the result if it's a SELECT query
    if (sql.trim().toUpperCase().startsWith('SELECT') && options.cacheTTL !== 0) {
      queryCache.set(cacheKey, result.rows, options.cacheTTL || 60);
    }
    
    recordMetrics(sql, Date.now() - start, cached);
    return result.rows;
    
  } catch (error: any) {
    recordMetrics(sql, Date.now() - start, cached, error.message);
    throw error;
  }
}

// Record query metrics for monitoring
function recordMetrics(query: string, duration: number, cached: boolean, error?: string) {
  const metric: QueryMetrics = {
    query: query.substring(0, 200), // Truncate long queries
    duration,
    timestamp: new Date(),
    cached,
    error
  };
  
  queryMetrics.push(metric);
  
  // Keep only recent metrics
  if (queryMetrics.length > MAX_METRICS) {
    queryMetrics.shift();
  }
  
  // Report slow queries to Sentry
  if (!cached && duration > 1000 && process.env.SENTRY_DSN) {
    Sentry.captureMessage('Slow database query detected', {
      level: 'warning',
      tags: {
        component: 'database',
        queryDuration: duration
      },
      extra: {
        query: query.substring(0, 500),
        duration
      }
    });
  }
}

// Get query performance statistics
export function getQueryStats() {
  const recentMetrics = queryMetrics.slice(-100);
  
  const stats = {
    totalQueries: recentMetrics.length,
    averageDuration: 0,
    slowQueries: 0,
    cachedQueries: 0,
    erroredQueries: 0,
    p95Duration: 0,
    p99Duration: 0
  };
  
  if (recentMetrics.length === 0) return stats;
  
  const durations = recentMetrics
    .filter(m => !m.cached && !m.error)
    .map(m => m.duration)
    .sort((a, b) => a - b);
  
  stats.averageDuration = durations.reduce((a, b) => a + b, 0) / durations.length;
  stats.slowQueries = recentMetrics.filter(m => m.duration > 1000).length;
  stats.cachedQueries = recentMetrics.filter(m => m.cached).length;
  stats.erroredQueries = recentMetrics.filter(m => m.error).length;
  
  // Calculate percentiles
  if (durations.length > 0) {
    stats.p95Duration = durations[Math.floor(durations.length * 0.95)];
    stats.p99Duration = durations[Math.floor(durations.length * 0.99)];
  }
  
  return stats;
}

// Cache management utilities
export function clearCache(pattern?: string) {
  if (pattern) {
    const keys = queryCache.keys();
    for (const key of keys) {
      if (key.includes(pattern)) {
        queryCache.del(key);
      }
    }
  } else {
    queryCache.flushAll();
  }
}

export function getCacheStats() {
  return {
    keys: queryCache.keys().length,
    hits: queryCache.getStats().hits,
    misses: queryCache.getStats().misses,
    hitRate: queryCache.getStats().hits / 
      (queryCache.getStats().hits + queryCache.getStats().misses) || 0
  };
}

// Prepared statements management
export function getPreparedStatements() {
  return Array.from(preparedStatements.entries())
    .map(([key, value]) => ({
      query: key,
      execCount: value.execCount
    }))
    .sort((a, b) => b.execCount - a.execCount)
    .slice(0, 20); // Top 20 most used queries
}

// Database health check with detailed diagnostics
export async function performHealthCheck() {
  const diagnostics = {
    pool: getPoolStats(),
    circuitBreaker: dbCircuitBreaker.getState(),
    cache: getCacheStats(),
    queryStats: getQueryStats(),
    preparedStatements: getPreparedStatements().length,
    timestamp: new Date().toISOString()
  };
  
  try {
    const start = Date.now();
    await pool.query('SELECT 1');
    diagnostics['responseTime'] = Date.now() - start;
    diagnostics['status'] = 'healthy';
  } catch (error: any) {
    diagnostics['status'] = 'unhealthy';
    diagnostics['error'] = error.message;
  }
  
  return diagnostics;
}

// Monitoring endpoint data
export function getDatabaseMetrics() {
  return {
    pool: getPoolStats(),
    circuitBreaker: dbCircuitBreaker.getState(),
    cache: getCacheStats(),
    queryPerformance: getQueryStats(),
    topQueries: getPreparedStatements(),
    recentErrors: queryMetrics
      .filter(m => m.error)
      .slice(-10)
      .map(m => ({
        query: m.query,
        error: m.error,
        timestamp: m.timestamp
      }))
  };
}

// Batch query execution for efficiency
export async function executeBatch(queries: Array<{ sql: string; params?: any[] }>) {
  const results = [];
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    for (const query of queries) {
      const result = await client.query(query.sql, query.params || []);
      results.push(result.rows);
    }
    
    await client.query('COMMIT');
    return results;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

// Auto-optimize frequently used queries
export function optimizeQueries() {
  const topQueries = getPreparedStatements();
  
  // Log recommendations
  console.log('Query Optimization Recommendations:');
  topQueries.slice(0, 5).forEach(q => {
    console.log(`  - Consider indexing for: ${q.query} (${q.execCount} executions)`);
  });
  
  // Report to monitoring
  if (process.env.SENTRY_DSN) {
    Sentry.addBreadcrumb({
      category: 'database',
      message: 'Query optimization check',
      level: 'info',
      data: {
        topQueries: topQueries.slice(0, 5)
      }
    });
  }
}

// Schedule periodic optimization checks
if (process.env.NODE_ENV === 'production') {
  setInterval(() => {
    optimizeQueries();
  }, 3600000); // Every hour
}

// Export utilities for use in storage layer
export const dbOptimizations = {
  executePreparedStatement,
  clearCache,
  getCacheStats,
  getDatabaseMetrics,
  performHealthCheck,
  executeBatch
};