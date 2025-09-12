import { Request, Response } from 'express';
import { pool, getPoolStats } from '../db';
import { performanceMonitor } from '../performanceMonitor';
import { cacheService } from './cache';
import { dbCircuitBreaker, getDatabaseMetrics, getCacheStats, getQueryStats } from '../databaseOptimizations';
import { enterpriseCache } from '../enterpriseCaching';
import { healthMonitor } from '../dbHealthCheck';
import * as Sentry from "@sentry/node";
import os from 'os';
import { EventEmitter } from 'events';

interface ComponentHealth {
  name: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  responseTime?: number;
  message?: string;
  details?: any;
}

interface SystemStatus {
  status: 'operational' | 'degraded' | 'down';
  timestamp: string;
  uptime: number;
  version: string;
  environment: string;
  components: ComponentHealth[];
  metrics?: any;
}

interface PrometheusMetric {
  name: string;
  type: 'counter' | 'gauge' | 'histogram' | 'summary';
  help: string;
  value: number | string;
  labels?: Record<string, string>;
}

class HealthCheckSystem extends EventEmitter {
  private static instance: HealthCheckSystem;
  private startTime: Date;
  private incidents: Array<{
    timestamp: Date;
    component: string;
    status: string;
    message: string;
  }> = [];
  private readonly MAX_INCIDENTS = 100;
  private healthCache: Map<string, { result: any; timestamp: number }> = new Map();
  private readonly CACHE_TTL = 5000; // 5 seconds cache for health checks
  
  // Prometheus metrics
  private httpRequestDuration: Map<string, number[]> = new Map();
  private httpRequestCounter: Map<string, number> = new Map();
  private dbQueryDuration: number[] = [];
  private cacheOperations: Map<string, number> = new Map();
  private businessMetrics: Map<string, number> = new Map();

  private constructor() {
    super();
    this.startTime = new Date();
    this.initializeMetrics();
    this.startMetricsCollection();
  }

  static getInstance(): HealthCheckSystem {
    if (!HealthCheckSystem.instance) {
      HealthCheckSystem.instance = new HealthCheckSystem();
    }
    return HealthCheckSystem.instance;
  }

  private initializeMetrics() {
    // Initialize business metrics
    this.businessMetrics.set('active_carts', 0);
    this.businessMetrics.set('active_sessions', 0);
    this.businessMetrics.set('total_orders', 0);
    this.businessMetrics.set('total_products', 0);
    this.businessMetrics.set('active_users', 0);
  }

  private startMetricsCollection() {
    // Collect metrics every 10 seconds
    setInterval(() => {
      this.collectSystemMetrics();
    }, 10000);

    // Clean old metrics every hour
    setInterval(() => {
      this.cleanOldMetrics();
    }, 3600000);
  }

  private async collectSystemMetrics() {
    // Collect database metrics
    try {
      const dbMetrics = await getDatabaseMetrics();
      if (dbMetrics.queryStats) {
        this.dbQueryDuration = dbMetrics.queryStats.avgDuration || [];
      }
    } catch (error) {
      console.error('Failed to collect database metrics:', error);
    }

    // Collect cache metrics
    try {
      const cacheStats = await getCacheStats();
      this.cacheOperations.set('hits', cacheStats.hits || 0);
      this.cacheOperations.set('misses', cacheStats.misses || 0);
    } catch (error) {
      console.error('Failed to collect cache metrics:', error);
    }
  }

  private cleanOldMetrics() {
    // Keep only last hour of metrics
    const oneHourAgo = Date.now() - 3600000;
    
    // Clean HTTP request duration
    this.httpRequestDuration.forEach((durations, key) => {
      this.httpRequestDuration.set(key, durations.slice(-1000));
    });

    // Clean incidents
    if (this.incidents.length > this.MAX_INCIDENTS) {
      this.incidents = this.incidents.slice(-this.MAX_INCIDENTS);
    }
  }

  // Liveness probe - Simple check if app is running
  async liveness(req: Request, res: Response) {
    try {
      // Check if process is responsive
      const memUsage = process.memoryUsage();
      const maxHeap = 2 * 1024 * 1024 * 1024; // 2GB threshold

      if (memUsage.heapUsed > maxHeap) {
        return res.status(503).json({
          status: 'unhealthy',
          message: 'Memory threshold exceeded',
          timestamp: new Date().toISOString()
        });
      }

      res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        pid: process.pid,
        uptime: process.uptime()
      });
    } catch (error) {
      res.status(503).json({
        status: 'unhealthy',
        message: 'Internal error',
        timestamp: new Date().toISOString()
      });
    }
  }

  // Readiness probe - Check all dependencies are ready
  async readiness(req: Request, res: Response) {
    const cacheKey = 'readiness';
    const cached = this.getFromCache(cacheKey);
    if (cached) {
      return res.status(cached.isReady ? 200 : 503).json(cached);
    }

    const checks: ComponentHealth[] = [];
    let isReady = true;

    // Database check
    try {
      const start = Date.now();
      await pool.query('SELECT 1');
      const responseTime = Date.now() - start;
      
      checks.push({
        name: 'database',
        status: responseTime < 1000 ? 'healthy' : 'degraded',
        responseTime
      });

      if (responseTime > 2000) isReady = false;
    } catch (error) {
      checks.push({
        name: 'database',
        status: 'unhealthy',
        message: 'Connection failed'
      });
      isReady = false;
    }

    // Cache check (if Redis is configured)
    if (process.env.REDIS_URL || process.env.UPSTASH_REDIS_REST_URL) {
      try {
        const start = Date.now();
        const cacheHealth = await cacheService.healthCheck();
        const responseTime = Date.now() - start;
        
        checks.push({
          name: 'cache',
          status: cacheHealth ? 'healthy' : 'unhealthy',
          responseTime
        });

        if (!cacheHealth) isReady = false;
      } catch (error) {
        checks.push({
          name: 'cache',
          status: 'unhealthy',
          message: 'Cache check failed'
        });
      }
    }

    // Circuit breaker status
    const circuitState = dbCircuitBreaker.getState();
    if (circuitState.state !== 'CLOSED') {
      checks.push({
        name: 'circuit_breaker',
        status: 'degraded',
        message: `Circuit is ${circuitState.state}`,
        details: circuitState
      });
      if (circuitState.state === 'OPEN') isReady = false;
    }

    const result = {
      isReady,
      timestamp: new Date().toISOString(),
      checks
    };

    this.setCache(cacheKey, result);
    res.status(isReady ? 200 : 503).json(result);
  }

  // Deep health check - Detailed system status
  async deepHealthCheck(req: Request, res: Response) {
    const cacheKey = 'deep_health';
    const cached = this.getFromCache(cacheKey);
    if (cached) {
      return res.status(cached.overallStatus === 'operational' ? 200 : 503).json(cached);
    }

    const components: ComponentHealth[] = [];
    let overallStatus: 'operational' | 'degraded' | 'down' = 'operational';

    // Database health
    try {
      const dbHealth = await healthMonitor.performHealthCheck();
      const poolStats = getPoolStats();
      
      components.push({
        name: 'database',
        status: dbHealth.status === 'healthy' ? 'healthy' : dbHealth.status === 'degraded' ? 'degraded' : 'unhealthy',
        responseTime: dbHealth.details.responseTime,
        details: {
          poolStats,
          circuitBreaker: dbCircuitBreaker.getState()
        }
      });

      if (dbHealth.status === 'unhealthy') overallStatus = 'down';
      else if (dbHealth.status === 'degraded' && overallStatus === 'operational') overallStatus = 'degraded';
    } catch (error) {
      components.push({
        name: 'database',
        status: 'unhealthy',
        message: 'Health check failed'
      });
      overallStatus = 'down';
    }

    // Cache health
    try {
      const cacheMetrics = cacheService.getMetrics();
      const hitRate = cacheMetrics.totalRequests > 0 
        ? (cacheMetrics.hits / cacheMetrics.totalRequests * 100).toFixed(2)
        : 0;
      
      components.push({
        name: 'cache',
        status: cacheMetrics.errors < 10 ? 'healthy' : 'degraded',
        details: {
          hitRate: `${hitRate}%`,
          totalRequests: cacheMetrics.totalRequests,
          errors: cacheMetrics.errors
        }
      });
    } catch (error) {
      components.push({
        name: 'cache',
        status: 'degraded',
        message: 'Metrics unavailable'
      });
    }

    // Performance metrics
    const perfHealth = performanceMonitor.checkHealth();
    components.push({
      name: 'performance',
      status: perfHealth.healthy ? 'healthy' : 'degraded',
      details: {
        issues: perfHealth.issues,
        stats: performanceMonitor.getStats()
      }
    });

    if (!perfHealth.healthy && overallStatus === 'operational') {
      overallStatus = 'degraded';
    }

    // System resources
    const memUsage = process.memoryUsage();
    const cpuUsage = process.cpuUsage();
    const loadAvg = os.loadavg();
    
    components.push({
      name: 'system',
      status: memUsage.heapUsed < 1024 * 1024 * 1024 ? 'healthy' : 'degraded',
      details: {
        memory: {
          rss: `${(memUsage.rss / 1024 / 1024).toFixed(2)} MB`,
          heap: `${(memUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
          external: `${(memUsage.external / 1024 / 1024).toFixed(2)} MB`
        },
        cpu: {
          user: `${(cpuUsage.user / 1000000).toFixed(2)}s`,
          system: `${(cpuUsage.system / 1000000).toFixed(2)}s`
        },
        loadAverage: loadAvg,
        platform: os.platform(),
        nodeVersion: process.version
      }
    });

    // External APIs status (if applicable)
    if (process.env.RAPIDAPI_KEY) {
      components.push({
        name: 'external_apis',
        status: 'healthy',
        details: {
          asos: 'configured',
          pexels: process.env.PEXELS_API_KEY ? 'configured' : 'not_configured'
        }
      });
    }

    const result = {
      overallStatus,
      timestamp: new Date().toISOString(),
      uptime: this.getUptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0',
      components,
      recentIncidents: this.incidents.slice(-10)
    };

    this.setCache(cacheKey, result);
    res.status(overallStatus === 'operational' ? 200 : 503).json(result);
  }

  // Metrics dashboard endpoint
  async getMetricsDashboard(req: Request, res: Response) {
    try {
      const [dbMetrics, cacheStats, perfStats, poolStats] = await Promise.allSettled([
        getDatabaseMetrics(),
        getCacheStats(),
        Promise.resolve(performanceMonitor.getStats()),
        Promise.resolve(getPoolStats())
      ]);

      const dashboard = {
        timestamp: new Date().toISOString(),
        uptime: this.getUptime(),
        application: {
          requests: perfStats.status === 'fulfilled' ? perfStats.value.totalRequests : 0,
          errorRate: perfStats.status === 'fulfilled' ? perfStats.value.errorRate : 'N/A',
          avgResponseTime: perfStats.status === 'fulfilled' ? perfStats.value.avgResponseTime : 'N/A',
          memory: perfStats.status === 'fulfilled' ? perfStats.value.memoryUsage : {}
        },
        database: {
          poolStats: poolStats.status === 'fulfilled' ? poolStats.value : {},
          metrics: dbMetrics.status === 'fulfilled' ? dbMetrics.value : {},
          circuitBreaker: dbCircuitBreaker.getState()
        },
        cache: {
          stats: cacheStats.status === 'fulfilled' ? cacheStats.value : {},
          hitRate: cacheStats.status === 'fulfilled' && cacheStats.value.requests > 0
            ? `${(cacheStats.value.hits / cacheStats.value.requests * 100).toFixed(2)}%`
            : 'N/A'
        },
        business: {
          activeCarts: this.businessMetrics.get('active_carts') || 0,
          activeSessions: this.businessMetrics.get('active_sessions') || 0,
          totalOrders: this.businessMetrics.get('total_orders') || 0,
          totalProducts: this.businessMetrics.get('total_products') || 0,
          activeUsers: this.businessMetrics.get('active_users') || 0
        },
        system: {
          cpu: process.cpuUsage(),
          memory: process.memoryUsage(),
          loadAverage: os.loadavg(),
          freemem: `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
          totalmem: `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`
        }
      };

      res.json(dashboard);
    } catch (error) {
      console.error('Failed to generate metrics dashboard:', error);
      res.status(500).json({
        error: 'Failed to collect metrics',
        timestamp: new Date().toISOString()
      });
    }
  }

  // Prometheus-compatible metrics endpoint
  async getPrometheusMetrics(req: Request, res: Response) {
    const metrics: PrometheusMetric[] = [];

    // HTTP metrics
    this.httpRequestCounter.forEach((count, key) => {
      const [method, status] = key.split('_');
      metrics.push({
        name: 'http_requests_total',
        type: 'counter',
        help: 'Total HTTP requests',
        value: count,
        labels: { method, status }
      });
    });

    // Database metrics
    const poolStats = getPoolStats();
    metrics.push({
      name: 'database_connections_active',
      type: 'gauge',
      help: 'Active database connections',
      value: poolStats.activeCount || 0
    });

    metrics.push({
      name: 'database_connections_idle',
      type: 'gauge',
      help: 'Idle database connections',
      value: poolStats.idleCount || 0
    });

    metrics.push({
      name: 'database_connections_waiting',
      type: 'gauge',
      help: 'Waiting database connections',
      value: poolStats.waitingCount || 0
    });

    // Cache metrics
    this.cacheOperations.forEach((value, operation) => {
      metrics.push({
        name: `cache_${operation}_total`,
        type: 'counter',
        help: `Total cache ${operation}`,
        value
      });
    });

    // Business metrics
    this.businessMetrics.forEach((value, metric) => {
      metrics.push({
        name: `business_${metric}`,
        type: 'gauge',
        help: `Business metric: ${metric}`,
        value
      });
    });

    // System metrics
    const memUsage = process.memoryUsage();
    metrics.push({
      name: 'nodejs_heap_size_used_bytes',
      type: 'gauge',
      help: 'Node.js heap size used',
      value: memUsage.heapUsed
    });

    metrics.push({
      name: 'nodejs_heap_size_total_bytes',
      type: 'gauge',
      help: 'Node.js heap size total',
      value: memUsage.heapTotal
    });

    metrics.push({
      name: 'process_uptime_seconds',
      type: 'gauge',
      help: 'Process uptime in seconds',
      value: process.uptime()
    });

    // Format as Prometheus text format
    const output = metrics.map(metric => {
      const labels = metric.labels 
        ? '{' + Object.entries(metric.labels).map(([k, v]) => `${k}="${v}"`).join(',') + '}'
        : '';
      return `# HELP ${metric.name} ${metric.help}\n# TYPE ${metric.name} ${metric.type}\n${metric.name}${labels} ${metric.value}`;
    }).join('\n\n');

    res.setHeader('Content-Type', 'text/plain; version=0.0.4');
    res.send(output);
  }

  // Status page endpoint
  async getStatusPage(req: Request, res: Response) {
    const systemStatus = await this.getSystemStatus();
    
    const statusPage = {
      status: systemStatus.status,
      timestamp: systemStatus.timestamp,
      uptime: systemStatus.uptime,
      version: systemStatus.version,
      environment: systemStatus.environment,
      components: systemStatus.components.map(comp => ({
        name: comp.name,
        status: comp.status,
        message: comp.message || this.getStatusMessage(comp.status)
      })),
      incidents: this.incidents.slice(-20).map(incident => ({
        timestamp: incident.timestamp.toISOString(),
        component: incident.component,
        status: incident.status,
        message: incident.message
      })),
      uptimePercentage: this.calculateUptimePercentage(),
      responseTime: {
        current: performanceMonitor.getStats().avgResponseTime,
        trend: 'stable'
      }
    };

    res.json(statusPage);
  }

  // Startup probe
  async startupProbe(): Promise<{ success: boolean; checks: any[] }> {
    const checks: any[] = [];
    let success = true;

    // Check required environment variables
    const requiredEnvVars = ['DATABASE_URL'];
    const optionalEnvVars = ['REDIS_URL', 'UPSTASH_REDIS_REST_URL', 'SENTRY_DSN'];
    
    requiredEnvVars.forEach(envVar => {
      if (!process.env[envVar]) {
        checks.push({
          name: `env_${envVar}`,
          status: 'failed',
          message: `Missing required environment variable: ${envVar}`
        });
        success = false;
      } else {
        checks.push({
          name: `env_${envVar}`,
          status: 'passed'
        });
      }
    });

    optionalEnvVars.forEach(envVar => {
      checks.push({
        name: `env_${envVar}`,
        status: process.env[envVar] ? 'configured' : 'not_configured'
      });
    });

    // Test database connectivity
    try {
      const start = Date.now();
      await pool.query('SELECT 1');
      const responseTime = Date.now() - start;
      
      checks.push({
        name: 'database_connectivity',
        status: 'passed',
        responseTime
      });
    } catch (error: any) {
      checks.push({
        name: 'database_connectivity',
        status: 'failed',
        message: error.message
      });
      success = false;
    }

    // Warm up cache if available
    if (process.env.REDIS_URL || process.env.UPSTASH_REDIS_REST_URL) {
      try {
        await cacheService.warmUp();
        checks.push({
          name: 'cache_warmup',
          status: 'passed'
        });
      } catch (error) {
        checks.push({
          name: 'cache_warmup',
          status: 'failed',
          message: 'Cache warmup failed'
        });
      }
    }

    // Log startup status
    console.log('=== STARTUP PROBE RESULTS ===');
    checks.forEach(check => {
      const status = check.status === 'passed' ? '✓' : check.status === 'failed' ? '✗' : '○';
      console.log(`${status} ${check.name}: ${check.status} ${check.message || ''}`);
    });
    console.log(`Overall: ${success ? 'SUCCESS' : 'FAILURE'}`);
    console.log('============================');

    // Report to Sentry if configured
    if (process.env.SENTRY_DSN && !success) {
      Sentry.captureException(new Error('Startup probe failed'), {
        extra: { checks }
      });
    }

    return { success, checks };
  }

  // Helper methods
  private getUptime(): string {
    const uptimeMs = Date.now() - this.startTime.getTime();
    const days = Math.floor(uptimeMs / 86400000);
    const hours = Math.floor((uptimeMs % 86400000) / 3600000);
    const minutes = Math.floor((uptimeMs % 3600000) / 60000);
    return `${days}d ${hours}h ${minutes}m`;
  }

  private calculateUptimePercentage(): string {
    const totalTime = Date.now() - this.startTime.getTime();
    const downtime = this.incidents
      .filter(i => i.status === 'down')
      .reduce((total, incident) => {
        // Assume each incident lasted 5 minutes (you could track actual duration)
        return total + 300000;
      }, 0);
    
    const uptime = Math.max(0, totalTime - downtime);
    const percentage = (uptime / totalTime * 100).toFixed(3);
    return `${percentage}%`;
  }

  private getStatusMessage(status: string): string {
    switch (status) {
      case 'healthy':
        return 'All systems operational';
      case 'degraded':
        return 'Experiencing performance issues';
      case 'unhealthy':
        return 'Service unavailable';
      default:
        return 'Unknown status';
    }
  }

  private async getSystemStatus(): Promise<SystemStatus> {
    const components: ComponentHealth[] = [];
    
    // Check all components
    try {
      const dbHealth = await healthMonitor.getHealthSummary();
      components.push({
        name: 'Database',
        status: dbHealth.consecutiveFailures > 0 ? 'unhealthy' : 'healthy'
      });
    } catch {
      components.push({ name: 'Database', status: 'unhealthy' });
    }

    try {
      const cacheHealth = await cacheService.healthCheck();
      components.push({
        name: 'Cache',
        status: cacheHealth ? 'healthy' : 'unhealthy'
      });
    } catch {
      components.push({ name: 'Cache', status: 'degraded' });
    }

    const perfHealth = performanceMonitor.checkHealth();
    components.push({
      name: 'Performance',
      status: perfHealth.healthy ? 'healthy' : 'degraded'
    });

    // Determine overall status
    const unhealthyCount = components.filter(c => c.status === 'unhealthy').length;
    const degradedCount = components.filter(c => c.status === 'degraded').length;
    
    let status: 'operational' | 'degraded' | 'down' = 'operational';
    if (unhealthyCount > 0) status = 'down';
    else if (degradedCount > 0) status = 'degraded';

    return {
      status,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      components
    };
  }

  private getFromCache(key: string): any {
    const cached = this.healthCache.get(key);
    if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
      return cached.result;
    }
    return null;
  }

  private setCache(key: string, result: any): void {
    this.healthCache.set(key, {
      result,
      timestamp: Date.now()
    });
  }

  // Record incident
  recordIncident(component: string, status: string, message: string) {
    const incident = {
      timestamp: new Date(),
      component,
      status,
      message
    };
    
    this.incidents.push(incident);
    this.emit('incident', incident);
    
    // Keep only recent incidents
    if (this.incidents.length > this.MAX_INCIDENTS) {
      this.incidents.shift();
    }

    // Report critical incidents to Sentry
    if (status === 'down' && process.env.SENTRY_DSN) {
      Sentry.captureException(new Error(`Component ${component} is down: ${message}`), {
        level: 'error',
        tags: { component, status }
      });
    }
  }

  // Update business metrics
  updateBusinessMetric(metric: string, value: number) {
    this.businessMetrics.set(metric, value);
  }

  // Record HTTP request
  recordHttpRequest(method: string, status: number, duration: number) {
    const key = `${method}_${status}`;
    this.httpRequestCounter.set(key, (this.httpRequestCounter.get(key) || 0) + 1);
    
    const durationKey = `${method}_${Math.floor(status / 100)}xx`;
    if (!this.httpRequestDuration.has(durationKey)) {
      this.httpRequestDuration.set(durationKey, []);
    }
    this.httpRequestDuration.get(durationKey)!.push(duration);
  }
}

export const healthCheckSystem = HealthCheckSystem.getInstance();