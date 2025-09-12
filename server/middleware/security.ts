import helmet from "helmet";
import { type Express, type Request, type Response, type NextFunction } from "express";
import { randomBytes } from "crypto";
import rateLimit from "express-rate-limit";
import validator from "validator";
import DOMPurify from "isomorphic-dompurify";
import { 
  globalRateLimit, 
  authRateLimit, 
  writeRateLimit,
  searchRateLimit,
  mediaRateLimit,
  dynamicRateLimit,
  distributedRateLimiter 
} from "../services/distributedRateLimiter";

// Generate nonce for CSP
export function generateNonce(): string {
  return randomBytes(16).toString("base64");
}

// CSP configuration with nonce support
export function configureCSP(app: Express) {
  app.use((req: any, res: Response, next: NextFunction) => {
    // Generate nonce for each request
    const nonce = generateNonce();
    req.nonce = nonce;
    res.locals.nonce = nonce;
    
    next();
  });

  return helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'", // Required for Vite in development
        "'unsafe-eval'", // Required for development mode
        "https://cdn.jsdelivr.net",
        "https://unpkg.com",
        "https://cdnjs.cloudflare.com",
        "https://*.replit.dev", // Replit development
        "https://*.replit.app", // Replit production
        "https://replit.com",
        "https://storage.googleapis.com", // For Replit resources
        process.env.NODE_ENV === "development" ? "ws://localhost:*" : "",
        process.env.NODE_ENV === "development" ? "wss://localhost:*" : "",
        (req: any, res: Response) => `'nonce-${req.nonce}'`
      ].filter(Boolean),
      styleSrc: [
        "'self'",
        "'unsafe-inline'", // Required for styled components and Tailwind
        "https://fonts.googleapis.com",
        "https://cdn.jsdelivr.net",
        "https://unpkg.com",
        "https://*.replit.dev",
        "https://*.replit.app"
      ],
      imgSrc: [
        "'self'",
        "data:",
        "blob:",
        "https:",
        "http:" // Allow all image sources for fashion content
      ],
      fontSrc: [
        "'self'",
        "data:",
        "https://fonts.gstatic.com",
        "https://cdn.jsdelivr.net",
        "https://fonts.googleapis.com"
      ],
      connectSrc: [
        "'self'",
        "https://*.replit.dev",
        "https://*.replit.app",
        "https://replit.com",
        "https://api.stripe.com",
        "https://api.openai.com",
        "https://api.anthropic.com",
        "https://api.sendgrid.com",
        "https://storage.googleapis.com",
        "wss://*.replit.dev",
        "wss://*.replit.app",
        "ws://localhost:*",
        "wss://localhost:*",
        process.env.NODE_ENV === "development" ? "ws://localhost:5000" : "",
        process.env.NODE_ENV === "development" ? "http://localhost:5000" : ""
      ].filter(Boolean),
      mediaSrc: [
        "'self'",
        "blob:",
        "data:",
        "https:",
        "http:" // Allow all media sources for fashion videos
      ],
      frameSrc: [
        "'self'",
        "https://js.stripe.com",
        "https://hooks.stripe.com",
        "https://*.youtube.com",
        "https://*.vimeo.com"
      ],
      frameAncestors: ["'none'"], // Prevent clickjacking
      objectSrc: ["'none'"]
    },
    reportOnly: process.env.NODE_ENV === "development" // Report only in dev, enforce in production
  });
}

// HSTS configuration
export function configureHSTS() {
  return helmet.hsts({
    maxAge: 31536000, // 1 year
    includeSubDomains: true,
    preload: true
  });
}

// CORS configuration
export function configureCORS() {
  const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:5000",
    "http://localhost:5173",
    process.env.REPLIT_DEV_DOMAIN,
    process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co` : undefined,
    process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.repl.co` : undefined,
    // Add production domains
    ...(process.env.ALLOWED_ORIGINS?.split(",") || [])
  ].filter(Boolean);

  return (req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;
    
    // Allow requests with no origin (e.g., mobile apps, Postman)
    if (!origin) {
      return next();
    }

    // Check if origin is allowed
    if (allowedOrigins.some(allowed => 
      allowed && (allowed === origin || origin.includes(".replit.dev") || origin.includes(".replit.app"))
    )) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With, Accept");
      res.setHeader("Access-Control-Max-Age", "86400"); // 24 hours
    }

    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }

    next();
  };
}

// Additional security headers
export function additionalSecurityHeaders() {
  return (req: Request, res: Response, next: NextFunction) => {
    // X-Frame-Options - Prevent clickjacking
    res.setHeader("X-Frame-Options", "DENY");
    
    // X-Content-Type-Options - Prevent MIME sniffing
    res.setHeader("X-Content-Type-Options", "nosniff");
    
    // Referrer-Policy - Control referrer information
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    
    // Permissions-Policy - Control browser features
    res.setHeader("Permissions-Policy", 
      "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=*, usb=()");
    
    // X-XSS-Protection - Legacy XSS protection for older browsers
    res.setHeader("X-XSS-Protection", "1; mode=block");
    
    // X-Download-Options - Prevent IE from executing downloads
    res.setHeader("X-Download-Options", "noopen");
    
    // X-Permitted-Cross-Domain-Policies - Control Adobe products' cross-domain behavior
    res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
    
    next();
  };
}

// Input sanitization middleware
export function sanitizeInput() {
  return (req: Request, res: Response, next: NextFunction) => {
    // Sanitize query parameters
    if (req.query) {
      Object.keys(req.query).forEach(key => {
        if (typeof req.query[key] === "string") {
          // Remove any HTML/script tags
          req.query[key] = DOMPurify.sanitize(req.query[key] as string, { 
            ALLOWED_TAGS: [],
            ALLOWED_ATTR: []
          });
          // Escape special characters
          req.query[key] = validator.escape(req.query[key] as string);
        }
      });
    }

    // Sanitize body for text inputs (preserve structured data)
    if (req.body && typeof req.body === "object") {
      const sanitizeObject = (obj: any): any => {
        if (typeof obj === "string") {
          // Don't sanitize email addresses, URLs, or specific fields
          if (!validator.isEmail(obj) && !validator.isURL(obj)) {
            return DOMPurify.sanitize(obj, {
              ALLOWED_TAGS: ["b", "i", "em", "strong", "p", "br"],
              ALLOWED_ATTR: []
            });
          }
          return obj;
        } else if (Array.isArray(obj)) {
          return obj.map(sanitizeObject);
        } else if (obj && typeof obj === "object") {
          const sanitized: any = {};
          for (const key in obj) {
            // Skip certain fields from sanitization
            if (["password", "token", "apiKey", "secret"].includes(key)) {
              sanitized[key] = obj[key];
            } else {
              sanitized[key] = sanitizeObject(obj[key]);
            }
          }
          return sanitized;
        }
        return obj;
      };

      req.body = sanitizeObject(req.body);
    }

    next();
  };
}

// Path traversal protection
export function pathTraversalProtection() {
  return (req: Request, res: Response, next: NextFunction) => {
    const suspiciousPatterns = [
      /\.\.\//g,  // Parent directory
      /\.\\/g,    // Parent directory (Windows)
      /%2e%2e/gi, // URL encoded parent directory
      /\x00/g,    // Null byte
      /%00/g,     // URL encoded null byte
    ];

    const url = req.url;
    const path = req.path;

    for (const pattern of suspiciousPatterns) {
      if (pattern.test(url) || pattern.test(path)) {
        return res.status(400).json({ 
          message: "Invalid request path" 
        });
      }
    }

    next();
  };
}

// API rate limiting configuration - now uses distributed rate limiter
export function createApiRateLimiter() {
  // Use the new distributed rate limiter
  return globalRateLimit;
}

// Strict API rate limiter for sensitive endpoints - now uses distributed rate limiter
export function createStrictApiRateLimiter() {
  // Use the new distributed auth rate limiter
  return authRateLimit;
}

// Legacy fallback rate limiters (for backward compatibility)
export function createLegacyApiRateLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again later.",
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req: Request, res: Response) => {
      res.status(429).json({
        message: "Too many requests. Please try again later.",
        retryAfter: req.rateLimit?.resetTime
      });
    }
  });
}

export function createLegacyStrictApiRateLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 requests per windowMs
    message: "Too many requests to sensitive endpoint",
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false
  });
}

// JSON depth limit to prevent deep nesting attacks
export function jsonDepthLimit(maxDepth: number = 10) {
  const checkDepth = (obj: any, currentDepth: number = 0): boolean => {
    if (currentDepth > maxDepth) return false;
    
    if (obj && typeof obj === "object") {
      for (const key in obj) {
        if (!checkDepth(obj[key], currentDepth + 1)) {
          return false;
        }
      }
    }
    return true;
  };

  return (req: Request, res: Response, next: NextFunction) => {
    if (req.body && !checkDepth(req.body)) {
      return res.status(400).json({ 
        message: "Request body exceeds maximum allowed depth" 
      });
    }
    next();
  };
}

// Parameter pollution prevention
export function preventParameterPollution() {
  return (req: Request, res: Response, next: NextFunction) => {
    // Convert arrays in query params to last value only
    if (req.query) {
      Object.keys(req.query).forEach(key => {
        if (Array.isArray(req.query[key])) {
          const arr = req.query[key] as string[];
          req.query[key] = arr[arr.length - 1];
        }
      });
    }
    next();
  };
}

// Security event logging
export function securityLogger() {
  return (req: Request, res: Response, next: NextFunction) => {
    // Log security-relevant events
    const securityEvent = {
      timestamp: new Date().toISOString(),
      ip: req.ip || req.socket.remoteAddress,
      method: req.method,
      path: req.path,
      userAgent: req.headers["user-agent"],
      referer: req.headers.referer
    };

    // Log suspicious activities
    if (req.path.includes("../") || req.path.includes("..\\")) {
      console.warn("[SECURITY] Path traversal attempt:", securityEvent);
    }

    if (req.method === "POST" && req.path.includes("/api/auth")) {
      console.info("[SECURITY] Authentication attempt:", securityEvent);
    }

    next();
  };
}

// Main security configuration function
export function configureSecurity(app: Express) {
  // Enable trust proxy for accurate IP addresses
  app.set("trust proxy", 1);

  // Security event logging
  app.use(securityLogger());

  // Path traversal protection (early in the chain)
  app.use(pathTraversalProtection());

  // Basic Helmet configuration
  app.use(helmet({
    contentSecurityPolicy: false, // We'll configure CSP separately
    crossOriginEmbedderPolicy: process.env.NODE_ENV === "production"
  }));

  // Configure CSP with nonce support
  app.use(configureCSP(app));

  // HSTS - only in production
  if (process.env.NODE_ENV === "production") {
    app.use(configureHSTS());
  }

  // CORS configuration
  app.use(configureCORS());

  // Additional security headers
  app.use(additionalSecurityHeaders());

  // Parameter pollution prevention
  app.use(preventParameterPollution());

  // Input sanitization
  app.use(sanitizeInput());

  // JSON depth limiting
  app.use(jsonDepthLimit(10));

  // Use distributed rate limiting with automatic endpoint detection
  app.use(dynamicRateLimit);
  
  // Apply specific rate limiters to sensitive endpoints
  app.use("/api/auth/", authRateLimit);
  app.use("/api/login", authRateLimit);
  app.use("/api/register", authRateLimit);
  app.use("/api/password", authRateLimit);
  app.use("/api/search", searchRateLimit);
  app.use("/api/media", mediaRateLimit);
  app.use("/api/upload", distributedRateLimiter.createMiddleware('upload'));
  
  // Apply write rate limits for mutation endpoints
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && req.path.startsWith('/api/')) {
      return writeRateLimit(req, res, next);
    }
    next();
  });

  console.log("[SECURITY] Enhanced security middleware configured with distributed rate limiting");
  console.log("[SECURITY] Rate limiter health:", distributedRateLimiter.isHealthy() ? "✅ Healthy" : "⚠️ Degraded");
}

// Export individual components for testing and custom configuration
export default {
  configureSecurity,
  generateNonce,
  configureCSP,
  configureHSTS,
  configureCORS,
  additionalSecurityHeaders,
  sanitizeInput,
  pathTraversalProtection,
  createApiRateLimiter,
  createStrictApiRateLimiter,
  jsonDepthLimit,
  preventParameterPollution,
  securityLogger
};