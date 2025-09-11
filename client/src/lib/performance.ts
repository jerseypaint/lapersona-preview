// Performance monitoring utilities with Core Web Vitals

interface PerformanceMetric {
  name: string;
  value: number;
  delta?: number;
  id?: string;
  entries?: PerformanceEntry[];
  navigationType?: string;
}

// Core Web Vitals thresholds
const WEB_VITALS_THRESHOLDS = {
  FCP: { good: 1800, needsImprovement: 3000 },
  LCP: { good: 2500, needsImprovement: 4000 },
  FID: { good: 100, needsImprovement: 300 },
  CLS: { good: 0.1, needsImprovement: 0.25 },
  TTFB: { good: 800, needsImprovement: 1800 },
  INP: { good: 200, needsImprovement: 500 },
};

// Performance Observer for monitoring
class PerformanceMonitor {
  private metrics: Map<string, PerformanceMetric> = new Map();
  private observers: PerformanceObserver[] = [];
  private reportCallback?: (metrics: PerformanceMetric[]) => void;

  constructor() {
    if (typeof window !== "undefined" && "PerformanceObserver" in window) {
      this.initializeObservers();
    }
  }

  private initializeObservers() {
    // Observe Largest Contentful Paint (LCP)
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        const metric: PerformanceMetric = {
          name: "LCP",
          value: lastEntry.renderTime || lastEntry.loadTime,
          entries: entries as PerformanceEntry[],
        };
        this.recordMetric(metric);
      });
      lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
      this.observers.push(lcpObserver);
    } catch (e) {
      console.debug("LCP observer not supported");
    }

    // Observe First Input Delay (FID)
    try {
      const fidObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const firstEntry = entries[0] as any;
        const metric: PerformanceMetric = {
          name: "FID",
          value: firstEntry.processingStart - firstEntry.startTime,
          entries: entries as PerformanceEntry[],
        };
        this.recordMetric(metric);
      });
      fidObserver.observe({ type: "first-input", buffered: true });
      this.observers.push(fidObserver);
    } catch (e) {
      console.debug("FID observer not supported");
    }

    // Observe Cumulative Layout Shift (CLS)
    try {
      let clsValue = 0;
      let clsEntries: PerformanceEntry[] = [];
      
      const clsObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            clsEntries.push(entry);
          }
        });
        
        const metric: PerformanceMetric = {
          name: "CLS",
          value: clsValue,
          entries: clsEntries,
        };
        this.recordMetric(metric);
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });
      this.observers.push(clsObserver);
    } catch (e) {
      console.debug("CLS observer not supported");
    }

    // Observe First Contentful Paint (FCP)
    try {
      const fcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const fcpEntry = entries.find((entry) => entry.name === "first-contentful-paint");
        if (fcpEntry) {
          const metric: PerformanceMetric = {
            name: "FCP",
            value: fcpEntry.startTime,
            entries: [fcpEntry],
          };
          this.recordMetric(metric);
        }
      });
      fcpObserver.observe({ type: "paint", buffered: true });
      this.observers.push(fcpObserver);
    } catch (e) {
      console.debug("FCP observer not supported");
    }

    // Observe Time to First Byte (TTFB)
    this.measureTTFB();

    // Observe Interaction to Next Paint (INP)
    this.observeINP();
  }

  private measureTTFB() {
    if (typeof window !== "undefined" && window.performance?.timing) {
      const navigationEntry = performance.getEntriesByType("navigation")[0] as any;
      if (navigationEntry) {
        const ttfb = navigationEntry.responseStart - navigationEntry.requestStart;
        const metric: PerformanceMetric = {
          name: "TTFB",
          value: ttfb,
          navigationType: navigationEntry.type,
        };
        this.recordMetric(metric);
      }
    }
  }

  private observeINP() {
    if (!("PerformanceEventTiming" in window)) return;

    let maxDuration = 0;
    const processedEntries = new WeakSet();

    try {
      const inpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries() as any[];
        
        entries.forEach((entry) => {
          if (entry.interactionId && !processedEntries.has(entry)) {
            processedEntries.add(entry);
            if (entry.duration > maxDuration) {
              maxDuration = entry.duration;
              const metric: PerformanceMetric = {
                name: "INP",
                value: maxDuration,
                entries: [entry],
              };
              this.recordMetric(metric);
            }
          }
        });
      });
      
      inpObserver.observe({ type: "event", buffered: true, durationThreshold: 40 });
      this.observers.push(inpObserver);
    } catch (e) {
      console.debug("INP observer not supported");
    }
  }

  private recordMetric(metric: PerformanceMetric) {
    this.metrics.set(metric.name, metric);
    
    // Log to console in development
    if (process.env.NODE_ENV === "development") {
      const threshold = WEB_VITALS_THRESHOLDS[metric.name as keyof typeof WEB_VITALS_THRESHOLDS];
      if (threshold) {
        const rating = metric.value <= threshold.good ? "good" : 
                      metric.value <= threshold.needsImprovement ? "needs improvement" : "poor";
        console.log(`[Performance] ${metric.name}: ${metric.value.toFixed(2)}ms (${rating})`);
      }
    }

    // Call report callback if set
    if (this.reportCallback) {
      this.reportCallback(Array.from(this.metrics.values()));
    }
  }

  // Public methods
  public getMetrics(): PerformanceMetric[] {
    return Array.from(this.metrics.values());
  }

  public onReport(callback: (metrics: PerformanceMetric[]) => void) {
    this.reportCallback = callback;
  }

  public mark(name: string) {
    if (typeof window !== "undefined" && window.performance?.mark) {
      performance.mark(name);
    }
  }

  public measure(name: string, startMark: string, endMark?: string) {
    if (typeof window !== "undefined" && window.performance?.measure) {
      try {
        const measure = endMark 
          ? performance.measure(name, startMark, endMark)
          : performance.measure(name, startMark);
        
        const metric: PerformanceMetric = {
          name,
          value: measure.duration,
        };
        this.recordMetric(metric);
        return measure.duration;
      } catch (e) {
        console.debug(`Failed to measure ${name}`);
      }
    }
    return 0;
  }

  public clearMarks(name?: string) {
    if (typeof window !== "undefined" && window.performance?.clearMarks) {
      performance.clearMarks(name);
    }
  }

  public clearMeasures(name?: string) {
    if (typeof window !== "undefined" && window.performance?.clearMeasures) {
      performance.clearMeasures(name);
    }
  }

  public destroy() {
    this.observers.forEach((observer) => observer.disconnect());
    this.observers = [];
    this.metrics.clear();
  }
}

// Singleton instance
let performanceMonitor: PerformanceMonitor | null = null;

export function getPerformanceMonitor(): PerformanceMonitor {
  if (!performanceMonitor && typeof window !== "undefined") {
    performanceMonitor = new PerformanceMonitor();
  }
  return performanceMonitor!;
}

// Utility functions for common performance patterns
export function measureComponentRender(componentName: string) {
  const monitor = getPerformanceMonitor();
  const startMark = `${componentName}-render-start`;
  const endMark = `${componentName}-render-end`;
  
  return {
    start: () => monitor.mark(startMark),
    end: () => {
      monitor.mark(endMark);
      return monitor.measure(`${componentName}-render`, startMark, endMark);
    },
  };
}

// Request Idle Callback wrapper
export function requestIdleCallback(
  callback: () => void,
  options?: { timeout?: number }
): number {
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    return (window as any).requestIdleCallback(callback, options);
  }
  // Fallback to setTimeout
  return window.setTimeout(callback, 1);
}

export function cancelIdleCallback(handle: number): void {
  if (typeof window !== "undefined" && "cancelIdleCallback" in window) {
    (window as any).cancelIdleCallback(handle);
  } else {
    window.clearTimeout(handle);
  }
}

// Debounce function for performance
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return function (this: any, ...args: Parameters<T>) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}

// Throttle function for performance
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Memory usage monitoring
export function getMemoryUsage() {
  if (typeof window !== "undefined" && (window.performance as any)?.memory) {
    const memory = (window.performance as any).memory;
    return {
      usedJSHeapSize: memory.usedJSHeapSize,
      totalJSHeapSize: memory.totalJSHeapSize,
      jsHeapSizeLimit: memory.jsHeapSizeLimit,
      percentUsed: (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100,
    };
  }
  return null;
}

// Network information
export function getNetworkInfo() {
  if (typeof window !== "undefined" && "connection" in navigator) {
    const connection = (navigator as any).connection;
    return {
      effectiveType: connection.effectiveType,
      downlink: connection.downlink,
      rtt: connection.rtt,
      saveData: connection.saveData,
    };
  }
  return null;
}

// Export performance report sender
export function sendPerformanceReport(endpoint: string, metrics: PerformanceMetric[]) {
  if (typeof window !== "undefined" && window.fetch) {
    const data = {
      metrics,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      memory: getMemoryUsage(),
      network: getNetworkInfo(),
    };

    // Use sendBeacon if available for reliability
    if (navigator.sendBeacon) {
      navigator.sendBeacon(endpoint, JSON.stringify(data));
    } else {
      // Fallback to fetch
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        keepalive: true,
      }).catch((error) => {
        console.debug("Failed to send performance report:", error);
      });
    }
  }
}