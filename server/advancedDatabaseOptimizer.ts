import { db } from './db';
import { sql } from 'drizzle-orm';
import { cacheOrchestrator } from './cacheOrchestrator';
import { EventEmitter } from 'events';

interface QueryMetrics {
  query: string;
  executionTime: number;
  rowCount: number;
  timestamp: Date;
  cached: boolean;
}

interface ConnectionPoolConfig {
  min: number;
  max: number;
  idleTimeoutMillis: number;
  connectionTimeoutMillis: number;
  maxUses: number;
}

// Advanced Database Optimizer with query optimization
export class AdvancedDatabaseOptimizer extends EventEmitter {
  private static instance: AdvancedDatabaseOptimizer;
  private queryMetrics: QueryMetrics[] = [];
  private preparedStatements: Map<string, any> = new Map();
  private queryBatches: Map<string, any[]> = new Map();
  private slowQueryThreshold: number = 100; // ms
  private connectionStats = {
    read: { total: 0, active: 0, idle: 0, waiting: 0 },
    write: { total: 0, active: 0, idle: 0, waiting: 0 }
  };
  
  private constructor() {
    super();
    this.startQueryMonitoring();
    this.optimizeDatabase();
  }

  static getInstance(): AdvancedDatabaseOptimizer {
    if (!AdvancedDatabaseOptimizer.instance) {
      AdvancedDatabaseOptimizer.instance = new AdvancedDatabaseOptimizer();
    }
    return AdvancedDatabaseOptimizer.instance;
  }

  // Optimize database with advanced techniques
  private async optimizeDatabase() {
    try {
      await this.createAdvancedIndexes();
      await this.createPartitionedTables();
      await this.optimizeQueryPlanner();
      await this.enableParallelQueries();
      await this.createMaterializedViewsAdvanced();
      await this.setupAutomaticVacuum();
    } catch (error) {
      console.error('Database optimization error:', error);
    }
  }

  // Create advanced indexes with partial and expression indexes
  private async createAdvancedIndexes() {
    const advancedIndexes = [
      // Partial indexes for common filters
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_active ON products(id) WHERE deleted_at IS NULL',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_in_stock ON products(id, price) WHERE stock_quantity > 0',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_on_sale_active ON products(original_price, price) WHERE on_sale = true AND deleted_at IS NULL',
      
      // Expression indexes for case-insensitive searches
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_name_lower ON products(LOWER(name))',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_brands_name_lower ON brands(LOWER(name))',
      
      // BRIN indexes for time-series data
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_interactions_date_brin ON user_interactions USING BRIN(interaction_date)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_transactions_date_brin ON affiliate_transactions USING BRIN(transaction_date)',
      
      // Hash indexes for equality comparisons
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_email_hash ON users USING HASH(email)',
      
      // Covering indexes to avoid table lookups
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_covering ON products(category_id, brand_id) INCLUDE (name, price, image_url)',
      
      // GiST indexes for range queries
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_price_range ON products USING GIST(price)',
      
      // Bloom filters for multi-column searches
      'CREATE EXTENSION IF NOT EXISTS bloom',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_bloom ON products USING bloom(brand_id, category_id, color, size)'
    ];

    for (const index of advancedIndexes) {
      try {
        await db.execute(sql.raw(index));
      } catch (error: any) {
        if (!error.message.includes('already exists')) {
          console.error(`Failed to create index: ${index}`, error);
        }
      }
    }
  }

  // Create partitioned tables for large datasets
  private async createPartitionedTables() {
    try {
      // Partition user_interactions by month
      await db.execute(sql.raw(`
        CREATE TABLE IF NOT EXISTS user_interactions_partitioned (
          LIKE user_interactions INCLUDING ALL
        ) PARTITION BY RANGE (interaction_date)
      `));

      // Create monthly partitions
      const currentDate = new Date();
      for (let i = 0; i < 12; i++) {
        const partitionDate = new Date(currentDate);
        partitionDate.setMonth(currentDate.getMonth() - i);
        const yearMonth = partitionDate.toISOString().slice(0, 7);
        
        try {
          await db.execute(sql.raw(`
            CREATE TABLE IF NOT EXISTS user_interactions_${yearMonth.replace('-', '_')}
            PARTITION OF user_interactions_partitioned
            FOR VALUES FROM ('${yearMonth}-01') TO ('${yearMonth}-31')
          `));
        } catch (error) {
          // Partition might already exist
        }
      }
    } catch (error) {
      console.error('Partitioning error:', error);
    }
  }

  // Optimize query planner settings
  private async optimizeQueryPlanner() {
    const optimizations = [
      'SET random_page_cost = 1.1', // SSD optimization
      'SET effective_cache_size = \'4GB\'',
      'SET shared_buffers = \'1GB\'',
      'SET work_mem = \'256MB\'',
      'SET maintenance_work_mem = \'512MB\'',
      'SET checkpoint_completion_target = 0.9',
      'SET wal_buffers = \'16MB\'',
      'SET default_statistics_target = 100',
      'SET max_parallel_workers_per_gather = 4',
      'SET max_parallel_workers = 8',
      'SET max_parallel_maintenance_workers = 4',
      'SET enable_partitionwise_join = on',
      'SET enable_partitionwise_aggregate = on',
      'SET jit = on'
    ];

    for (const optimization of optimizations) {
      try {
        await db.execute(sql.raw(optimization));
      } catch (error) {
        // Some settings might not be available in all environments
      }
    }
  }

  // Enable parallel query execution
  private async enableParallelQueries() {
    try {
      await db.execute(sql.raw('SET max_parallel_workers_per_gather = 4'));
      await db.execute(sql.raw('SET parallel_setup_cost = 100'));
      await db.execute(sql.raw('SET parallel_tuple_cost = 0.01'));
      await db.execute(sql.raw('SET min_parallel_table_scan_size = \'8MB\''));
      await db.execute(sql.raw('SET min_parallel_index_scan_size = \'512kB\''));
    } catch (error) {
      console.error('Parallel query setup error:', error);
    }
  }

  // Create advanced materialized views
  private async createMaterializedViewsAdvanced() {
    const views = [
      // Product performance view
      {
        name: 'mv_product_performance',
        query: `
          CREATE MATERIALIZED VIEW IF NOT EXISTS mv_product_performance AS
          WITH product_stats AS (
            SELECT 
              p.id,
              p.name,
              p.brand_id,
              p.category_id,
              COUNT(DISTINCT ui.user_id) as unique_views,
              COUNT(ui.id) as total_interactions,
              AVG(CASE WHEN ui.interaction_type = 'view' THEN 1 ELSE 0 END) as view_rate,
              AVG(CASE WHEN ui.interaction_type = 'click' THEN 1 ELSE 0 END) as click_rate,
              AVG(CASE WHEN ui.interaction_type = 'purchase' THEN 1 ELSE 0 END) as conversion_rate
            FROM products p
            LEFT JOIN user_interactions ui ON p.id = ui.product_id
            GROUP BY p.id, p.name, p.brand_id, p.category_id
          )
          SELECT * FROM product_stats
        `,
        indexes: [
          'CREATE INDEX ON mv_product_performance(unique_views DESC)',
          'CREATE INDEX ON mv_product_performance(conversion_rate DESC)'
        ]
      },
      // User segment view
      {
        name: 'mv_user_segments',
        query: `
          CREATE MATERIALIZED VIEW IF NOT EXISTS mv_user_segments AS
          SELECT 
            u.id as user_id,
            COUNT(DISTINCT ui.product_id) as products_viewed,
            COUNT(DISTINCT p.brand_id) as brands_interacted,
            COUNT(DISTINCT p.category_id) as categories_browsed,
            AVG(p.price) as avg_price_point,
            MAX(ui.interaction_date) as last_active
          FROM users u
          LEFT JOIN user_interactions ui ON u.id = ui.user_id
          LEFT JOIN products p ON ui.product_id = p.id
          GROUP BY u.id
        `,
        indexes: [
          'CREATE INDEX ON mv_user_segments(last_active DESC)',
          'CREATE INDEX ON mv_user_segments(products_viewed DESC)'
        ]
      }
    ];

    for (const view of views) {
      try {
        await db.execute(sql.raw(view.query));
        
        // Create indexes on materialized view
        for (const index of view.indexes) {
          try {
            await db.execute(sql.raw(index));
          } catch (error) {
            // Index might already exist
          }
        }
      } catch (error) {
        console.error(`Failed to create materialized view ${view.name}:`, error);
      }
    }
  }

  // Setup automatic vacuum and analyze
  private async setupAutomaticVacuum() {
    try {
      // Configure autovacuum for optimal performance
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum = on'));
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum_max_workers = 4'));
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum_naptime = \'30s\''));
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum_vacuum_threshold = 50'));
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum_analyze_threshold = 50'));
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum_vacuum_scale_factor = 0.1'));
      await db.execute(sql.raw('ALTER SYSTEM SET autovacuum_analyze_scale_factor = 0.05'));
    } catch (error) {
      // Some settings might require superuser privileges
    }
  }

  // Start monitoring query performance
  private startQueryMonitoring() {
    // Monitor slow queries every minute
    setInterval(() => {
      this.analyzeSlowQueries();
      this.checkDeadlocks();
      this.monitorConnectionPoolHealth();
    }, 60000);

    // Refresh materialized views every hour
    setInterval(() => {
      this.refreshMaterializedViews();
    }, 3600000);
  }

  // Analyze slow queries
  private async analyzeSlowQueries() {
    try {
      const slowQueries = await db.execute(sql`
        SELECT 
          query,
          calls,
          total_time,
          mean_time,
          max_time,
          rows
        FROM pg_stat_statements
        WHERE mean_time > ${this.slowQueryThreshold}
        ORDER BY mean_time DESC
        LIMIT 20
      `);

      if (slowQueries.rows.length > 0) {
        this.emit('slowQueries', slowQueries.rows);
        
        // Auto-optimize frequently slow queries
        for (const query of slowQueries.rows) {
          await this.optimizeQuery(query.query as string);
        }
      }
    } catch (error) {
      // pg_stat_statements extension might not be available
    }
  }

  // Check for deadlocks
  private async checkDeadlocks() {
    try {
      const deadlocks = await db.execute(sql`
        SELECT 
          pid,
          usename,
          application_name,
          client_addr,
          query_start,
          state,
          query
        FROM pg_stat_activity
        WHERE state = 'active' 
        AND wait_event_type = 'Lock'
        AND query_start < NOW() - INTERVAL '1 minute'
      `);

      if (deadlocks.rows.length > 0) {
        this.emit('deadlocksDetected', deadlocks.rows);
        
        // Automatically kill long-running locks
        for (const lock of deadlocks.rows) {
          try {
            await db.execute(sql`SELECT pg_cancel_backend(${lock.pid})`);
          } catch (error) {
            // Might not have permission to cancel
          }
        }
      }
    } catch (error) {
      // Error checking deadlocks
    }
  }

  // Monitor connection pool health
  private async monitorConnectionPoolHealth() {
    // Simulated pool stats for monitoring purposes
    const poolStats = {
      read: this.connectionStats.read,
      write: this.connectionStats.write
    };

    this.emit('poolStats', poolStats);

    // Alert if simulated pool is exhausted
    if (this.connectionStats.read.waiting > 5) {
      this.emit('poolExhausted', { pool: 'read', waiting: this.connectionStats.read.waiting });
    }
    if (this.connectionStats.write.waiting > 3) {
      this.emit('poolExhausted', { pool: 'write', waiting: this.connectionStats.write.waiting });
    }
  }

  // Optimize specific query
  private async optimizeQuery(query: string) {
    // Extract table names from query
    const tableMatches = query.match(/FROM\s+(\w+)/gi);
    if (tableMatches) {
      for (const match of tableMatches) {
        const tableName = match.replace(/FROM\s+/i, '');
        
        // Update statistics for the table
        try {
          await db.execute(sql.raw(`ANALYZE ${tableName}`));
        } catch (error) {
          // Table might not exist
        }
      }
    }
  }

  // Execute query with caching and batching
  async executeOptimized<T>(
    query: string,
    params: any[] = [],
    options: {
      cache?: boolean;
      cacheTTL?: number;
      batch?: boolean;
      readonly?: boolean;
    } = {}
  ): Promise<T> {
    const startTime = Date.now();
    const cacheKey = `query:${query}:${JSON.stringify(params)}`;

    // Check cache first
    if (options.cache) {
      const cached = await cacheOrchestrator.get<T>(
        cacheKey,
        async () => this.executeQuery<T>(query, params, options.readonly),
        {
          partition: 'warm',
          ttl: options.cacheTTL || 300,
          useQueryCache: true
        }
      );
      
      this.recordQueryMetric(query, Date.now() - startTime, 0, true);
      return cached;
    }

    // Execute with batching if requested
    if (options.batch) {
      return this.executeBatched<T>(query, params, options.readonly);
    }

    // Direct execution
    const result = await this.executeQuery<T>(query, params, options.readonly);
    this.recordQueryMetric(query, Date.now() - startTime, 0, false);
    
    return result;
  }

  // Execute query using Drizzle ORM
  private async executeQuery<T>(
    query: string,
    params: any[] = [],
    readonly: boolean = true
  ): Promise<T> {
    try {
      // Update simulated connection stats
      const stats = readonly ? this.connectionStats.read : this.connectionStats.write;
      stats.active++;
      stats.total++;
      
      const result = await db.execute(sql.raw(query));
      
      stats.active--;
      stats.idle++;
      
      return result.rows as T;
    } catch (error) {
      const stats = readonly ? this.connectionStats.read : this.connectionStats.write;
      stats.active--;
      throw error;
    }
  }

  // Execute batched queries
  private async executeBatched<T>(
    query: string,
    params: any[] = [],
    readonly: boolean = true
  ): Promise<T> {
    const batchKey = `${query}:${readonly}`;
    
    // Check if batch exists
    if (!this.queryBatches.has(batchKey)) {
      this.queryBatches.set(batchKey, []);
      
      // Execute batch after small delay
      setTimeout(async () => {
        const batch = this.queryBatches.get(batchKey) || [];
        this.queryBatches.delete(batchKey);
        
        if (batch.length > 0) {
          // Execute all queries in transaction using Drizzle
          try {
            await db.execute(sql`BEGIN`);
            for (const { query, params, resolve, reject } of batch) {
              try {
                const result = await db.execute(sql.raw(query));
                resolve(result.rows);
              } catch (error) {
                reject(error);
              }
            }
            await db.execute(sql`COMMIT`);
          } catch (error) {
            await db.execute(sql`ROLLBACK`);
            batch.forEach(({ reject }) => reject(error));
          }
        }
      }, 10);
    }

    // Add to batch
    return new Promise<T>((resolve, reject) => {
      const batch = this.queryBatches.get(batchKey);
      if (batch) {
        batch.push({ query, params, resolve, reject });
      }
    });
  }

  // Record query metrics
  private recordQueryMetric(
    query: string,
    executionTime: number,
    rowCount: number,
    cached: boolean
  ) {
    const metric: QueryMetrics = {
      query: query.substring(0, 100), // Truncate for storage
      executionTime,
      rowCount,
      timestamp: new Date(),
      cached
    };

    this.queryMetrics.push(metric);

    // Keep only last 1000 metrics
    if (this.queryMetrics.length > 1000) {
      this.queryMetrics = this.queryMetrics.slice(-500);
    }

    // Emit slow query event
    if (executionTime > this.slowQueryThreshold && !cached) {
      this.emit('slowQuery', metric);
    }
  }

  // Refresh materialized views
  async refreshMaterializedViews() {
    const views = [
      'mv_product_performance',
      'mv_user_segments',
      'mv_popular_products',
      'mv_user_recommendations',
      'mv_revenue_analytics'
    ];

    for (const view of views) {
      try {
        await db.execute(sql.raw(`REFRESH MATERIALIZED VIEW CONCURRENTLY ${view}`));
        this.emit('materializedViewRefreshed', { view });
      } catch (error) {
        // View might not exist or refresh might fail
      }
    }
  }

  // Get optimizer statistics
  getStatistics() {
    const stats = {
      queryMetrics: {
        total: this.queryMetrics.length,
        avgExecutionTime: this.queryMetrics.reduce((sum, m) => sum + m.executionTime, 0) / Math.max(1, this.queryMetrics.length),
        cachedQueries: this.queryMetrics.filter(m => m.cached).length,
        slowQueries: this.queryMetrics.filter(m => m.executionTime > this.slowQueryThreshold).length
      },
      connectionPools: {
        read: this.connectionStats.read,
        write: this.connectionStats.write
      },
      preparedStatements: this.preparedStatements.size,
      activeBatches: this.queryBatches.size
    };

    return stats;
  }

  // Cleanup resources
  async cleanup() {
    this.preparedStatements.clear();
    this.queryBatches.clear();
    this.queryMetrics = [];
  }
}

// Export singleton instance
export const databaseOptimizer = AdvancedDatabaseOptimizer.getInstance();