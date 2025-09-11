// Observer Pattern Implementation for Event-Driven Architecture

interface Observer {
  update(data: any): void;
  id: string;
}

interface Subject {
  attach(observer: Observer): void;
  detach(observer: Observer): void;
  notify(data: any): void;
}

// Event-driven system using Observer pattern
export class EventManager implements Subject {
  private static instance: EventManager;
  private observers: Map<string, Set<Observer>> = new Map();
  private eventHistory: Array<{ event: string; data: any; timestamp: Date }> = [];
  
  private constructor() {}
  
  static getInstance(): EventManager {
    if (!EventManager.instance) {
      EventManager.instance = new EventManager();
    }
    return EventManager.instance;
  }
  
  attach(observer: Observer, eventType?: string): void {
    const key = eventType || 'all';
    if (!this.observers.has(key)) {
      this.observers.set(key, new Set());
    }
    this.observers.get(key)!.add(observer);
  }
  
  detach(observer: Observer, eventType?: string): void {
    const key = eventType || 'all';
    const observerSet = this.observers.get(key);
    if (observerSet) {
      observerSet.delete(observer);
    }
  }
  
  notify(data: any, eventType?: string): void {
    const key = eventType || 'all';
    
    // Record event
    this.eventHistory.push({
      event: key,
      data,
      timestamp: new Date()
    });
    
    // Notify specific observers
    const observerSet = this.observers.get(key);
    if (observerSet) {
      observerSet.forEach(observer => observer.update(data));
    }
    
    // Notify 'all' observers
    if (key !== 'all') {
      const allObservers = this.observers.get('all');
      if (allObservers) {
        allObservers.forEach(observer => observer.update({ type: key, data }));
      }
    }
  }
  
  getEventHistory(limit?: number): any[] {
    return this.eventHistory.slice(-(limit || 100));
  }
}

// Concrete Observer implementations
export class PerformanceObserver implements Observer {
  id: string;
  
  constructor(id: string) {
    this.id = id;
  }
  
  update(data: any): void {
    if (data.responseTime > 3000) {
      console.warn(`Performance degradation detected: ${data.responseTime}ms`);
    }
  }
}

export class ErrorObserver implements Observer {
  id: string;
  private errorCount: number = 0;
  
  constructor(id: string) {
    this.id = id;
  }
  
  update(data: any): void {
    this.errorCount++;
    
    if (this.errorCount > 10) {
      console.error('High error rate detected!');
      // Trigger alert or recovery mechanism
    }
  }
}

export class CacheObserver implements Observer {
  id: string;
  
  constructor(id: string) {
    this.id = id;
  }
  
  update(data: any): void {
    if (data.hitRate < 0.5) {
      console.warn('Low cache hit rate:', data.hitRate);
      // Trigger cache optimization
    }
  }
}

// Usage example
export function setupObservers() {
  const eventManager = EventManager.getInstance();
  
  // Attach observers
  eventManager.attach(new PerformanceObserver('perf-1'), 'performance');
  eventManager.attach(new ErrorObserver('error-1'), 'error');
  eventManager.attach(new CacheObserver('cache-1'), 'cache');
  
  return eventManager;
}