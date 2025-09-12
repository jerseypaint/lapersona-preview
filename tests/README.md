# PERSONA Fashion Platform Testing Suite

## Overview
Comprehensive testing suite for the PERSONA fashion platform including unit, integration, E2E, and load tests.

## Test Structure
```
tests/
├── unit/           # Unit tests for utilities and components
│   ├── server/     # Server-side unit tests
│   └── client/     # Client-side unit tests
├── integration/    # API integration tests
├── e2e/           # End-to-end UI tests
├── load/          # Performance and load tests
├── fixtures/      # Test data and mocks
└── utils/         # Test utilities and helpers
```

## Running Tests

### Prerequisites
```bash
# Install dependencies (already done)
npm install

# Set up test database (optional for integration tests)
export DATABASE_URL="postgresql://test:test@localhost:5432/test"
```

### Unit Tests
```bash
# Run all unit tests
npx vitest run

# Run unit tests in watch mode
npx vitest watch

# Run unit tests with UI
npx vitest --ui

# Run with coverage
npx vitest run --coverage
```

### Integration Tests
```bash
# Run integration tests
npx vitest run --config vitest.integration.config.ts

# Run specific integration test file
npx vitest run tests/integration/api.test.ts
```

### E2E Tests
```bash
# Install Playwright browsers (first time only)
npx playwright install

# Run all E2E tests
npx playwright test

# Run E2E tests with UI
npx playwright test --ui

# Run E2E tests in headed mode (see browser)
npx playwright test --headed

# Run E2E tests in debug mode
npx playwright test --debug

# Run specific test file
npx playwright test tests/e2e/shopping-flow.spec.ts

# Generate E2E test report
npx playwright show-report
```

### Load Tests
```bash
# Install K6 (if not installed)
# On macOS: brew install k6
# On Linux: sudo apt-get install k6
# Or download from: https://k6.io/docs/getting-started/installation/

# Run standard load test
k6 run tests/load/performance-test.js

# Run spike test
k6 run tests/load/performance-test.js --env TEST_TYPE=spike

# Run stress test
k6 run tests/load/performance-test.js --env TEST_TYPE=stress

# Run soak test (long duration)
k6 run tests/load/performance-test.js --env TEST_TYPE=soak

# Run with custom base URL
k6 run tests/load/performance-test.js --env BASE_URL=https://your-app.com

# Generate HTML report
k6 run tests/load/performance-test.js --out html=report.html
```

## Test Coverage

### Current Coverage Goals
- **Unit Tests**: 70% minimum coverage
- **Integration Tests**: All API endpoints tested
- **E2E Tests**: Critical user journeys covered
- **Load Tests**: Support 10,000 concurrent users

### Viewing Coverage Reports
After running tests with coverage:
```bash
# Open coverage report in browser
open coverage/index.html
```

## Test Data

### Fixtures
Test fixtures are located in `tests/fixtures/test-data.ts` and include:
- User generation with faker
- Product generation
- Order generation
- Creator profile generation

### Mock Data
```javascript
import { generateUser, generateProduct } from './fixtures/test-data';

const testUser = generateUser();
const testProducts = generateProducts(10);
```

## Writing Tests

### Unit Test Example
```typescript
import { describe, it, expect } from 'vitest';
import { myFunction } from '../src/utils/myUtil';

describe('myFunction', () => {
  it('should return expected value', () => {
    const result = myFunction('input');
    expect(result).toBe('expected');
  });
});
```

### Integration Test Example
```typescript
import request from 'supertest';
import app from '../server/app';

describe('API /products', () => {
  it('should return products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);
    
    expect(response.body).toHaveProperty('products');
  });
});
```

### E2E Test Example
```typescript
import { test, expect } from '@playwright/test';

test('user can add to cart', async ({ page }) => {
  await page.goto('/shop');
  await page.click('[data-testid="product-card"]');
  await page.click('[data-testid="add-to-cart"]');
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1');
});
```

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npx vitest run --coverage
      - run: npx playwright install
      - run: npx playwright test
```

## Debugging Tests

### Unit/Integration Tests
```bash
# Run with debugging
NODE_OPTIONS='--inspect' npx vitest run

# Run single test file
npx vitest run path/to/test.spec.ts

# Run tests matching pattern
npx vitest run -t "should add to cart"
```

### E2E Tests
```bash
# Debug mode with Playwright Inspector
npx playwright test --debug

# Generate trace for debugging
npx playwright test --trace on

# View trace
npx playwright show-trace trace.zip
```

### Load Tests
```bash
# Run with verbose output
k6 run tests/load/performance-test.js --verbose

# Run with custom metrics
k6 run tests/load/performance-test.js --out json=metrics.json
```

## Performance Benchmarks

### Expected Response Times
- **Cached endpoints**: < 200ms (p95)
- **Database queries**: < 100ms (p95)
- **Search operations**: < 500ms (p95)
- **Image uploads**: < 2000ms (p95)

### Load Test Targets
- **Concurrent users**: 10,000
- **Requests per second**: 5,000
- **Error rate**: < 1%
- **CPU usage**: < 80%
- **Memory usage**: < 4GB

## Troubleshooting

### Common Issues

1. **Tests failing with "Cannot find module"**
   - Check tsconfig.json path mappings
   - Ensure vitest.config.ts has correct aliases

2. **E2E tests timing out**
   - Increase timeout in playwright.config.ts
   - Check if dev server is running

3. **Database connection errors**
   - Verify DATABASE_URL is set
   - Check database is running
   - Run migrations: `npm run db:push`

4. **Load tests failing**
   - Ensure application can handle load
   - Check rate limiting settings
   - Verify system resources

## Best Practices

1. **Keep tests isolated**: Each test should be independent
2. **Use descriptive names**: Test names should explain what they test
3. **Mock external services**: Don't make real API calls in tests
4. **Clean up after tests**: Reset state between tests
5. **Test edge cases**: Include error scenarios and boundary conditions
6. **Keep tests fast**: Mock heavy operations
7. **Use data-testid**: For reliable E2E test selectors
8. **Document complex tests**: Add comments for non-obvious test logic

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [K6 Documentation](https://k6.io/docs/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)