import { Redis } from '@upstash/redis';
import IORedis from 'ioredis';

interface CacheConfig {
  defaultTTL: number;
  endpoints: {
    products: number;
    productDetail: number;
    media: number;
    search: number;
    categories: number;
    brands: number;
  };
}

interface CacheMetrics {
  hits: number;
  misses: number;
  errors: number;
  totalRequests: number;
  lastReset: Date;
}

class RedisCacheService {
  private client: Redis | IORedis | null = null;
  private isUpstash: boolean = false;
  private fallbackCache: Map<string, { data: string; expiresAt: number }> = new Map();
  private metrics: CacheMetrics = {
    hits: 0,
    misses: 0,
    errors: 0,
    totalRequests: 0,
    lastReset: new Date()
  };
  private locks: Map<string, Promise<any>> = new Map();
  
  private readonly config: CacheConfig = {
    defaultTTL: 300,
    endpoints: {
      products: 300,        // 5 minutes
      productDetail: 600,   // 10 minutes
      media: 3600,          // 1 hour
      search: 120,          // 2 minutes
      categories: 1800,     // 30 minutes
      brands: 1800          // 30 minutes
    }
  };

  constructor() {
    this.initializeClient();
  }

  private initializeClient() {
    try {
      // Check for Upstash Redis configuration
      if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
        console.log('🚀 Initializing Upstash Redis cache...');
        this.client = new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN,
        });
        this.isUpstash = true;
        console.log('✅ Upstash Redis cache initialized');
      } 
      // Check for standard Redis URL
      else if (process.env.REDIS_URL) {
        console.log('🚀 Initializing Redis cache...');
        this.client = new IORedis(process.env.REDIS_URL, {
          maxRetriesPerRequest: 3,
          retryStrategy: (times: number) => {
            if (times > 3) return null;
            return Math.min(times * 100, 3000);
          },
          enableReadyCheck: true,
          lazyConnect: false,
          reconnectOnError: (err) => {
            const targetErrors = ['READONLY', 'ECONNRESET', 'ETIMEDOUT'];
            return targetErrors.some(e => err.message.includes(e));
          }
        });
        
        // Set up event handlers for IORedis
        (this.client as IORedis).on('connect', () => {
          console.log('✅ Redis cache connected');
        });
        
        (this.client as IORedis).on('error', (err) => {
          console.error('❌ Redis connection error:', err.message);
          this.metrics.errors++;
        });
        
        (this.client as IORedis).on('ready', () => {
          console.log('✅ Redis cache ready');
        });
      } else {
        console.log('⚠️ Redis not configured - using in-memory fallback cache');
      }
    } catch (error) {
      console.error('❌ Failed to initialize Redis client:', error);
      this.client = null;
    }
  }

  // Generate cache key with namespace
  private generateKey(namespace: string, identifier: string | object): string {
    const id = typeof identifier === 'object' ? JSON.stringify(identifier) : identifier;
    return `persona:${namespace}:${id}`;
  }

  // Get value from cache with stampede protection
  async get<T>(namespace: string, identifier: string | object): Promise<T | null> {
    const key = this.generateKey(namespace, identifier);
    this.metrics.totalRequests++;
    
    try {
      // Check if there's an ongoing regeneration
      const lock = this.locks.get(key);
      if (lock) {
        return await lock;
      }

      let value: string | null = null;
      
      if (this.client) {
        if (this.isUpstash) {
          value = await (this.client as Redis).get(key) as string | null;
        } else {
          value = await (this.client as IORedis).get(key);
        }
      } else {
        // Use fallback cache
        const cached = this.fallbackCache.get(key);
        if (cached && cached.expiresAt > Date.now()) {
          value = cached.data;
        } else if (cached) {
          this.fallbackCache.delete(key);
        }
      }
      
      if (value) {
        this.metrics.hits++;
        try {
          return JSON.parse(value) as T;
        } catch {
          return value as T;
        }
      } else {
        this.metrics.misses++;
        return null;
      }
    } catch (error) {
      console.error(`Cache get error for key ${key}:`, error);
      this.metrics.errors++;
      
      // Fallback to in-memory cache
      const cached = this.fallbackCache.get(key);
      if (cached && cached.expiresAt > Date.now()) {
        try {
          return JSON.parse(cached.data) as T;
        } catch {
          return cached.data as T;
        }
      }
      
      return null;
    }
  }

  // Set value in cache
  async set<T>(namespace: string, identifier: string | object, value: T, ttl?: number): Promise<void> {
    const key = this.generateKey(namespace, identifier);
    const ttlSeconds = ttl || this.config.defaultTTL;
    const serialized = JSON.stringify(value);
    
    try {
      if (this.client) {
        if (this.isUpstash) {
          await (this.client as Redis).set(key, serialized, { ex: ttlSeconds });
        } else {
          await (this.client as IORedis).setex(key, ttlSeconds, serialized);
        }
      }
      
      // Always update fallback cache
      this.fallbackCache.set(key, {
        data: serialized,
        expiresAt: Date.now() + (ttlSeconds * 1000)
      });
      
      // Clean up old entries in fallback cache
      if (this.fallbackCache.size > 1000) {
        const now = Date.now();
        for (const [k, v] of this.fallbackCache.entries()) {
          if (v.expiresAt < now) {
            this.fallbackCache.delete(k);
          }
        }
      }
    } catch (error) {
      console.error(`Cache set error for key ${key}:`, error);
      this.metrics.errors++;
      
      // Still set in fallback cache
      this.fallbackCache.set(key, {
        data: serialized,
        expiresAt: Date.now() + (ttlSeconds * 1000)
      });
    }
  }

  // Delete value from cache
  async delete(namespace: string, identifier: string | object): Promise<void> {
    const key = this.generateKey(namespace, identifier);
    
    try {
      if (this.client) {
        if (this.isUpstash) {
          await (this.client as Redis).del(key);
        } else {
          await (this.client as IORedis).del(key);
        }
      }
      this.fallbackCache.delete(key);
    } catch (error) {
      console.error(`Cache delete error for key ${key}:`, error);
      this.metrics.errors++;
      this.fallbackCache.delete(key);
    }
  }

  // Clear cache by pattern
  async clearByPattern(pattern: string): Promise<void> {
    const fullPattern = `persona:${pattern}*`;
    
    try {
      if (this.client) {
        if (this.isUpstash) {
          // Upstash doesn't support pattern deletion directly
          // We need to fetch keys first then delete them
          const keys = [];
          let cursor = 0;
          do {
            const result = await (this.client as Redis).scan(cursor, {
              match: fullPattern,
              count: 100
            });
            cursor = result[0];
            keys.push(...result[1]);
          } while (cursor !== 0);
          
          if (keys.length > 0) {
            await Promise.all(keys.map(key => (this.client as Redis).del(key)));
          }
        } else {
          // IORedis supports pattern deletion
          const keys = await (this.client as IORedis).keys(fullPattern);
          if (keys.length > 0) {
            await (this.client as IORedis).del(...keys);
          }
        }
      }
      
      // Clear from fallback cache
      for (const key of this.fallbackCache.keys()) {
        if (key.includes(pattern)) {
          this.fallbackCache.delete(key);
        }
      }
    } catch (error) {
      console.error(`Cache clear by pattern error for ${fullPattern}:`, error);
      this.metrics.errors++;
    }
  }

  // Cache-aside pattern with regeneration
  async cacheAside<T>(
    namespace: string,
    identifier: string | object,
    fetchFn: () => Promise<T>,
    ttl?: number
  ): Promise<T> {
    const key = this.generateKey(namespace, identifier);
    
    // Try to get from cache first
    const cached = await this.get<T>(namespace, identifier);
    if (cached !== null) {
      return cached;
    }
    
    // Check if there's already a regeneration in progress
    const existingLock = this.locks.get(key);
    if (existingLock) {
      return await existingLock;
    }
    
    // Create regeneration promise with lock
    const regenerationPromise = (async () => {
      try {
        const data = await fetchFn();
        await this.set(namespace, identifier, data, ttl);
        return data;
      } finally {
        // Clean up lock after regeneration
        this.locks.delete(key);
      }
    })();
    
    // Store lock to prevent stampede
    this.locks.set(key, regenerationPromise);
    
    return await regenerationPromise;
  }

  // Invalidate related cache entries
  async invalidateRelated(namespaces: string[]): Promise<void> {
    await Promise.all(namespaces.map(ns => this.clearByPattern(ns)));
  }

  // Get cache metrics
  getMetrics(): CacheMetrics & { hitRate: number } {
    const hitRate = this.metrics.totalRequests > 0 
      ? (this.metrics.hits / this.metrics.totalRequests) * 100 
      : 0;
    
    return {
      ...this.metrics,
      hitRate: Math.round(hitRate * 100) / 100
    };
  }

  // Reset metrics
  resetMetrics(): void {
    this.metrics = {
      hits: 0,
      misses: 0,
      errors: 0,
      totalRequests: 0,
      lastReset: new Date()
    };
  }

  // Warm cache with frequently accessed data
  async warmCache(warmupFn: () => Promise<void>): Promise<void> {
    try {
      console.log('🔥 Warming up cache...');
      await warmupFn();
      console.log('✅ Cache warmed up successfully');
    } catch (error) {
      console.error('❌ Cache warmup failed:', error);
    }
  }

  // Check if cache is available
  isAvailable(): boolean {
    if (!this.client) return false;
    
    if (!this.isUpstash && this.client) {
      const redisClient = this.client as IORedis;
      return redisClient.status === 'ready';
    }
    
    return true;
  }

  // Get TTL configuration
  getTTL(endpoint: keyof typeof this.config.endpoints): number {
    return this.config.endpoints[endpoint] || this.config.defaultTTL;
  }

  // Batch get operation
  async mget<T>(namespace: string, identifiers: (string | object)[]): Promise<(T | null)[]> {
    const keys = identifiers.map(id => this.generateKey(namespace, id));
    
    try {
      if (this.client) {
        let values: (string | null)[];
        
        if (this.isUpstash) {
          const results = await (this.client as Redis).mget(...keys);
          values = results as (string | null)[];
        } else {
          values = await (this.client as IORedis).mget(...keys);
        }
        
        return values.map(v => {
          if (v) {
            this.metrics.hits++;
            try {
              return JSON.parse(v) as T;
            } catch {
              return v as T;
            }
          } else {
            this.metrics.misses++;
            return null;
          }
        });
      }
      
      // Fallback to individual gets
      return Promise.all(identifiers.map(id => this.get<T>(namespace, id)));
    } catch (error) {
      console.error('Batch get error:', error);
      this.metrics.errors++;
      return identifiers.map(() => null);
    }
  }

  // Batch set operation
  async mset<T>(namespace: string, items: Array<{ identifier: string | object; value: T; ttl?: number }>): Promise<void> {
    try {
      await Promise.all(
        items.map(({ identifier, value, ttl }) => 
          this.set(namespace, identifier, value, ttl)
        )
      );
    } catch (error) {
      console.error('Batch set error:', error);
      this.metrics.errors++;
    }
  }

  // Close Redis connection
  async close(): Promise<void> {
    if (this.client && !this.isUpstash) {
      await (this.client as IORedis).quit();
    }
  }

  // Health check for the cache service
  async healthCheck(): Promise<boolean> {
    try {
      // If no client is configured, consider it healthy (no cache)
      if (!this.client) {
        return true;
      }

      // Check if Redis is available
      if (!this.isAvailable()) {
        return false;
      }

      // Test cache operation
      const testKey = '__health_check__';
      const testValue = Date.now().toString();
      
      // Try to set and get a value
      await this.set('system', testKey, testValue, 5);
      const retrieved = await this.get<string>('system', testKey);
      
      // Clean up test key
      await this.delete('system', testKey);
      
      return retrieved === testValue;
    } catch (error) {
      console.error('Cache health check failed:', error);
      return false;
    }
  }

  // Warm up the cache with critical data
  async warmUp(): Promise<void> {
    try {
      console.log('🔥 Warming up cache...');
      
      // This is a placeholder - in production, you'd warm up with critical data
      // For example, preload popular products, categories, etc.
      
      // Test connectivity
      const healthy = await this.healthCheck();
      if (healthy) {
        console.log('✅ Cache warmed up successfully');
      } else {
        console.log('⚠️ Cache warmup partial - cache not fully available');
      }
    } catch (error) {
      console.error('Cache warmup failed:', error);
    }
  }

  // Alias for delete method (del is commonly used)
  async del(namespace: string, identifier: string | object): Promise<void> {
    return this.delete(namespace, identifier);
  }
}

// Export singleton instance
export const cacheService = new RedisCacheService();

// Export cache middleware
export function cacheMiddleware(namespace: string, ttl?: number) {
  return async (req: any, res: any, next: any) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }
    
    const cacheKey = {
      path: req.path,
      query: req.query
    };
    
    try {
      const cached = await cacheService.get(namespace, cacheKey);
      if (cached) {
        res.setHeader('X-Cache', 'HIT');
        res.setHeader('X-Cache-TTL', ttl?.toString() || cacheService.getTTL(namespace as any).toString());
        return res.json(cached);
      }
    } catch (error) {
      console.error('Cache middleware error:', error);
    }
    
    // Store original send function
    const originalSend = res.json.bind(res);
    
    // Override json method to cache response
    res.json = function(data: any) {
      res.setHeader('X-Cache', 'MISS');
      
      // Cache successful responses only
      if (res.statusCode === 200) {
        cacheService.set(namespace, cacheKey, data, ttl).catch(err => {
          console.error('Failed to cache response:', err);
        });
      }
      
      return originalSend(data);
    };
    
    next();
  };
}