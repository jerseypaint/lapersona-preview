import { EventEmitter } from 'events';

interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
  type: 'navigation' | 'resource' | 'paint' | 'custom';
  metadata?: Record<string, any>;
}

interface PerformanceThreshold {
  metric: string;
  warning: number;
  critical: number;
}

interface PerformanceReport {
  metrics: PerformanceMetric[];
  summary: {
    avgLoadTime: number;
    avgRenderTime: number;
    avgApiResponseTime: number;
    errorRate: number;
  };
  recommendations: string[];
}

// Singleton Performance Monitor
export class PerformanceMonitor extends EventEmitter {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetric[] = [];
  private observers: PerformanceObserver[] = [];
  private thresholds: Map<string, PerformanceThreshold> = new Map();
  private isMonitoring: boolean = false;

  private constructor() {
    super();
    this.initializeThresholds();
    this.setupObservers();
  }

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  private initializeThresholds() {
    // Define performance thresholds
    this.thresholds.set('FCP', { metric: 'first-contentful-paint', warning: 1800, critical: 3000 });
    this.thresholds.set('LCP', { metric: 'largest-contentful-paint', warning: 2500, critical: 4000 });
    this.thresholds.set('FID', { metric: 'first-input-delay', warning: 100, critical: 300 });
    this.thresholds.set('CLS', { metric: 'cumulative-layout-shift', warning: 0.1, critical: 0.25 });
    this.thresholds.set('TTFB', { metric: 'time-to-first-byte', warning: 600, critical: 1800 });
  }

  private setupObservers() {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
      return;
    }

    // Observe paint timing
    try {
      const paintObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          this.recordMetric({
            name: entry.name,
            value: entry.startTime,
            timestamp: Date.now(),
            type: 'paint'
          });
        }
      });
      paintObserver.observe({ entryTypes: ['paint'] });
      this.observers.push(paintObserver);
    } catch (e) {
      console.warn('Paint observer not supported');
    }

    // Observe Largest Contentful Paint
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.recordMetric({
          name: 'largest-contentful-paint',
          value: lastEntry.renderTime || lastEntry.loadTime,
          timestamp: Date.now(),
          type: 'paint'
        });
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(lcpObserver);
    } catch (e) {
      console.warn('LCP observer not supported');
    }

    // Observe First Input Delay
    try {
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          this.recordMetric({
            name: 'first-input-delay',
            value: (entry as any).processingStart - entry.startTime,
            timestamp: Date.now(),
            type: 'custom'
          });
        }
      });
      fidObserver.observe({ entryTypes: ['first-input'] });
      this.observers.push(fidObserver);
    } catch (e) {
      console.warn('FID observer not supported');
    }

    // Observe Cumulative Layout Shift
    try {
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
            this.recordMetric({
              name: 'cumulative-layout-shift',
              value: clsValue,
              timestamp: Date.now(),
              type: 'custom'
            });
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(clsObserver);
    } catch (e) {
      console.warn('CLS observer not supported');
    }
  }

  startMonitoring() {
    if (this.isMonitoring) return;
    this.isMonitoring = true;

    // Monitor navigation timing
    if (window.performance && window.performance.timing) {
      const timing = window.performance.timing;
      const navigationStart = timing.navigationStart;

      // Calculate key metrics
      window.addEventListener('load', () => {
        setTimeout(() => {
          this.recordMetric({
            name: 'page-load-time',
            value: timing.loadEventEnd - navigationStart,
            timestamp: Date.now(),
            type: 'navigation'
          });

          this.recordMetric({
            name: 'dom-content-loaded',
            value: timing.domContentLoadedEventEnd - navigationStart,
            timestamp: Date.now(),
            type: 'navigation'
          });

          this.recordMetric({
            name: 'time-to-first-byte',
            value: timing.responseStart - navigationStart,
            timestamp: Date.now(),
            type: 'navigation'
          });

          // Check thresholds and emit warnings
          this.checkThresholds();
          
          // Send report to server
          this.sendReport();
        }, 0);
      });
    }

    // Monitor resource timing
    this.monitorResources();

    // Monitor React component render times
    this.monitorReactComponents();

    // Monitor API calls
    this.interceptFetch();
  }

  private monitorResources() {
    if (!window.performance || !window.performance.getEntriesByType) return;

    setInterval(() => {
      const resources = window.performance.getEntriesByType('resource');
      
      resources.forEach(resource => {
        const duration = resource.duration;
        
        if (duration > 1000) { // Resources taking more than 1s
          this.recordMetric({
            name: 'slow-resource',
            value: duration,
            timestamp: Date.now(),
            type: 'resource',
            metadata: {
              url: resource.name,
              type: (resource as any).initiatorType
            }
          });
        }
      });
    }, 5000);
  }

  private monitorReactComponents() {
    // React Profiler API integration
    if (typeof window !== 'undefined' && (window as any).React && (window as any).React.Profiler) {
      const originalProfiler = (window as any).React.Profiler;
      
      (window as any).React.Profiler = (props: any) => {
        const onRender = (
          id: string,
          phase: string,
          actualDuration: number,
          baseDuration: number,
          startTime: number,
          commitTime: number
        ) => {
          if (actualDuration > 16) { // More than 16ms (60fps threshold)
            this.recordMetric({
              name: 'react-render',
              value: actualDuration,
              timestamp: Date.now(),
              type: 'custom',
              metadata: {
                componentId: id,
                phase,
                baseDuration
              }
            });
          }

          // Call original onRender if exists
          if (props.onRender) {
            props.onRender(id, phase, actualDuration, baseDuration, startTime, commitTime);
          }
        };

        return originalProfiler({ ...props, onRender });
      };
    }
  }

  private interceptFetch() {
    const originalFetch = window.fetch;
    
    window.fetch = async (...args) => {
      const startTime = performance.now();
      const url = args[0] as string;
      
      try {
        const response = await originalFetch(...args);
        const duration = performance.now() - startTime;
        
        this.recordMetric({
          name: 'api-call',
          value: duration,
          timestamp: Date.now(),
          type: 'custom',
          metadata: {
            url,
            status: response.status,
            ok: response.ok
          }
        });

        // Track slow API calls
        if (duration > 3000) {
          this.emit('slowApiCall', { url, duration });
        }

        return response;
      } catch (error) {
        const duration = performance.now() - startTime;
        
        this.recordMetric({
          name: 'api-error',
          value: duration,
          timestamp: Date.now(),
          type: 'custom',
          metadata: {
            url,
            error: error instanceof Error ? error.message : 'Unknown error'
          }
        });

        throw error;
      }
    };
  }

  recordMetric(metric: PerformanceMetric) {
    this.metrics.push(metric);
    
    // Keep only last 1000 metrics
    if (this.metrics.length > 1000) {
      this.metrics = this.metrics.slice(-500);
    }

    // Emit metric event
    this.emit('metric', metric);
  }

  private checkThresholds() {
    this.thresholds.forEach((threshold, key) => {
      const metric = this.metrics.find(m => m.name === threshold.metric);
      
      if (metric) {
        if (metric.value > threshold.critical) {
          this.emit('criticalThreshold', { metric: key, value: metric.value });
          console.error(`Critical performance threshold exceeded for ${key}: ${metric.value}ms`);
        } else if (metric.value > threshold.warning) {
          this.emit('warningThreshold', { metric: key, value: metric.value });
          console.warn(`Warning performance threshold exceeded for ${key}: ${metric.value}ms`);
        }
      }
    });
  }

  private generateReport(): PerformanceReport {
    const apiMetrics = this.metrics.filter(m => m.name === 'api-call');
    const renderMetrics = this.metrics.filter(m => m.name === 'react-render');
    const errorMetrics = this.metrics.filter(m => m.name === 'api-error');
    
    const report: PerformanceReport = {
      metrics: this.metrics.slice(-100), // Last 100 metrics
      summary: {
        avgLoadTime: this.calculateAverage(this.metrics.filter(m => m.name === 'page-load-time')),
        avgRenderTime: this.calculateAverage(renderMetrics),
        avgApiResponseTime: this.calculateAverage(apiMetrics),
        errorRate: errorMetrics.length / (apiMetrics.length + errorMetrics.length) || 0
      },
      recommendations: this.generateRecommendations()
    };

    return report;
  }

  private calculateAverage(metrics: PerformanceMetric[]): number {
    if (metrics.length === 0) return 0;
    return metrics.reduce((sum, m) => sum + m.value, 0) / metrics.length;
  }

  private generateRecommendations(): string[] {
    const recommendations: string[] = [];
    
    // Check LCP
    const lcp = this.metrics.find(m => m.name === 'largest-contentful-paint');
    if (lcp && lcp.value > 2500) {
      recommendations.push('Optimize largest contentful paint: Consider lazy loading images and optimizing server response times');
    }

    // Check API response times
    const apiMetrics = this.metrics.filter(m => m.name === 'api-call');
    const avgApiTime = this.calculateAverage(apiMetrics);
    if (avgApiTime > 1000) {
      recommendations.push('API responses are slow: Consider implementing caching and optimizing database queries');
    }

    // Check React render times
    const renderMetrics = this.metrics.filter(m => m.name === 'react-render');
    const avgRenderTime = this.calculateAverage(renderMetrics);
    if (avgRenderTime > 16) {
      recommendations.push('React components are rendering slowly: Consider using React.memo and optimizing component updates');
    }

    // Check error rate
    const errorRate = this.generateReport().summary.errorRate;
    if (errorRate > 0.05) {
      recommendations.push('High error rate detected: Review error logs and implement better error handling');
    }

    return recommendations;
  }

  private async sendReport() {
    const report = this.generateReport();
    
    try {
      await fetch('/api/monitoring/performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...report,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
          url: window.location.href
        })
      });
    } catch (error) {
      console.error('Failed to send performance report:', error);
    }
  }

  getMetrics(): PerformanceMetric[] {
    return [...this.metrics];
  }

  getReport(): PerformanceReport {
    return this.generateReport();
  }

  clearMetrics() {
    this.metrics = [];
  }

  stopMonitoring() {
    this.isMonitoring = false;
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

// Export singleton instance
export const performanceMonitor = PerformanceMonitor.getInstance();