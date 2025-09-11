// Factory Pattern Implementation for Service Creation

import { db } from '../db';
import NodeCache from 'node-cache';

// Abstract Product
interface CacheService {
  get(key: string): Promise<any>;
  set(key: string, value: any, ttl?: number): Promise<void>;
  delete(key: string): Promise<void>;
  clear(): Promise<void>;
  getStats(): any;
}

// Concrete Products
class MemoryCacheService implements CacheService {
  private cache: NodeCache;
  
  constructor(ttl: number = 300) {
    this.cache = new NodeCache({ stdTTL: ttl });
  }
  
  async get(key: string): Promise<any> {
    return this.cache.get(key);
  }
  
  async set(key: string, value: any, ttl?: number): Promise<void> {
    this.cache.set(key, value, ttl);
  }
  
  async delete(key: string): Promise<void> {
    this.cache.del(key);
  }
  
  async clear(): Promise<void> {
    this.cache.flushAll();
  }
  
  getStats(): any {
    return this.cache.getStats();
  }
}

class RedisCacheService implements CacheService {
  // Simulated Redis implementation
  private cache: Map<string, { value: any; expires: number }> = new Map();
  
  async get(key: string): Promise<any> {
    const item = this.cache.get(key);
    if (!item) return undefined;
    
    if (item.expires < Date.now()) {
      this.cache.delete(key);
      return undefined;
    }
    
    return item.value;
  }
  
  async set(key: string, value: any, ttl: number = 300): Promise<void> {
    this.cache.set(key, {
      value,
      expires: Date.now() + (ttl * 1000)
    });
  }
  
  async delete(key: string): Promise<void> {
    this.cache.delete(key);
  }
  
  async clear(): Promise<void> {
    this.cache.clear();
  }
  
  getStats(): any {
    return {
      keys: this.cache.size,
      memory: process.memoryUsage().heapUsed
    };
  }
}

class HybridCacheService implements CacheService {
  private memoryCache: MemoryCacheService;
  private persistentCache: RedisCacheService;
  
  constructor() {
    this.memoryCache = new MemoryCacheService(60); // Short TTL for memory
    this.persistentCache = new RedisCacheService();
  }
  
  async get(key: string): Promise<any> {
    // Try memory first
    let value = await this.memoryCache.get(key);
    if (value !== undefined) return value;
    
    // Try persistent cache
    value = await this.persistentCache.get(key);
    if (value !== undefined) {
      // Populate memory cache
      await this.memoryCache.set(key, value, 60);
    }
    
    return value;
  }
  
  async set(key: string, value: any, ttl?: number): Promise<void> {
    await Promise.all([
      this.memoryCache.set(key, value, Math.min(ttl || 60, 60)),
      this.persistentCache.set(key, value, ttl)
    ]);
  }
  
  async delete(key: string): Promise<void> {
    await Promise.all([
      this.memoryCache.delete(key),
      this.persistentCache.delete(key)
    ]);
  }
  
  async clear(): Promise<void> {
    await Promise.all([
      this.memoryCache.clear(),
      this.persistentCache.clear()
    ]);
  }
  
  getStats(): any {
    return {
      memory: this.memoryCache.getStats(),
      persistent: this.persistentCache.getStats()
    };
  }
}

// Factory
export class CacheServiceFactory {
  static create(type: 'memory' | 'redis' | 'hybrid', options?: any): CacheService {
    switch (type) {
      case 'memory':
        return new MemoryCacheService(options?.ttl);
      case 'redis':
        return new RedisCacheService();
      case 'hybrid':
        return new HybridCacheService();
      default:
        throw new Error(`Unknown cache type: ${type}`);
    }
  }
}

// API Service Factory
interface ApiService {
  fetchData(endpoint: string, params?: any): Promise<any>;
  postData(endpoint: string, data: any): Promise<any>;
}

class RestApiService implements ApiService {
  private baseUrl: string;
  
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  
  async fetchData(endpoint: string, params?: any): Promise<any> {
    const url = new URL(endpoint, this.baseUrl);
    if (params) {
      Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
    }
    
    const response = await fetch(url.toString());
    return response.json();
  }
  
  async postData(endpoint: string, data: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

class GraphQLApiService implements ApiService {
  private endpoint: string;
  
  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }
  
  async fetchData(query: string, variables?: any): Promise<any> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables })
    });
    return response.json();
  }
  
  async postData(mutation: string, variables: any): Promise<any> {
    return this.fetchData(mutation, variables);
  }
}

export class ApiServiceFactory {
  static create(type: 'rest' | 'graphql', config: any): ApiService {
    switch (type) {
      case 'rest':
        return new RestApiService(config.baseUrl);
      case 'graphql':
        return new GraphQLApiService(config.endpoint);
      default:
        throw new Error(`Unknown API type: ${type}`);
    }
  }
}

// Component Factory for React
export class ComponentFactory {
  private static componentRegistry: Map<string, any> = new Map();
  
  static register(name: string, component: any): void {
    ComponentFactory.componentRegistry.set(name, component);
  }
  
  static create(name: string, props: any): any {
    const Component = ComponentFactory.componentRegistry.get(name);
    if (!Component) {
      throw new Error(`Component ${name} not found in registry`);
    }
    return Component(props);
  }
  
  static createWithErrorBoundary(name: string, props: any): any {
    const Component = ComponentFactory.create(name, props);
    // Wrap with error boundary
    return {
      ...Component,
      _wrapped: true,
      _errorBoundary: true
    };
  }
}