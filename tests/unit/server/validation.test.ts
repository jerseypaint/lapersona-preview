import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { validateRequest } from '../../../server/validation';

describe('Validation Service', () => {
  describe('validateRequest', () => {
    const testSchema = z.object({
      email: z.string().email(),
      age: z.number().min(18),
      name: z.string().min(2).max(50),
    });

    it('should validate valid data', () => {
      const validData = {
        email: 'test@persona.fashion',
        age: 25,
        name: 'John Doe'
      };

      const result = validateRequest(validData, testSchema);
      expect(result.success).toBe(true);
      expect(result.data).toEqual(validData);
    });

    it('should reject invalid email', () => {
      const invalidData = {
        email: 'invalid-email',
        age: 25,
        name: 'John Doe'
      };

      const result = validateRequest(invalidData, testSchema);
      expect(result.success).toBe(false);
      expect(result.error).toContain('email');
    });

    it('should reject age below minimum', () => {
      const invalidData = {
        email: 'test@persona.fashion',
        age: 17,
        name: 'John Doe'
      };

      const result = validateRequest(invalidData, testSchema);
      expect(result.success).toBe(false);
      expect(result.error).toContain('18');
    });

    it('should reject name too short', () => {
      const invalidData = {
        email: 'test@persona.fashion',
        age: 25,
        name: 'J'
      };

      const result = validateRequest(invalidData, testSchema);
      expect(result.success).toBe(false);
      expect(result.error).toContain('2');
    });

    it('should handle missing required fields', () => {
      const invalidData = {
        email: 'test@persona.fashion',
        age: 25
        // missing name
      };

      const result = validateRequest(invalidData, testSchema);
      expect(result.success).toBe(false);
      expect(result.error).toContain('required');
    });

    it('should handle null values', () => {
      const invalidData = {
        email: null,
        age: 25,
        name: 'John Doe'
      };

      const result = validateRequest(invalidData, testSchema);
      expect(result.success).toBe(false);
    });

    it('should strip unknown properties', () => {
      const dataWithExtras = {
        email: 'test@persona.fashion',
        age: 25,
        name: 'John Doe',
        extraField: 'should be removed'
      };

      const result = validateRequest(dataWithExtras, testSchema);
      expect(result.success).toBe(true);
      expect(result.data).not.toHaveProperty('extraField');
    });
  });

  describe('Product validation', () => {
    it('should validate product price', () => {
      const productSchema = z.object({
        name: z.string(),
        price: z.number().positive(),
        category: z.enum(['Clothing', 'Shoes', 'Accessories'])
      });

      const validProduct = {
        name: 'Designer Jacket',
        price: 299.99,
        category: 'Clothing'
      };

      const result = validateRequest(validProduct, productSchema);
      expect(result.success).toBe(true);
    });

    it('should reject negative price', () => {
      const productSchema = z.object({
        price: z.number().positive()
      });

      const invalidProduct = { price: -10 };
      const result = validateRequest(invalidProduct, productSchema);
      expect(result.success).toBe(false);
    });
  });

  describe('Custom validators', () => {
    it('should validate URL format', () => {
      const urlSchema = z.object({
        website: z.string().url()
      });

      const valid = { website: 'https://persona.fashion' };
      const invalid = { website: 'not-a-url' };

      expect(validateRequest(valid, urlSchema).success).toBe(true);
      expect(validateRequest(invalid, urlSchema).success).toBe(false);
    });

    it('should validate date strings', () => {
      const dateSchema = z.object({
        date: z.string().datetime()
      });

      const valid = { date: '2024-01-01T00:00:00Z' };
      const invalid = { date: '2024-13-45' };

      expect(validateRequest(valid, dateSchema).success).toBe(true);
      expect(validateRequest(invalid, dateSchema).success).toBe(false);
    });

    it('should validate arrays', () => {
      const arraySchema = z.object({
        tags: z.array(z.string()).min(1).max(5)
      });

      const valid = { tags: ['luxury', 'designer'] };
      const empty = { tags: [] };
      const tooMany = { tags: ['a', 'b', 'c', 'd', 'e', 'f'] };

      expect(validateRequest(valid, arraySchema).success).toBe(true);
      expect(validateRequest(empty, arraySchema).success).toBe(false);
      expect(validateRequest(tooMany, arraySchema).success).toBe(false);
    });
  });
});