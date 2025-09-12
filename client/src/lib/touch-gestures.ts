interface TouchGestureOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onPinchZoom?: (scale: number) => void;
  onLongPress?: (event: TouchEvent) => void;
  onDoubleTap?: () => void;
  onPullToRefresh?: () => void;
  threshold?: number;
  longPressDelay?: number;
}

export class TouchGestureHandler {
  private element: HTMLElement;
  private options: TouchGestureOptions;
  private startX = 0;
  private startY = 0;
  private startTime = 0;
  private longPressTimer: ReturnType<typeof setTimeout> | null = null;
  private lastTapTime = 0;
  private initialDistance = 0;
  private isPinching = false;
  private pullDistance = 0;
  private isPulling = false;

  constructor(element: HTMLElement, options: TouchGestureOptions = {}) {
    this.element = element;
    this.options = {
      threshold: 50,
      longPressDelay: 500,
      ...options,
    };

    this.init();
  }

  private init() {
    // Touch events
    this.element.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
    this.element.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
    this.element.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });
    this.element.addEventListener('touchcancel', this.handleTouchCancel.bind(this), { passive: false });

    // Prevent default zoom on double tap
    let lastTouchEnd = 0;
    this.element.addEventListener('touchend', (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, { passive: false });
  }

  private handleTouchStart(e: TouchEvent) {
    const touch = e.touches[0];
    this.startX = touch.clientX;
    this.startY = touch.clientY;
    this.startTime = Date.now();

    // Handle pinch zoom
    if (e.touches.length === 2) {
      this.isPinching = true;
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      this.initialDistance = this.getDistance(touch1, touch2);
    }

    // Long press detection
    if (this.options.onLongPress) {
      this.longPressTimer = setTimeout(() => {
        if (this.options.onLongPress) {
          this.options.onLongPress(e);
        }
      }, this.options.longPressDelay);
    }

    // Pull to refresh detection
    if (this.options.onPullToRefresh && window.scrollY === 0) {
      this.isPulling = true;
      this.pullDistance = 0;
    }
  }

  private handleTouchMove(e: TouchEvent) {
    // Cancel long press if moving
    if (this.longPressTimer) {
      const touch = e.touches[0];
      const moveX = Math.abs(touch.clientX - this.startX);
      const moveY = Math.abs(touch.clientY - this.startY);
      
      if (moveX > 10 || moveY > 10) {
        clearTimeout(this.longPressTimer);
        this.longPressTimer = null;
      }
    }

    // Handle pinch zoom
    if (this.isPinching && e.touches.length === 2 && this.options.onPinchZoom) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const currentDistance = this.getDistance(touch1, touch2);
      const scale = currentDistance / this.initialDistance;
      this.options.onPinchZoom(scale);
      e.preventDefault();
    }

    // Handle pull to refresh
    if (this.isPulling && this.options.onPullToRefresh) {
      const touch = e.touches[0];
      const deltaY = touch.clientY - this.startY;
      
      if (deltaY > 0 && window.scrollY === 0) {
        this.pullDistance = deltaY;
        e.preventDefault();
        
        // Visual feedback for pull to refresh
        if (this.pullDistance > 100) {
          this.element.style.transform = `translateY(${Math.min(this.pullDistance * 0.5, 150)}px)`;
        }
      }
    }
  }

  private handleTouchEnd(e: TouchEvent) {
    const endTime = Date.now();
    const timeDiff = endTime - this.startTime;

    // Clear long press timer
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }

    // Handle pull to refresh
    if (this.isPulling) {
      this.isPulling = false;
      this.element.style.transform = '';
      
      if (this.pullDistance > 100 && this.options.onPullToRefresh) {
        this.options.onPullToRefresh();
      }
      this.pullDistance = 0;
    }

    // Reset pinch
    if (this.isPinching) {
      this.isPinching = false;
      this.initialDistance = 0;
    }

    // Skip if no touches (pinch end)
    if (e.changedTouches.length === 0) return;

    const touch = e.changedTouches[0];
    const endX = touch.clientX;
    const endY = touch.clientY;
    const diffX = endX - this.startX;
    const diffY = endY - this.startY;
    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);

    // Double tap detection
    if (timeDiff < 300 && absX < 10 && absY < 10) {
      if (endTime - this.lastTapTime < 300 && this.options.onDoubleTap) {
        this.options.onDoubleTap();
        this.lastTapTime = 0;
      } else {
        this.lastTapTime = endTime;
      }
    }

    // Swipe detection
    if (timeDiff < 1000) {
      const threshold = this.options.threshold || 50;
      
      // Horizontal swipe
      if (absX > threshold && absX > absY) {
        if (diffX > 0 && this.options.onSwipeRight) {
          this.options.onSwipeRight();
        } else if (diffX < 0 && this.options.onSwipeLeft) {
          this.options.onSwipeLeft();
        }
      }
      
      // Vertical swipe
      if (absY > threshold && absY > absX) {
        if (diffY > 0 && this.options.onSwipeDown) {
          this.options.onSwipeDown();
        } else if (diffY < 0 && this.options.onSwipeUp) {
          this.options.onSwipeUp();
        }
      }
    }
  }

  private handleTouchCancel() {
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }
    this.isPinching = false;
    this.isPulling = false;
    this.element.style.transform = '';
  }

  private getDistance(touch1: Touch, touch2: Touch): number {
    const dx = touch2.clientX - touch1.clientX;
    const dy = touch2.clientY - touch1.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  public destroy() {
    this.element.removeEventListener('touchstart', this.handleTouchStart.bind(this));
    this.element.removeEventListener('touchmove', this.handleTouchMove.bind(this));
    this.element.removeEventListener('touchend', this.handleTouchEnd.bind(this));
    this.element.removeEventListener('touchcancel', this.handleTouchCancel.bind(this));
    
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
    }
  }
}

// Utility function to add touch gestures to an element
export function addTouchGestures(element: HTMLElement, options: TouchGestureOptions): TouchGestureHandler {
  return new TouchGestureHandler(element, options);
}

// React hook for touch gestures
import { useEffect, useRef } from 'react';

export function useTouchGestures(options: TouchGestureOptions) {
  const ref = useRef<HTMLElement>(null);
  const handlerRef = useRef<TouchGestureHandler | null>(null);

  useEffect(() => {
    if (ref.current && !handlerRef.current) {
      handlerRef.current = new TouchGestureHandler(ref.current, options);
    }

    return () => {
      if (handlerRef.current) {
        handlerRef.current.destroy();
        handlerRef.current = null;
      }
    };
  }, []);

  return ref;
}

// Passive event listener utility
export function addPassiveEventListener(
  element: HTMLElement | Window,
  event: string,
  handler: EventListener,
  options?: AddEventListenerOptions
) {
  element.addEventListener(event, handler, { passive: true, ...options });
  
  return () => {
    element.removeEventListener(event, handler);
  };
}