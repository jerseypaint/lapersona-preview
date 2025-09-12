// Virtual scrolling implementation for high-performance list rendering
import { useEffect, useRef, useState, useCallback } from 'react';

interface VirtualScrollOptions {
  itemHeight: number | ((index: number) => number);
  containerHeight: number;
  overscan?: number;
  scrollDebounce?: number;
  preloadImages?: boolean;
}

interface VirtualScrollReturn<T> {
  visibleItems: T[];
  totalHeight: number;
  offsetY: number;
  containerRef: React.RefObject<HTMLDivElement>;
  scrollToIndex: (index: number) => void;
  isItemVisible: (index: number) => boolean;
}

export function useVirtualScroll<T>(
  items: T[],
  options: VirtualScrollOptions
): VirtualScrollReturn<T> {
  const {
    itemHeight,
    containerHeight,
    overscan = 3,
    scrollDebounce = 10,
    preloadImages = true,
  } = options;

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout>();
  const [scrollTop, setScrollTop] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  // Calculate item heights
  const getItemHeight = useCallback(
    (index: number) => {
      return typeof itemHeight === 'function' ? itemHeight(index) : itemHeight;
    },
    [itemHeight]
  );

  // Calculate total height
  const totalHeight = items.reduce((acc, _, index) => {
    return acc + getItemHeight(index);
  }, 0);

  // Calculate visible range
  const getVisibleRange = useCallback(() => {
    let accumulatedHeight = 0;
    let startIndex = 0;
    let endIndex = items.length - 1;

    // Find start index
    for (let i = 0; i < items.length; i++) {
      const height = getItemHeight(i);
      if (accumulatedHeight + height > scrollTop) {
        startIndex = Math.max(0, i - overscan);
        break;
      }
      accumulatedHeight += height;
    }

    // Find end index
    accumulatedHeight = 0;
    for (let i = startIndex; i < items.length; i++) {
      if (accumulatedHeight > containerHeight + scrollTop) {
        endIndex = Math.min(items.length - 1, i + overscan);
        break;
      }
      accumulatedHeight += getItemHeight(i);
    }

    return { startIndex, endIndex };
  }, [items.length, scrollTop, containerHeight, overscan, getItemHeight]);

  const { startIndex, endIndex } = getVisibleRange();
  const visibleItems = items.slice(startIndex, endIndex + 1);

  // Calculate offset for positioning
  const offsetY = items
    .slice(0, startIndex)
    .reduce((acc, _, index) => acc + getItemHeight(index), 0);

  // Handle scroll
  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;

    const newScrollTop = containerRef.current.scrollTop;
    setScrollTop(newScrollTop);
    setIsScrolling(true);

    // Debounce scroll end detection
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, scrollDebounce);
  }, [scrollDebounce]);

  // Scroll to specific index
  const scrollToIndex = useCallback(
    (index: number) => {
      if (!containerRef.current) return;

      let targetScrollTop = 0;
      for (let i = 0; i < index; i++) {
        targetScrollTop += getItemHeight(i);
      }

      containerRef.current.scrollTop = targetScrollTop;
    },
    [getItemHeight]
  );

  // Check if item is visible
  const isItemVisible = useCallback(
    (index: number) => {
      return index >= startIndex && index <= endIndex;
    },
    [startIndex, endIndex]
  );

  // Attach scroll listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [handleScroll]);

  return {
    visibleItems,
    totalHeight,
    offsetY,
    containerRef,
    scrollToIndex,
    isItemVisible,
  };
}

// Intersection Observer for lazy loading
interface IntersectionOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export function useIntersectionObserver(
  ref: React.RefObject<Element>,
  options?: IntersectionOptions
): boolean {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        root: options?.root || null,
        rootMargin: options?.rootMargin || '50px',
        threshold: options?.threshold || 0.01,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, options?.root, options?.rootMargin, options?.threshold]);

  return isIntersecting;
}

// Optimized list component wrapper
interface VirtualListProps<T> {
  items: T[];
  itemHeight: number | ((index: number) => number);
  renderItem: (item: T, index: number) => React.ReactNode;
  containerHeight?: number;
  className?: string;
  overscan?: number;
  onScrollEnd?: () => void;
}

export function VirtualList<T>({
  items,
  itemHeight,
  renderItem,
  containerHeight = 600,
  className = '',
  overscan = 3,
  onScrollEnd,
}: VirtualListProps<T>) {
  const {
    visibleItems,
    totalHeight,
    offsetY,
    containerRef,
    scrollToIndex,
  } = useVirtualScroll(items, {
    itemHeight,
    containerHeight,
    overscan,
  });

  const handleScrollEnd = useCallback(() => {
    if (onScrollEnd && containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        onScrollEnd();
      }
    }
  }, [onScrollEnd, containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScrollEnd, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScrollEnd);
    };
  }, [handleScrollEnd, containerRef]);

  const startIndex = items.indexOf(visibleItems[0]);

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div
          style={{
            transform: `translateY(${offsetY}px)`,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
          }}
        >
          {visibleItems.map((item, index) => (
            <div key={startIndex + index}>
              {renderItem(item, startIndex + index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Image preloader utility
export class ImagePreloader {
  private cache: Map<string, HTMLImageElement> = new Map();
  private loading: Set<string> = new Set();

  preload(urls: string[]): Promise<void[]> {
    const promises = urls.map(url => this.loadImage(url));
    return Promise.all(promises);
  }

  private loadImage(url: string): Promise<void> {
    if (this.cache.has(url)) {
      return Promise.resolve();
    }

    if (this.loading.has(url)) {
      return new Promise((resolve) => {
        const checkInterval = setInterval(() => {
          if (this.cache.has(url)) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 50);
      });
    }

    this.loading.add(url);

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.cache.set(url, img);
        this.loading.delete(url);
        resolve();
      };
      img.onerror = () => {
        this.loading.delete(url);
        reject(new Error(`Failed to load image: ${url}`));
      };
      img.src = url;
    });
  }

  isLoaded(url: string): boolean {
    return this.cache.has(url);
  }

  getImage(url: string): HTMLImageElement | null {
    return this.cache.get(url) || null;
  }
}

// Create singleton instance
export const imagePreloader = new ImagePreloader();

// Performance monitoring
export function measureScrollPerformance(
  callback: () => void
): () => void {
  let lastTime = 0;
  let frames = 0;
  let fps = 0;

  const measure = () => {
    const now = performance.now();
    frames++;

    if (now >= lastTime + 1000) {
      fps = Math.round((frames * 1000) / (now - lastTime));
      frames = 0;
      lastTime = now;

      if (fps < 30) {
        console.warn(`Low FPS detected: ${fps}`);
      }
    }

    callback();
  };

  return measure;
}

export default useVirtualScroll;