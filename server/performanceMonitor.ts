import { Request, Response, NextFunction } from 'express';
import { EventEmitter } from 'events';

interface PerformanceMetric {
  endpoint: string;
  method: string;
  responseTime: number;
  statusCode: number;
  timestamp: Date;
  memoryUsage: NodeJS.MemoryUsage;
  cpuUsage: NodeJS.CpuUsage;
}

interface EndpointStats {
  count: number;
  totalTime: number;
  avgTime: number;
  minTime: number;
  maxTime: number;
  errorCount: number;
  successRate: number;
  p95: number;
  p99: number;
}

class PerformanceMonitor extends EventEmitter {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetric[] = [];
  private endpointStats: Map<string, EndpointStats> = new Map();
  private slowRequestThreshold: number = 3000; // 3 seconds
  private criticalEndpoints: Set<string> = new Set();
  private startTime: Date;

  private constructor() {
    super();
    this.startTime = new Date();
    this.initializeCriticalEndpoints();
    this.startAnalytics();
  }

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  private initializeCriticalEndpoints() {
    // Mark critical endpoints for special monitoring
    this.criticalEndpoints.add('/api/auth/user');
    this.criticalEndpoints.add('/api/products');
    this.criticalEndpoints.add('/api/checkout');
    this.criticalEndpoints.add('/api/search');
  }

  private startAnalytics() {
    // Analyze metrics every minute
    setInterval(() => {
      this.analyzeMetrics();
      this.cleanOldMetrics();
    }, 60000);

    // Generate detailed report every hour
    setInterval(() => {
      this.generateReport();
    }, 3600000);
  }

  middleware() {
    return (req: Request, res: Response, next: NextFunction) => {
      const startTime = process.hrtime.bigint();
      const startCpu = process.cpuUsage();
      const startMemory = process.memoryUsage();

      // Store original end function
      const originalEnd = res.end;
      
      // Override end function
      res.end = function(...args: any[]) {
        const endTime = process.hrtime.bigint();
        const responseTime = Number(endTime - startTime) / 1000000; // Convert to milliseconds
        const endCpu = process.cpuUsage(startCpu);
        const endMemory = process.memoryUsage();

        // Record metric
        const metric: PerformanceMetric = {
          endpoint: req.path,
          method: req.method,
          responseTime,
          statusCode: res.statusCode,
          timestamp: new Date(),
          memoryUsage: endMemory,
          cpuUsage: endCpu
        };

        // Store metric
        PerformanceMonitor.getInstance().recordMetric(metric);

        // Check for slow requests
        if (responseTime > PerformanceMonitor.getInstance().slowRequestThreshold) {
          PerformanceMonitor.getInstance().emit('slowRequest', {
            ...metric,
            userAgent: req.headers['user-agent'],
            ip: req.ip
          });
        }

        // Call original end
        return originalEnd.apply(res, args);
      };

      next();
    };
  }

  private recordMetric(metric: PerformanceMetric) {
    this.metrics.push(metric);
    this.updateEndpointStats(metric);

    // Check if critical endpoint is slow
    if (this.criticalEndpoints.has(metric.endpoint) && metric.responseTime > 1000) {
      this.emit('criticalSlowdown', metric);
    }

    // Limit metrics array size
    if (this.metrics.length > 10000) {
      this.metrics = this.metrics.slice(-5000);
    }
  }

  private updateEndpointStats(metric: PerformanceMetric) {
    const key = `${metric.method} ${metric.endpoint}`;
    const existing = this.endpointStats.get(key) || {
      count: 0,
      totalTime: 0,
      avgTime: 0,
      minTime: Infinity,
      maxTime: 0,
      errorCount: 0,
      successRate: 100,
      p95: 0,
      p99: 0
    };

    existing.count++;
    existing.totalTime += metric.responseTime;
    existing.avgTime = existing.totalTime / existing.count;
    existing.minTime = Math.min(existing.minTime, metric.responseTime);
    existing.maxTime = Math.max(existing.maxTime, metric.responseTime);
    
    if (metric.statusCode >= 400) {
      existing.errorCount++;
    }
    
    existing.successRate = ((existing.count - existing.errorCount) / existing.count) * 100;

    this.endpointStats.set(key, existing);
  }

  private analyzeMetrics() {
    // Calculate percentiles for each endpoint
    this.endpointStats.forEach((stats, endpoint) => {
      const endpointMetrics = this.metrics
        .filter(m => `${m.method} ${m.endpoint}` === endpoint)
        .map(m => m.responseTime)
        .sort((a, b) => a - b);

      if (endpointMetrics.length > 0) {
        const p95Index = Math.floor(endpointMetrics.length * 0.95);
        const p99Index = Math.floor(endpointMetrics.length * 0.99);
        
        stats.p95 = endpointMetrics[p95Index] || 0;
        stats.p99 = endpointMetrics[p99Index] || 0;
      }
    });
  }

  private cleanOldMetrics() {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    this.metrics = this.metrics.filter(m => m.timestamp > oneDayAgo);
  }

  private generateReport() {
    const report = {
      uptime: this.getUptime(),
      totalRequests: this.metrics.length,
      avgResponseTime: this.getAverageResponseTime(),
      errorRate: this.getErrorRate(),
      memoryUsage: process.memoryUsage(),
      topSlowEndpoints: this.getTopSlowEndpoints(),
      criticalEndpointHealth: this.getCriticalEndpointHealth()
    };

    this.emit('report', report);
    
    // Log if error rate is high
    if (report.errorRate > 5) {
      console.error('High error rate detected:', report.errorRate + '%');
    }
  }

  private getUptime(): string {
    const uptimeMs = Date.now() - this.startTime.getTime();
    const hours = Math.floor(uptimeMs / 3600000);
    const minutes = Math.floor((uptimeMs % 3600000) / 60000);
    return `${hours}h ${minutes}m`;
  }

  private getAverageResponseTime(): number {
    if (this.metrics.length === 0) return 0;
    const total = this.metrics.reduce((sum, m) => sum + m.responseTime, 0);
    return total / this.metrics.length;
  }

  private getErrorRate(): number {
    if (this.metrics.length === 0) return 0;
    const errors = this.metrics.filter(m => m.statusCode >= 400).length;
    return (errors / this.metrics.length) * 100;
  }

  private getTopSlowEndpoints(): Array<{ endpoint: string; avgTime: number }> {
    const endpoints = Array.from(this.endpointStats.entries())
      .map(([endpoint, stats]) => ({
        endpoint,
        avgTime: stats.avgTime
      }))
      .sort((a, b) => b.avgTime - a.avgTime)
      .slice(0, 5);
    
    return endpoints;
  }

  private getCriticalEndpointHealth(): Record<string, string> {
    const health: Record<string, string> = {};
    
    this.criticalEndpoints.forEach(endpoint => {
      const stats = Array.from(this.endpointStats.entries())
        .find(([key]) => key.includes(endpoint));
      
      if (stats) {
        const [, data] = stats;
        if (data.avgTime < 500) {
          health[endpoint] = 'healthy';
        } else if (data.avgTime < 1000) {
          health[endpoint] = 'degraded';
        } else {
          health[endpoint] = 'critical';
        }
      } else {
        health[endpoint] = 'unknown';
      }
    });
    
    return health;
  }

  getStats() {
    return {
      uptime: this.getUptime(),
      totalRequests: this.metrics.length,
      avgResponseTime: this.getAverageResponseTime().toFixed(2) + 'ms',
      errorRate: this.getErrorRate().toFixed(2) + '%',
      endpointStats: Object.fromEntries(
        Array.from(this.endpointStats.entries()).slice(0, 10)
      ),
      memoryUsage: {
        rss: (process.memoryUsage().rss / 1024 / 1024).toFixed(2) + ' MB',
        heapUsed: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2) + ' MB'
      }
    };
  }

  // Alert system for critical issues
  checkHealth(): { healthy: boolean; issues: string[] } {
    const issues: string[] = [];
    
    // Check memory usage
    const memUsage = process.memoryUsage();
    if (memUsage.heapUsed > 500 * 1024 * 1024) {
      issues.push('High memory usage detected');
    }
    
    // Check error rate
    if (this.getErrorRate() > 10) {
      issues.push('High error rate');
    }
    
    // Check response times
    if (this.getAverageResponseTime() > 2000) {
      issues.push('Slow average response time');
    }
    
    return {
      healthy: issues.length === 0,
      issues
    };
  }
}

export const performanceMonitor = PerformanceMonitor.getInstance();