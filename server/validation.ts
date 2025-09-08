import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import DOMPurify from 'isomorphic-dompurify';
import validator from 'validator';

// Advanced input validation and sanitization
export class ValidationService {
  private static instance: ValidationService;
  
  static getInstance(): ValidationService {
    if (!ValidationService.instance) {
      ValidationService.instance = new ValidationService();
    }
    return ValidationService.instance;
  }

  // Sanitize strings to prevent XSS
  sanitizeString(input: string): string {
    if (!input) return '';
    
    // Remove HTML tags and scripts
    let sanitized = DOMPurify.sanitize(input, { ALLOWED_TAGS: [] });
    
    // Remove SQL injection attempts
    sanitized = sanitized.replace(/['";\\]/g, '');
    
    // Trim whitespace
    sanitized = sanitized.trim();
    
    // Limit length
    if (sanitized.length > 1000) {
      sanitized = sanitized.substring(0, 1000);
    }
    
    return sanitized;
  }

  // Validate and sanitize email
  sanitizeEmail(email: string): string | null {
    if (!email) return null;
    
    const normalized = validator.normalizeEmail(email) || '';
    if (!validator.isEmail(normalized)) {
      return null;
    }
    
    return normalized;
  }

  // Validate and sanitize URL
  sanitizeURL(url: string): string | null {
    if (!url) return null;
    
    if (!validator.isURL(url, {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_valid_protocol: true
    })) {
      return null;
    }
    
    return url;
  }

  // Validate file uploads
  validateFile(file: any, options: {
    maxSize?: number;
    allowedTypes?: string[];
    allowedExtensions?: string[];
  } = {}): boolean {
    const {
      maxSize = 10 * 1024 * 1024, // 10MB default
      allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
      allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
    } = options;

    if (!file) return false;
    
    // Check file size
    if (file.size > maxSize) {
      return false;
    }
    
    // Check MIME type
    if (allowedTypes.length > 0 && !allowedTypes.includes(file.mimetype)) {
      return false;
    }
    
    // Check file extension
    const ext = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
    if (allowedExtensions.length > 0 && !allowedExtensions.includes(ext)) {
      return false;
    }
    
    // Check for double extensions (e.g., file.php.jpg)
    const parts = file.name.split('.');
    if (parts.length > 2) {
      return false;
    }
    
    return true;
  }

  // SQL injection prevention
  sanitizeForSQL(input: string): string {
    if (!input) return '';
    
    // Remove or escape dangerous characters
    return input
      .replace(/['";\\]/g, '')
      .replace(/--/g, '')
      .replace(/\/\*/g, '')
      .replace(/\*\//g, '')
      .replace(/xp_/gi, '')
      .replace(/sp_/gi, '')
      .replace(/exec/gi, '')
      .replace(/execute/gi, '')
      .replace(/union/gi, '')
      .replace(/select/gi, '')
      .replace(/insert/gi, '')
      .replace(/update/gi, '')
      .replace(/delete/gi, '')
      .replace(/drop/gi, '')
      .replace(/create/gi, '')
      .replace(/alter/gi, '');
  }

  // Validate pagination parameters
  validatePagination(page: any, limit: any): { page: number; limit: number } {
    const validatedPage = Math.max(1, parseInt(page) || 1);
    const validatedLimit = Math.min(100, Math.max(1, parseInt(limit) || 20));
    
    return {
      page: validatedPage,
      limit: validatedLimit
    };
  }

  // Create validation middleware
  createValidationMiddleware(schema: z.ZodSchema) {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        // Validate request body
        const validated = await schema.parseAsync(req.body);
        
        // Sanitize validated data
        const sanitized = this.deepSanitize(validated);
        
        // Replace body with sanitized data
        req.body = sanitized;
        
        next();
      } catch (error) {
        if (error instanceof z.ZodError) {
          res.status(400).json({
            message: "Invalid request data. Please check your input.",
            errors: error.errors.map(e => ({
              field: e.path.join('.'),
              message: e.message
            }))
          });
        } else {
          res.status(400).json({
            message: "Invalid request data. Please check your input."
          });
        }
      }
    };
  }

  // Deep sanitize object
  private deepSanitize(obj: any): any {
    if (typeof obj === 'string') {
      return this.sanitizeString(obj);
    }
    
    if (Array.isArray(obj)) {
      return obj.map(item => this.deepSanitize(item));
    }
    
    if (obj && typeof obj === 'object') {
      const sanitized: any = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          // Sanitize the key itself
          const sanitizedKey = this.sanitizeString(key);
          sanitized[sanitizedKey] = this.deepSanitize(obj[key]);
        }
      }
      return sanitized;
    }
    
    return obj;
  }

  // CSRF token generation and validation
  generateCSRFToken(): string {
    const token = require('crypto').randomBytes(32).toString('hex');
    return token;
  }

  validateCSRFToken(token: string, sessionToken: string): boolean {
    if (!token || !sessionToken) return false;
    return token === sessionToken;
  }

  // Advanced password validation
  validatePassword(password: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push("Password must be at least 8 characters long");
    }
    
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter");
    }
    
    if (!/[a-z]/.test(password)) {
      errors.push("Password must contain at least one lowercase letter");
    }
    
    if (!/[0-9]/.test(password)) {
      errors.push("Password must contain at least one number");
    }
    
    if (!/[!@#$%^&*]/.test(password)) {
      errors.push("Password must contain at least one special character");
    }
    
    // Check for common passwords
    const commonPasswords = ['password', '12345678', 'qwerty', 'abc123'];
    if (commonPasswords.includes(password.toLowerCase())) {
      errors.push("Password is too common");
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
}

export const validationService = ValidationService.getInstance();

// Export validation schemas for common use cases
export const productSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/),
  categoryId: z.number().int().positive(),
  brandId: z.number().int().positive(),
  images: z.array(z.string().url()).optional(),
  colors: z.array(z.string()).optional(),
  sizes: z.array(z.string()).optional()
});

export const userSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1).max(100).optional(),
  lastName: z.string().min(1).max(100).optional()
});

export const searchSchema = z.object({
  query: z.string().min(1).max(200),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sort: z.enum(['relevance', 'price_asc', 'price_desc', 'newest']).optional()
});