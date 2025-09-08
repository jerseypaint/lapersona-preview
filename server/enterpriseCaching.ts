import NodeCache from 'node-cache';
import { createHash } from 'crypto';
import { EventEmitter } from 'events';

// Enterprise-grade aggressive caching with preloading
export class EnterpriseCacheManager extends EventEmitter {
  private static instance: EnterpriseCacheManager;
  private layers: Map<string, NodeCache> = new Map();
  private preloadQueue: Set<() => Promise<void>> = new Set();
  private cacheWarmupComplete: boolean = false;
  
  private constructor() {
    super();
    this.initializeCacheLayers();
    // Start preloading in background (non-blocking)
    setTimeout(() => this.startPreloading(), 1000);
    this.startCacheRefresh();
  }

  static getInstance(): EnterpriseCacheManager {
    if (!EnterpriseCacheManager.instance) {
      EnterpriseCacheManager.instance = new EnterpriseCacheManager();
    }
    return EnterpriseCacheManager.instance;
  }

  private initializeCacheLayers() {
    // L1: Ultra-fast memory cache for hot data (1 minute TTL)
    this.layers.set('L1', new NodeCache({
      stdTTL: 60,
      checkperiod: 10,
      useClones: false,
      maxKeys: 1000
    }));

    // L2: Standard cache for frequent data (5 minutes TTL)
    this.layers.set('L2', new NodeCache({
      stdTTL: 300,
      checkperiod: 30,
      useClones: false,
      maxKeys: 5000
    }));

    // L3: Long-term cache for stable data (1 hour TTL)
    this.layers.set('L3', new NodeCache({
      stdTTL: 3600,
      checkperiod: 300,
      useClones: false,
      maxKeys: 10000
    }));

    // Permanent cache for static data (24 hours TTL)
    this.layers.set('static', new NodeCache({
      stdTTL: 86400,
      checkperiod: 3600,
      useClones: false
    }));
  }

  // Multi-layer cache get with fallthrough
  async multiLayerGet<T>(
    key: string,
    fetchFn: () => Promise<T>,
    options: {
      layer?: 'L1' | 'L2' | 'L3' | 'static';
      ttl?: number;
      preload?: boolean;
      compress?: boolean;
    } = {}
  ): Promise<T> {
    const { layer = 'L2', ttl, preload = false } = options;

    // Check all layers from fastest to slowest
    const layers = ['L1', 'L2', 'L3', 'static'];
    for (const l of layers) {
      const cache = this.layers.get(l);
      if (cache) {
        const cached = cache.get<T>(key);
        if (cached !== undefined) {
          // Promote to faster layer if found in slower layer
          if (l !== 'L1' && layer === 'L1') {
            this.layers.get('L1')?.set(key, cached, 60);
          }
          return cached;
        }
      }
    }

    // Fetch and cache in appropriate layers
    const result = await fetchFn();
    
    // Cache in specified layer
    const targetCache = this.layers.get(layer);
    if (targetCache && result !== null && result !== undefined) {
      targetCache.set(key, result, ttl);
      
      // Also cache in L1 for immediate subsequent requests
      if (layer !== 'L1') {
        this.layers.get('L1')?.set(key, result, 30);
      }
    }

    // Add to preload queue if specified
    if (preload) {
      this.preloadQueue.add(async () => {
        await this.multiLayerGet(key, fetchFn, options);
      });
    }

    return result;
  }

  // Preload critical data at startup
  private async startPreloading() {
    try {
      const preloadTasks = [
        this.preloadProducts(),
        this.preloadCategories(),
        this.preloadBrands(),
        this.preloadPopularSearches(),
        this.preloadTrendingItems()
      ];

      await Promise.all(preloadTasks);
      this.cacheWarmupComplete = true;
      this.emit('cacheWarmed');
    } catch (error) {
      console.error('Cache preloading error (non-critical):', error);
      // Continue running even if preloading fails
      this.cacheWarmupComplete = true;
    }
  }

  private async preloadProducts() {
    // Preload top 100 products
    const key = 'preload:products:top100';
    await this.multiLayerGet(
      key,
      async () => {
        // Fetch from database
        const { storage } = await import('./storage');
        return storage.getProducts({ limit: 100 });
      },
      { layer: 'L3', ttl: 3600 }
    );
  }

  private async preloadCategories() {
    const key = 'preload:categories:all';
    await this.multiLayerGet(
      key,
      async () => {
        const { storage } = await import('./storage');
        return storage.getCategories();
      },
      { layer: 'static', ttl: 86400 }
    );
  }

  private async preloadBrands() {
    const key = 'preload:brands:all';
    await this.multiLayerGet(
      key,
      async () => {
        const { storage } = await import('./storage');
        return storage.getBrands();
      },
      { layer: 'static', ttl: 86400 }
    );
  }

  private async preloadPopularSearches() {
    const popularSearches = [
      'designer bags', 'luxury watches', 'sneakers',
      'dresses', 'jackets', 'accessories'
    ];

    for (const search of popularSearches) {
      const key = `search:${search}`;
      await this.multiLayerGet(
        key,
        async () => {
          const { storage } = await import('./storage');
          return storage.getProducts({ 
            search,
            limit: 50 
          });
        },
        { layer: 'L2', ttl: 600 }
      );
    }
  }

  private async preloadTrendingItems() {
    const key = 'preload:trending:items';
    await this.multiLayerGet(
      key,
      async () => {
        const { storage } = await import('./storage');
        return storage.getProducts({ 
          filters: { isTrending: true },
          limit: 50 
        });
      },
      { layer: 'L2', ttl: 300 }
    );
  }

  // Automatic cache refresh for hot data
  private startCacheRefresh() {
    // Refresh hot data every 30 seconds
    setInterval(() => {
      this.refreshHotData();
    }, 30000);

    // Refresh warm data every 5 minutes
    setInterval(() => {
      this.refreshWarmData();
    }, 300000);

    // Run preload queue tasks
    setInterval(() => {
      this.processPreloadQueue();
    }, 10000);
  }

  private async refreshHotData() {
    // Identify hot keys (accessed frequently)
    const l1Cache = this.layers.get('L1');
    if (!l1Cache) return;

    const keys = l1Cache.keys();
    for (const key of keys) {
      const ttl = l1Cache.getTtl(key);
      if (ttl && ttl - Date.now() < 20000) {
        // Refresh if expiring in less than 20 seconds
        this.emit('refreshKey', key);
      }
    }
  }

  private async refreshWarmData() {
    // Refresh L2 cache items nearing expiration
    const l2Cache = this.layers.get('L2');
    if (!l2Cache) return;

    const keys = l2Cache.keys();
    for (const key of keys.slice(0, 50)) {
      const ttl = l2Cache.getTtl(key);
      if (ttl && ttl - Date.now() < 60000) {
        this.emit('refreshKey', key);
      }
    }
  }

  private async processPreloadQueue() {
    const tasks = Array.from(this.preloadQueue);
    this.preloadQueue.clear();
    
    // Process up to 10 preload tasks at a time
    const batch = tasks.slice(0, 10);
    await Promise.all(batch.map(task => task()));
  }

  // Intelligent cache invalidation
  invalidatePattern(pattern: string) {
    let invalidatedCount = 0;
    
    this.layers.forEach((cache, layerName) => {
      const keys = cache.keys();
      keys.forEach(key => {
        if (key.includes(pattern)) {
          cache.del(key);
          invalidatedCount++;
        }
      });
    });
    
    this.emit('invalidated', { pattern, count: invalidatedCount });
    return invalidatedCount;
  }

  // Predictive caching based on user behavior
  async predictiveCache(userId: string, action: string) {
    // Predict what the user might need next
    const predictions = this.predictNextActions(userId, action);
    
    for (const prediction of predictions) {
      this.preloadQueue.add(async () => {
        await this.multiLayerGet(
          prediction.key,
          prediction.fetchFn,
          { layer: 'L1', ttl: 120 }
        );
      });
    }
  }

  private predictNextActions(userId: string, action: string): Array<{
    key: string;
    fetchFn: () => Promise<any>;
  }> {
    const predictions = [];
    
    // Based on action, predict next likely requests
    switch (action) {
      case 'view_product':
        predictions.push({
          key: `similar_products:${userId}`,
          fetchFn: async () => {
            const { storage } = await import('./storage');
            return storage.getProducts({ limit: 20 });
          }
        });
        break;
      
      case 'add_to_cart':
        predictions.push({
          key: `checkout_data:${userId}`,
          fetchFn: async () => {
            const { storage } = await import('./storage');
            return storage.getUser(userId);
          }
        });
        break;
      
      case 'search':
        predictions.push({
          key: `search_suggestions:${userId}`,
          fetchFn: async () => {
            const { storage } = await import('./storage');
            return storage.getCategories();
          }
        });
        break;
    }
    
    return predictions;
  }

  // Cache statistics and monitoring
  getStats() {
    const stats: any = {
      warmupComplete: this.cacheWarmupComplete,
      layers: {}
    };

    this.layers.forEach((cache, name) => {
      const keys = cache.keys();
      const cacheStats = cache.getStats();
      
      stats.layers[name] = {
        keys: keys.length,
        hits: cacheStats.hits,
        misses: cacheStats.misses,
        hitRate: cacheStats.hits / (cacheStats.hits + cacheStats.misses) || 0,
        memoryUsage: this.estimateCacheMemory(cache)
      };
    });

    stats.totalKeys = Object.values(stats.layers).reduce((sum: number, layer: any) => sum + layer.keys, 0);
    stats.overallHitRate = this.calculateOverallHitRate();
    
    return stats;
  }

  private estimateCacheMemory(cache: NodeCache): string {
    const stats = cache.getStats();
    const avgSize = 1024; // Estimate 1KB per entry
    const totalBytes = stats.ksize * avgSize;
    return `${(totalBytes / 1024 / 1024).toFixed(2)} MB`;
  }

  private calculateOverallHitRate(): number {
    let totalHits = 0;
    let totalMisses = 0;
    
    this.layers.forEach(cache => {
      const stats = cache.getStats();
      totalHits += stats.hits;
      totalMisses += stats.misses;
    });
    
    return totalHits / (totalHits + totalMisses) || 0;
  }

  // Compression for large cached objects
  private compress(data: any): string {
    return JSON.stringify(data);
  }

  private decompress(data: string): any {
    return JSON.parse(data);
  }
}

export const enterpriseCache = EnterpriseCacheManager.getInstance();