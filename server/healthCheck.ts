import { Request, Response } from 'express';
import { pool } from './db';
import { performanceMonitor } from './performanceMonitor';
import { cacheManager } from './cache.advanced';
import { rateLimiter } from './rateLimiter';
import { gracefulDegradation } from './resilience';

export class HealthCheckService {
  private static instance: HealthCheckService;
  
  static getInstance(): HealthCheckService {
    if (!HealthCheckService.instance) {
      HealthCheckService.instance = new HealthCheckService();
    }
    return HealthCheckService.instance;
  }

  // Basic health check
  async basicHealth(req: Request, res: Response) {
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  }

  // Detailed health check
  async detailedHealth(req: Request, res: Response) {
    const healthChecks = await Promise.allSettled([
      this.checkDatabase(),
      this.checkMemory(),
      this.checkPerformance(),
      this.checkCache(),
      this.checkRateLimiter()
    ]);

    const [database, memory, performance, cache, rateLimitStatus] = healthChecks;

    const overallHealthy = healthChecks.every(check => 
      check.status === 'fulfilled' && check.value.healthy
    );

    const status = overallHealthy ? 200 : 503;

    res.status(status).json({
      status: overallHealthy ? 'healthy' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      checks: {
        database: database.status === 'fulfilled' ? database.value : { healthy: false, error: 'Check failed' },
        memory: memory.status === 'fulfilled' ? memory.value : { healthy: false, error: 'Check failed' },
        performance: performance.status === 'fulfilled' ? performance.value : { healthy: false, error: 'Check failed' },
        cache: cache.status === 'fulfilled' ? cache.value : { healthy: false, error: 'Check failed' },
        rateLimit: rateLimitStatus.status === 'fulfilled' ? rateLimitStatus.value : { healthy: false, error: 'Check failed' }
      },
      degradedFeatures: gracefulDegradation.getStatus().degradedFeatures
    });
  }

  // Database health check
  private async checkDatabase(): Promise<{ healthy: boolean; responseTime?: number; error?: string }> {
    try {
      const start = Date.now();
      const result = await pool.query('SELECT 1');
      const responseTime = Date.now() - start;

      return {
        healthy: true,
        responseTime,
        connections: {
          total: pool.totalCount,
          idle: pool.idleCount,
          waiting: pool.waitingCount
        }
      };
    } catch (error: any) {
      return {
        healthy: false,
        error: 'Database connection failed'
      };
    }
  }

  // Memory health check
  private async checkMemory(): Promise<{ healthy: boolean; usage: any }> {
    const memUsage = process.memoryUsage();
    const maxHeap = 1024 * 1024 * 1024; // 1GB threshold

    return {
      healthy: memUsage.heapUsed < maxHeap,
      usage: {
        rss: `${(memUsage.rss / 1024 / 1024).toFixed(2)} MB`,
        heapTotal: `${(memUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
        heapUsed: `${(memUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
        external: `${(memUsage.external / 1024 / 1024).toFixed(2)} MB`
      }
    };
  }

  // Performance health check
  private async checkPerformance(): Promise<{ healthy: boolean; stats: any }> {
    const health = performanceMonitor.checkHealth();
    const stats = performanceMonitor.getStats();

    return {
      healthy: health.healthy,
      issues: health.issues,
      stats: {
        avgResponseTime: stats.avgResponseTime,
        errorRate: stats.errorRate,
        totalRequests: stats.totalRequests
      }
    };
  }

  // Cache health check
  private async checkCache(): Promise<{ healthy: boolean; stats: any }> {
    try {
      const stats = cacheManager.getStats();
      
      return {
        healthy: true,
        stats: {
          memoryUsage: stats.memoryUsage,
          caches: Object.keys(stats.caches).reduce((acc, key) => {
            acc[key] = {
              keys: stats.caches[key].keys,
              hitRate: stats.caches[key].hitRate
            };
            return acc;
          }, {} as any)
        }
      };
    } catch (error) {
      return {
        healthy: false,
        error: 'Cache system error'
      };
    }
  }

  // Rate limiter health check
  private async checkRateLimiter(): Promise<{ healthy: boolean; stats: any }> {
    try {
      const stats = rateLimiter.getStats();
      
      return {
        healthy: true,
        stats: {
          blockedIPs: stats.blockedIPs,
          limiters: Object.keys(stats.limiters).length
        }
      };
    } catch (error) {
      return {
        healthy: false,
        error: 'Rate limiter error'
      };
    }
  }

  // Readiness check for load balancers
  async readiness(req: Request, res: Response) {
    try {
      // Quick database check
      await pool.query('SELECT 1');
      
      res.status(200).json({
        ready: true,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(503).json({
        ready: false,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Liveness check for container orchestration
  async liveness(req: Request, res: Response) {
    const memUsage = process.memoryUsage();
    const maxHeap = 1024 * 1024 * 1024; // 1GB threshold

    if (memUsage.heapUsed > maxHeap) {
      res.status(503).json({
        alive: false,
        reason: 'Memory threshold exceeded'
      });
      return;
    }

    res.status(200).json({
      alive: true,
      timestamp: new Date().toISOString()
    });
  }

  // Metrics endpoint for monitoring
  async metrics(req: Request, res: Response) {
    const stats = {
      performance: performanceMonitor.getStats(),
      cache: cacheManager.getStats(),
      rateLimit: rateLimiter.getStats(),
      degradation: gracefulDegradation.getStatus(),
      memory: process.memoryUsage(),
      cpu: process.cpuUsage(),
      timestamp: new Date().toISOString()
    };

    res.json(stats);
  }
}

export const healthCheckService = HealthCheckService.getInstance();