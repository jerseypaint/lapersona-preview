import express, { type Request, Response, NextFunction } from "express";
import compression from "compression";
import helmet from "helmet";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { seedFashionData } from "./seedFashionData";
import { seedAffiliateData } from "./seedAffiliateData";
import { seedWholesaleData } from "./seedWholesaleData";
import { ProductApiService } from "./productApiIntegrations";
import { productAggregator } from "./productAggregationService";
import { marketplaceService } from "./marketplaceIntegrations";
import { premiumAffiliateSystem } from "./premiumAffiliateSystem";
import { performanceMonitor } from "./performanceMonitor";
import { generalRateLimit } from "./rateLimiter";
import { timeoutManager } from "./resilience";
import { initializeAsosProducts } from "./asosProductService";
import { initializeLuxuryProducts } from "./luxuryAffiliateService";
import { initializeFashionMedia } from "./fashionMediaService";
import { initializeSocialMedia } from "./socialMediaService";
import { securityUtils, sanitizationMiddleware } from "./utils/securityUtils";
import { securityMonitor } from "./utils/securityMonitor";
import crypto from "crypto";
import path from "path";

const app = express();

// Advanced Security Configuration
const isDevelopment = app.get("env") === "development";
const replitDomains = process.env.REPLIT_DOMAINS?.split(',') || [];

// Generate nonce for inline scripts
app.use((req: any, res, next) => {
  req.nonce = crypto.randomBytes(16).toString('base64');
  next();
});

// Comprehensive Security Headers with CSP
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'", // Required for React development
        "'unsafe-eval'", // Required for Vite HMR in development
        "https://cdn.jsdelivr.net",
        "https://unpkg.com",
        "https://www.googletagmanager.com",
        "https://www.google-analytics.com",
        "https://js.stripe.com",
        "https://checkout.stripe.com",
        "https://*.replit.dev",
        "wss://*.replit.dev",
        (req: any, res: any) => `'nonce-${req.nonce}'`
      ],
      styleSrc: [
        "'self'",
        "'unsafe-inline'", // Required for styled components
        "https://fonts.googleapis.com",
        "https://cdn.jsdelivr.net",
        "https://*.replit.dev"
      ],
      fontSrc: [
        "'self'",
        "data:",
        "https://fonts.gstatic.com",
        "https://cdn.jsdelivr.net"
      ],
      imgSrc: [
        "'self'",
        "data:",
        "blob:",
        "https:",
        "http:", // For development
        "https://*.replit.dev",
        "https://*.amazonaws.com",
        "https://*.cloudinary.com",
        "https://*.googleusercontent.com"
      ],
      connectSrc: [
        "'self'",
        "https://*.replit.dev",
        "wss://*.replit.dev",
        "https://api.stripe.com",
        "https://checkout.stripe.com",
        "https://*.googleapis.com",
        "https://*.openai.com",
        "https://*.anthropic.com",
        "ws://localhost:*", // For Vite HMR in development
        "wss://localhost:*"
      ],
      mediaSrc: [
        "'self'",
        "blob:",
        "data:",
        "https:",
        "https://*.replit.dev"
      ],
      objectSrc: ["'none'"],
      childSrc: [
        "'self'",
        "blob:",
        "https://js.stripe.com",
        "https://checkout.stripe.com"
      ],
      frameSrc: [
        "'self'",
        "https://js.stripe.com",
        "https://checkout.stripe.com",
        "https://*.youtube.com",
        "https://*.vimeo.com"
      ],
      workerSrc: ["'self'", "blob:"],
      formAction: ["'self'", "https://*.stripe.com"],
      frameAncestors: ["'self'"],
      baseUri: ["'self'"],
      manifestSrc: ["'self'"],
      upgradeInsecureRequests: isDevelopment ? null : []
    },
    reportOnly: false
  },
  crossOriginEmbedderPolicy: false, // Disabled for third-party embeds
  crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  crossOriginResourcePolicy: { policy: "cross-origin" },
  dnsPrefetchControl: { allow: true },
  frameguard: { action: 'sameorigin' },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  ieNoOpen: true,
  noSniff: true,
  originAgentCluster: true,
  permittedCrossDomainPolicies: false,
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  xssFilter: true
}));

// Additional Security Headers
app.use((req, res, next) => {
  // Permissions Policy (Feature Policy)
  res.setHeader(
    'Permissions-Policy',
    'accelerometer=(), camera=(), geolocation=(self), gyroscope=(), magnetometer=(), microphone=(), payment=(self), usb=()'
  );
  
  // Additional CORS headers for security
  const origin = req.headers.origin;
  if (origin && (replitDomains.some(domain => origin.includes(domain)) || isDevelopment)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, X-CSRF-Token');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
  
  // Security headers for API responses
  if (req.path.startsWith('/api')) {
    res.setHeader('X-API-Version', '1.0');
    res.setHeader('X-Response-Time', Date.now().toString());
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  
  // Remove sensitive headers
  res.removeHeader('X-Powered-By');
  res.removeHeader('Server');
  
  next();
});

// Compression middleware with security
app.use(compression({
  filter: (req, res) => {
    // Don't compress for specific endpoints
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  },
  level: 6 // Balance between compression and CPU usage
}));

// Security monitoring middleware
app.use(securityMonitor.monitoringMiddleware());

// Performance monitoring
app.use(performanceMonitor.middleware());

// Global rate limiting with security enhancements
app.use((req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  
  // Check if IP is blocked by security monitor
  if (securityMonitor.isIPSuspicious(ip)) {
    return res.status(403).json({ 
      message: 'Access denied due to suspicious activity' 
    });
  }
  
  next();
});
app.use(generalRateLimit);

// Request timeout handling with security
app.use(timeoutManager.timeoutMiddleware(30000));

// Body parsing with size limits and sanitization
app.use(express.json({ 
  limit: '10mb',
  verify: (req: any, res, buf, encoding) => {
    // Store raw body for webhook signature verification
    if (req.headers['stripe-signature'] || req.headers['x-webhook-signature']) {
      req.rawBody = buf.toString('utf8');
    }
  }
}));
app.use(express.urlencoded({ 
  extended: false, 
  limit: '10mb',
  parameterLimit: 1000 // Prevent parameter pollution
}));

// Global input sanitization middleware
app.use(sanitizationMiddleware);

// CSRF Protection for state-changing operations
app.use((req, res, next) => {
  // Skip CSRF for GET requests and webhooks
  if (req.method === 'GET' || 
      req.path.includes('/webhook') || 
      req.path.includes('/callback')) {
    return next();
  }
  
  // For development, skip CSRF validation
  if (isDevelopment) {
    return next();
  }
  
  // Validate CSRF token for production
  const token = req.headers['x-csrf-token'] as string;
  const sessionToken = (req as any).session?.csrfToken;
  
  if (sessionToken && !securityUtils.validateCSRFToken(token, sessionToken)) {
    securityMonitor.logEvent({
      type: 'csrf_failure',
      severity: 'high',
      ip: req.ip || 'unknown',
      endpoint: req.path,
      method: req.method,
      details: { invalidToken: !!token }
    });
    
    return res.status(403).json({ 
      message: 'Invalid CSRF token' 
    });
  }
  
  next();
});

// Serve attached assets with proper MIME types
app.use('/attached_assets', express.static(path.join(process.cwd(), 'attached_assets'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.mp4')) {
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=31536000');
    }
  }
}));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Initialize database optimizations
  const { databaseOptimizer } = await import("./databaseOptimizer");
  const { enterpriseCache } = await import("./enterpriseCaching");
  
  // Create database indexes for maximum performance
  if (process.env.NODE_ENV === 'production') {
    try {
      const indexResults = await databaseOptimizer.createIndexes();
      log("Database indexes created:", indexResults.filter(r => r.status === 'created').length);
      
      // Update statistics for query optimizer
      await databaseOptimizer.updateStatistics();
      log("Database statistics updated");
      
      // Create materialized views
      await databaseOptimizer.createMaterializedViews();
      log("Materialized views created");
    } catch (error) {
      log("Database optimization error:", error);
    }
  }

  // Warm up cache with critical data
  enterpriseCache.on('cacheWarmed', () => {
    log("Enterprise cache warmed up successfully");
  });

  const server = await registerRoutes(app);

  // Seed fashion data on startup
  try {
    await seedFashionData();
    log("Fashion data seeded successfully");
  } catch (error) {
    log("Fashion data already exists or seeding failed:", error);
  }

  // Seed affiliate data for revenue tracking
  try {
    await seedAffiliateData();
    log("Affiliate tracking data seeded successfully");
  } catch (error) {
    log("Affiliate data seeding failed:", error);
  }

  // Seed wholesale bulk purchasing data
  try {
    await seedWholesaleData();
    log("Wholesale bulk purchasing data seeded successfully");
  } catch (error) {
    log("Wholesale data seeding failed:", error);
  }

  // Expand product catalog with luxury and designer products
  try {
    const productApi = ProductApiService.getInstance();
    await productApi.expandProductCatalog();
    log("Product catalog expanded with luxury collections");
  } catch (error) {
    log("Product expansion completed or error:", error);
  }

  // Integrate with major fashion marketplaces for revenue generation
  try {
    await marketplaceService.integrateDesignerMarketplaces();
    log("Designer marketplaces integrated successfully");
  } catch (error) {
    log("Marketplace integration completed or error:", error);
  }

  // Aggregate products from multiple e-commerce platforms
  try {
    const aggregatedCount = await productAggregator.aggregateDesignerProducts();
    log(`Product aggregation completed: ${aggregatedCount} sources integrated`);
  } catch (error) {
    log("Product aggregation completed or error:", error);
  }

  // Initialize ASOS real product sync if API key is configured
  if (process.env.RAPIDAPI_KEY) {
    initializeAsosProducts().catch(error => {
      log("ASOS product initialization failed:", error);
    });
  } else {
    log("ASOS API key not configured - using demo products only");
  }

  // Initialize luxury affiliate products
  initializeLuxuryProducts().catch(error => {
    log("Luxury products initialization failed:", error);
  });

  // Initialize fashion media content (videos, shows, images)
  initializeFashionMedia().catch(error => {
    log("Fashion media initialization failed:", error);
  });

  // Initialize social media content and feeds
  initializeSocialMedia().catch(error => {
    log("Social media initialization failed:", error);
  });

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = status >= 500 
      ? "Something went wrong on our end. Please try again later."
      : err.message || "Unable to complete your request. Please try again.";

    res.status(status).json({ message });
    
    // Only log errors in production, don't throw them to avoid crashes
    if (process.env.NODE_ENV === 'production') {
      console.error('Production error:', err);
    } else {
      throw err;
    }
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5000;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
