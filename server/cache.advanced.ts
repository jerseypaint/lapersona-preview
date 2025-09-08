import NodeCache from "node-cache";
import { createHash } from "crypto";

// Advanced caching system with TTL, memory management, and invalidation strategies
class AdvancedCacheManager {
  private static instance: AdvancedCacheManager;
  private caches: Map<string, NodeCache>;
  private memoryLimit: number = 100 * 1024 * 1024; // 100MB limit
  private currentMemoryUsage: number = 0;
  private hitRate: Map<string, { hits: number; misses: number }> = new Map();

  private constructor() {
    this.caches = new Map();
    this.initializeCaches();
    this.startMemoryMonitor();
  }

  static getInstance(): AdvancedCacheManager {
    if (!AdvancedCacheManager.instance) {
      AdvancedCacheManager.instance = new AdvancedCacheManager();
    }
    return AdvancedCacheManager.instance;
  }

  private initializeCaches() {
    // Different caches for different data types with optimized TTLs
    this.caches.set('products', new NodeCache({ 
      stdTTL: 300, // 5 minutes for product data
      checkperiod: 60,
      useClones: false // Improve performance
    }));

    this.caches.set('users', new NodeCache({ 
      stdTTL: 600, // 10 minutes for user data
      checkperiod: 120,
      useClones: false
    }));

    this.caches.set('api_responses', new NodeCache({ 
      stdTTL: 180, // 3 minutes for API responses
      checkperiod: 30,
      useClones: false
    }));

    this.caches.set('expensive_queries', new NodeCache({ 
      stdTTL: 900, // 15 minutes for expensive queries
      checkperiod: 180,
      useClones: false
    }));

    // Monitor cache events
    this.caches.forEach((cache, name) => {
      cache.on('expired', (key) => {
        this.updateMemoryUsage();
      });
      
      cache.on('del', (key) => {
        this.updateMemoryUsage();
      });
    });
  }

  private startMemoryMonitor() {
    // Monitor memory usage every 30 seconds
    setInterval(() => {
      this.checkMemoryPressure();
    }, 30000);
  }

  private checkMemoryPressure() {
    const memUsage = process.memoryUsage();
    if (memUsage.heapUsed > this.memoryLimit) {
      this.evictLRU();
    }
  }

  private evictLRU() {
    // Evict least recently used items when memory pressure is high
    this.caches.forEach((cache) => {
      const keys = cache.keys();
      const stats = cache.getStats();
      
      // Remove 10% of oldest items
      const toRemove = Math.floor(keys.length * 0.1);
      keys.slice(0, toRemove).forEach(key => cache.del(key));
    });
    
    this.updateMemoryUsage();
  }

  private updateMemoryUsage() {
    this.currentMemoryUsage = process.memoryUsage().heapUsed;
  }

  private generateCacheKey(prefix: string, params: any): string {
    const hash = createHash('md5').update(JSON.stringify(params)).digest('hex');
    return `${prefix}:${hash}`;
  }

  async get<T>(
    cacheName: string, 
    key: string, 
    fetchFn: () => Promise<T>,
    ttl?: number
  ): Promise<T> {
    const cache = this.caches.get(cacheName);
    if (!cache) {
      return fetchFn();
    }

    // Track hit/miss rates
    const stats = this.hitRate.get(cacheName) || { hits: 0, misses: 0 };
    
    const cached = cache.get<T>(key);
    if (cached !== undefined) {
      stats.hits++;
      this.hitRate.set(cacheName, stats);
      return cached;
    }

    stats.misses++;
    this.hitRate.set(cacheName, stats);

    // Fetch and cache
    const result = await fetchFn();
    if (result !== null && result !== undefined) {
      cache.set(key, result, ttl);
      this.updateMemoryUsage();
    }

    return result;
  }

  invalidate(cacheName: string, pattern?: string) {
    const cache = this.caches.get(cacheName);
    if (!cache) return;

    if (pattern) {
      const keys = cache.keys();
      keys.forEach(key => {
        if (key.includes(pattern)) {
          cache.del(key);
        }
      });
    } else {
      cache.flushAll();
    }
    
    this.updateMemoryUsage();
  }

  invalidateAll() {
    this.caches.forEach(cache => cache.flushAll());
    this.updateMemoryUsage();
  }

  getStats() {
    const stats: any = {
      memoryUsage: `${(this.currentMemoryUsage / 1024 / 1024).toFixed(2)} MB`,
      caches: {}
    };

    this.caches.forEach((cache, name) => {
      const cacheStats = cache.getStats();
      const hitRateStats = this.hitRate.get(name) || { hits: 0, misses: 0 };
      const hitRate = hitRateStats.hits + hitRateStats.misses > 0 
        ? ((hitRateStats.hits / (hitRateStats.hits + hitRateStats.misses)) * 100).toFixed(2)
        : 0;

      stats.caches[name] = {
        keys: cache.keys().length,
        hits: cacheStats.hits,
        misses: cacheStats.misses,
        hitRate: `${hitRate}%`,
        ksize: cacheStats.ksize,
        vsize: cacheStats.vsize
      };
    });

    return stats;
  }

  // Decorator for automatic caching
  static cacheable(cacheName: string, ttl?: number) {
    return function(target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const originalMethod = descriptor.value;
      
      descriptor.value = async function(...args: any[]) {
        const cacheManager = AdvancedCacheManager.getInstance();
        const key = cacheManager.generateCacheKey(propertyName, args);
        
        return cacheManager.get(
          cacheName,
          key,
          () => originalMethod.apply(this, args),
          ttl
        );
      };
      
      return descriptor;
    };
  }
}

export const cacheManager = AdvancedCacheManager.getInstance();
export const cacheable = AdvancedCacheManager.cacheable;