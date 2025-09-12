import { Request, Response, NextFunction } from 'express';
import { 
  RateLimiterMemory, 
  RateLimiterRedis, 
  RateLimiterAbstract,
  RateLimiterRes,
  IRateLimiterOptions
} from 'rate-limiter-flexible';
import IORedis from 'ioredis';
import { Redis } from '@upstash/redis';
import { cacheService } from './cache';

interface RateLimitConfig {
  points: number;           // Number of requests
  duration: number;         // Per duration in seconds
  blockDuration?: number;   // Block duration in seconds
  keyPrefix?: string;       // Prefix for Redis keys
  execEvenly?: boolean;     // Spread requests evenly
}

interface RateLimiterDefinition {
  name: string;
  config: RateLimitConfig;
}

interface RateLimitMetrics {
  totalRequests: number;
  blockedRequests: number;
  allowedRequests: number;
  uniqueClients: Set<string>;
  violations: Map<string, number>;
  lastReset: Date;
}

class DistributedRateLimiterService {
  private static instance: DistributedRateLimiterService;
  private limiters: Map<string, RateLimiterAbstract> = new Map();
  private fallbackLimiters: Map<string, RateLimiterMemory> = new Map();
  private redisClient: IORedis | null = null;
  private isUpstash: boolean = false;
  private metrics: RateLimitMetrics = {
    totalRequests: 0,
    blockedRequests: 0,
    allowedRequests: 0,
    uniqueClients: new Set(),
    violations: new Map(),
    lastReset: new Date()
  };
  private whitelistedIPs: Set<string> = new Set();
  private blacklistedIPs: Map<string, number> = new Map();

  private readonly limiterDefinitions: RateLimiterDefinition[] = [
    {
      name: 'global',
      config: {
        points: 300,              // 300 requests
        duration: 60,             // per minute
        blockDuration: 60,        // block for 1 minute
        keyPrefix: 'rl:global',
        execEvenly: true          // Smooth rate limiting
      }
    },
    {
      name: 'auth',
      config: {
        points: 60,               // 60 requests
        duration: 60,             // per minute
        blockDuration: 300,       // block for 5 minutes
        keyPrefix: 'rl:auth',
        execEvenly: false
      }
    },
    {
      name: 'write',
      config: {
        points: 30,               // 30 write operations
        duration: 60,             // per minute
        blockDuration: 120,       // block for 2 minutes
        keyPrefix: 'rl:write',
        execEvenly: true
      }
    },
    {
      name: 'media',
      config: {
        points: 1000,             // 1000 requests
        duration: 60,             // per minute
        blockDuration: 30,        // block for 30 seconds
        keyPrefix: 'rl:media',
        execEvenly: false
      }
    },
    {
      name: 'search',
      config: {
        points: 100,              // 100 searches
        duration: 60,             // per minute
        blockDuration: 60,        // block for 1 minute
        keyPrefix: 'rl:search',
        execEvenly: true
      }
    },
    {
      name: 'expensive',
      config: {
        points: 10,               // 10 expensive operations
        duration: 300,            // per 5 minutes
        blockDuration: 600,       // block for 10 minutes
        keyPrefix: 'rl:expensive',
        execEvenly: true
      }
    },
    {
      name: 'upload',
      config: {
        points: 5,                // 5 uploads
        duration: 3600,           // per hour
        blockDuration: 3600,      // block for 1 hour
        keyPrefix: 'rl:upload',
        execEvenly: false
      }
    },
    {
      name: 'api-key',
      config: {
        points: 1000,             // 1000 requests for API key holders
        duration: 60,             // per minute
        blockDuration: 60,        // block for 1 minute
        keyPrefix: 'rl:apikey',
        execEvenly: true
      }
    }
  ];

  private constructor() {
    this.initializeRedisClient();
    this.initializeLimiters();
    this.loadWhitelist();
    this.startCleanupJob();
    this.startMetricsResetJob();
  }

  static getInstance(): DistributedRateLimiterService {
    if (!DistributedRateLimiterService.instance) {
      DistributedRateLimiterService.instance = new DistributedRateLimiterService();
    }
    return DistributedRateLimiterService.instance;
  }

  private initializeRedisClient() {
    try {
      // Try to use existing Redis connection from cache service
      if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
        // For Upstash, we need to create a separate IORedis client for rate limiting
        // as rate-limiter-flexible doesn't support Upstash SDK directly
        console.log('🚀 Initializing Redis rate limiter with Upstash...');
        this.isUpstash = true;
        // Note: Upstash REST API doesn't work directly with rate-limiter-flexible
        // We'll use fallback for Upstash deployments
        this.redisClient = null;
      } else if (process.env.REDIS_URL) {
        console.log('🚀 Initializing Redis rate limiter...');
        this.redisClient = new IORedis(process.env.REDIS_URL, {
          maxRetriesPerRequest: 3,
          retryStrategy: (times: number) => {
            if (times > 3) return null;
            return Math.min(times * 100, 3000);
          },
          enableReadyCheck: true,
          lazyConnect: false
        });

        this.redisClient.on('connect', () => {
          console.log('✅ Redis rate limiter connected');
        });

        this.redisClient.on('error', (err) => {
          console.error('❌ Redis rate limiter error:', err.message);
          // Don't throw - will fallback to memory
        });

        this.redisClient.on('ready', () => {
          console.log('✅ Redis rate limiter ready');
          this.reinitializeLimitersWithRedis();
        });
      } else {
        console.log('⚠️ Redis not configured - using in-memory rate limiting');
      }
    } catch (error) {
      console.error('❌ Failed to initialize Redis for rate limiting:', error);
      this.redisClient = null;
    }
  }

  private initializeLimiters() {
    this.limiterDefinitions.forEach(({ name, config }) => {
      // Always create fallback memory limiter
      const memoryLimiter = new RateLimiterMemory({
        points: config.points,
        duration: config.duration,
        blockDuration: config.blockDuration,
        execEvenly: config.execEvenly
      });
      this.fallbackLimiters.set(name, memoryLimiter);

      // Try to create Redis limiter if available
      if (this.redisClient && this.redisClient.status === 'ready') {
        try {
          const redisLimiter = new RateLimiterRedis({
            storeClient: this.redisClient,
            points: config.points,
            duration: config.duration,
            blockDuration: config.blockDuration,
            keyPrefix: config.keyPrefix,
            execEvenly: config.execEvenly
          });
          this.limiters.set(name, redisLimiter);
          console.log(`✅ Redis limiter initialized for ${name}`);
        } catch (error) {
          console.error(`❌ Failed to create Redis limiter for ${name}:`, error);
          this.limiters.set(name, memoryLimiter);
        }
      } else {
        this.limiters.set(name, memoryLimiter);
      }
    });
  }

  private reinitializeLimitersWithRedis() {
    if (!this.redisClient || this.redisClient.status !== 'ready') return;

    this.limiterDefinitions.forEach(({ name, config }) => {
      try {
        const redisLimiter = new RateLimiterRedis({
          storeClient: this.redisClient!,
          points: config.points,
          duration: config.duration,
          blockDuration: config.blockDuration,
          keyPrefix: config.keyPrefix,
          execEvenly: config.execEvenly
        });
        this.limiters.set(name, redisLimiter);
        console.log(`✅ Upgraded ${name} limiter to Redis`);
      } catch (error) {
        console.error(`❌ Failed to upgrade ${name} limiter to Redis:`, error);
      }
    });
  }

  private loadWhitelist() {
    // Load whitelisted IPs from environment or config
    const whitelist = process.env.WHITELISTED_IPS?.split(',') || [];
    whitelist.forEach(ip => this.whitelistedIPs.add(ip.trim()));

    // Add localhost and internal IPs
    this.whitelistedIPs.add('127.0.0.1');
    this.whitelistedIPs.add('::1');
    this.whitelistedIPs.add('localhost');
  }

  private startCleanupJob() {
    // Clean up blacklisted IPs every 5 minutes
    setInterval(() => {
      const now = Date.now();
      this.blacklistedIPs.forEach((expiry, ip) => {
        if (expiry < now) {
          this.blacklistedIPs.delete(ip);
          console.log(`🔓 Removed ${ip} from blacklist`);
        }
      });
    }, 300000); // 5 minutes
  }

  private startMetricsResetJob() {
    // Reset metrics every hour
    setInterval(() => {
      const oldMetrics = { ...this.metrics };
      this.metrics = {
        totalRequests: 0,
        blockedRequests: 0,
        allowedRequests: 0,
        uniqueClients: new Set(),
        violations: new Map(),
        lastReset: new Date()
      };
      console.log('📊 Rate limit metrics reset:', oldMetrics);
    }, 3600000); // 1 hour
  }

  private getClientIdentifier(req: Request): string {
    // Build composite key for better rate limiting
    const ip = this.getClientIP(req);
    const userId = (req as any).user?.id;
    const apiKey = req.headers['x-api-key'];
    
    // Priority: API Key > User ID > IP
    if (apiKey) {
      return `apikey:${apiKey}`;
    } else if (userId) {
      return `user:${userId}:${ip}`;
    } else {
      return `ip:${ip}`;
    }
  }

  private getClientIP(req: Request): string {
    // Get real IP behind proxies
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
      const ips = (forwarded as string).split(',');
      return ips[0].trim();
    }
    return req.ip || req.socket.remoteAddress || 'unknown';
  }

  private async trackViolation(key: string) {
    const violations = this.metrics.violations.get(key) || 0;
    this.metrics.violations.set(key, violations + 1);

    // Auto-blacklist after too many violations
    if (violations >= 10) {
      const ip = key.split(':').pop();
      if (ip) {
        const blacklistDuration = Math.min(violations * 600000, 86400000); // Max 24 hours
        this.blacklistedIPs.set(ip, Date.now() + blacklistDuration);
        console.warn(`🚫 Auto-blacklisted ${ip} for ${blacklistDuration / 1000}s due to ${violations} violations`);
      }
    }
  }

  createMiddleware(limiterName: string, options?: {
    skipWhitelisted?: boolean;
    skipHealthCheck?: boolean;
    customKeyGenerator?: (req: Request) => string;
  }) {
    return async (req: Request, res: Response, next: NextFunction) => {
      // Track metrics
      this.metrics.totalRequests++;
      
      // Skip health check endpoints
      if (options?.skipHealthCheck && (
        req.path === '/health' || 
        req.path === '/api/health' ||
        req.path === '/api/status' ||
        req.path === '/metrics'
      )) {
        return next();
      }

      const clientIP = this.getClientIP(req);
      const clientKey = options?.customKeyGenerator 
        ? options.customKeyGenerator(req) 
        : this.getClientIdentifier(req);
      
      this.metrics.uniqueClients.add(clientKey);

      // Check if IP is whitelisted
      if (!options?.skipWhitelisted && this.whitelistedIPs.has(clientIP)) {
        this.metrics.allowedRequests++;
        return next();
      }

      // Check if IP is blacklisted
      const blacklistedUntil = this.blacklistedIPs.get(clientIP);
      if (blacklistedUntil && blacklistedUntil > Date.now()) {
        this.metrics.blockedRequests++;
        const retryAfter = Math.ceil((blacklistedUntil - Date.now()) / 1000);
        res.status(429).json({
          error: 'Too Many Requests',
          message: 'Your IP has been temporarily blacklisted due to excessive violations',
          retryAfter,
          blacklistedUntil: new Date(blacklistedUntil).toISOString()
        });
        return;
      }

      // Get appropriate limiter
      const limiter = this.limiters.get(limiterName);
      const fallback = this.fallbackLimiters.get(limiterName);
      
      if (!limiter && !fallback) {
        console.error(`❌ No rate limiter found for ${limiterName}`);
        return next();
      }

      try {
        // Try primary limiter first, then fallback
        const activeLimiter = limiter || fallback!;
        const rateLimitRes = await activeLimiter.consume(clientKey);
        
        // Add rate limit headers
        res.setHeader('X-RateLimit-Limit', activeLimiter.points.toString());
        res.setHeader('X-RateLimit-Remaining', rateLimitRes.remainingPoints.toString());
        res.setHeader('X-RateLimit-Reset', new Date(Date.now() + rateLimitRes.msBeforeNext).toISOString());
        res.setHeader('X-RateLimit-Policy', limiterName);
        
        this.metrics.allowedRequests++;
        next();
      } catch (rejRes: any) {
        this.metrics.blockedRequests++;
        await this.trackViolation(clientKey);

        // Calculate exponential backoff
        const violations = this.metrics.violations.get(clientKey) || 1;
        const baseRetry = Math.round(rejRes.msBeforeNext / 1000) || 60;
        const retryAfter = Math.min(baseRetry * Math.pow(2, Math.min(violations - 1, 5)), 3600);

        // Set headers even for blocked requests
        if (rejRes instanceof RateLimiterRes) {
          res.setHeader('X-RateLimit-Limit', rejRes.points?.toString() || '0');
          res.setHeader('X-RateLimit-Remaining', rejRes.remainingPoints?.toString() || '0');
          res.setHeader('X-RateLimit-Reset', new Date(Date.now() + rejRes.msBeforeNext).toISOString());
        }
        res.setHeader('Retry-After', retryAfter.toString());
        res.setHeader('X-RateLimit-Policy', limiterName);

        res.status(429).json({
          error: 'Too Many Requests',
          message: `Rate limit exceeded for ${limiterName} policy. Please slow down.`,
          retryAfter,
          policy: limiterName,
          violations: violations
        });
      }
    };
  }

  // Dynamic rate limiting based on endpoint
  createDynamicMiddleware() {
    return async (req: Request, res: Response, next: NextFunction) => {
      let limiterName = 'global';

      // Determine limiter based on endpoint and method
      if (req.path.startsWith('/api/auth') || req.path.startsWith('/auth')) {
        limiterName = 'auth';
      } else if (req.path.startsWith('/api/media') || req.path.startsWith('/media')) {
        limiterName = 'media';
      } else if (req.path.startsWith('/api/search') || req.path.includes('search')) {
        limiterName = 'search';
      } else if (req.path.startsWith('/api/upload')) {
        limiterName = 'upload';
      } else if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        limiterName = 'write';
      } else if (req.headers['x-api-key']) {
        limiterName = 'api-key';
      }

      const middleware = this.createMiddleware(limiterName, {
        skipHealthCheck: true,
        skipWhitelisted: false
      });

      return middleware(req, res, next);
    };
  }

  // Get rate limit status for a client
  async getStatus(identifier: string, limiterName: string = 'global'): Promise<any> {
    const limiter = this.limiters.get(limiterName) || this.fallbackLimiters.get(limiterName);
    if (!limiter) {
      return null;
    }

    try {
      const res = await limiter.get(identifier);
      if (!res) {
        return {
          identifier,
          limiter: limiterName,
          points: limiter.points,
          remaining: limiter.points,
          resetTime: null,
          blocked: false
        };
      }

      return {
        identifier,
        limiter: limiterName,
        points: limiter.points,
        consumed: res.consumedPoints,
        remaining: res.remainingPoints,
        resetTime: new Date(Date.now() + res.msBeforeNext),
        blocked: res.remainingPoints <= 0
      };
    } catch (error) {
      console.error('Error getting rate limit status:', error);
      return null;
    }
  }

  // Reset rate limit for a specific client
  async reset(identifier: string, limiterName?: string): Promise<boolean> {
    try {
      if (limiterName) {
        const limiter = this.limiters.get(limiterName);
        if (limiter) {
          await limiter.delete(identifier);
          return true;
        }
      } else {
        // Reset all limiters for this identifier
        await Promise.all(
          Array.from(this.limiters.values()).map(limiter => 
            limiter.delete(identifier).catch(() => {})
          )
        );
        return true;
      }
    } catch (error) {
      console.error('Error resetting rate limit:', error);
    }
    return false;
  }

  // Add IP to whitelist
  addToWhitelist(ip: string) {
    this.whitelistedIPs.add(ip);
    console.log(`✅ Added ${ip} to whitelist`);
  }

  // Remove IP from whitelist
  removeFromWhitelist(ip: string) {
    this.whitelistedIPs.delete(ip);
    console.log(`❌ Removed ${ip} from whitelist`);
  }

  // Manually blacklist an IP
  blacklistIP(ip: string, durationMs: number = 3600000) {
    this.blacklistedIPs.set(ip, Date.now() + durationMs);
    console.log(`🚫 Manually blacklisted ${ip} for ${durationMs / 1000}s`);
  }

  // Get current metrics
  getMetrics() {
    return {
      ...this.metrics,
      uniqueClientsCount: this.metrics.uniqueClients.size,
      violationsCount: this.metrics.violations.size,
      topViolators: Array.from(this.metrics.violations.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([key, count]) => ({ key, count })),
      blacklistedIPs: this.blacklistedIPs.size,
      whitelistedIPs: this.whitelistedIPs.size,
      redisConnected: this.redisClient?.status === 'ready',
      limiters: Array.from(this.limiters.keys()),
      successRate: this.metrics.totalRequests > 0 
        ? ((this.metrics.allowedRequests / this.metrics.totalRequests) * 100).toFixed(2) + '%'
        : '0%'
    };
  }

  // Health check
  isHealthy(): boolean {
    // Service is healthy if we have at least memory limiters
    return this.fallbackLimiters.size > 0;
  }

  // Close connections
  async close() {
    if (this.redisClient) {
      await this.redisClient.quit();
    }
  }
}

// Export singleton instance
export const distributedRateLimiter = DistributedRateLimiterService.getInstance();

// Export middleware factories for common use cases
export const globalRateLimit = distributedRateLimiter.createMiddleware('global', { skipHealthCheck: true });
export const authRateLimit = distributedRateLimiter.createMiddleware('auth');
export const writeRateLimit = distributedRateLimiter.createMiddleware('write');
export const searchRateLimit = distributedRateLimiter.createMiddleware('search');
export const mediaRateLimit = distributedRateLimiter.createMiddleware('media', { skipHealthCheck: true });
export const expensiveRateLimit = distributedRateLimiter.createMiddleware('expensive');
export const uploadRateLimit = distributedRateLimiter.createMiddleware('upload');
export const dynamicRateLimit = distributedRateLimiter.createDynamicMiddleware();