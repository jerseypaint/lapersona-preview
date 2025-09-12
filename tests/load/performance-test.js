import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend, Counter } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');
const apiLatency = new Trend('api_latency');
const successfulRequests = new Counter('successful_requests');

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 100 },   // Ramp up to 100 users
    { duration: '5m', target: 1000 },  // Ramp up to 1000 users
    { duration: '10m', target: 10000 }, // Ramp up to 10000 users
    { duration: '5m', target: 10000 },  // Stay at 10000 users
    { duration: '5m', target: 0 },      // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<200', 'p(99)<500'], // 95% of requests < 200ms, 99% < 500ms
    http_req_failed: ['rate<0.1'],                  // Error rate < 10%
    errors: ['rate<0.1'],                            // Custom error rate < 10%
  },
  ext: {
    loadimpact: {
      projectID: 'persona-fashion',
      name: 'PERSONA Fashion Platform Load Test',
    },
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';

// Test data
const testProducts = [
  'designer-jacket',
  'luxury-handbag',
  'premium-shoes',
  'exclusive-watch',
  'limited-edition-sunglasses'
];

const testUsers = Array.from({ length: 100 }, (_, i) => ({
  email: `testuser${i}@persona.fashion`,
  password: 'TestPassword123!',
  sessionToken: null
}));

// Helper functions
function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function makeRequest(url, params = {}) {
  const startTime = Date.now();
  const response = http.get(url, params);
  const latency = Date.now() - startTime;
  
  apiLatency.add(latency);
  
  const success = check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 200ms': (r) => r.timings.duration < 200,
  });
  
  errorRate.add(!success);
  if (success) {
    successfulRequests.add(1);
  }
  
  return response;
}

// Test scenarios
export function setup() {
  // Setup code - create test data if needed
  console.log('Setting up test data...');
  
  // Warm up cache
  http.get(`${BASE_URL}/api/products`);
  http.get(`${BASE_URL}/api/categories`);
  
  return { startTime: Date.now() };
}

export default function () {
  const user = randomChoice(testUsers);
  
  // Scenario 1: Browse homepage (30% of traffic)
  if (Math.random() < 0.3) {
    const homeResponse = makeRequest(`${BASE_URL}/`);
    check(homeResponse, {
      'homepage loads': (r) => r.status === 200,
    });
    sleep(2);
  }
  
  // Scenario 2: Search products (25% of traffic)
  if (Math.random() < 0.25) {
    const searchTerm = randomChoice(['jacket', 'shoes', 'bag', 'dress', 'watch']);
    const searchResponse = makeRequest(`${BASE_URL}/api/products/search?q=${searchTerm}`);
    check(searchResponse, {
      'search returns results': (r) => r.status === 200 && JSON.parse(r.body).results.length > 0,
    });
    sleep(1);
  }
  
  // Scenario 3: View product details (20% of traffic)
  if (Math.random() < 0.2) {
    const product = randomChoice(testProducts);
    const productResponse = makeRequest(`${BASE_URL}/api/products/${product}`);
    check(productResponse, {
      'product details load': (r) => r.status === 200,
    });
    sleep(3);
  }
  
  // Scenario 4: Add to cart (15% of traffic)
  if (Math.random() < 0.15) {
    const productId = Math.floor(Math.random() * 100) + 1;
    const params = {
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `session=${user.sessionToken || 'test-session'}`,
      },
    };
    
    const cartResponse = http.post(
      `${BASE_URL}/api/cart`,
      JSON.stringify({
        productId: productId,
        quantity: 1,
        size: 'M',
        color: 'Black'
      }),
      params
    );
    
    check(cartResponse, {
      'add to cart succeeds': (r) => r.status === 200 || r.status === 201,
    });
    sleep(2);
  }
  
  // Scenario 5: Filter products (10% of traffic)
  if (Math.random() < 0.1) {
    const filterResponse = makeRequest(
      `${BASE_URL}/api/products?category=Clothing&minPrice=100&maxPrice=1000&brand=PERSONA`
    );
    check(filterResponse, {
      'filtered results load': (r) => r.status === 200,
    });
    sleep(2);
  }
  
  // Random delay between requests (simulate real user behavior)
  sleep(Math.random() * 3 + 1);
}

export function teardown(data) {
  // Cleanup and generate report
  const duration = (Date.now() - data.startTime) / 1000;
  console.log(`Test completed in ${duration} seconds`);
  
  // You can add custom reporting here
  const summary = {
    duration: duration,
    totalRequests: successfulRequests.value,
    errorRate: errorRate.rate,
    avgLatency: apiLatency.avg,
    p95Latency: apiLatency.p(0.95),
    p99Latency: apiLatency.p(0.99),
  };
  
  console.log('Test Summary:', JSON.stringify(summary, null, 2));
}

// Additional test for spike testing
export function spikeTest() {
  const spikeOptions = {
    stages: [
      { duration: '30s', target: 100 },    // Warm up
      { duration: '10s', target: 10000 },  // Spike to 10k users
      { duration: '1m', target: 10000 },   // Stay at 10k
      { duration: '10s', target: 100 },    // Scale down
      { duration: '30s', target: 0 },      // Recovery
    ],
    thresholds: {
      http_req_duration: ['p(95)<500'], // Relaxed threshold for spike
      http_req_failed: ['rate<0.2'],    // Allow 20% errors during spike
    },
  };
  
  return spikeOptions;
}

// Stress test configuration
export function stressTest() {
  const stressOptions = {
    stages: [
      { duration: '2m', target: 1000 },
      { duration: '5m', target: 5000 },
      { duration: '10m', target: 10000 },
      { duration: '5m', target: 15000 },  // Beyond expected capacity
      { duration: '5m', target: 20000 },  // Push to breaking point
      { duration: '10m', target: 0 },
    ],
    thresholds: {
      http_req_duration: ['p(95)<1000'], // 1 second threshold
      http_req_failed: ['rate<0.3'],     // 30% error rate acceptable in stress test
    },
  };
  
  return stressOptions;
}

// Soak test configuration (endurance testing)
export function soakTest() {
  const soakOptions = {
    stages: [
      { duration: '5m', target: 5000 },   // Ramp up
      { duration: '4h', target: 5000 },   // Stay at 5000 users for 4 hours
      { duration: '5m', target: 0 },      // Ramp down
    ],
    thresholds: {
      http_req_duration: ['p(95)<300'],
      http_req_failed: ['rate<0.05'],     // Very low error rate for soak test
    },
  };
  
  return soakOptions;
}