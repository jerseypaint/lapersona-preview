import memoizee from 'memoizee';

// In-memory cache for frequently accessed data
const cache = new Map<string, { data: any; timestamp: number; ttl: number }>();

export function getFromCache<T>(key: string): T | null {
  const cached = cache.get(key);
  if (!cached) return null;
  
  if (Date.now() - cached.timestamp > cached.ttl) {
    cache.delete(key);
    return null;
  }
  
  return cached.data;
}

export function setCache<T>(key: string, data: T, ttlMs: number = 5 * 60 * 1000): void {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    ttl: ttlMs
  });
}

// Wholesale-specific cache functions for better performance
export function getCachedWholesaleData<T>(key: string): T | null {
  return getFromCache<T>(`wholesale:${key}`);
}

export function setCachedWholesaleData<T>(key: string, data: T, ttlMs: number = 10 * 60 * 1000): void {
  setCache<T>(`wholesale:${key}`, data, ttlMs);
}

export function clearWholesaleCache(): void {
  clearCache('wholesale:');
}

export function clearCache(pattern?: string): void {
  if (pattern) {
    const keys = Array.from(cache.keys());
    for (const key of keys) {
      if (key.includes(pattern)) {
        cache.delete(key);
      }
    }
  } else {
    cache.clear();
  }
}

// Memoized functions for expensive operations
export const memoizedBrandLookup = memoizee(
  async (brandId: number) => {
    // This will be implemented by the calling function
    return null;
  },
  { 
    maxAge: 5 * 60 * 1000, // 5 minutes
    max: 100 // Max 100 cached results
  }
);

export const memoizedProductLookup = memoizee(
  async (productId: number) => {
    // This will be implemented by the calling function
    return null;
  },
  { 
    maxAge: 3 * 60 * 1000, // 3 minutes
    max: 500 // Max 500 cached results
  }
);