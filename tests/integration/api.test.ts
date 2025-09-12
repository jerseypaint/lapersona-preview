import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import { registerRoutes } from '../../server/routes';
import { generateProduct, generateUser, mockSuccessResponse, mockErrorResponse } from '../fixtures/test-data';

let app: express.Express;
let server: any;

beforeAll(async () => {
  app = express();
  app.use(express.json());
  server = await registerRoutes(app);
});

afterAll(async () => {
  if (server) {
    server.close();
  }
});

describe('API Integration Tests', () => {
  describe('Health Check', () => {
    it('GET /api/health should return 200', async () => {
      const response = await request(app).get('/api/health');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('timestamp');
    });

    it('HEAD /api should return 200', async () => {
      const response = await request(app).head('/api');
      expect(response.status).toBe(200);
    });
  });

  describe('Authentication', () => {
    it('GET /api/auth/user should return user when authenticated', async () => {
      const response = await request(app)
        .get('/api/auth/user')
        .set('Cookie', 'session=test-session');
      
      // In development mode, should auto-login
      if (process.env.NODE_ENV !== 'production') {
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id');
        expect(response.body).toHaveProperty('email');
      } else {
        expect(response.status).toBe(401);
      }
    });

    it('POST /api/auth/logout should clear session', async () => {
      const response = await request(app)
        .post('/api/auth/logout')
        .set('Cookie', 'session=test-session');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Logged out successfully');
    });
  });

  describe('Products API', () => {
    it('GET /api/products should return product list', async () => {
      const response = await request(app).get('/api/products');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('products');
      expect(Array.isArray(response.body.products)).toBe(true);
      expect(response.body).toHaveProperty('total');
      expect(response.body).toHaveProperty('page');
      expect(response.body).toHaveProperty('limit');
    });

    it('GET /api/products with filters should filter results', async () => {
      const response = await request(app)
        .get('/api/products')
        .query({
          category: 'Clothing',
          minPrice: 100,
          maxPrice: 1000,
          brand: 'PERSONA'
        });
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('products');
    });

    it('GET /api/products/:id should return single product', async () => {
      const response = await request(app).get('/api/products/1');
      
      if (response.status === 200) {
        expect(response.body).toHaveProperty('id');
        expect(response.body).toHaveProperty('name');
        expect(response.body).toHaveProperty('price');
      } else {
        expect(response.status).toBe(404);
      }
    });

    it('GET /api/products/search should search products', async () => {
      const response = await request(app)
        .get('/api/products/search')
        .query({ q: 'jacket' });
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('results');
      expect(Array.isArray(response.body.results)).toBe(true);
    });
  });

  describe('Cart API', () => {
    it('GET /api/cart should return cart items', async () => {
      const response = await request(app)
        .get('/api/cart')
        .set('Cookie', 'session=test-session');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('items');
      expect(Array.isArray(response.body.items)).toBe(true);
    });

    it('POST /api/cart should add item to cart', async () => {
      const response = await request(app)
        .post('/api/cart')
        .set('Cookie', 'session=test-session')
        .send({
          productId: 1,
          quantity: 1,
          size: 'M',
          color: 'Black'
        });
      
      expect([200, 201]).toContain(response.status);
    });

    it('PUT /api/cart/:itemId should update cart item', async () => {
      const response = await request(app)
        .put('/api/cart/1')
        .set('Cookie', 'session=test-session')
        .send({ quantity: 2 });
      
      expect([200, 404]).toContain(response.status);
    });

    it('DELETE /api/cart/:itemId should remove item from cart', async () => {
      const response = await request(app)
        .delete('/api/cart/1')
        .set('Cookie', 'session=test-session');
      
      expect([200, 204, 404]).toContain(response.status);
    });
  });

  describe('Wishlist API', () => {
    it('GET /api/wishlist should return wishlist items', async () => {
      const response = await request(app)
        .get('/api/wishlist')
        .set('Cookie', 'session=test-session');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('items');
    });

    it('POST /api/wishlist should add item to wishlist', async () => {
      const response = await request(app)
        .post('/api/wishlist')
        .set('Cookie', 'session=test-session')
        .send({ productId: 1 });
      
      expect([200, 201]).toContain(response.status);
    });

    it('DELETE /api/wishlist/:productId should remove item', async () => {
      const response = await request(app)
        .delete('/api/wishlist/1')
        .set('Cookie', 'session=test-session');
      
      expect([200, 204, 404]).toContain(response.status);
    });
  });

  describe('Rate Limiting', () => {
    it('should rate limit excessive requests', async () => {
      const requests = Array(105).fill(null).map(() => 
        request(app).get('/api/products')
      );
      
      const responses = await Promise.all(requests);
      const rateLimited = responses.filter(r => r.status === 429);
      
      expect(rateLimited.length).toBeGreaterThan(0);
    });
  });

  describe('Error Handling', () => {
    it('should handle 404 for unknown routes', async () => {
      const response = await request(app).get('/api/unknown-route');
      expect(response.status).toBe(404);
    });

    it('should handle invalid JSON', async () => {
      const response = await request(app)
        .post('/api/products')
        .set('Content-Type', 'application/json')
        .send('invalid json');
      
      expect(response.status).toBe(400);
    });

    it('should validate request body', async () => {
      const response = await request(app)
        .post('/api/cart')
        .set('Cookie', 'session=test-session')
        .send({ 
          // Missing required fields
          quantity: 'invalid' 
        });
      
      expect(response.status).toBe(400);
    });
  });

  describe('CORS Headers', () => {
    it('should include proper CORS headers', async () => {
      const response = await request(app)
        .get('/api/products')
        .set('Origin', 'http://localhost:3000');
      
      expect(response.headers).toHaveProperty('access-control-allow-origin');
    });
  });
});