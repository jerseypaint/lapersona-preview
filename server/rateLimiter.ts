import { Request, Response, NextFunction } from 'express';
import { RateLimiterMemory, RateLimiterRedis } from 'rate-limiter-flexible';

interface RateLimitConfig {
  points: number;      // Number of requests
  duration: number;    // Per duration in seconds
  blockDuration?: number; // Block duration in seconds
  keyPrefix?: string;
}

class RateLimiterManager {
  private static instance: RateLimiterManager;
  private limiters: Map<string, RateLimiterMemory>;
  private blockedIPs: Map<string, number> = new Map();

  private constructor() {
    this.limiters = new Map();
    this.initializeLimiters();
    this.startCleanupJob();
  }

  static getInstance(): RateLimiterManager {
    if (!RateLimiterManager.instance) {
      RateLimiterManager.instance = new RateLimiterManager();
    }
    return RateLimiterManager.instance;
  }

  private initializeLimiters() {
    // Different rate limits for different endpoints
    this.limiters.set('general', new RateLimiterMemory({
      points: 100,      // 100 requests
      duration: 60,     // per minute
      blockDuration: 60 // block for 1 minute
    }));

    this.limiters.set('auth', new RateLimiterMemory({
      points: 5,        // 5 attempts
      duration: 900,    // per 15 minutes
      blockDuration: 900 // block for 15 minutes
    }));

    this.limiters.set('api', new RateLimiterMemory({
      points: 60,       // 60 requests
      duration: 60,     // per minute
      blockDuration: 120 // block for 2 minutes
    }));

    this.limiters.set('search', new RateLimiterMemory({
      points: 30,       // 30 searches
      duration: 60,     // per minute
      blockDuration: 60 // block for 1 minute
    }));

    this.limiters.set('expensive', new RateLimiterMemory({
      points: 10,       // 10 expensive operations
      duration: 300,    // per 5 minutes
      blockDuration: 300 // block for 5 minutes
    }));

    this.limiters.set('upload', new RateLimiterMemory({
      points: 5,        // 5 uploads
      duration: 3600,   // per hour
      blockDuration: 3600 // block for 1 hour
    }));
  }

  private startCleanupJob() {
    // Clean up blocked IPs every 5 minutes
    setInterval(() => {
      const now = Date.now();
      this.blockedIPs.forEach((blockedUntil, ip) => {
        if (blockedUntil < now) {
          this.blockedIPs.delete(ip);
        }
      });
    }, 300000);
  }

  private getClientIdentifier(req: Request): string {
    // Use IP address and user ID if authenticated
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const userId = (req as any).user?.id;
    return userId ? `${ip}:${userId}` : ip;
  }

  createMiddleware(limiterName: string, customConfig?: Partial<RateLimitConfig>) {
    return async (req: Request, res: Response, next: NextFunction) => {
      const limiter = this.limiters.get(limiterName);
      if (!limiter) {
        return next();
      }

      const key = this.getClientIdentifier(req);
      
      // Check if IP is blocked
      const blockedUntil = this.blockedIPs.get(key);
      if (blockedUntil && blockedUntil > Date.now()) {
        res.status(429).json({
          message: "Too many requests. Please try again later.",
          retryAfter: Math.ceil((blockedUntil - Date.now()) / 1000)
        });
        return;
      }

      try {
        await limiter.consume(key);
        
        // Add rate limit headers
        const rateLimitInfo = await limiter.get(key);
        if (rateLimitInfo) {
          res.setHeader('X-RateLimit-Limit', limiter.points.toString());
          res.setHeader('X-RateLimit-Remaining', rateLimitInfo.remainingPoints.toString());
          res.setHeader('X-RateLimit-Reset', new Date(Date.now() + rateLimitInfo.msBeforeNext).toISOString());
        }
        
        next();
      } catch (rejRes: any) {
        // Block IP if too many violations
        const violations = await this.getViolationCount(key);
        if (violations > 10) {
          this.blockedIPs.set(key, Date.now() + 3600000); // Block for 1 hour
        }

        res.status(429).json({
          message: "Too many requests. Please slow down.",
          retryAfter: Math.round(rejRes.msBeforeNext / 1000) || 60
        });
      }
    };
  }

  private async getViolationCount(key: string): Promise<number> {
    // Track violation counts (simplified version)
    // In production, this would be stored in Redis or database
    return 0;
  }

  // Adaptive rate limiting based on server load
  async adaptiveLimit(req: Request): Promise<boolean> {
    const memUsage = process.memoryUsage();
    const cpuUsage = process.cpuUsage();
    
    // Reduce limits if server is under high load
    if (memUsage.heapUsed > 500 * 1024 * 1024) { // > 500MB
      this.limiters.forEach(limiter => {
        limiter.points = Math.floor(limiter.points * 0.5);
      });
      return true;
    }
    
    return false;
  }

  getStats() {
    const stats: any = {
      blockedIPs: this.blockedIPs.size,
      limiters: {}
    };

    this.limiters.forEach((limiter, name) => {
      stats.limiters[name] = {
        points: limiter.points,
        duration: limiter.duration
      };
    });

    return stats;
  }
}

export const rateLimiter = RateLimiterManager.getInstance();

// Export middleware factories
export const generalRateLimit = rateLimiter.createMiddleware('general');
export const authRateLimit = rateLimiter.createMiddleware('auth');
export const apiRateLimit = rateLimiter.createMiddleware('api');
export const searchRateLimit = rateLimiter.createMiddleware('search');
export const expensiveRateLimit = rateLimiter.createMiddleware('expensive');
export const uploadRateLimit = rateLimiter.createMiddleware('upload');