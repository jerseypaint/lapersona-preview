import NodeCache from 'node-cache';
import { RateLimiterMemory } from 'rate-limiter-flexible';
import { z } from 'zod';

// API Configuration
interface APIConfig {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  cacheEnabled?: boolean;
  cacheTTL?: number;
  rateLimit?: number;
  validateResponse?: z.ZodSchema;
}

// Response cache with TTL
const apiCache = new NodeCache({ 
  stdTTL: 300, // 5 minutes default
  checkperiod: 60,
  useClones: false
});

// Rate limiters for different APIs
const rateLimiters = new Map<string, RateLimiterMemory>();

// Connection pools for different services
const connectionPools = new Map<string, any[]>();

// API health status tracking
const apiHealthStatus = new Map<string, {
  isHealthy: boolean;
  lastCheck: Date;
  failureCount: number;
  nextRetryTime?: Date;
}>();

// Circuit breaker implementation
class CircuitBreaker {
  private failureCount = 0;
  private lastFailureTime?: Date;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  private readonly threshold = 5;
  private readonly timeout = 60000; // 1 minute

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - (this.lastFailureTime?.getTime() || 0) > this.timeout) {
        this.state = 'HALF_OPEN';
      } else {
        throw new Error('Circuit breaker is OPEN - API temporarily unavailable');
      }
    }

    try {
      const result = await fn();
      if (this.state === 'HALF_OPEN') {
        this.state = 'CLOSED';
        this.failureCount = 0;
      }
      return result;
    } catch (error) {
      this.failureCount++;
      this.lastFailureTime = new Date();
      
      if (this.failureCount >= this.threshold) {
        this.state = 'OPEN';
      }
      throw error;
    }
  }
}

// Circuit breakers for different APIs
const circuitBreakers = new Map<string, CircuitBreaker>();

// Exponential backoff implementation
function calculateBackoffDelay(attempt: number, baseDelay: number = 1000): number {
  return Math.min(baseDelay * Math.pow(2, attempt), 30000); // Max 30 seconds
}

// Request timeout wrapper
async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => 
      setTimeout(() => reject(new Error('Request timeout')), timeoutMs)
    )
  ]);
}

// Sanitize API response data
function sanitizeData(data: any): any {
  if (typeof data === 'string') {
    // Remove potential XSS vectors
    return data
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '');
  }
  
  if (Array.isArray(data)) {
    return data.map(sanitizeData);
  }
  
  if (data && typeof data === 'object') {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(data)) {
      sanitized[key] = sanitizeData(value);
    }
    return sanitized;
  }
  
  return data;
}

// Main API request function with all optimizations
export async function makeAPIRequest<T>(
  apiName: string,
  url: string,
  options: RequestInit & APIConfig = {}
): Promise<T> {
  const {
    timeout = 10000,
    retries = 3,
    retryDelay = 1000,
    cacheEnabled = true,
    cacheTTL = 300,
    rateLimit = 10,
    validateResponse,
    ...fetchOptions
  } = options;

  // Check cache first
  if (cacheEnabled && fetchOptions.method === 'GET') {
    const cacheKey = `${apiName}:${url}`;
    const cachedData = apiCache.get<T>(cacheKey);
    if (cachedData) {
      console.log(`Cache hit for ${apiName}: ${url}`);
      return cachedData;
    }
  }

  // Initialize rate limiter if needed
  if (!rateLimiters.has(apiName)) {
    rateLimiters.set(apiName, new RateLimiterMemory({
      points: rateLimit,
      duration: 60, // Per minute
    }));
  }

  // Check rate limit
  const rateLimiter = rateLimiters.get(apiName)!;
  try {
    await rateLimiter.consume(apiName, 1);
  } catch (error) {
    throw new Error(`Rate limit exceeded for ${apiName}. Please try again later.`);
  }

  // Initialize circuit breaker if needed
  if (!circuitBreakers.has(apiName)) {
    circuitBreakers.set(apiName, new CircuitBreaker());
  }

  const circuitBreaker = circuitBreakers.get(apiName)!;

  // Execute request with circuit breaker
  return circuitBreaker.execute(async () => {
    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        // Add default headers
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          'User-Agent': 'FashionSense/1.0',
          ...(fetchOptions.headers as Record<string, string> || {}),
        };

        // Add API key if available
        const apiKey = process.env[`${apiName.toUpperCase()}_API_KEY`];
        if (apiKey && apiKey !== 'undefined') {
          headers['Authorization'] = `Bearer ${apiKey}`;
        }

        // Remove problematic options for fetch API
        const { cacheEnabled, validateResponse, rateLimit, ...safeFetchOptions } = fetchOptions;
        
        // Make request with timeout
        const response = await withTimeout(
          fetch(url, {
            ...safeFetchOptions,
            headers,
            cache: cacheEnabled ? 'default' : 'no-cache',
          }),
          timeout
        );

        // Handle different status codes
        if (!response.ok) {
          const errorBody = await response.text();
          
          if (response.status === 429) {
            // Rate limited by API
            const retryAfter = response.headers.get('Retry-After');
            const delay = retryAfter ? parseInt(retryAfter) * 1000 : calculateBackoffDelay(attempt, retryDelay);
            
            if (attempt < retries) {
              console.log(`Rate limited by ${apiName}, retrying after ${delay}ms`);
              await new Promise(resolve => setTimeout(resolve, delay));
              continue;
            }
          }
          
          if (response.status >= 500 && attempt < retries) {
            // Server error, retry with backoff
            const delay = calculateBackoffDelay(attempt, retryDelay);
            console.log(`Server error from ${apiName}, retrying after ${delay}ms`);
            await new Promise(resolve => setTimeout(resolve, delay));
            continue;
          }

          throw new Error(`API error (${response.status}): ${errorBody}`);
        }

        // Parse response
        let data = await response.json();

        // Validate response if schema provided
        if (validateResponse) {
          const parsed = validateResponse.safeParse(data);
          if (!parsed.success) {
            throw new Error(`Invalid API response: ${parsed.error.message}`);
          }
          data = parsed.data;
        }

        // Sanitize data
        data = sanitizeData(data);

        // Cache successful response
        if (cacheEnabled && fetchOptions.method === 'GET') {
          const cacheKey = `${apiName}:${url}`;
          apiCache.set(cacheKey, data, cacheTTL);
        }

        // Update health status
        apiHealthStatus.set(apiName, {
          isHealthy: true,
          lastCheck: new Date(),
          failureCount: 0
        });

        return data as T;

      } catch (error) {
        lastError = error as Error;
        console.error(`API request failed (attempt ${attempt + 1}/${retries + 1}):`, error);

        if (attempt < retries) {
          const delay = calculateBackoffDelay(attempt, retryDelay);
          console.log(`Retrying ${apiName} after ${delay}ms...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }

    // Update health status on failure
    const currentHealth = apiHealthStatus.get(apiName) || {
      isHealthy: true,
      lastCheck: new Date(),
      failureCount: 0
    };

    apiHealthStatus.set(apiName, {
      isHealthy: false,
      lastCheck: new Date(),
      failureCount: currentHealth.failureCount + 1,
      nextRetryTime: new Date(Date.now() + calculateBackoffDelay(currentHealth.failureCount))
    });

    throw lastError || new Error('API request failed');
  });
}

// Batch API requests
export async function batchAPIRequests<T>(
  apiName: string,
  requests: Array<{ url: string; options?: RequestInit & APIConfig }>
): Promise<T[]> {
  const batchSize = 5; // Process 5 requests at a time
  const results: T[] = [];

  for (let i = 0; i < requests.length; i += batchSize) {
    const batch = requests.slice(i, i + batchSize);
    const batchResults = await Promise.allSettled(
      batch.map(req => makeAPIRequest<T>(apiName, req.url, req.options))
    );

    for (const result of batchResults) {
      if (result.status === 'fulfilled') {
        results.push(result.value);
      } else {
        console.error(`Batch request failed: ${result.reason}`);
        results.push(null as any); // Placeholder for failed request
      }
    }

    // Add delay between batches to avoid overwhelming the API
    if (i + batchSize < requests.length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  return results;
}

// Clear cache for specific API or all
export function clearAPICache(apiName?: string): void {
  if (apiName) {
    const keys = apiCache.keys();
    for (const key of keys) {
      if (key.startsWith(`${apiName}:`)) {
        apiCache.del(key);
      }
    }
  } else {
    apiCache.flushAll();
  }
}

// Get API health status
export function getAPIHealth(apiName?: string) {
  if (apiName) {
    return apiHealthStatus.get(apiName);
  }
  return Object.fromEntries(apiHealthStatus.entries());
}

// Prefetch and cache important data
export async function prefetchAPIData(
  apiName: string,
  urls: string[],
  options?: RequestInit & APIConfig
): Promise<void> {
  const requests = urls.map(url => ({ url, options }));
  await batchAPIRequests(apiName, requests);
}

// Create a connection pool for an API
export function createConnectionPool(apiName: string, size: number = 5): void {
  const pool: any[] = [];
  for (let i = 0; i < size; i++) {
    pool.push({ id: i, busy: false });
  }
  connectionPools.set(apiName, pool);
}

// Get available connection from pool
export async function getPooledConnection(apiName: string): Promise<any> {
  const pool = connectionPools.get(apiName);
  if (!pool) {
    return null;
  }

  // Wait for available connection
  let attempts = 0;
  while (attempts < 50) { // 5 seconds max wait
    const connection = pool.find(c => !c.busy);
    if (connection) {
      connection.busy = true;
      return connection;
    }
    await new Promise(resolve => setTimeout(resolve, 100));
    attempts++;
  }

  throw new Error(`No available connections in pool for ${apiName}`);
}

// Release connection back to pool
export function releasePooledConnection(apiName: string, connection: any): void {
  if (connection) {
    connection.busy = false;
  }
}

// Export default instance for easy use
export default {
  request: makeAPIRequest,
  batch: batchAPIRequests,
  clearCache: clearAPICache,
  getHealth: getAPIHealth,
  prefetch: prefetchAPIData,
  createPool: createConnectionPool,
  getConnection: getPooledConnection,
  releaseConnection: releasePooledConnection
};