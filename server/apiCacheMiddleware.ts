import { Request, Response, NextFunction } from 'express';
import { cacheOrchestrator } from './cacheOrchestrator';
import { createHash } from 'crypto';
import compression from 'compression';

interface CacheOptions {
  ttl?: number;
  partition?: string;
  compress?: boolean;
  varyBy?: string[];
  tags?: string[];
  conditional?: boolean;
}

// API Response Cache Middleware with ETag and conditional request support
export class ApiCacheMiddleware {
  private static instance: ApiCacheMiddleware;
  private defaultTTL: number = 300; // 5 minutes default
  private cacheableStatusCodes = new Set([200, 203, 204, 206, 300, 301, 404]);
  private cacheableContentTypes = new Set([
    'application/json',
    'text/html',
    'text/plain',
    'text/css',
    'application/javascript',
    'image/svg+xml'
  ]);

  static getInstance(): ApiCacheMiddleware {
    if (!ApiCacheMiddleware.instance) {
      ApiCacheMiddleware.instance = new ApiCacheMiddleware();
    }
    return ApiCacheMiddleware.instance;
  }

  // Main caching middleware
  cache(options: CacheOptions = {}) {
    return async (req: Request, res: Response, next: NextFunction) => {
      // Skip caching for non-GET requests
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next();
      }

      // Skip if user is authenticated (personalized content)
      if (req.headers.authorization || req.session?.userId) {
        return this.handleAuthenticatedRequest(req, res, next, options);
      }

      const cacheKey = this.generateCacheKey(req, options.varyBy);
      
      try {
        // Check for conditional request headers
        if (options.conditional !== false) {
          const clientETag = req.headers['if-none-match'] as string;
          const clientLastModified = req.headers['if-modified-since'] as string;
          
          if (clientETag || clientLastModified) {
            const cacheCheck = cacheOrchestrator.checkETag(cacheKey, clientETag);
            
            if (!cacheCheck.modified) {
              // Content not modified
              res.status(304).end();
              return;
            }
          }
        }

        // Try to get from cache
        const cached = await cacheOrchestrator.get(
          cacheKey,
          async () => null,
          {
            partition: options.partition || 'hot',
            ttl: options.ttl || this.defaultTTL
          }
        );

        if (cached) {
          // Serve from cache
          this.serveCachedResponse(res, cached, options);
          return;
        }

        // Not cached, intercept response
        this.interceptResponse(req, res, next, cacheKey, options);
      } catch (error) {
        // Cache error shouldn't break the request
        console.error('Cache middleware error:', error);
        next();
      }
    };
  }

  // Handle authenticated requests with user-specific caching
  private handleAuthenticatedRequest(
    req: Request,
    res: Response,
    next: NextFunction,
    options: CacheOptions
  ) {
    const userId = req.session?.userId || 'anonymous';
    const cacheKey = this.generateCacheKey(req, options.varyBy, userId);
    
    // Use shorter TTL for user-specific content
    const userOptions = {
      ...options,
      ttl: Math.min(options.ttl || 60, 60), // Max 1 minute for user content
      partition: 'warm'
    };

    this.interceptResponse(req, res, next, cacheKey, userOptions);
  }

  // Intercept and cache the response
  private interceptResponse(
    req: Request,
    res: Response,
    next: NextFunction,
    cacheKey: string,
    options: CacheOptions
  ) {
    const originalSend = res.send;
    const originalJson = res.json;
    const chunks: Buffer[] = [];

    // Override send method
    res.send = function(body: any) {
      res.send = originalSend;
      
      if (ApiCacheMiddleware.getInstance().shouldCache(res)) {
        ApiCacheMiddleware.getInstance().cacheResponse(cacheKey, body, res, options);
      }
      
      return originalSend.call(res, body);
    };

    // Override json method
    res.json = function(body: any) {
      res.json = originalJson;
      
      if (ApiCacheMiddleware.getInstance().shouldCache(res)) {
        ApiCacheMiddleware.getInstance().cacheResponse(cacheKey, body, res, options);
      }
      
      return originalJson.call(res, body);
    };

    next();
  }

  // Check if response should be cached
  private shouldCache(res: Response): boolean {
    // Check status code
    if (!this.cacheableStatusCodes.has(res.statusCode)) {
      return false;
    }

    // Check content type
    const contentType = res.get('content-type');
    if (contentType) {
      const baseType = contentType.split(';')[0].trim();
      if (!this.cacheableContentTypes.has(baseType)) {
        return false;
      }
    }

    // Don't cache if explicitly told not to
    const cacheControl = res.get('cache-control');
    if (cacheControl && (cacheControl.includes('no-cache') || cacheControl.includes('no-store'))) {
      return false;
    }

    return true;
  }

  // Cache the response
  private async cacheResponse(
    cacheKey: string,
    body: any,
    res: Response,
    options: CacheOptions
  ) {
    const response = {
      body,
      statusCode: res.statusCode,
      headers: this.getCacheableHeaders(res),
      timestamp: Date.now()
    };

    // Generate ETag
    const etag = this.generateETag(body);
    response.headers['etag'] = etag;
    response.headers['last-modified'] = new Date().toUTCString();
    
    // Set cache headers
    this.setCacheHeaders(res, options);

    // Update ETag cache
    cacheOrchestrator.updateETag(cacheKey, response);

    // Store in cache
    await cacheOrchestrator.get(
      cacheKey,
      async () => response,
      {
        partition: options.partition || 'hot',
        ttl: options.ttl || this.defaultTTL,
        compress: options.compress
      }
    );

    // Tag-based invalidation support
    if (options.tags) {
      options.tags.forEach(tag => {
        cacheOrchestrator.trackDependencies(cacheKey, [tag]);
      });
    }
  }

  // Serve cached response
  private serveCachedResponse(res: Response, cached: any, options: CacheOptions) {
    // Set status code
    res.status(cached.statusCode || 200);

    // Set cached headers
    Object.entries(cached.headers || {}).forEach(([key, value]) => {
      res.set(key, value as string);
    });

    // Add cache hit header
    res.set('x-cache', 'HIT');
    res.set('x-cache-timestamp', cached.timestamp?.toString() || Date.now().toString());

    // Set cache control headers
    this.setCacheHeaders(res, options);

    // Send cached body
    res.send(cached.body);
  }

  // Set appropriate cache headers
  private setCacheHeaders(res: Response, options: CacheOptions) {
    const ttl = options.ttl || this.defaultTTL;
    
    // Set Cache-Control
    const cacheControl = [
      'public',
      `max-age=${ttl}`,
      's-maxage=' + (ttl * 2), // CDN cache longer
      'stale-while-revalidate=' + Math.min(ttl, 60),
      'stale-if-error=' + (ttl * 4)
    ];
    
    res.set('cache-control', cacheControl.join(', '));
    
    // Set Expires header for older clients
    const expires = new Date(Date.now() + ttl * 1000);
    res.set('expires', expires.toUTCString());
    
    // Add Vary header for content negotiation
    const varyHeaders = ['Accept-Encoding', 'Accept'];
    if (options.varyBy) {
      varyHeaders.push(...options.varyBy);
    }
    res.set('vary', varyHeaders.join(', '));
  }

  // Get headers that should be cached
  private getCacheableHeaders(res: Response): Record<string, string> {
    const headers: Record<string, string> = {};
    const cacheableHeaders = [
      'content-type',
      'content-encoding',
      'content-language',
      'etag',
      'last-modified'
    ];

    cacheableHeaders.forEach(header => {
      const value = res.get(header);
      if (value) {
        headers[header] = value;
      }
    });

    return headers;
  }

  // Generate cache key
  private generateCacheKey(req: Request, varyBy?: string[], userId?: string): string {
    const parts = [
      req.method,
      req.path,
      req.hostname
    ];

    // Add query parameters
    const queryKeys = Object.keys(req.query).sort();
    if (queryKeys.length > 0) {
      const queryString = queryKeys
        .map(key => `${key}=${req.query[key]}`)
        .join('&');
      parts.push(queryString);
    }

    // Add vary-by headers
    if (varyBy) {
      varyBy.forEach(header => {
        const value = req.headers[header.toLowerCase()];
        if (value) {
          parts.push(`${header}:${value}`);
        }
      });
    }

    // Add user ID if provided
    if (userId) {
      parts.push(`user:${userId}`);
    }

    const hash = createHash('md5').update(parts.join('|')).digest('hex');
    return `api:${hash}`;
  }

  // Generate ETag
  private generateETag(content: any): string {
    const hash = createHash('md5')
      .update(typeof content === 'string' ? content : JSON.stringify(content))
      .digest('hex');
    return `W/"${hash}"`;
  }

  // Invalidation methods
  invalidate(pattern: string) {
    return cacheOrchestrator.invalidatePattern(`api:${pattern}`);
  }

  invalidateTags(tags: string[]) {
    tags.forEach(tag => {
      cacheOrchestrator.invalidateWithDependencies(tag);
    });
  }

  // Cache statistics
  getStatistics() {
    return cacheOrchestrator.getAnalytics();
  }

  // Compression middleware for responses
  compressionMiddleware() {
    return compression({
      filter: (req, res) => {
        // Compress JSON and text responses
        const contentType = res.get('content-type');
        if (contentType) {
          return /json|text|javascript|css|svg/.test(contentType);
        }
        return compression.filter(req, res);
      },
      level: 6, // Balance between speed and compression
      threshold: 1024, // Only compress if larger than 1KB
      memLevel: 8
    });
  }

  // Browser cache optimization middleware
  browserCacheOptimization() {
    return (req: Request, res: Response, next: NextFunction) => {
      const path = req.path.toLowerCase();
      
      // Static assets - cache for 1 year
      if (/\.(js|css|jpg|jpeg|png|gif|ico|svg|woff|woff2|ttf|eot)$/.test(path)) {
        res.set('cache-control', 'public, max-age=31536000, immutable');
      }
      // HTML - cache for 1 hour
      else if (/\.html$/.test(path) || path === '/') {
        res.set('cache-control', 'public, max-age=3600, must-revalidate');
      }
      // API responses - handled by cache middleware
      else if (path.startsWith('/api/')) {
        // Let the cache middleware handle it
      }
      // Default - no cache
      else {
        res.set('cache-control', 'no-cache, no-store, must-revalidate');
      }
      
      next();
    };
  }

  // CDN optimization headers
  cdnOptimization() {
    return (req: Request, res: Response, next: NextFunction) => {
      // Add CDN cache tags
      res.set('x-cdn-cache-tags', 'api,v1');
      
      // Enable CDN caching for GET requests
      if (req.method === 'GET') {
        res.set('x-cdn-cacheable', 'true');
      }
      
      // Add origin headers for CDN
      res.set('x-origin-server', process.env.HOSTNAME || 'api-server');
      
      next();
    };
  }

  // Clear all caches
  clearAll() {
    return cacheOrchestrator.invalidatePattern('api:*');
  }
}

// Export singleton instance
export const apiCache = ApiCacheMiddleware.getInstance();