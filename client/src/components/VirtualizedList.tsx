import { useRef, useEffect, useState, useCallback, memo } from "react";
import { throttle } from "@/lib/performance";

interface VirtualizedListProps<T> {
  items: T[];
  itemHeight: number | ((index: number) => number);
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
  estimatedItemHeight?: number;
  onScroll?: (scrollTop: number) => void;
  getItemKey?: (item: T, index: number) => string | number;
}

function VirtualizedListComponent<T>({
  items,
  itemHeight,
  renderItem,
  overscan = 3,
  className = "",
  estimatedItemHeight = 100,
  onScroll,
  getItemKey,
}: VirtualizedListProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollElementRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const [itemHeights, setItemHeights] = useState<Map<number, number>>(new Map());

  // Calculate item positions
  const getItemHeight = useCallback(
    (index: number): number => {
      if (typeof itemHeight === "function") {
        return itemHeights.get(index) || itemHeight(index) || estimatedItemHeight;
      }
      return itemHeight;
    },
    [itemHeight, itemHeights, estimatedItemHeight]
  );

  const getItemOffset = useCallback(
    (index: number): number => {
      let offset = 0;
      for (let i = 0; i < index; i++) {
        offset += getItemHeight(i);
      }
      return offset;
    },
    [getItemHeight]
  );

  const getTotalHeight = useCallback((): number => {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
      total += getItemHeight(i);
    }
    return total;
  }, [items.length, getItemHeight]);

  // Calculate visible range
  const getVisibleRange = useCallback((): { start: number; end: number } => {
    if (!containerHeight) {
      return { start: 0, end: 0 };
    }

    let accumulatedHeight = 0;
    let start = 0;
    let end = items.length - 1;

    // Find start index
    for (let i = 0; i < items.length; i++) {
      const height = getItemHeight(i);
      if (accumulatedHeight + height > scrollTop) {
        start = Math.max(0, i - overscan);
        break;
      }
      accumulatedHeight += height;
    }

    // Find end index
    accumulatedHeight = 0;
    for (let i = start; i < items.length; i++) {
      if (accumulatedHeight > scrollTop + containerHeight) {
        end = Math.min(items.length - 1, i + overscan);
        break;
      }
      accumulatedHeight += getItemHeight(i);
    }

    return { start, end };
  }, [scrollTop, containerHeight, items.length, getItemHeight, overscan]);

  // Handle scroll with throttling
  const handleScroll = useCallback(
    throttle((e: Event) => {
      const target = e.target as HTMLDivElement;
      const newScrollTop = target.scrollTop;
      setScrollTop(newScrollTop);
      onScroll?.(newScrollTop);
    }, 16), // ~60fps
    [onScroll]
  );

  // Handle resize
  const handleResize = useCallback(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.clientHeight);
    }
  }, []);

  // Setup observers
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Initial measurement
    setContainerHeight(container.clientHeight);

    // Add scroll listener
    container.addEventListener("scroll", handleScroll, { passive: true });

    // Add resize observer
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, [handleScroll, handleResize]);

  // Measure item heights for dynamic sizing
  const measureItem = useCallback((index: number, element: HTMLElement | null) => {
    if (!element) return;
    
    const height = element.getBoundingClientRect().height;
    setItemHeights((prev) => {
      const newMap = new Map(prev);
      if (newMap.get(index) !== height) {
        newMap.set(index, height);
        return newMap;
      }
      return prev;
    });
  }, []);

  const { start, end } = getVisibleRange();
  const totalHeight = getTotalHeight();
  const visibleItems = items.slice(start, end + 1);

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: "100%", position: "relative" }}
    >
      {/* Total height spacer */}
      <div
        style={{
          height: totalHeight,
          position: "relative",
        }}
      >
        {/* Visible items */}
        {visibleItems.map((item, index) => {
          const actualIndex = start + index;
          const offset = getItemOffset(actualIndex);
          const key = getItemKey ? getItemKey(item, actualIndex) : actualIndex;

          return (
            <div
              key={key}
              ref={(el) => measureItem(actualIndex, el)}
              style={{
                position: "absolute",
                top: offset,
                left: 0,
                right: 0,
                willChange: "transform",
              }}
            >
              {renderItem(item, actualIndex)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const VirtualizedList = memo(VirtualizedListComponent) as typeof VirtualizedListComponent;

// Virtualized grid component for product grids
interface VirtualizedGridProps<T> {
  items: T[];
  columns: number | { sm?: number; md?: number; lg?: number; xl?: number };
  itemHeight: number;
  gap?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
  getItemKey?: (item: T, index: number) => string | number;
}

function VirtualizedGridComponent<T>({
  items,
  columns,
  itemHeight,
  gap = 16,
  renderItem,
  overscan = 2,
  className = "",
  getItemKey,
}: VirtualizedGridProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const [columnCount, setColumnCount] = useState(
    typeof columns === "number" ? columns : columns.lg || 3
  );

  // Update column count based on screen size
  useEffect(() => {
    if (typeof columns === "number") {
      setColumnCount(columns);
      return;
    }

    const updateColumns = () => {
      const width = window.innerWidth;
      if (width < 640 && columns.sm) {
        setColumnCount(columns.sm);
      } else if (width < 768 && columns.md) {
        setColumnCount(columns.md);
      } else if (width < 1024 && columns.lg) {
        setColumnCount(columns.lg);
      } else if (columns.xl) {
        setColumnCount(columns.xl);
      } else {
        setColumnCount(columns.lg || 3);
      }
    };

    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, [columns]);

  const rowHeight = itemHeight + gap;
  const rowCount = Math.ceil(items.length / columnCount);
  const totalHeight = rowCount * rowHeight;

  const getVisibleRange = useCallback((): { startRow: number; endRow: number } => {
    const startRow = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const endRow = Math.min(
      rowCount - 1,
      Math.ceil((scrollTop + containerHeight) / rowHeight) + overscan
    );
    return { startRow, endRow };
  }, [scrollTop, containerHeight, rowHeight, rowCount, overscan]);

  const handleScroll = useCallback(
    throttle((e: Event) => {
      const target = e.target as HTMLDivElement;
      setScrollTop(target.scrollTop);
    }, 16),
    []
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setContainerHeight(container.clientHeight);

    const resizeObserver = new ResizeObserver(() => {
      setContainerHeight(container.clientHeight);
    });

    container.addEventListener("scroll", handleScroll, { passive: true });
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, [handleScroll]);

  const { startRow, endRow } = getVisibleRange();
  const visibleRows = [];

  for (let row = startRow; row <= endRow; row++) {
    const rowItems = [];
    for (let col = 0; col < columnCount; col++) {
      const index = row * columnCount + col;
      if (index < items.length) {
        rowItems.push({ item: items[index], index });
      }
    }
    if (rowItems.length > 0) {
      visibleRows.push({ row, items: rowItems });
    }
  }

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: "100%", position: "relative" }}
    >
      <div
        style={{
          height: totalHeight,
          position: "relative",
        }}
      >
        {visibleRows.map(({ row, items: rowItems }) => (
          <div
            key={row}
            style={{
              position: "absolute",
              top: row * rowHeight,
              left: 0,
              right: 0,
              display: "grid",
              gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
              gap: `${gap}px`,
              willChange: "transform",
            }}
          >
            {rowItems.map(({ item, index }) => {
              const key = getItemKey ? getItemKey(item, index) : index;
              return <div key={key}>{renderItem(item, index)}</div>;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export const VirtualizedGrid = memo(VirtualizedGridComponent) as typeof VirtualizedGridComponent;