import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import DOMPurify from 'isomorphic-dompurify';
import validator from 'validator';

interface SecurityConfig {
  maxInputLength: number;
  allowedOrigins: string[];
  sessionSecret: string;
  csrfTokenLength: number;
}

export class SecurityUtils {
  private static instance: SecurityUtils;
  private config: SecurityConfig;
  private suspiciousPatterns: RegExp[];
  private blockedIPs: Map<string, { count: number; until: number }> = new Map();

  private constructor() {
    this.config = {
      maxInputLength: 10000,
      allowedOrigins: process.env.REPLIT_DOMAINS?.split(',').map(d => `https://${d}`) || ['*'],
      sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
      csrfTokenLength: 32
    };

    // Initialize suspicious patterns for detection
    this.suspiciousPatterns = [
      // SQL Injection patterns
      /(\b(union|select|insert|update|delete|drop|create|alter|exec|execute|script|javascript|eval)\b)/gi,
      /(--|\/\*|\*\/|xp_|sp_)/gi,
      /(\bor\b\s*\d+\s*=\s*\d+|\band\b\s*\d+\s*=\s*\d+)/gi,
      
      // NoSQL Injection patterns
      /(\$ne|\$eq|\$gt|\$gte|\$lt|\$lte|\$in|\$nin|\$where|\$regex)/gi,
      /({.*\$.*})/gi,
      
      // Path Traversal patterns
      /(\.\.\/|\.\.\\|%2e%2e%2f|%252e%252e%252f)/gi,
      /(\/etc\/passwd|\/windows\/system32)/gi,
      
      // Command Injection patterns
      /(;|\||&&|\$\(|\`|>|<)/g,
      /(nc\s+-|bash\s+-|sh\s+-|wget\s+|curl\s+)/gi,
      
      // XSS patterns
      /(<script|<iframe|javascript:|onerror=|onload=|onclick=|<img\s+src)/gi,
      /(document\.|window\.|eval\(|setTimeout\(|setInterval\()/gi,
      
      // XXE patterns
      /(<!DOCTYPE[^>]*\[<!ENTITY)/gi,
      /(SYSTEM\s+"file:\/\/|SYSTEM\s+"http:\/\/)/gi
    ];

    // Start cleanup job for blocked IPs
    this.startCleanupJob();
  }

  static getInstance(): SecurityUtils {
    if (!SecurityUtils.instance) {
      SecurityUtils.instance = new SecurityUtils();
    }
    return SecurityUtils.instance;
  }

  private startCleanupJob() {
    setInterval(() => {
      const now = Date.now();
      this.blockedIPs.forEach((data, ip) => {
        if (data.until < now) {
          this.blockedIPs.delete(ip);
        }
      });
    }, 60000); // Clean up every minute
  }

  // Comprehensive input sanitization
  sanitizeInput(input: any, type: 'string' | 'email' | 'url' | 'number' | 'object' = 'string'): any {
    if (input === null || input === undefined) return '';

    switch (type) {
      case 'email':
        return this.sanitizeEmail(input);
      case 'url':
        return this.sanitizeURL(input);
      case 'number':
        return this.sanitizeNumber(input);
      case 'object':
        return this.sanitizeObject(input);
      default:
        return this.sanitizeString(input);
    }
  }

  private sanitizeString(input: string): string {
    if (typeof input !== 'string') return '';
    
    // Limit length
    let sanitized = input.substring(0, this.config.maxInputLength);
    
    // Remove HTML and scripts
    sanitized = DOMPurify.sanitize(sanitized, { 
      ALLOWED_TAGS: [],
      ALLOWED_ATTR: [],
      KEEP_CONTENT: true
    });
    
    // Remove null bytes
    sanitized = sanitized.replace(/\0/g, '');
    
    // Escape dangerous characters for SQL
    sanitized = sanitized
      .replace(/'/g, "''")
      .replace(/"/g, '""')
      .replace(/\\/g, '\\\\');
    
    // Remove control characters except spaces, tabs, newlines
    sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
    
    // Detect and block suspicious patterns
    if (this.detectSuspiciousPattern(sanitized)) {
      console.warn('Suspicious pattern detected in input');
      return '';
    }
    
    return sanitized.trim();
  }

  private sanitizeEmail(email: string): string | null {
    if (typeof email !== 'string') return null;
    
    const normalized = validator.normalizeEmail(email, {
      gmail_remove_dots: true,
      gmail_remove_subaddress: false,
      outlookdotcom_remove_subaddress: false,
      yahoo_remove_subaddress: false,
      icloud_remove_subaddress: false
    });
    
    if (!normalized || !validator.isEmail(normalized)) {
      return null;
    }
    
    // Additional checks for suspicious email patterns
    if (normalized.includes('script') || normalized.includes('javascript')) {
      return null;
    }
    
    return normalized;
  }

  private sanitizeURL(url: string): string | null {
    if (typeof url !== 'string') return null;
    
    // Check for URL validity
    if (!validator.isURL(url, {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_valid_protocol: true,
      require_host: true,
      require_port: false,
      allow_protocol_relative_urls: false,
      allow_fragments: true,
      allow_query_components: true,
      validate_length: true
    })) {
      return null;
    }
    
    // Block javascript: and data: URLs
    if (url.toLowerCase().startsWith('javascript:') || 
        url.toLowerCase().startsWith('data:')) {
      return null;
    }
    
    // Check against suspicious patterns
    if (this.detectSuspiciousPattern(url)) {
      return null;
    }
    
    return url;
  }

  private sanitizeNumber(input: any): number | null {
    const num = Number(input);
    if (isNaN(num) || !isFinite(num)) {
      return null;
    }
    
    // Prevent very large numbers that could cause issues
    if (Math.abs(num) > Number.MAX_SAFE_INTEGER) {
      return null;
    }
    
    return num;
  }

  private sanitizeObject(obj: any): any {
    if (typeof obj !== 'object' || obj === null) return {};
    
    const sanitized: any = Array.isArray(obj) ? [] : {};
    
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        // Sanitize the key
        const sanitizedKey = this.sanitizeString(key);
        if (!sanitizedKey || sanitizedKey.length > 100) continue;
        
        // Recursively sanitize the value
        const value = obj[key];
        if (typeof value === 'object' && value !== null) {
          sanitized[sanitizedKey] = this.sanitizeObject(value);
        } else if (typeof value === 'string') {
          sanitized[sanitizedKey] = this.sanitizeString(value);
        } else if (typeof value === 'number') {
          sanitized[sanitizedKey] = this.sanitizeNumber(value);
        } else if (typeof value === 'boolean') {
          sanitized[sanitizedKey] = value;
        }
      }
    }
    
    return sanitized;
  }

  // Detect suspicious patterns
  private detectSuspiciousPattern(input: string): boolean {
    for (const pattern of this.suspiciousPatterns) {
      if (pattern.test(input)) {
        return true;
      }
    }
    return false;
  }

  // NoSQL injection prevention
  sanitizeMongoQuery(query: any): any {
    if (typeof query !== 'object' || query === null) return {};
    
    const sanitized: any = {};
    
    for (const key in query) {
      if (query.hasOwnProperty(key)) {
        // Block MongoDB operators
        if (key.startsWith('$')) {
          continue;
        }
        
        const value = query[key];
        
        // Recursively sanitize nested objects
        if (typeof value === 'object' && value !== null) {
          // Block if value contains MongoDB operators
          const valueStr = JSON.stringify(value);
          if (valueStr.includes('$')) {
            continue;
          }
          sanitized[key] = this.sanitizeMongoQuery(value);
        } else {
          sanitized[key] = value;
        }
      }
    }
    
    return sanitized;
  }

  // Path traversal prevention
  sanitizePath(filepath: string): string | null {
    if (typeof filepath !== 'string') return null;
    
    // Remove any path traversal attempts
    let sanitized = filepath
      .replace(/\.\./g, '')
      .replace(/~\//g, '')
      .replace(/^\/+/, '');
    
    // Remove null bytes
    sanitized = sanitized.replace(/\0/g, '');
    
    // Ensure path doesn't contain suspicious patterns
    const dangerous = [
      '/etc/', '/proc/', '/sys/', '/dev/',
      'C:\\Windows', 'C:\\System',
      '../', '..\\', '%2e%2e'
    ];
    
    for (const pattern of dangerous) {
      if (sanitized.toLowerCase().includes(pattern.toLowerCase())) {
        return null;
      }
    }
    
    // Limit path length
    if (sanitized.length > 255) {
      return null;
    }
    
    return sanitized;
  }

  // Command injection prevention
  sanitizeCommand(cmd: string): string {
    if (typeof cmd !== 'string') return '';
    
    // Remove or escape dangerous characters
    return cmd
      .replace(/[;&|`$()<>]/g, '')
      .replace(/\n|\r/g, '')
      .substring(0, 1000);
  }

  // CSRF token generation and validation
  generateCSRFToken(): string {
    return crypto.randomBytes(this.config.csrfTokenLength).toString('hex');
  }

  validateCSRFToken(token: string, sessionToken: string): boolean {
    if (!token || !sessionToken) return false;
    
    // Use timing-safe comparison
    return crypto.timingSafeEqual(
      Buffer.from(token),
      Buffer.from(sessionToken)
    );
  }

  // Session fingerprinting
  generateSessionFingerprint(req: Request): string {
    const components = [
      req.headers['user-agent'] || '',
      req.headers['accept-language'] || '',
      req.headers['accept-encoding'] || '',
      req.ip || req.connection.remoteAddress || ''
    ];
    
    return crypto
      .createHash('sha256')
      .update(components.join('|'))
      .digest('hex');
  }

  validateSessionFingerprint(req: Request, storedFingerprint: string): boolean {
    const currentFingerprint = this.generateSessionFingerprint(req);
    return crypto.timingSafeEqual(
      Buffer.from(currentFingerprint),
      Buffer.from(storedFingerprint)
    );
  }

  // IP blocking for suspicious activity
  blockIP(ip: string, duration: number = 3600000) {
    const blocked = this.blockedIPs.get(ip) || { count: 0, until: 0 };
    blocked.count++;
    blocked.until = Date.now() + duration * blocked.count; // Progressive blocking
    this.blockedIPs.set(ip, blocked);
  }

  isIPBlocked(ip: string): boolean {
    const blocked = this.blockedIPs.get(ip);
    if (!blocked) return false;
    
    if (blocked.until > Date.now()) {
      return true;
    }
    
    this.blockedIPs.delete(ip);
    return false;
  }

  // Fuzzing resistance
  detectFuzzingAttempt(inputs: any[]): boolean {
    // Check for patterns common in fuzzing
    const fuzzPatterns = [
      /^[A-Za-z]{1000,}$/,  // Very long strings of same character type
      /^.{10000,}$/,        // Extremely long inputs
      /[\x00-\x1F]{5,}/,    // Multiple control characters
      /(.)\1{100,}/,        // Repeated characters
      /%00|%0d%0a|%7f/gi    // Encoded special characters
    ];
    
    for (const input of inputs) {
      const str = String(input);
      for (const pattern of fuzzPatterns) {
        if (pattern.test(str)) {
          return true;
        }
      }
    }
    
    return false;
  }

  // Security headers validation
  validateSecurityHeaders(res: Response): boolean {
    const requiredHeaders = [
      'x-content-type-options',
      'x-frame-options',
      'x-xss-protection',
      'strict-transport-security',
      'content-security-policy'
    ];
    
    for (const header of requiredHeaders) {
      if (!res.getHeader(header)) {
        console.warn(`Missing security header: ${header}`);
        return false;
      }
    }
    
    return true;
  }

  // Content type validation
  validateContentType(contentType: string, expected: string[]): boolean {
    if (!contentType) return false;
    
    const normalized = contentType.toLowerCase().split(';')[0].trim();
    return expected.some(type => normalized === type.toLowerCase());
  }

  // Generate secure random tokens
  generateSecureToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('base64url');
  }

  // Hash sensitive data
  hashSensitiveData(data: string): string {
    return crypto
      .createHash('sha256')
      .update(data + this.config.sessionSecret)
      .digest('hex');
  }

  // Validate request origin
  validateOrigin(origin: string | undefined): boolean {
    if (!origin) return false;
    
    if (this.config.allowedOrigins.includes('*')) {
      return true;
    }
    
    return this.config.allowedOrigins.includes(origin);
  }
}

export const securityUtils = SecurityUtils.getInstance();

// Export middleware for easy use
export const sanitizationMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Sanitize body
  if (req.body && typeof req.body === 'object') {
    req.body = securityUtils.sanitizeInput(req.body, 'object');
  }
  
  // Sanitize query parameters
  if (req.query && typeof req.query === 'object') {
    req.query = securityUtils.sanitizeInput(req.query, 'object');
  }
  
  // Sanitize params
  if (req.params && typeof req.params === 'object') {
    req.params = securityUtils.sanitizeInput(req.params, 'object');
  }
  
  // Check for fuzzing attempts
  if (securityUtils.detectFuzzingAttempt([req.body, req.query, req.params])) {
    return res.status(400).json({ message: 'Invalid request' });
  }
  
  next();
};