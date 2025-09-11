import { Request, Response, NextFunction } from 'express';
import { RateLimiterMemory, RateLimiterRedis } from 'rate-limiter-flexible';
import { securityMonitor } from './utils/securityMonitor';
import crypto from 'crypto';

interface RateLimitConfig {
  points: number;      // Number of requests
  duration: number;    // Per duration in seconds
  blockDuration?: number; // Block duration in seconds
  keyPrefix?: string;
}

class RateLimiterManager {
  private static instance: RateLimiterManager;
  private limiters: Map<string, RateLimiterMemory>;
  private blockedIPs: Map<string, { until: number; violations: number; pattern: string }> = new Map();
  private userLimiters: Map<string, RateLimiterMemory> = new Map();
  private suspiciousPatterns: Map<string, number> = new Map();
  private progressivePenalties: Map<string, number> = new Map();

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
    // Enhanced rate limits with progressive penalties
    this.limiters.set('general', new RateLimiterMemory({
      points: 100,
      duration: 60,
      blockDuration: 60,
      execEvenly: true // Spread requests evenly
    }));

    this.limiters.set('auth', new RateLimiterMemory({
      points: 5,
      duration: 900,
      blockDuration: 1800, // Increased block time
      execEvenly: false
    }));

    this.limiters.set('api', new RateLimiterMemory({
      points: 60,
      duration: 60,
      blockDuration: 120,
      execEvenly: true
    }));

    this.limiters.set('search', new RateLimiterMemory({
      points: 30,
      duration: 60,
      blockDuration: 60,
      execEvenly: true
    }));

    this.limiters.set('expensive', new RateLimiterMemory({
      points: 10,
      duration: 300,
      blockDuration: 600, // Increased for expensive operations
      execEvenly: true
    }));

    this.limiters.set('upload', new RateLimiterMemory({
      points: 5,
      duration: 3600,
      blockDuration: 3600,
      execEvenly: false
    }));

    // Per-endpoint specific limits
    this.limiters.set('product_api', new RateLimiterMemory({
      points: 100,
      duration: 60,
      blockDuration: 120
    }));

    this.limiters.set('ai_api', new RateLimiterMemory({
      points: 20,
      duration: 60,
      blockDuration: 300
    }));

    this.limiters.set('payment_api', new RateLimiterMemory({
      points: 10,
      duration: 60,
      blockDuration: 600
    }));

    this.limiters.set('webhook', new RateLimiterMemory({
      points: 50,
      duration: 60,
      blockDuration: 60
    }));
  }

  private startCleanupJob() {
    // Enhanced cleanup with pattern analysis
    setInterval(() => {
      const now = Date.now();
      
      // Clean up expired blocks
      this.blockedIPs.forEach((data, ip) => {
        if (data.until < now) {
          // Reduce progressive penalty after clean period
          const penalty = this.progressivePenalties.get(ip) || 0;
          if (penalty > 0) {
            this.progressivePenalties.set(ip, Math.max(0, penalty - 1));
          }
          this.blockedIPs.delete(ip);
        }
      });
      
      // Clean up old suspicious patterns
      this.suspiciousPatterns.forEach((timestamp, pattern) => {
        if (timestamp < now - 3600000) { // 1 hour old
          this.suspiciousPatterns.delete(pattern);
        }
      });
      
      // Generate security metrics
      this.reportSecurityMetrics();
    }, 60000); // Every minute
  }

  private reportSecurityMetrics() {
    const metrics = {
      blockedIPs: this.blockedIPs.size,
      suspiciousPatterns: this.suspiciousPatterns.size,
      progressivePenalties: Array.from(this.progressivePenalties.entries())
        .filter(([_, penalty]) => penalty > 3)
        .length
    };
    
    if (metrics.blockedIPs > 100 || metrics.suspiciousPatterns > 50) {
      securityMonitor.logEvent({
        type: 'rate_limit',
        severity: 'high',
        ip: 'system',
        details: { metrics, alert: 'High rate limiting activity' }
      });
    }
  }

  private getClientIdentifier(req: Request): string {
    // Enhanced client identification with fingerprinting
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const userId = (req as any).user?.id;
    const userAgent = req.headers['user-agent'] || '';
    const acceptLanguage = req.headers['accept-language'] || '';
    
    // Create a fingerprint for better tracking
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${userAgent}:${acceptLanguage}`)
      .digest('hex')
      .substring(0, 8);
    
    if (userId) {
      return `user:${userId}:${fingerprint}`;
    }
    
    return `ip:${ip}:${fingerprint}`;
  }

  // Detect abuse patterns
  private detectAbusePattern(req: Request): string | null {
    const path = req.path;
    const method = req.method;
    const ip = req.ip || 'unknown';
    const userAgent = req.headers['user-agent'] || '';
    
    // Check for automated bot patterns
    if (userAgent.match(/bot|crawler|spider|scraper/i)) {
      return 'bot_activity';
    }
    
    // Check for credential stuffing patterns
    if (path.includes('/login') && method === 'POST') {
      const recentAttempts = this.suspiciousPatterns.get(`login:${ip}`) || 0;
      if (recentAttempts > 3) {
        return 'credential_stuffing';
      }
    }
    
    // Check for API scanning
    const scanPattern = `scan:${ip}`;
    const scanCount = this.suspiciousPatterns.get(scanPattern) || 0;
    if (scanCount > 10) {
      return 'api_scanning';
    }
    
    // Check for data harvesting
    if (path.includes('/api/products') || path.includes('/api/search')) {
      const harvestPattern = `harvest:${ip}`;
      const harvestCount = this.suspiciousPatterns.get(harvestPattern) || 0;
      if (harvestCount > 50) {
        return 'data_harvesting';
      }
    }
    
    return null;
  }

  createMiddleware(limiterName: string, customConfig?: Partial<RateLimitConfig>) {
    return async (req: Request, res: Response, next: NextFunction) => {
      const key = this.getClientIdentifier(req);
      const ip = req.ip || req.connection.remoteAddress || 'unknown';
      
      // Check if IP is permanently blocked
      const blockData = this.blockedIPs.get(ip);
      if (blockData && blockData.until > Date.now()) {
        securityMonitor.logEvent({
          type: 'rate_limit',
          severity: 'high',
          ip,
          endpoint: req.path,
          method: req.method,
          details: { 
            blocked: true, 
            pattern: blockData.pattern,
            violations: blockData.violations 
          }
        });
        
        res.status(429).json({
          message: "Access temporarily restricted due to suspicious activity.",
          retryAfter: Math.ceil((blockData.until - Date.now()) / 1000)
        });
        return;
      }
      
      // Detect abuse patterns
      const abusePattern = this.detectAbusePattern(req);
      if (abusePattern) {
        this.trackSuspiciousPattern(req, abusePattern);
        
        // Apply stricter limits for suspicious activity
        const penalty = this.progressivePenalties.get(ip) || 0;
        if (penalty > 5) {
          this.blockedIPs.set(ip, {
            until: Date.now() + (penalty * 600000), // Progressive blocking
            violations: penalty,
            pattern: abusePattern
          });
          
          securityMonitor.logEvent({
            type: 'suspicious_activity',
            severity: 'critical',
            ip,
            endpoint: req.path,
            method: req.method,
            details: { pattern: abusePattern, penalty }
          });
          
          return res.status(403).json({
            message: "Suspicious activity detected. Access denied."
          });
        }
      }
      
      // Get appropriate limiter based on endpoint
      const limiter = this.getEndpointLimiter(req.path, limiterName);
      if (!limiter) {
        return next();
      }
      
      // Apply progressive penalties
      const penalty = this.progressivePenalties.get(ip) || 0;
      const adjustedPoints = Math.max(1, limiter.points - (penalty * 10));
      
      try {
        // Use adjusted points for suspicious users
        if (penalty > 0) {
          await limiter.consume(key, penalty + 1);
        } else {
          await limiter.consume(key);
        }
        
        // Add comprehensive rate limit headers
        const rateLimitInfo = await limiter.get(key);
        if (rateLimitInfo) {
          res.setHeader('X-RateLimit-Limit', adjustedPoints.toString());
          res.setHeader('X-RateLimit-Remaining', Math.max(0, rateLimitInfo.remainingPoints - penalty).toString());
          res.setHeader('X-RateLimit-Reset', new Date(Date.now() + rateLimitInfo.msBeforeNext).toISOString());
          res.setHeader('X-RateLimit-Policy', limiterName);
          
          // Warn when approaching limit
          if (rateLimitInfo.remainingPoints < adjustedPoints * 0.2) {
            res.setHeader('X-RateLimit-Warning', 'Approaching rate limit');
          }
        }
        
        next();
      } catch (rejRes: any) {
        // Track violations
        this.trackViolation(ip, req.path);
        
        // Progressive penalties
        const currentPenalty = this.progressivePenalties.get(ip) || 0;
        this.progressivePenalties.set(ip, currentPenalty + 1);
        
        // Log rate limit event
        securityMonitor.logEvent({
          type: 'rate_limit',
          severity: 'medium',
          ip,
          endpoint: req.path,
          method: req.method,
          details: { 
            limiter: limiterName,
            penalty: currentPenalty + 1,
            msBeforeNext: rejRes.msBeforeNext 
          }
        });
        
        // Intelligent cooldown based on violations
        const cooldown = this.calculateCooldown(currentPenalty + 1);
        
        res.status(429).json({
          message: this.getRateLimitMessage(currentPenalty + 1),
          retryAfter: Math.round(cooldown / 1000),
          policy: limiterName
        });
      }
    };
  }

  // Get endpoint-specific limiter
  private getEndpointLimiter(path: string, defaultLimiter: string): RateLimiterMemory | undefined {
    // Map endpoints to specific limiters
    if (path.startsWith('/api/products')) return this.limiters.get('product_api');
    if (path.startsWith('/api/ai')) return this.limiters.get('ai_api');
    if (path.startsWith('/api/payment')) return this.limiters.get('payment_api');
    if (path.startsWith('/webhook')) return this.limiters.get('webhook');
    if (path.includes('/search')) return this.limiters.get('search');
    if (path.includes('/upload')) return this.limiters.get('upload');
    if (path.includes('/login') || path.includes('/auth')) return this.limiters.get('auth');
    
    return this.limiters.get(defaultLimiter);
  }

  // Track suspicious patterns
  private trackSuspiciousPattern(req: Request, pattern: string) {
    const ip = req.ip || 'unknown';
    const key = `${pattern}:${ip}`;
    const now = Date.now();
    
    this.suspiciousPatterns.set(key, now);
    
    // Track specific pattern counts
    const countKey = `count:${key}`;
    const count = (this.suspiciousPatterns.get(countKey) || 0) + 1;
    this.suspiciousPatterns.set(countKey, count);
  }

  // Track violations
  private trackViolation(ip: string, endpoint: string) {
    const key = `violation:${ip}:${endpoint}`;
    const count = (this.suspiciousPatterns.get(key) || 0) + 1;
    this.suspiciousPatterns.set(key, count);
    
    // Auto-block after too many violations
    if (count > 20) {
      const penalty = this.progressivePenalties.get(ip) || 0;
      this.blockedIPs.set(ip, {
        until: Date.now() + ((penalty + 1) * 3600000), // Progressive hours
        violations: count,
        pattern: 'excessive_violations'
      });
    }
  }

  // Calculate intelligent cooldown
  private calculateCooldown(penaltyLevel: number): number {
    // Progressive cooldown: 1min, 5min, 15min, 1hr, 6hr, 24hr
    const cooldowns = [60000, 300000, 900000, 3600000, 21600000, 86400000];
    const index = Math.min(penaltyLevel - 1, cooldowns.length - 1);
    return cooldowns[Math.max(0, index)];
  }

  // Get appropriate rate limit message
  private getRateLimitMessage(penaltyLevel: number): string {
    if (penaltyLevel === 1) {
      return "Rate limit exceeded. Please slow down your requests.";
    } else if (penaltyLevel <= 3) {
      return "Multiple rate limit violations detected. Please wait before retrying.";
    } else if (penaltyLevel <= 5) {
      return "Excessive requests detected. Your access has been temporarily restricted.";
    } else {
      return "Suspicious activity detected. Access has been blocked. Please contact support if you believe this is an error.";
    }
  }

  private async getViolationCount(key: string): Promise<number> {
    // Enhanced violation tracking
    const violationKey = `violations:${key}`;
    return this.suspiciousPatterns.get(violationKey) || 0;
  }

  // Enhanced adaptive rate limiting
  async adaptiveLimit(req: Request): Promise<boolean> {
    const memUsage = process.memoryUsage();
    const heapUsedPercent = (memUsage.heapUsed / memUsage.heapTotal) * 100;
    
    // Dynamic adjustment based on server load
    let adjustmentFactor = 1.0;
    
    if (heapUsedPercent > 90) {
      adjustmentFactor = 0.3; // Severe reduction
    } else if (heapUsedPercent > 80) {
      adjustmentFactor = 0.5; // Moderate reduction
    } else if (heapUsedPercent > 70) {
      adjustmentFactor = 0.7; // Light reduction
    }
    
    // Apply adjustments if needed
    if (adjustmentFactor < 1.0) {
      this.limiters.forEach((limiter, name) => {
        const originalPoints = this.getOriginalPoints(name);
        limiter.points = Math.floor(originalPoints * adjustmentFactor);
      });
      
      // Log load-based adjustment
      securityMonitor.logEvent({
        type: 'rate_limit',
        severity: 'medium',
        ip: 'system',
        details: { 
          action: 'adaptive_adjustment',
          heapUsedPercent,
          adjustmentFactor 
        }
      });
      
      return true;
    }
    
    return false;
  }

  private getOriginalPoints(limiterName: string): number {
    // Store original points for restoration
    const originalPoints: Record<string, number> = {
      'general': 100,
      'auth': 5,
      'api': 60,
      'search': 30,
      'expensive': 10,
      'upload': 5,
      'product_api': 100,
      'ai_api': 20,
      'payment_api': 10,
      'webhook': 50
    };
    
    return originalPoints[limiterName] || 100;
  }

  getStats() {
    const stats: any = {
      blockedIPs: this.blockedIPs.size,
      suspiciousPatterns: this.suspiciousPatterns.size,
      progressivePenalties: this.progressivePenalties.size,
      limiters: {},
      topViolators: [],
      abusePatterns: {}
    };

    // Limiter stats
    this.limiters.forEach((limiter, name) => {
      stats.limiters[name] = {
        points: limiter.points,
        duration: limiter.duration,
        blockDuration: limiter.blockDuration
      };
    });

    // Top violators
    const violators: Array<[string, number]> = [];
    this.progressivePenalties.forEach((penalty, ip) => {
      if (penalty > 3) {
        violators.push([ip, penalty]);
      }
    });
    stats.topViolators = violators
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([ip, penalty]) => ({ ip, penalty }));

    // Abuse pattern counts
    const patterns = ['bot_activity', 'credential_stuffing', 'api_scanning', 'data_harvesting'];
    patterns.forEach(pattern => {
      let count = 0;
      this.suspiciousPatterns.forEach((_, key) => {
        if (key.startsWith(`count:${pattern}:`)) {
          count++;
        }
      });
      stats.abusePatterns[pattern] = count;
    });

    return stats;
  }

  // Create user-specific rate limiter
  createUserLimiter(userId: string, config: RateLimitConfig): RateLimiterMemory {
    const key = `user:${userId}`;
    if (!this.userLimiters.has(key)) {
      this.userLimiters.set(key, new RateLimiterMemory(config));
    }
    return this.userLimiters.get(key)!;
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