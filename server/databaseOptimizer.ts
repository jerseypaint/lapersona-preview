import { db } from './db';
import { sql } from 'drizzle-orm';

// Enterprise-grade database optimization
export class DatabaseOptimizer {
  private static instance: DatabaseOptimizer;
  private indexesCreated: Set<string> = new Set();
  
  static getInstance(): DatabaseOptimizer {
    if (!DatabaseOptimizer.instance) {
      DatabaseOptimizer.instance = new DatabaseOptimizer();
    }
    return DatabaseOptimizer.instance;
  }

  // Create all critical indexes for maximum performance
  async createIndexes() {
    const indexes = [
      // Product indexes for ultra-fast searches
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_name_gin ON products USING gin(to_tsvector(\'english\', name))',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_description_gin ON products USING gin(to_tsvector(\'english\', description))',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_brand_category ON products(brand_id, category_id)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_price ON products(price)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_trending ON products(is_trending) WHERE is_trending = true',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_sale ON products(on_sale) WHERE on_sale = true',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_created ON products(created_at DESC)',
      
      // User indexes for fast authentication and lookups
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_email ON users(email)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_created ON users(created_at DESC)',
      
      // Wishlist indexes for personalization
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wishlists_user_product ON wishlists(user_id, product_id)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wishlists_user ON wishlists(user_id)',
      
      // Interaction indexes for analytics
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_interactions_user ON user_interactions(user_id)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_interactions_product ON user_interactions(product_id)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_interactions_type ON user_interactions(interaction_type)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_interactions_date ON user_interactions(interaction_date DESC)',
      
      // Brand and category indexes
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_brands_slug ON brands(slug)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_categories_slug ON categories(slug)',
      
      // Affiliate tracking indexes
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_affiliate_transactions_date ON affiliate_transactions(transaction_date DESC)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_affiliate_transactions_user ON affiliate_transactions(user_id)',
      
      // Session indexes for fast lookups
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_sessions_expire ON sessions(expire)',
      
      // Wholesale indexes
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wholesale_orders_status ON wholesale_orders(status)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wholesale_orders_date ON wholesale_orders(order_date DESC)',
      
      // Composite indexes for complex queries
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_filters ON products(brand_id, category_id, price, is_trending, on_sale)',
      'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_interactions_composite ON user_interactions(user_id, interaction_type, interaction_date DESC)'
    ];

    const results = [];
    for (const index of indexes) {
      try {
        await db.execute(sql.raw(index));
        const indexName = index.match(/idx_\w+/)?.[0] || 'unknown';
        this.indexesCreated.add(indexName);
        results.push({ index: indexName, status: 'created' });
      } catch (error: any) {
        if (error.message.includes('already exists')) {
          const indexName = index.match(/idx_\w+/)?.[0] || 'unknown';
          this.indexesCreated.add(indexName);
          results.push({ index: indexName, status: 'exists' });
        } else {
          results.push({ index: 'unknown', status: 'failed', error: error.message });
        }
      }
    }
    
    return results;
  }

  // Analyze and optimize slow queries
  async analyzeSlowQueries() {
    try {
      const slowQueries = await db.execute(sql`
        SELECT 
          query,
          calls,
          total_time,
          mean_time,
          max_time
        FROM pg_stat_statements
        WHERE mean_time > 100
        ORDER BY mean_time DESC
        LIMIT 10
      `);
      
      return slowQueries.rows;
    } catch (error) {
      // pg_stat_statements might not be enabled
      return [];
    }
  }

  // Update table statistics for query planner
  async updateStatistics() {
    const tables = [
      'products', 'users', 'brands', 'categories',
      'wishlists', 'user_interactions', 'affiliate_transactions',
      'wholesale_orders', 'sessions'
    ];

    const results = [];
    for (const table of tables) {
      try {
        await db.execute(sql.raw(`ANALYZE ${table}`));
        results.push({ table, status: 'analyzed' });
      } catch (error) {
        results.push({ table, status: 'failed' });
      }
    }
    
    return results;
  }

  // Enable query result caching at database level
  async enableQueryCaching() {
    try {
      // Set work_mem for better sorting performance
      await db.execute(sql`SET work_mem = '256MB'`);
      
      // Enable parallel queries
      await db.execute(sql`SET max_parallel_workers_per_gather = 4`);
      
      // Optimize for read-heavy workload
      await db.execute(sql`SET random_page_cost = 1.1`);
      
      return { status: 'optimized' };
    } catch (error) {
      return { status: 'failed', error };
    }
  }

  // Create materialized views for complex queries
  async createMaterializedViews() {
    const views = [
      // Popular products view
      `CREATE MATERIALIZED VIEW IF NOT EXISTS mv_popular_products AS
       SELECT 
         p.*,
         COUNT(DISTINCT ui.user_id) as interaction_count,
         AVG(ui.interaction_value) as avg_rating
       FROM products p
       LEFT JOIN user_interactions ui ON p.id = ui.product_id
       GROUP BY p.id
       ORDER BY interaction_count DESC`,
      
      // User recommendations view
      `CREATE MATERIALIZED VIEW IF NOT EXISTS mv_user_recommendations AS
       SELECT 
         u.id as user_id,
         p.id as product_id,
         COUNT(*) as recommendation_score
       FROM users u
       CROSS JOIN products p
       LEFT JOIN user_interactions ui ON u.id = ui.user_id AND p.id = ui.product_id
       GROUP BY u.id, p.id`,
      
      // Revenue analytics view
      `CREATE MATERIALIZED VIEW IF NOT EXISTS mv_revenue_analytics AS
       SELECT 
         DATE_TRUNC('day', transaction_date) as date,
         SUM(CAST(amount AS DECIMAL)) as daily_revenue,
         COUNT(*) as transaction_count
       FROM affiliate_transactions
       WHERE status = 'completed'
       GROUP BY DATE_TRUNC('day', transaction_date)`
    ];

    const results = [];
    for (const view of views) {
      try {
        await db.execute(sql.raw(view));
        const viewName = view.match(/mv_\w+/)?.[0] || 'unknown';
        results.push({ view: viewName, status: 'created' });
      } catch (error: any) {
        results.push({ view: 'unknown', status: 'failed', error: error.message });
      }
    }
    
    return results;
  }

  // Refresh materialized views
  async refreshMaterializedViews() {
    const views = ['mv_popular_products', 'mv_user_recommendations', 'mv_revenue_analytics'];
    const results = [];
    
    for (const view of views) {
      try {
        await db.execute(sql.raw(`REFRESH MATERIALIZED VIEW CONCURRENTLY ${view}`));
        results.push({ view, status: 'refreshed' });
      } catch (error) {
        results.push({ view, status: 'failed' });
      }
    }
    
    return results;
  }

  // Vacuum and reindex for optimal performance
  async performMaintenance() {
    const tables = ['products', 'users', 'user_interactions', 'sessions'];
    const results = [];
    
    for (const table of tables) {
      try {
        // Vacuum to reclaim space
        await db.execute(sql.raw(`VACUUM ANALYZE ${table}`));
        results.push({ table, operation: 'vacuum', status: 'completed' });
        
        // Reindex for better performance
        await db.execute(sql.raw(`REINDEX TABLE CONCURRENTLY ${table}`));
        results.push({ table, operation: 'reindex', status: 'completed' });
      } catch (error) {
        results.push({ table, operation: 'maintenance', status: 'failed' });
      }
    }
    
    return results;
  }

  // Get database performance stats
  async getPerformanceStats() {
    try {
      const stats = await db.execute(sql`
        SELECT 
          schemaname,
          tablename,
          n_live_tup as live_rows,
          n_dead_tup as dead_rows,
          last_vacuum,
          last_analyze
        FROM pg_stat_user_tables
        ORDER BY n_live_tup DESC
      `);
      
      const cacheHitRatio = await db.execute(sql`
        SELECT 
          sum(heap_blks_hit) / nullif(sum(heap_blks_hit) + sum(heap_blks_read), 0) as cache_hit_ratio
        FROM pg_statio_user_tables
      `);
      
      const connectionStats = await db.execute(sql`
        SELECT 
          numbackends as active_connections,
          (SELECT setting::int FROM pg_settings WHERE name = 'max_connections') as max_connections
        FROM pg_stat_database
        WHERE datname = current_database()
      `);
      
      return {
        tables: stats.rows,
        cacheHitRatio: cacheHitRatio.rows[0]?.cache_hit_ratio || 0,
        connections: connectionStats.rows[0] || {}
      };
    } catch (error) {
      return { error: 'Failed to get performance stats' };
    }
  }
}

export const databaseOptimizer = DatabaseOptimizer.getInstance();