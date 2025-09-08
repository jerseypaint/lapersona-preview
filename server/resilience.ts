import { Request, Response, NextFunction } from 'express';

interface RetryOptions {
  maxAttempts?: number;
  delay?: number;
  backoffMultiplier?: number;
  maxDelay?: number;
  shouldRetry?: (error: any) => boolean;
}

interface CircuitBreakerOptions {
  failureThreshold?: number;
  resetTimeout?: number;
  halfOpenRequests?: number;
}

// Retry logic with exponential backoff
export class RetryManager {
  static async withRetry<T>(
    fn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<T> {
    const {
      maxAttempts = 3,
      delay = 100,
      backoffMultiplier = 2,
      maxDelay = 5000,
      shouldRetry = () => true
    } = options;

    let lastError: any;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        
        if (attempt === maxAttempts || !shouldRetry(error)) {
          throw error;
        }
        
        // Calculate delay with exponential backoff
        const currentDelay = Math.min(
          delay * Math.pow(backoffMultiplier, attempt - 1),
          maxDelay
        );
        
        // Add jitter to prevent thundering herd
        const jitter = Math.random() * currentDelay * 0.1;
        
        await new Promise(resolve => setTimeout(resolve, currentDelay + jitter));
      }
    }
    
    throw lastError;
  }

  // Decorator for automatic retry
  static retryable(options: RetryOptions = {}) {
    return function(target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const originalMethod = descriptor.value;
      
      descriptor.value = async function(...args: any[]) {
        return RetryManager.withRetry(
          () => originalMethod.apply(this, args),
          options
        );
      };
      
      return descriptor;
    };
  }
}

// Circuit breaker pattern for fault tolerance
export class CircuitBreaker {
  private state: 'closed' | 'open' | 'half-open' = 'closed';
  private failures: number = 0;
  private successCount: number = 0;
  private lastFailureTime?: Date;
  private halfOpenRequestCount: number = 0;

  constructor(
    private name: string,
    private options: CircuitBreakerOptions = {}
  ) {
    this.options = {
      failureThreshold: 5,
      resetTimeout: 60000, // 1 minute
      halfOpenRequests: 3,
      ...options
    };
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    // Check if circuit should transition from open to half-open
    this.checkStateTransition();

    if (this.state === 'open') {
      throw new Error(`Circuit breaker ${this.name} is open`);
    }

    if (this.state === 'half-open' && 
        this.halfOpenRequestCount >= (this.options.halfOpenRequests || 3)) {
      throw new Error(`Circuit breaker ${this.name} is testing`);
    }

    try {
      if (this.state === 'half-open') {
        this.halfOpenRequestCount++;
      }

      const result = await fn();
      
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess() {
    if (this.state === 'half-open') {
      this.successCount++;
      
      // Close circuit if enough successful requests
      if (this.successCount >= (this.options.halfOpenRequests || 3)) {
        this.state = 'closed';
        this.failures = 0;
        this.successCount = 0;
        this.halfOpenRequestCount = 0;
      }
    } else {
      this.failures = 0;
    }
  }

  private onFailure() {
    this.failures++;
    this.lastFailureTime = new Date();
    
    if (this.failures >= (this.options.failureThreshold || 5)) {
      this.state = 'open';
      this.successCount = 0;
      this.halfOpenRequestCount = 0;
    }
  }

  private checkStateTransition() {
    if (this.state === 'open' && this.lastFailureTime) {
      const timeSinceLastFailure = Date.now() - this.lastFailureTime.getTime();
      
      if (timeSinceLastFailure >= (this.options.resetTimeout || 60000)) {
        this.state = 'half-open';
        this.halfOpenRequestCount = 0;
        this.successCount = 0;
      }
    }
  }

  getState() {
    return {
      state: this.state,
      failures: this.failures,
      lastFailureTime: this.lastFailureTime
    };
  }
}

// Timeout wrapper for operations
export class TimeoutManager {
  static async withTimeout<T>(
    fn: () => Promise<T>,
    timeoutMs: number,
    errorMessage: string = 'Operation timed out'
  ): Promise<T> {
    return Promise.race([
      fn(),
      new Promise<T>((_, reject) => 
        setTimeout(() => reject(new Error(errorMessage)), timeoutMs)
      )
    ]);
  }

  static timeoutMiddleware(defaultTimeout: number = 30000) {
    return (req: Request, res: Response, next: NextFunction) => {
      // Set timeout for the request
      const timeout = setTimeout(() => {
        if (!res.headersSent) {
          res.status(503).json({
            message: "Request took too long to process. Please try again."
          });
        }
      }, defaultTimeout);

      // Clear timeout when response is sent
      const originalEnd = res.end;
      res.end = function(...args: any[]) {
        clearTimeout(timeout);
        return originalEnd.apply(res, args);
      };

      next();
    };
  }
}

// Graceful degradation manager
export class GracefulDegradation {
  private static degradedFeatures: Set<string> = new Set();
  private static featureHealth: Map<string, number> = new Map();

  static checkFeature(featureName: string): boolean {
    return !this.degradedFeatures.has(featureName);
  }

  static degradeFeature(featureName: string, duration: number = 300000) {
    this.degradedFeatures.add(featureName);
    
    // Auto-restore after duration
    setTimeout(() => {
      this.restoreFeature(featureName);
    }, duration);
  }

  static restoreFeature(featureName: string) {
    this.degradedFeatures.delete(featureName);
    this.featureHealth.set(featureName, 100);
  }

  static recordFeatureHealth(featureName: string, healthy: boolean) {
    const currentHealth = this.featureHealth.get(featureName) || 100;
    const newHealth = healthy 
      ? Math.min(100, currentHealth + 10)
      : Math.max(0, currentHealth - 20);
    
    this.featureHealth.set(featureName, newHealth);
    
    // Auto-degrade if health is too low
    if (newHealth < 30) {
      this.degradeFeature(featureName);
    }
  }

  static getStatus() {
    return {
      degradedFeatures: Array.from(this.degradedFeatures),
      featureHealth: Object.fromEntries(this.featureHealth)
    };
  }
}

// Resource pool for connection management
export class ResourcePool<T> {
  private available: T[] = [];
  private inUse: Set<T> = new Set();
  private waiting: Array<(resource: T) => void> = [];
  private createResource: () => Promise<T>;
  private destroyResource?: (resource: T) => Promise<void>;

  constructor(
    private options: {
      min: number;
      max: number;
      createFn: () => Promise<T>;
      destroyFn?: (resource: T) => Promise<void>;
      validateFn?: (resource: T) => Promise<boolean>;
      idleTimeout?: number;
    }
  ) {
    this.createResource = options.createFn;
    this.destroyResource = options.destroyFn;
    this.initialize();
  }

  private async initialize() {
    // Create minimum resources
    for (let i = 0; i < this.options.min; i++) {
      try {
        const resource = await this.createResource();
        this.available.push(resource);
      } catch (error) {
        console.error('Failed to create resource:', error);
      }
    }
  }

  async acquire(): Promise<T> {
    // Return available resource
    if (this.available.length > 0) {
      const resource = this.available.pop()!;
      
      // Validate resource if validator provided
      if (this.options.validateFn) {
        const valid = await this.options.validateFn(resource);
        if (!valid) {
          // Destroy invalid resource and create new one
          if (this.destroyResource) {
            await this.destroyResource(resource);
          }
          return this.acquire();
        }
      }
      
      this.inUse.add(resource);
      return resource;
    }

    // Create new resource if under max
    if (this.available.length + this.inUse.size < this.options.max) {
      const resource = await this.createResource();
      this.inUse.add(resource);
      return resource;
    }

    // Wait for resource to become available
    return new Promise((resolve) => {
      this.waiting.push(resolve);
    });
  }

  async release(resource: T) {
    this.inUse.delete(resource);
    
    // Give to waiting request
    if (this.waiting.length > 0) {
      const resolve = this.waiting.shift()!;
      this.inUse.add(resource);
      resolve(resource);
      return;
    }
    
    // Return to pool
    this.available.push(resource);
    
    // Destroy excess resources
    if (this.available.length > this.options.min) {
      const excess = this.available.pop()!;
      if (this.destroyResource) {
        await this.destroyResource(excess);
      }
    }
  }

  async drain() {
    // Wait for all in-use resources
    while (this.inUse.size > 0) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Destroy all resources
    if (this.destroyResource) {
      for (const resource of this.available) {
        await this.destroyResource(resource);
      }
    }
    
    this.available = [];
  }

  getStats() {
    return {
      available: this.available.length,
      inUse: this.inUse.size,
      waiting: this.waiting.length,
      total: this.available.length + this.inUse.size
    };
  }
}

// Export singleton instances
export const retryManager = RetryManager;
export const timeoutManager = TimeoutManager;
export const gracefulDegradation = GracefulDegradation;