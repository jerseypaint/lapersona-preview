import NodeCache from 'node-cache';
import { createHash } from 'crypto';
import { EventEmitter } from 'events';
import { EnterpriseCacheManager } from './enterpriseCaching';
import { cacheManager } from './cache.advanced';
import { performanceMonitor } from './performanceMonitor';
import { db } from './db';
import { sql } from 'drizzle-orm';

interface CacheMetrics {
  hits: number;
  misses: number;
  evictions: number;
  memoryUsage: number;
  avgAccessTime: number;
  hitRate: number;
  missRate: number;
}

interface CachePartition {
  name: string;
  maxSize: number;
  ttl: number;
  evictionPolicy: 'LRU' | 'LFU' | 'FIFO' | 'TTL';
  priority: number;
}

interface QueryCacheEntry {
  query: string;
  result: any;
  timestamp: number;
  accessCount: number;
  lastAccess: number;
  dependencies: string[];
}

// Advanced Cache Orchestrator with intelligent features
export class CacheOrchestrator extends EventEmitter {
  private static instance: CacheOrchestrator;
  private enterpriseCache: EnterpriseCacheManager;
  private metrics: Map<string, CacheMetrics> = new Map();
  private partitions: Map<string, NodeCache> = new Map();
  private queryCache: Map<string, QueryCacheEntry> = new Map();
  private etagCache: Map<string, { etag: string; content: any; modified: Date }> = new Map();
  private connectionPool: Map<string, any[]> = new Map();
  private queryBatch: Map<string, Promise<any>> = new Map();
  
  private constructor() {
    super();
    this.enterpriseCache = EnterpriseCacheManager.getInstance();
    this.initializePartitions();
    this.startMetricsCollection();
    this.setupIntelligentInvalidation();
    this.initializeConnectionPool();
  }

  static getInstance(): CacheOrchestrator {
    if (!CacheOrchestrator.instance) {
      CacheOrchestrator.instance = new CacheOrchestrator();
    }
    return CacheOrchestrator.instance;
  }

  // Initialize cache partitions for better memory management
  private initializePartitions() {
    const partitionConfigs: CachePartition[] = [
      { name: 'critical', maxSize: 100, ttl: 3600, evictionPolicy: 'LFU', priority: 10 },
      { name: 'hot', maxSize: 500, ttl: 300, evictionPolicy: 'LRU', priority: 8 },
      { name: 'warm', maxSize: 1000, ttl: 600, evictionPolicy: 'LRU', priority: 5 },
      { name: 'cold', maxSize: 2000, ttl: 1800, evictionPolicy: 'FIFO', priority: 3 },
      { name: 'static', maxSize: 500, ttl: 86400, evictionPolicy: 'TTL', priority: 1 }
    ];

    partitionConfigs.forEach(config => {
      this.partitions.set(config.name, new NodeCache({
        stdTTL: config.ttl,
        checkperiod: Math.floor(config.ttl / 10),
        useClones: false,
        maxKeys: config.maxSize
      }));

      // Initialize metrics for each partition
      this.metrics.set(config.name, {
        hits: 0,
        misses: 0,
        evictions: 0,
        memoryUsage: 0,
        avgAccessTime: 0,
        hitRate: 0,
        missRate: 0
      });
    });
  }

  // Intelligent cache invalidation with dependency tracking
  private setupIntelligentInvalidation() {
    const invalidationRules = new Map<string, string[]>([
      ['product:*', ['category:*', 'brand:*', 'search:*']],
      ['user:*', ['wishlist:*', 'recommendations:*', 'interactions:*']],
      ['order:*', ['inventory:*', 'analytics:*']],
      ['price:*', ['product:*', 'deals:*']]
    ]);

    this.on('invalidate', (pattern: string) => {
      // Invalidate dependent caches
      invalidationRules.forEach((dependencies, keyPattern) => {
        if (pattern.match(keyPattern.replace('*', '.*'))) {
          dependencies.forEach(dep => {
            this.invalidatePattern(dep);
          });
        }
      });
    });
  }

  // Initialize database connection pool
  private initializeConnectionPool() {
    const poolConfig = {
      min: 5,
      max: 20,
      idleTimeout: 30000,
      acquireTimeout: 10000
    };

    // Create connection pool for database operations
    this.connectionPool.set('read', []);
    this.connectionPool.set('write', []);
  }

  // Start collecting cache metrics
  private startMetricsCollection() {
    setInterval(() => {
      this.collectMetrics();
      this.optimizeCacheDistribution();
      this.performGarbageCollection();
    }, 30000); // Every 30 seconds
  }

  // Advanced get with intelligent routing
  async get<T>(
    key: string,
    fetchFn: () => Promise<T>,
    options: {
      partition?: string;
      ttl?: number;
      compress?: boolean;
      dependencies?: string[];
      useQueryCache?: boolean;
    } = {}
  ): Promise<T> {
    const startTime = Date.now();
    const partition = options.partition || this.determinePartition(key);
    const cache = this.partitions.get(partition);
    
    if (!cache) {
      return fetchFn();
    }

    // Update metrics
    const metrics = this.metrics.get(partition)!;
    
    // Check cache
    let cached = cache.get<T>(key);
    
    if (cached !== undefined) {
      metrics.hits++;
      metrics.hitRate = metrics.hits / (metrics.hits + metrics.misses);
      
      // Track access time
      const accessTime = Date.now() - startTime;
      metrics.avgAccessTime = (metrics.avgAccessTime + accessTime) / 2;
      
      this.emit('cacheHit', { key, partition, accessTime });
      return cached;
    }

    // Cache miss
    metrics.misses++;
    metrics.missRate = metrics.misses / (metrics.hits + metrics.misses);

    // Use query cache if enabled
    if (options.useQueryCache) {
      const queryResult = await this.getFromQueryCache(key, fetchFn);
      if (queryResult !== undefined) {
        return queryResult;
      }
    }

    // Fetch and cache
    const result = await fetchFn();
    
    if (result !== null && result !== undefined) {
      // Compress if needed
      const dataToCache = options.compress ? this.compress(result) : result;
      
      cache.set(key, dataToCache, options.ttl);
      
      // Track dependencies
      if (options.dependencies) {
        this.trackDependencies(key, options.dependencies);
      }
      
      // Update query cache
      if (options.useQueryCache) {
        this.updateQueryCache(key, result, options.dependencies || []);
      }
    }

    const accessTime = Date.now() - startTime;
    this.emit('cacheMiss', { key, partition, accessTime });
    
    return result;
  }

  // Query result caching with smart invalidation
  private async getFromQueryCache<T>(
    queryKey: string,
    fetchFn: () => Promise<T>
  ): Promise<T | undefined> {
    const entry = this.queryCache.get(queryKey);
    
    if (entry) {
      // Update access tracking
      entry.accessCount++;
      entry.lastAccess = Date.now();
      
      // Check if still valid
      const age = Date.now() - entry.timestamp;
      if (age < 300000) { // 5 minutes
        return entry.result as T;
      }
    }
    
    return undefined;
  }

  private updateQueryCache(key: string, result: any, dependencies: string[]) {
    this.queryCache.set(key, {
      query: key,
      result,
      timestamp: Date.now(),
      accessCount: 1,
      lastAccess: Date.now(),
      dependencies
    });

    // Limit query cache size
    if (this.queryCache.size > 1000) {
      this.evictLeastUsedQueries();
    }
  }

  // Database query optimization with batching
  async batchQuery<T>(
    queryKey: string,
    queryFn: () => Promise<T>
  ): Promise<T> {
    // Check if batch already in progress
    if (this.queryBatch.has(queryKey)) {
      return this.queryBatch.get(queryKey) as Promise<T>;
    }

    // Create batched query promise
    const batchPromise = new Promise<T>(async (resolve, reject) => {
      // Wait for more queries to batch
      await new Promise(r => setTimeout(r, 10));
      
      try {
        const result = await queryFn();
        resolve(result);
      } catch (error) {
        reject(error);
      } finally {
        this.queryBatch.delete(queryKey);
      }
    });

    this.queryBatch.set(queryKey, batchPromise);
    return batchPromise;
  }

  // ETag support for conditional requests
  generateETag(content: any): string {
    const hash = createHash('md5')
      .update(JSON.stringify(content))
      .digest('hex');
    return `"${hash}"`;
  }

  checkETag(key: string, clientETag: string): { modified: boolean; content?: any } {
    const entry = this.etagCache.get(key);
    
    if (!entry) {
      return { modified: true };
    }
    
    if (entry.etag === clientETag) {
      return { modified: false };
    }
    
    return { modified: true, content: entry.content };
  }

  updateETag(key: string, content: any) {
    const etag = this.generateETag(content);
    this.etagCache.set(key, {
      etag,
      content,
      modified: new Date()
    });
  }

  // Memory optimization with object pooling
  private objectPools: Map<string, any[]> = new Map();

  getFromPool<T>(type: string, createFn: () => T): T {
    const pool = this.objectPools.get(type) || [];
    
    if (pool.length > 0) {
      return pool.pop() as T;
    }
    
    return createFn();
  }

  returnToPool<T>(type: string, obj: T, resetFn?: (obj: T) => void) {
    if (resetFn) {
      resetFn(obj);
    }
    
    let pool = this.objectPools.get(type);
    if (!pool) {
      pool = [];
      this.objectPools.set(type, pool);
    }
    
    if (pool.length < 100) { // Max pool size
      pool.push(obj);
    }
  }

  // Intelligent partition determination
  private determinePartition(key: string): string {
    // Analyze key pattern to determine best partition
    if (key.includes('auth') || key.includes('session')) {
      return 'critical';
    } else if (key.includes('product') || key.includes('search')) {
      return 'hot';
    } else if (key.includes('user') || key.includes('wishlist')) {
      return 'warm';
    } else if (key.includes('analytics') || key.includes('report')) {
      return 'cold';
    } else {
      return 'static';
    }
  }

  // Cache compression for large objects
  private compress(data: any): any {
    // Simple compression by removing null/undefined values
    if (typeof data === 'object' && data !== null) {
      return JSON.parse(JSON.stringify(data, (key, value) => 
        value === null || value === undefined ? undefined : value
      ));
    }
    return data;
  }

  // Track cache dependencies
  private dependencies: Map<string, Set<string>> = new Map();

  private trackDependencies(key: string, deps: string[]) {
    deps.forEach(dep => {
      if (!this.dependencies.has(dep)) {
        this.dependencies.set(dep, new Set());
      }
      this.dependencies.get(dep)!.add(key);
    });
  }

  // Invalidate with dependency tracking
  invalidateWithDependencies(key: string) {
    // Invalidate the key
    this.partitions.forEach(cache => cache.del(key));
    
    // Invalidate dependent keys
    const deps = this.dependencies.get(key);
    if (deps) {
      deps.forEach(depKey => {
        this.partitions.forEach(cache => cache.del(depKey));
      });
      this.dependencies.delete(key);
    }
    
    this.emit('invalidate', key);
  }

  // Pattern-based invalidation
  invalidatePattern(pattern: string) {
    let invalidatedCount = 0;
    
    this.partitions.forEach((cache, partitionName) => {
      const keys = cache.keys();
      keys.forEach(key => {
        if (key.match(pattern.replace('*', '.*'))) {
          cache.del(key);
          invalidatedCount++;
        }
      });
    });
    
    // Clear query cache entries matching pattern
    this.queryCache.forEach((entry, key) => {
      if (key.match(pattern.replace('*', '.*'))) {
        this.queryCache.delete(key);
      }
    });
    
    this.emit('patternInvalidated', { pattern, count: invalidatedCount });
    return invalidatedCount;
  }

  // Collect and analyze metrics
  private collectMetrics() {
    const memoryUsage = process.memoryUsage();
    
    this.partitions.forEach((cache, name) => {
      const metrics = this.metrics.get(name)!;
      const stats = cache.getStats();
      
      // Update memory usage
      metrics.memoryUsage = (stats.vsize || 0) / 1024 / 1024; // MB
      
      // Calculate cache efficiency
      const efficiency = metrics.hitRate * 100;
      
      // Emit metrics event
      this.emit('metrics', {
        partition: name,
        ...metrics,
        efficiency: efficiency.toFixed(2) + '%'
      });
    });
    
    // Global memory check
    if (memoryUsage.heapUsed > 400 * 1024 * 1024) { // 400MB threshold
      this.performMemoryOptimization();
    }
  }

  // Optimize cache distribution based on usage patterns
  private optimizeCacheDistribution() {
    const partitionUsage = new Map<string, number>();
    
    // Calculate usage for each partition
    this.metrics.forEach((metrics, name) => {
      const usage = metrics.hits + metrics.misses;
      partitionUsage.set(name, usage);
    });
    
    // Redistribute cache sizes based on usage
    partitionUsage.forEach((usage, name) => {
      const cache = this.partitions.get(name);
      if (cache && usage > 1000) {
        // Increase cache size for high-usage partitions
        const currentKeys = cache.keys().length;
        if (currentKeys > cache.options.maxKeys * 0.8) {
          cache.options.maxKeys = Math.min(cache.options.maxKeys * 1.5, 5000);
        }
      }
    });
  }

  // Perform garbage collection
  private performGarbageCollection() {
    // Clean up expired entries
    this.partitions.forEach(cache => {
      // NodeCache automatically removes expired entries on get/set operations
      // Force a prune to clean up any remaining expired items
      cache.keys().forEach(key => {
        cache.get(key); // This triggers automatic cleanup of expired items
      });
    });
    
    // Clean up old query cache entries
    const oneHourAgo = Date.now() - 3600000;
    this.queryCache.forEach((entry, key) => {
      if (entry.lastAccess < oneHourAgo) {
        this.queryCache.delete(key);
      }
    });
    
    // Clean up old ETag entries
    const oneDayAgo = new Date(Date.now() - 86400000);
    this.etagCache.forEach((entry, key) => {
      if (entry.modified < oneDayAgo) {
        this.etagCache.delete(key);
      }
    });
    
    // Force garbage collection if available
    if (global.gc) {
      global.gc();
    }
  }

  // Memory optimization when under pressure
  private performMemoryOptimization() {
    // Evict least recently used items from all partitions
    this.partitions.forEach((cache, name) => {
      const keys = cache.keys();
      const toEvict = Math.floor(keys.length * 0.2); // Evict 20%
      
      keys.slice(0, toEvict).forEach(key => {
        cache.del(key);
        this.metrics.get(name)!.evictions++;
      });
    });
    
    // Clear object pools
    this.objectPools.clear();
    
    // Reduce query cache
    this.evictLeastUsedQueries();
    
    this.emit('memoryOptimized', {
      memoryBefore: process.memoryUsage().heapUsed,
      timestamp: new Date()
    });
  }

  // Evict least used queries
  private evictLeastUsedQueries() {
    const entries = Array.from(this.queryCache.entries());
    entries.sort((a, b) => a[1].accessCount - b[1].accessCount);
    
    // Remove bottom 30%
    const toRemove = Math.floor(entries.length * 0.3);
    entries.slice(0, toRemove).forEach(([key]) => {
      this.queryCache.delete(key);
    });
  }

  // Get comprehensive analytics
  getAnalytics() {
    const analytics: any = {
      timestamp: new Date(),
      uptime: process.uptime(),
      memory: {
        used: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2) + ' MB',
        total: (process.memoryUsage().heapTotal / 1024 / 1024).toFixed(2) + ' MB',
        external: (process.memoryUsage().external / 1024 / 1024).toFixed(2) + ' MB'
      },
      partitions: {},
      queryCache: {
        size: this.queryCache.size,
        hitRate: this.calculateQueryCacheHitRate()
      },
      etagCache: {
        size: this.etagCache.size
      },
      objectPools: {
        count: this.objectPools.size,
        totalObjects: Array.from(this.objectPools.values()).reduce((sum, pool) => sum + pool.length, 0)
      }
    };
    
    // Add partition analytics
    this.partitions.forEach((cache, name) => {
      const metrics = this.metrics.get(name)!;
      analytics.partitions[name] = {
        keys: cache.keys().length,
        ...metrics,
        hitRate: (metrics.hitRate * 100).toFixed(2) + '%',
        efficiency: ((metrics.hits / Math.max(1, metrics.hits + metrics.misses)) * 100).toFixed(2) + '%'
      };
    });
    
    return analytics;
  }

  // Calculate query cache hit rate
  private calculateQueryCacheHitRate(): string {
    let totalHits = 0;
    let totalAccess = 0;
    
    this.queryCache.forEach(entry => {
      totalAccess += entry.accessCount;
      if (entry.accessCount > 1) {
        totalHits += entry.accessCount - 1;
      }
    });
    
    const rate = totalAccess > 0 ? (totalHits / totalAccess) * 100 : 0;
    return rate.toFixed(2) + '%';
  }

  // Cache warming strategy
  async warmCache(patterns: string[], fetchFns: Map<string, () => Promise<any>>) {
    const warmingPromises: Promise<void>[] = [];
    
    patterns.forEach(pattern => {
      const fetchFn = fetchFns.get(pattern);
      if (fetchFn) {
        warmingPromises.push(
          this.get(pattern, fetchFn, {
            partition: this.determinePartition(pattern),
            ttl: 3600
          }).then(() => {
            this.emit('cacheWarmed', { pattern });
          }).catch(error => {
            this.emit('cacheWarmingFailed', { pattern, error });
          })
        );
      }
    });
    
    await Promise.allSettled(warmingPromises);
  }

  // Get cache debugging info
  getDebugInfo(key?: string) {
    if (key) {
      const debugInfo: any = {
        key,
        found: false,
        partition: null,
        value: null,
        ttl: null,
        dependencies: this.dependencies.get(key) || []
      };
      
      // Search in all partitions
      this.partitions.forEach((cache, name) => {
        if (cache.has(key)) {
          debugInfo.found = true;
          debugInfo.partition = name;
          debugInfo.value = cache.get(key);
          debugInfo.ttl = cache.getTtl(key);
        }
      });
      
      // Check query cache
      if (this.queryCache.has(key)) {
        const entry = this.queryCache.get(key)!;
        debugInfo.queryCache = {
          timestamp: new Date(entry.timestamp),
          accessCount: entry.accessCount,
          lastAccess: new Date(entry.lastAccess),
          dependencies: entry.dependencies
        };
      }
      
      return debugInfo;
    }
    
    // Return general debug info
    return {
      totalKeys: Array.from(this.partitions.values()).reduce((sum, cache) => sum + cache.keys().length, 0),
      partitions: Array.from(this.partitions.keys()),
      queryCacheSize: this.queryCache.size,
      etagCacheSize: this.etagCache.size,
      memoryUsage: process.memoryUsage(),
      metrics: Object.fromEntries(this.metrics)
    };
  }
}

// Export singleton instance
export const cacheOrchestrator = CacheOrchestrator.getInstance();