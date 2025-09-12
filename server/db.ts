import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;
neonConfig.fetchConnectionCache = true;
neonConfig.poolQueryViaFetch = true; // Use HTTP for queries when possible to avoid timeouts

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Production-grade connection pooling optimized for Neon serverless
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL,
  
  // Optimal pool sizing for Neon's connection limits
  max: process.env.NODE_ENV === 'production' ? 20 : 10, // Conservative for Neon's connection limits
  min: process.env.NODE_ENV === 'production' ? 5 : 2, // Maintain minimum ready connections
  
  // Timeout configurations optimized for Neon serverless
  idleTimeoutMillis: 30000, // Close idle connections after 30s (Neon recommended)
  connectionTimeoutMillis: 5000, // 5s connection timeout (faster failure detection)
  acquireTimeoutMillis: 10000, // Wait up to 10s to acquire connection from pool
  
  // Keep-alive settings for persistent connections
  keepAlive: true,
  keepAliveInitialDelayMillis: 10000,
  
  // Security and identification
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  application_name: 'persona-platform-v2',
  
  // Query timeouts optimized for fast responses
  statement_timeout: 3000, // 3s statement timeout for fast failure
  query_timeout: 3000, // 3s query timeout
  idle_in_transaction_session_timeout: 30000, // Kill idle transactions after 30s
  
  // Connection validation
  allowExitOnIdle: false, // Don't exit on idle in production
  propagateCreateError: false, // Don't crash on connection errors
  
  // Neon-specific optimizations
  prepareThreshold: 5, // Use prepared statements after 5 executions
});

// Connection lifecycle management with exponential backoff
let connectionRetries = 0;
const MAX_RETRIES = 5;
const BASE_RETRY_DELAY = 1000; // Start with 1 second
const MAX_RETRY_DELAY = 30000; // Cap at 30 seconds

function getRetryDelay(attempt: number): number {
  // Exponential backoff: 1s, 2s, 4s, 8s, 16s, capped at 30s
  const delay = Math.min(BASE_RETRY_DELAY * Math.pow(2, attempt - 1), MAX_RETRY_DELAY);
  // Add jitter to prevent thundering herd
  return delay + Math.random() * 1000;
}

// Enhanced error handling with automatic recovery
pool.on('error', (err, client) => {
  console.error('Database pool error:', err.message);
  
  // Handle specific Neon timeout errors
  if (err.message.includes('timeout') || err.message.includes('terminating connection')) {
    connectionRetries++;
    
    if (connectionRetries <= MAX_RETRIES) {
      console.log(`Retrying database connection (${connectionRetries}/${MAX_RETRIES})...`);
      const retryDelay = getRetryDelay(connectionRetries);
      console.log(`Waiting ${Math.round(retryDelay / 1000)}s before retry...`);
      setTimeout(async () => {
        try {
          // Test connection with timeout
          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Connection test timeout')), 2000)
          );
          await Promise.race([
            pool.query('SELECT 1'),
            timeoutPromise
          ]);
          console.log('Database connection recovered');
          connectionRetries = 0;
        } catch (retryErr) {
          console.error('Connection retry failed:', retryErr);
        }
      }, retryDelay);
    } else {
      console.error('Max connection retries exceeded. Database may be unavailable.');
    }
  }
});

// Connection success logging and warming
pool.on('connect', (client) => {
  connectionRetries = 0; // Reset retry counter on successful connection
  console.log(`New connection established. Pool stats: ${JSON.stringify(getPoolStats())}`);
});

// Connection removal logging
pool.on('remove', () => {
  console.log('Database connection removed from pool');
});

// Health check function
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    const result = await pool.query('SELECT 1 as health');
    return result.rows.length > 0;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}

// Enhanced connection pool statistics
export function getPoolStats() {
  const stats = {
    totalCount: pool.totalCount,
    idleCount: pool.idleCount,
    waitingCount: pool.waitingCount,
    activeCount: pool.totalCount - pool.idleCount,
    utilizationPercent: pool.totalCount > 0 
      ? Math.round(((pool.totalCount - pool.idleCount) / pool.totalCount) * 100)
      : 0,
    isHealthy: pool.waitingCount < 5 && pool.idleCount > 0,
    timestamp: new Date().toISOString()
  };
  
  // Log warning if pool is under pressure
  if (stats.waitingCount > 10) {
    console.warn(`Database pool pressure: ${stats.waitingCount} connections waiting`);
  }
  if (stats.utilizationPercent > 80) {
    console.warn(`High pool utilization: ${stats.utilizationPercent}%`);
  }
  
  return stats;
}

// Graceful shutdown handler
export async function closePool() {
  try {
    await pool.end();
    console.log('Database connection pool closed gracefully');
  } catch (error) {
    console.error('Error closing database pool:', error);
  }
}

// Handle process termination
process.on('SIGTERM', closePool);
process.on('SIGINT', closePool);

// Connection warming on startup
async function warmConnections() {
  const warmupCount = process.env.NODE_ENV === 'production' ? 5 : 2;
  const warmupPromises = [];
  
  console.log(`Warming ${warmupCount} database connections...`);
  
  for (let i = 0; i < warmupCount; i++) {
    warmupPromises.push(
      pool.query('SELECT 1').catch(err => {
        console.error(`Connection warmup ${i + 1} failed:`, err.message);
      })
    );
  }
  
  await Promise.allSettled(warmupPromises);
  console.log('Connection warming complete. Pool stats:', getPoolStats());
}

// Warm connections on startup
if (process.env.NODE_ENV === 'production') {
  warmConnections().catch(console.error);
}

export const db = drizzle({ client: pool, schema, logger: process.env.NODE_ENV !== 'production' });