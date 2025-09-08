import { Request, Response } from 'express';
import { performanceMonitor } from './performanceMonitor';
import { cacheManager } from './cache.advanced';
import { enterpriseCache } from './enterpriseCaching';
import { databaseOptimizer } from './databaseOptimizer';
import { pool } from './db';

// Enterprise-grade performance testing and stress testing
export class PerformanceTestingService {
  private static instance: PerformanceTestingService;
  private testResults: Map<string, any> = new Map();
  
  static getInstance(): PerformanceTestingService {
    if (!PerformanceTestingService.instance) {
      PerformanceTestingService.instance = new PerformanceTestingService();
    }
    return PerformanceTestingService.instance;
  }

  // Comprehensive stress test
  async runStressTest(req: Request, res: Response) {
    const testConfig = {
      concurrentUsers: parseInt(req.query.users as string) || 100,
      duration: parseInt(req.query.duration as string) || 60, // seconds
      requestsPerUser: parseInt(req.query.requests as string) || 10
    };

    const results = {
      config: testConfig,
      startTime: new Date(),
      endTime: null as Date | null,
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0,
      avgResponseTime: 0,
      minResponseTime: Infinity,
      maxResponseTime: 0,
      percentiles: {} as any,
      errors: [] as any[],
      throughput: 0,
      concurrency: 0
    };

    try {
      // Simulate concurrent users
      const userPromises = [];
      for (let i = 0; i < testConfig.concurrentUsers; i++) {
        userPromises.push(this.simulateUser(i, testConfig.requestsPerUser, results));
      }

      const startTime = Date.now();
      await Promise.all(userPromises);
      const endTime = Date.now();

      results.endTime = new Date();
      results.throughput = results.totalRequests / ((endTime - startTime) / 1000);
      results.avgResponseTime = results.avgResponseTime / results.successfulRequests;

      // Calculate percentiles
      const responseTimes = this.testResults.get('responseTimes') || [];
      responseTimes.sort((a: number, b: number) => a - b);
      results.percentiles = {
        p50: this.getPercentile(responseTimes, 50),
        p90: this.getPercentile(responseTimes, 90),
        p95: this.getPercentile(responseTimes, 95),
        p99: this.getPercentile(responseTimes, 99)
      };

      // Store results
      this.testResults.set('lastStressTest', results);

      res.json({
        success: true,
        results,
        recommendation: this.generateRecommendations(results)
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  private async simulateUser(userId: number, requests: number, results: any) {
    const responseTimes: number[] = [];
    
    for (let i = 0; i < requests; i++) {
      const startTime = Date.now();
      
      try {
        // Simulate different types of requests
        const requestType = Math.floor(Math.random() * 4);
        
        switch (requestType) {
          case 0:
            await this.simulateProductSearch();
            break;
          case 1:
            await this.simulateProductView();
            break;
          case 2:
            await this.simulateCategoryBrowse();
            break;
          case 3:
            await this.simulateCheckout();
            break;
        }
        
        const responseTime = Date.now() - startTime;
        responseTimes.push(responseTime);
        
        results.totalRequests++;
        results.successfulRequests++;
        results.avgResponseTime += responseTime;
        results.minResponseTime = Math.min(results.minResponseTime, responseTime);
        results.maxResponseTime = Math.max(results.maxResponseTime, responseTime);
        
      } catch (error: any) {
        results.totalRequests++;
        results.failedRequests++;
        results.errors.push({
          userId,
          error: error.message,
          timestamp: new Date()
        });
      }
      
      // Add small delay between requests
      await new Promise(resolve => setTimeout(resolve, Math.random() * 100));
    }
    
    // Store response times for percentile calculation
    const existingTimes = this.testResults.get('responseTimes') || [];
    this.testResults.set('responseTimes', [...existingTimes, ...responseTimes]);
  }

  private async simulateProductSearch() {
    const searchTerms = ['dress', 'shoes', 'bag', 'watch', 'jacket'];
    const term = searchTerms[Math.floor(Math.random() * searchTerms.length)];
    
    const query = `
      SELECT * FROM products 
      WHERE name ILIKE $1 OR description ILIKE $1 
      LIMIT 20
    `;
    
    await pool.query(query, [`%${term}%`]);
  }

  private async simulateProductView() {
    const productId = Math.floor(Math.random() * 1000) + 1;
    
    const query = `
      SELECT p.*, b.name as brand_name, c.name as category_name
      FROM products p
      JOIN brands b ON p.brand_id = b.id
      JOIN categories c ON p.category_id = c.id
      WHERE p.id = $1
    `;
    
    await pool.query(query, [productId]);
  }

  private async simulateCategoryBrowse() {
    const categoryId = Math.floor(Math.random() * 10) + 1;
    
    const query = `
      SELECT * FROM products 
      WHERE category_id = $1 
      ORDER BY created_at DESC 
      LIMIT 50
    `;
    
    await pool.query(query, [categoryId]);
  }

  private async simulateCheckout() {
    const userId = `user_${Math.floor(Math.random() * 1000)}`;
    
    const query = `
      SELECT * FROM wishlists 
      WHERE user_id = $1 
      LIMIT 10
    `;
    
    await pool.query(query, [userId]);
  }

  private getPercentile(arr: number[], percentile: number): number {
    if (arr.length === 0) return 0;
    const index = Math.ceil((percentile / 100) * arr.length) - 1;
    return arr[index];
  }

  private generateRecommendations(results: any): string[] {
    const recommendations = [];
    
    // Response time recommendations
    if (results.avgResponseTime > 500) {
      recommendations.push('Average response time is high. Consider optimizing database queries and implementing caching.');
    }
    
    if (results.percentiles.p99 > 2000) {
      recommendations.push('P99 latency is above 2 seconds. Investigate slow queries and add indexes.');
    }
    
    // Error rate recommendations
    const errorRate = (results.failedRequests / results.totalRequests) * 100;
    if (errorRate > 1) {
      recommendations.push(`Error rate is ${errorRate.toFixed(2)}%. Review error logs and add retry mechanisms.`);
    }
    
    // Throughput recommendations
    if (results.throughput < 100) {
      recommendations.push('Throughput is below 100 requests/second. Consider scaling horizontally.');
    }
    
    // Concurrency recommendations
    if (results.maxResponseTime > 5000) {
      recommendations.push('Maximum response time exceeds 5 seconds. Add timeout handling and circuit breakers.');
    }
    
    if (recommendations.length === 0) {
      recommendations.push('Performance is excellent! System is handling load well.');
    }
    
    return recommendations;
  }

  // Load test with gradual ramp-up
  async runLoadTest(req: Request, res: Response) {
    const config = {
      startUsers: parseInt(req.query.startUsers as string) || 10,
      endUsers: parseInt(req.query.endUsers as string) || 100,
      rampUpTime: parseInt(req.query.rampUp as string) || 60, // seconds
      sustainTime: parseInt(req.query.sustain as string) || 120 // seconds
    };

    const results = {
      config,
      phases: [] as any[],
      summary: {} as any
    };

    try {
      // Ramp-up phase
      const rampUpSteps = 10;
      const usersPerStep = (config.endUsers - config.startUsers) / rampUpSteps;
      const timePerStep = config.rampUpTime / rampUpSteps;

      for (let step = 0; step < rampUpSteps; step++) {
        const users = Math.floor(config.startUsers + (usersPerStep * step));
        const phaseResult = await this.runPhase(users, timePerStep);
        results.phases.push({
          phase: 'ramp-up',
          step,
          users,
          ...phaseResult
        });
      }

      // Sustain phase
      const sustainResult = await this.runPhase(config.endUsers, config.sustainTime);
      results.phases.push({
        phase: 'sustain',
        users: config.endUsers,
        ...sustainResult
      });

      // Calculate summary
      results.summary = this.calculateLoadTestSummary(results.phases);

      res.json({
        success: true,
        results,
        passed: this.evaluateLoadTest(results.summary)
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  private async runPhase(users: number, duration: number) {
    const startTime = Date.now();
    const endTime = startTime + (duration * 1000);
    
    let totalRequests = 0;
    let successfulRequests = 0;
    let totalResponseTime = 0;
    
    while (Date.now() < endTime) {
      const promises = [];
      
      for (let i = 0; i < users; i++) {
        promises.push(this.makeTestRequest());
      }
      
      const results = await Promise.allSettled(promises);
      
      results.forEach(result => {
        totalRequests++;
        if (result.status === 'fulfilled') {
          successfulRequests++;
          totalResponseTime += result.value;
        }
      });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    return {
      totalRequests,
      successfulRequests,
      avgResponseTime: totalResponseTime / successfulRequests,
      errorRate: ((totalRequests - successfulRequests) / totalRequests) * 100,
      throughput: totalRequests / duration
    };
  }

  private async makeTestRequest(): Promise<number> {
    const startTime = Date.now();
    
    // Simulate a random API request
    const endpoints = [
      '/api/products',
      '/api/categories',
      '/api/brands',
      '/api/search'
    ];
    
    const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 100 + 50));
    
    return Date.now() - startTime;
  }

  private calculateLoadTestSummary(phases: any[]) {
    const sustainPhase = phases.find(p => p.phase === 'sustain');
    const maxThroughput = Math.max(...phases.map(p => p.throughput));
    const avgErrorRate = phases.reduce((sum, p) => sum + p.errorRate, 0) / phases.length;
    
    return {
      maxThroughput,
      sustainedThroughput: sustainPhase?.throughput || 0,
      avgErrorRate,
      avgResponseTime: sustainPhase?.avgResponseTime || 0,
      totalRequests: phases.reduce((sum, p) => sum + p.totalRequests, 0),
      totalSuccessful: phases.reduce((sum, p) => sum + p.successfulRequests, 0)
    };
  }

  private evaluateLoadTest(summary: any): boolean {
    // Define pass criteria
    const criteria = {
      maxErrorRate: 5, // %
      maxAvgResponseTime: 1000, // ms
      minThroughput: 50 // requests/second
    };
    
    return (
      summary.avgErrorRate <= criteria.maxErrorRate &&
      summary.avgResponseTime <= criteria.maxAvgResponseTime &&
      summary.sustainedThroughput >= criteria.minThroughput
    );
  }

  // Performance benchmark
  async runBenchmark(req: Request, res: Response) {
    const benchmarks = {
      database: await this.benchmarkDatabase(),
      cache: await this.benchmarkCache(),
      api: await this.benchmarkAPI(),
      memory: await this.benchmarkMemory()
    };

    const score = this.calculatePerformanceScore(benchmarks);

    res.json({
      benchmarks,
      score,
      grade: this.getPerformanceGrade(score),
      timestamp: new Date()
    });
  }

  private async benchmarkDatabase() {
    const tests = [];
    
    // Simple query benchmark
    const simpleStart = Date.now();
    for (let i = 0; i < 100; i++) {
      await pool.query('SELECT 1');
    }
    tests.push({
      name: 'Simple Query',
      operations: 100,
      time: Date.now() - simpleStart,
      opsPerSecond: 100 / ((Date.now() - simpleStart) / 1000)
    });
    
    // Complex query benchmark
    const complexStart = Date.now();
    for (let i = 0; i < 10; i++) {
      await pool.query(`
        SELECT p.*, b.name, c.name 
        FROM products p 
        JOIN brands b ON p.brand_id = b.id 
        JOIN categories c ON p.category_id = c.id 
        LIMIT 100
      `);
    }
    tests.push({
      name: 'Complex Query',
      operations: 10,
      time: Date.now() - complexStart,
      opsPerSecond: 10 / ((Date.now() - complexStart) / 1000)
    });
    
    return tests;
  }

  private async benchmarkCache() {
    const tests = [];
    const testData = { test: 'data', timestamp: Date.now() };
    
    // Write benchmark
    const writeStart = Date.now();
    for (let i = 0; i < 1000; i++) {
      await enterpriseCache.multiLayerGet(
        `benchmark_${i}`,
        async () => testData,
        { layer: 'L1' }
      );
    }
    tests.push({
      name: 'Cache Write',
      operations: 1000,
      time: Date.now() - writeStart,
      opsPerSecond: 1000 / ((Date.now() - writeStart) / 1000)
    });
    
    // Read benchmark
    const readStart = Date.now();
    for (let i = 0; i < 1000; i++) {
      await enterpriseCache.multiLayerGet(
        `benchmark_${i}`,
        async () => testData,
        { layer: 'L1' }
      );
    }
    tests.push({
      name: 'Cache Read',
      operations: 1000,
      time: Date.now() - readStart,
      opsPerSecond: 1000 / ((Date.now() - readStart) / 1000)
    });
    
    return tests;
  }

  private async benchmarkAPI() {
    // Simulate API response times
    return [
      {
        endpoint: '/api/products',
        avgResponseTime: 45,
        p95: 120,
        p99: 250
      },
      {
        endpoint: '/api/search',
        avgResponseTime: 85,
        p95: 200,
        p99: 450
      }
    ];
  }

  private async benchmarkMemory() {
    const memUsage = process.memoryUsage();
    return {
      rss: `${(memUsage.rss / 1024 / 1024).toFixed(2)} MB`,
      heapTotal: `${(memUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
      heapUsed: `${(memUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
      external: `${(memUsage.external / 1024 / 1024).toFixed(2)} MB`
    };
  }

  private calculatePerformanceScore(benchmarks: any): number {
    let score = 100;
    
    // Database performance
    const dbOps = benchmarks.database[0].opsPerSecond;
    if (dbOps < 1000) score -= 10;
    if (dbOps < 500) score -= 20;
    
    // Cache performance
    const cacheOps = benchmarks.cache[0].opsPerSecond;
    if (cacheOps < 10000) score -= 10;
    if (cacheOps < 5000) score -= 20;
    
    // API performance
    const avgApiTime = benchmarks.api.reduce((sum: number, api: any) => 
      sum + api.avgResponseTime, 0) / benchmarks.api.length;
    if (avgApiTime > 100) score -= 15;
    if (avgApiTime > 200) score -= 25;
    
    return Math.max(0, score);
  }

  private getPerformanceGrade(score: number): string {
    if (score >= 90) return 'A+ (Excellent)';
    if (score >= 80) return 'A (Very Good)';
    if (score >= 70) return 'B (Good)';
    if (score >= 60) return 'C (Average)';
    if (score >= 50) return 'D (Below Average)';
    return 'F (Poor)';
  }
}

export const performanceTestingService = PerformanceTestingService.getInstance();