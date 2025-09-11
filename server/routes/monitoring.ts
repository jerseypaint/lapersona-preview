import { Router } from 'express';
import { db } from '../db';
import { sql } from 'drizzle-orm';

const router = Router();

// In-memory storage for monitoring data (in production, use proper storage)
interface ErrorLog {
  id: string;
  message: string;
  stack?: string;
  timestamp: string;
  url: string;
  userAgent: string;
  sessionId: string;
  context?: any;
  metrics?: {
    totalErrors: number;
    errorRate: number;
  };
}

interface PerformanceLog {
  id: string;
  timestamp: string;
  url: string;
  userAgent: string;
  metrics: any[];
  summary: {
    avgLoadTime: number;
    avgRenderTime: number;
    avgApiResponseTime: number;
    errorRate: number;
  };
  recommendations: string[];
}

// Error and performance storage
class MonitoringStore {
  private static instance: MonitoringStore;
  private errors: ErrorLog[] = [];
  private performance: PerformanceLog[] = [];
  private maxLogs = 10000;

  static getInstance(): MonitoringStore {
    if (!MonitoringStore.instance) {
      MonitoringStore.instance = new MonitoringStore();
    }
    return MonitoringStore.instance;
  }

  addError(error: ErrorLog) {
    this.errors.push(error);
    if (this.errors.length > this.maxLogs) {
      this.errors = this.errors.slice(-this.maxLogs / 2);
    }
    
    // Trigger alerts for high error rates
    this.checkErrorThresholds();
  }

  addPerformance(perf: PerformanceLog) {
    this.performance.push(perf);
    if (this.performance.length > this.maxLogs) {
      this.performance = this.performance.slice(-this.maxLogs / 2);
    }
    
    // Check performance thresholds
    this.checkPerformanceThresholds(perf);
  }

  private checkErrorThresholds() {
    const recentErrors = this.errors.filter(e => {
      const errorTime = new Date(e.timestamp).getTime();
      return Date.now() - errorTime < 60000; // Last minute
    });

    if (recentErrors.length > 10) {
      console.error(`High error rate detected: ${recentErrors.length} errors in the last minute`);
      // In production, send alerts
    }
  }

  private checkPerformanceThresholds(perf: PerformanceLog) {
    if (perf.summary.avgLoadTime > 3000) {
      console.warn(`Slow page load time: ${perf.summary.avgLoadTime}ms`);
    }
    
    if (perf.summary.errorRate > 0.1) {
      console.error(`High API error rate: ${(perf.summary.errorRate * 100).toFixed(2)}%`);
    }
  }

  getErrorStats() {
    const now = Date.now();
    const oneHourAgo = now - 3600000;
    const oneDayAgo = now - 86400000;

    const recentErrors = this.errors.filter(e => 
      new Date(e.timestamp).getTime() > oneHourAgo
    );
    
    const dailyErrors = this.errors.filter(e => 
      new Date(e.timestamp).getTime() > oneDayAgo
    );

    // Group errors by type
    const errorTypes = new Map<string, number>();
    recentErrors.forEach(e => {
      const type = e.message.split(':')[0] || 'Unknown';
      errorTypes.set(type, (errorTypes.get(type) || 0) + 1);
    });

    return {
      hourlyCount: recentErrors.length,
      dailyCount: dailyErrors.length,
      errorTypes: Object.fromEntries(errorTypes),
      recentErrors: recentErrors.slice(-10)
    };
  }

  getPerformanceStats() {
    const recent = this.performance.slice(-100);
    
    if (recent.length === 0) {
      return {
        avgLoadTime: 0,
        avgRenderTime: 0,
        avgApiResponseTime: 0,
        errorRate: 0,
        recommendations: []
      };
    }

    const avgLoadTime = recent.reduce((sum, p) => sum + p.summary.avgLoadTime, 0) / recent.length;
    const avgRenderTime = recent.reduce((sum, p) => sum + p.summary.avgRenderTime, 0) / recent.length;
    const avgApiResponseTime = recent.reduce((sum, p) => sum + p.summary.avgApiResponseTime, 0) / recent.length;
    const avgErrorRate = recent.reduce((sum, p) => sum + p.summary.errorRate, 0) / recent.length;

    // Collect all recommendations
    const allRecommendations = new Set<string>();
    recent.forEach(p => {
      p.recommendations.forEach(r => allRecommendations.add(r));
    });

    return {
      avgLoadTime,
      avgRenderTime,
      avgApiResponseTime,
      errorRate: avgErrorRate,
      recommendations: Array.from(allRecommendations),
      recentLogs: recent.slice(-10)
    };
  }
}

const store = MonitoringStore.getInstance();

// Error reporting endpoint
router.post('/errors', (req, res) => {
  try {
    const errorLog: ErrorLog = {
      id: `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      message: req.body.message || 'Unknown error',
      stack: req.body.stack,
      timestamp: req.body.timestamp || new Date().toISOString(),
      url: req.body.url || '',
      userAgent: req.body.userAgent || req.headers['user-agent'] || '',
      sessionId: req.body.sessionId || 'unknown',
      metrics: req.body.metrics
    };

    store.addError(errorLog);
    
    res.json({ success: true, id: errorLog.id });
  } catch (error) {
    console.error('Failed to log error:', error);
    res.status(500).json({ success: false, error: 'Failed to log error' });
  }
});

// Detailed error report endpoint
router.post('/errors/report', (req, res) => {
  try {
    const errorLog: ErrorLog = {
      id: `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      message: req.body.error?.message || 'Unknown error',
      stack: req.body.error?.stack,
      timestamp: req.body.context?.timestamp || new Date().toISOString(),
      url: req.body.environment?.url || '',
      userAgent: req.body.environment?.userAgent || req.headers['user-agent'] || '',
      sessionId: req.body.sessionId || 'unknown',
      context: req.body.context
    };

    store.addError(errorLog);
    
    // Log critical errors
    if (req.body.context?.level === 'critical') {
      console.error('Critical error reported:', errorLog);
    }
    
    res.json({ success: true, id: errorLog.id });
  } catch (error) {
    console.error('Failed to log error report:', error);
    res.status(500).json({ success: false, error: 'Failed to log error report' });
  }
});

// Performance reporting endpoint
router.post('/performance', (req, res) => {
  try {
    const perfLog: PerformanceLog = {
      id: `perf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: req.body.timestamp || new Date().toISOString(),
      url: req.body.url || '',
      userAgent: req.body.userAgent || req.headers['user-agent'] || '',
      metrics: req.body.metrics || [],
      summary: req.body.summary || {
        avgLoadTime: 0,
        avgRenderTime: 0,
        avgApiResponseTime: 0,
        errorRate: 0
      },
      recommendations: req.body.recommendations || []
    };

    store.addPerformance(perfLog);
    
    res.json({ success: true, id: perfLog.id });
  } catch (error) {
    console.error('Failed to log performance:', error);
    res.status(500).json({ success: false, error: 'Failed to log performance' });
  }
});

// Get error statistics
router.get('/errors/stats', (req, res) => {
  try {
    const stats = store.getErrorStats();
    res.json(stats);
  } catch (error) {
    console.error('Failed to get error stats:', error);
    res.status(500).json({ error: 'Failed to get error statistics' });
  }
});

// Get performance statistics
router.get('/performance/stats', (req, res) => {
  try {
    const stats = store.getPerformanceStats();
    res.json(stats);
  } catch (error) {
    console.error('Failed to get performance stats:', error);
    res.status(500).json({ error: 'Failed to get performance statistics' });
  }
});

// Health check endpoint
router.get('/health', async (req, res) => {
  try {
    // Check database connection
    let dbHealthy = false;
    try {
      await db.execute(sql`SELECT 1`);
      dbHealthy = true;
    } catch (error) {
      console.error('Database health check failed:', error);
    }

    // Get system metrics
    const memoryUsage = process.memoryUsage();
    const uptime = process.uptime();
    
    // Get error and performance stats
    const errorStats = store.getErrorStats();
    const perfStats = store.getPerformanceStats();

    const health = {
      status: dbHealthy ? 'healthy' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(uptime),
      memory: {
        used: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        total: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        rss: Math.round(memoryUsage.rss / 1024 / 1024)
      },
      database: dbHealthy ? 'connected' : 'disconnected',
      errors: {
        hourly: errorStats.hourlyCount,
        daily: errorStats.dailyCount
      },
      performance: {
        avgLoadTime: Math.round(perfStats.avgLoadTime),
        avgApiResponseTime: Math.round(perfStats.avgApiResponseTime),
        errorRate: (perfStats.errorRate * 100).toFixed(2) + '%'
      }
    };

    res.json(health);
  } catch (error) {
    console.error('Health check failed:', error);
    res.status(500).json({ 
      status: 'error',
      error: 'Health check failed'
    });
  }
});

export default router;