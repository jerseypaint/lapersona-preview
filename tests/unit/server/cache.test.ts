import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getFromCache, setCache, clearCache } from '../../../server/cache';

describe('Cache Service', () => {
  beforeEach(() => {
    clearCache();
    vi.clearAllMocks();
  });

  describe('setCache', () => {
    it('should store a value in cache', () => {
      const key = 'test-key';
      const value = { data: 'test-data' };
      
      setCache(key, value);
      const cached = getFromCache(key);
      
      expect(cached).toEqual(value);
    });

    it('should overwrite existing values', () => {
      const key = 'test-key';
      const value1 = { data: 'initial' };
      const value2 = { data: 'updated' };
      
      setCache(key, value1);
      setCache(key, value2);
      const cached = getFromCache(key);
      
      expect(cached).toEqual(value2);
    });

    it('should handle complex objects', () => {
      const key = 'complex-key';
      const value = {
        nested: {
          deeply: {
            nested: 'value'
          }
        },
        array: [1, 2, 3],
        date: new Date().toISOString(),
      };
      
      setCache(key, value);
      const cached = getFromCache(key);
      
      expect(cached).toEqual(value);
    });
  });

  describe('getFromCache', () => {
    it('should return null for non-existent keys', () => {
      const result = getFromCache('non-existent');
      expect(result).toBeNull();
    });

    it('should return cached value for existing keys', () => {
      const key = 'existing-key';
      const value = { test: 'data' };
      
      setCache(key, value);
      const result = getFromCache(key);
      
      expect(result).toEqual(value);
    });
  });

  describe('clearCache', () => {
    it('should remove all cached values', () => {
      setCache('key1', 'value1');
      setCache('key2', 'value2');
      setCache('key3', 'value3');
      
      clearCache();
      
      expect(getFromCache('key1')).toBeNull();
      expect(getFromCache('key2')).toBeNull();
      expect(getFromCache('key3')).toBeNull();
    });

    it('should handle clearing empty cache', () => {
      expect(() => clearCache()).not.toThrow();
    });
  });

  describe('Cache patterns', () => {
    it('should support cache-aside pattern', () => {
      const key = 'user-123';
      const fetchUser = vi.fn(() => ({ id: '123', name: 'John' }));
      
      // First call - cache miss
      let user = getFromCache(key);
      if (!user) {
        user = fetchUser();
        setCache(key, user);
      }
      
      expect(fetchUser).toHaveBeenCalledTimes(1);
      expect(user).toEqual({ id: '123', name: 'John' });
      
      // Second call - cache hit
      user = getFromCache(key);
      expect(user).toEqual({ id: '123', name: 'John' });
      expect(fetchUser).toHaveBeenCalledTimes(1);
    });

    it('should handle cache invalidation', () => {
      const key = 'product-456';
      const product = { id: '456', name: 'Jacket', price: 299 };
      
      setCache(key, product);
      expect(getFromCache(key)).toEqual(product);
      
      // Invalidate cache on update
      const updatedProduct = { ...product, price: 199 };
      setCache(key, updatedProduct);
      
      expect(getFromCache(key)).toEqual(updatedProduct);
    });
  });
});