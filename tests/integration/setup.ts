import { vi } from 'vitest';

// Mock environment variables for integration tests
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://test:test@localhost:5432/test';
process.env.SESSION_SECRET = 'test-secret-key';
process.env.RATE_LIMIT_ENABLED = 'true';

// Mock external services
vi.mock('../../server/stripeService', () => ({
  stripeService: {
    createPaymentIntent: vi.fn().mockResolvedValue({ id: 'pi_test', client_secret: 'test_secret' }),
    confirmPayment: vi.fn().mockResolvedValue({ status: 'succeeded' }),
    createCustomer: vi.fn().mockResolvedValue({ id: 'cus_test' }),
  }
}));

vi.mock('../../server/fashionMediaService', () => ({
  fashionMediaService: {
    searchImages: vi.fn().mockResolvedValue([]),
    getVideos: vi.fn().mockResolvedValue([]),
  }
}));

// Setup test database connection pool
beforeAll(async () => {
  console.log('Setting up integration test environment...');
});

afterAll(async () => {
  console.log('Cleaning up integration test environment...');
  vi.clearAllMocks();
});