import { db, checkDatabaseHealth, getPoolStats } from './db';
import { sql } from 'drizzle-orm';

interface HealthCheckResult {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: Date;
  details: {
    poolStats: any;
    responseTime: number;
    error?: string;
  };
}

class DatabaseHealthMonitor {
  private healthHistory: HealthCheckResult[] = [];
  private consecutiveFailures = 0;
  private lastHealthCheck?: Date;
  private isMonitoring = false;

  async performHealthCheck(): Promise<HealthCheckResult> {
    const startTime = Date.now();
    const result: HealthCheckResult = {
      status: 'healthy',
      timestamp: new Date(),
      details: {
        poolStats: getPoolStats(),
        responseTime: 0
      }
    };

    try {
      // Test basic connectivity
      await db.execute(sql`SELECT 1 as health_check`);
      
      // Calculate response time
      result.details.responseTime = Date.now() - startTime;
      
      // Check pool health
      const stats = getPoolStats();
      
      // Determine health status based on metrics
      if (result.details.responseTime > 5000) {
        result.status = 'degraded';
        console.warn('Database response time is slow:', result.details.responseTime, 'ms');
      }
      
      if (stats.waitingCount > 20) {
        result.status = 'degraded';
        console.warn('High database connection queue:', stats.waitingCount);
      }
      
      if (stats.idleCount === 0 && stats.totalCount >= 100) {
        result.status = 'unhealthy';
        console.error('Database connection pool exhausted!');
      }
      
      // Reset failure counter on success
      if (result.status === 'healthy') {
        this.consecutiveFailures = 0;
      }
      
      console.log('Database health check:', result.status, 
        `(response time: ${result.details.responseTime}ms, ` +
        `connections: ${stats.totalCount}/${stats.idleCount} idle, ${stats.waitingCount} waiting)`);
      
    } catch (error: any) {
      result.status = 'unhealthy';
      result.details.error = error.message;
      this.consecutiveFailures++;
      
      console.error('Database health check failed:', error.message);
      console.error('Consecutive failures:', this.consecutiveFailures);
      
      // Trigger alert after 3 consecutive failures
      if (this.consecutiveFailures >= 3) {
        console.error('CRITICAL: Database has failed 3 consecutive health checks!');
        this.triggerDatabaseAlert();
      }
    }

    // Store health check result
    this.healthHistory.push(result);
    
    // Keep only last 100 health checks
    if (this.healthHistory.length > 100) {
      this.healthHistory.shift();
    }
    
    this.lastHealthCheck = new Date();
    return result;
  }

  private triggerDatabaseAlert() {
    // In production, this would send alerts to monitoring systems
    console.error('========================================');
    console.error('DATABASE HEALTH CRITICAL');
    console.error('Connection pool stats:', getPoolStats());
    console.error('Recent health history:', this.getRecentHealth());
    console.error('========================================');
  }

  getRecentHealth(count = 10) {
    return this.healthHistory.slice(-count).map(h => ({
      status: h.status,
      time: h.timestamp.toISOString(),
      responseTime: h.details.responseTime,
      error: h.details.error
    }));
  }

  getHealthSummary() {
    const total = this.healthHistory.length;
    const healthy = this.healthHistory.filter(h => h.status === 'healthy').length;
    const degraded = this.healthHistory.filter(h => h.status === 'degraded').length;
    const unhealthy = this.healthHistory.filter(h => h.status === 'unhealthy').length;
    
    return {
      lastCheck: this.lastHealthCheck,
      consecutiveFailures: this.consecutiveFailures,
      history: {
        total,
        healthy,
        degraded,
        unhealthy,
        healthRate: total > 0 ? (healthy / total * 100).toFixed(2) + '%' : 'N/A'
      },
      currentPoolStats: getPoolStats()
    };
  }

  startMonitoring(intervalMs = 30000) {
    if (this.isMonitoring) {
      console.log('Health monitoring already running');
      return;
    }

    this.isMonitoring = true;
    console.log('Starting database health monitoring (interval:', intervalMs, 'ms)');
    
    // Perform immediate health check
    this.performHealthCheck();
    
    // Schedule periodic health checks
    const interval = setInterval(async () => {
      await this.performHealthCheck();
    }, intervalMs);

    // Graceful shutdown
    process.on('SIGTERM', () => {
      clearInterval(interval);
      this.isMonitoring = false;
    });
    
    process.on('SIGINT', () => {
      clearInterval(interval);
      this.isMonitoring = false;
    });
  }
}

// Create singleton instance
export const healthMonitor = new DatabaseHealthMonitor();

// Start monitoring with 30-second intervals
healthMonitor.startMonitoring(30000);

// Export for use in routes
export async function performHealthCheck() {
  return healthMonitor.performHealthCheck();
}

export function getHealthSummary() {
  return healthMonitor.getHealthSummary();
}

export default healthMonitor;