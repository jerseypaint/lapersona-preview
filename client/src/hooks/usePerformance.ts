import { useEffect, useRef, useCallback, useState } from "react";
import { getPerformanceMonitor, measureComponentRender, requestIdleCallback } from "@/lib/performance";

interface UsePerformanceOptions {
  componentName?: string;
  trackRender?: boolean;
  trackInteractions?: boolean;
  reportThreshold?: number;
}

export function usePerformance(options: UsePerformanceOptions = {}) {
  const {
    componentName = "Component",
    trackRender = true,
    trackInteractions = false,
    reportThreshold = 100,
  } = options;

  const renderMeasure = useRef<ReturnType<typeof measureComponentRender>>();
  const interactionStartRef = useRef<number>();

  // Track component render performance
  useEffect(() => {
    if (trackRender && componentName) {
      renderMeasure.current = measureComponentRender(componentName);
      renderMeasure.current.start();

      requestIdleCallback(() => {
        const duration = renderMeasure.current?.end() || 0;
        if (duration > reportThreshold) {
          console.warn(`[Performance] ${componentName} took ${duration.toFixed(2)}ms to render`);
        }
      });
    }
  }, [componentName, trackRender, reportThreshold]);

  // Track interaction performance
  const startInteraction = useCallback((interactionName: string) => {
    if (!trackInteractions) return;

    const monitor = getPerformanceMonitor();
    const markName = `${componentName}-${interactionName}-start`;
    monitor.mark(markName);
    interactionStartRef.current = performance.now();
    
    return () => {
      const endMarkName = `${componentName}-${interactionName}-end`;
      monitor.mark(endMarkName);
      const duration = monitor.measure(`${componentName}-${interactionName}`, markName, endMarkName);
      
      if (duration > reportThreshold) {
        console.warn(`[Performance] ${componentName} ${interactionName} took ${duration.toFixed(2)}ms`);
      }
      
      return duration;
    };
  }, [componentName, trackInteractions, reportThreshold]);

  // Get current metrics
  const getMetrics = useCallback(() => {
    const monitor = getPerformanceMonitor();
    return monitor.getMetrics();
  }, []);

  return {
    startInteraction,
    getMetrics,
  };
}

// Hook for lazy loading with intersection observer
interface UseLazyLoadOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useLazyLoad<T extends HTMLElement = HTMLDivElement>(
  options: UseLazyLoadOptions = {}
) {
  const { threshold = 0.01, rootMargin = "50px", triggerOnce = true } = options;
  const elementRef = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || (triggerOnce && hasBeenInView)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (triggerOnce) {
              setHasBeenInView(true);
              observer.disconnect();
            }
          } else if (!triggerOnce) {
            setIsInView(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, hasBeenInView]);

  return {
    ref: elementRef,
    isInView: triggerOnce ? hasBeenInView : isInView,
  };
}

// Hook for optimizing expensive computations
export function useDeferredValue<T>(value: T, delay: number = 500): T {
  const [deferredValue, setDeferredValue] = useState(value);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setDeferredValue(value);
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay]);

  return deferredValue;
}

// Hook for viewport visibility
export function usePageVisibility() {
  const [isVisible, setIsVisible] = useState(!document.hidden);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return isVisible;
}

// Hook for network status
export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionType, setConnectionType] = useState<string | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Check connection type if available
    if ("connection" in navigator) {
      const connection = (navigator as any).connection;
      setConnectionType(connection.effectiveType);

      const handleConnectionChange = () => {
        setConnectionType(connection.effectiveType);
      };

      connection.addEventListener("change", handleConnectionChange);

      return () => {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
        connection.removeEventListener("change", handleConnectionChange);
      };
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return { isOnline, connectionType };
}

