// Advanced caching service with TTL support for high-performance data management
import { queryClient } from './queryClient';

interface CacheEntry<T = any> {
  data: T;
  timestamp: number;
  etag?: string;
  expiresAt: number;
}

interface CacheOptions {
  ttl?: number; // Time to live in milliseconds
  staleWhileRevalidate?: boolean;
  forceRefresh?: boolean;
  useEtag?: boolean;
}

class CacheService {
  private cache: Map<string, CacheEntry> = new Map();
  private pendingRequests: Map<string, Promise<any>> = new Map();
  private defaultTTL = 5 * 60 * 1000; // 5 minutes default
  private maxCacheSize = 100; // Maximum number of entries

  // Fetch with cache
  async fetchWithCache<T = any>(
    url: string,
    options: CacheOptions = {}
  ): Promise<T> {
    const { 
      ttl = this.defaultTTL, 
      staleWhileRevalidate = true, 
      forceRefresh = false,
      useEtag = false 
    } = options;

    const cacheKey = this.getCacheKey(url);

    // Return pending request if exists to prevent duplicate fetches
    if (this.pendingRequests.has(cacheKey)) {
      return this.pendingRequests.get(cacheKey);
    }

    // Check cache unless force refresh
    if (!forceRefresh) {
      const cached = this.getFromCache<T>(cacheKey);
      if (cached) {
        // If stale but within acceptable window, return and revalidate in background
        if (staleWhileRevalidate && this.isStale(cached)) {
          this.revalidateInBackground(url, cacheKey, ttl, useEtag);
        }
        return cached.data;
      }
    }

    // Fetch new data
    const fetchPromise = this.fetchAndCache<T>(url, cacheKey, ttl, useEtag);
    this.pendingRequests.set(cacheKey, fetchPromise);

    try {
      const result = await fetchPromise;
      return result;
    } finally {
      this.pendingRequests.delete(cacheKey);
    }
  }

  // Get from cache if valid
  private getFromCache<T>(key: string): CacheEntry<T> | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      // Keep stale data for stale-while-revalidate
      return entry;
    }

    return entry;
  }

  // Check if cache entry is stale
  private isStale(entry: CacheEntry): boolean {
    return Date.now() > entry.expiresAt;
  }

  // Fetch and cache data
  private async fetchAndCache<T>(
    url: string,
    cacheKey: string,
    ttl: number,
    useEtag: boolean
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add ETag if available
    if (useEtag) {
      const cached = this.cache.get(cacheKey);
      if (cached?.etag) {
        headers['If-None-Match'] = cached.etag;
      }
    }

    const response = await fetch(url, { headers });

    // Handle 304 Not Modified
    if (response.status === 304) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        // Update expiry time
        cached.expiresAt = Date.now() + ttl;
        return cached.data;
      }
    }

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const etag = response.headers.get('etag') || undefined;

    // Store in cache
    this.setCache(cacheKey, data, ttl, etag);

    return data;
  }

  // Revalidate cache in background
  private async revalidateInBackground(
    url: string,
    cacheKey: string,
    ttl: number,
    useEtag: boolean
  ): Promise<void> {
    try {
      await this.fetchAndCache(url, cacheKey, ttl, useEtag);
    } catch (error) {
      console.error('Background revalidation failed:', error);
    }
  }

  // Set cache entry
  private setCache<T>(
    key: string,
    data: T,
    ttl: number,
    etag?: string
  ): void {
    // Implement LRU eviction if cache is full
    if (this.cache.size >= this.maxCacheSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl,
      etag,
    });
  }

  // Generate cache key
  private getCacheKey(url: string): string {
    return `cache:${url}`;
  }

  // Clear cache
  clearCache(pattern?: string): void {
    if (pattern) {
      for (const key of this.cache.keys()) {
        if (key.includes(pattern)) {
          this.cache.delete(key);
        }
      }
    } else {
      this.cache.clear();
    }
  }

  // Invalidate specific cache entries
  invalidate(urls: string | string[]): void {
    const urlArray = Array.isArray(urls) ? urls : [urls];
    urlArray.forEach(url => {
      const key = this.getCacheKey(url);
      this.cache.delete(key);
    });
  }

  // Get cache statistics
  getStats(): {
    size: number;
    entries: { key: string; expiresAt: number; isStale: boolean }[];
  } {
    const entries = Array.from(this.cache.entries()).map(([key, entry]) => ({
      key,
      expiresAt: entry.expiresAt,
      isStale: this.isStale(entry),
    }));

    return {
      size: this.cache.size,
      entries,
    };
  }

  // Preload cache for critical data
  async preloadCache(urls: string[], ttl?: number): Promise<void> {
    const promises = urls.map(url =>
      this.fetchWithCache(url, { ttl, staleWhileRevalidate: false })
    );
    await Promise.allSettled(promises);
  }
}

// Create singleton instance
export const cacheService = new CacheService();

// React Query integration
export const createCachedQuery = <T = any>(
  key: string | string[],
  url: string,
  options?: CacheOptions
) => ({
  queryKey: Array.isArray(key) ? key : [key],
  queryFn: () => cacheService.fetchWithCache<T>(url, options),
  staleTime: options?.ttl || 5 * 60 * 1000,
  cacheTime: (options?.ttl || 5 * 60 * 1000) * 2,
});

// Utility functions
export const invalidateQueries = (patterns: string[]) => {
  patterns.forEach(pattern => {
    queryClient.invalidateQueries({ queryKey: [pattern] });
    cacheService.clearCache(pattern);
  });
};

// Prefetch helper for route transitions
export const prefetchRoute = async (route: string) => {
  const urlsToPreload = getUrlsForRoute(route);
  await cacheService.preloadCache(urlsToPreload);
};

// Get URLs to preload for specific routes
function getUrlsForRoute(route: string): string[] {
  const urlMap: Record<string, string[]> = {
    '/products': ['/api/products', '/api/categories', '/api/brands'],
    '/luxury-marketplace': ['/api/luxury-marketplace/search', '/api/brands/luxury'],
    '/profile': ['/api/auth/user', '/api/user/preferences', '/api/user/orders'],
    '/cart': ['/api/cart', '/api/shipping/methods'],
    '/': ['/api/featured', '/api/trending', '/api/categories'],
  };

  return urlMap[route] || [];
}

// Export cache service for global use
export default cacheService;