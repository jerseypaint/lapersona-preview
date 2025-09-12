import * as Sentry from "@sentry/node";
import express, { type Request, Response, NextFunction } from "express";
import compression from "compression";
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
import { timeoutManager } from "./resilience";
import { initializeAsosProducts } from "./asosProductService";
import { initializeLuxuryProducts } from "./luxuryAffiliateService";
import { initializeFashionMedia } from "./fashionMediaService";
import { initializeSocialMedia } from "./socialMediaService";
import { configureSecurity } from "./middleware/security";
import path from "path";

// Initialize Sentry for error tracking and performance monitoring
if (process.env.SENTRY_DSN) {
  try {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV || 'development',
      // Performance Monitoring
      tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    
    // Additional options
    attachStacktrace: true,
    shutdownTimeout: 5000,
    
    // Configure breadcrumbs
    beforeBreadcrumb(breadcrumb) {
      // Filter out sensitive data from breadcrumbs
      if (breadcrumb.category === 'console' && breadcrumb.level === 'debug') {
        return null;
      }
      return breadcrumb;
    },
    
    // Configure error filtering
    beforeSend(event, hint) {
      // Filter out specific errors if needed
      if (event.exception?.values?.[0]?.type === 'NetworkError') {
        return null;
      }
      
      // Add additional context
      event.tags = {
        ...event.tags,
        component: 'backend',
        platform: 'persona-fashion',
      };
      
      return event;
    },
  });
  
    log("Sentry initialized for error tracking and performance monitoring");
  } catch (error) {
    log("Sentry initialization failed:", error);
  }
} else {
  log("Sentry DSN not configured - error tracking disabled");
}

const app = express();

// Sentry request handler - must be first middleware
if (process.env.SENTRY_DSN && Sentry.Handlers) {
  if (Sentry.Handlers.requestHandler) {
    app.use(Sentry.Handlers.requestHandler());
  }
  if (Sentry.Handlers.tracingHandler) {
    app.use(Sentry.Handlers.tracingHandler());
  }
}

// Configure comprehensive security middleware
// This includes Helmet, CSP, CORS, HSTS, input sanitization, and more
configureSecurity(app);

// Compression middleware
app.use(compression());

// Performance monitoring
app.use(performanceMonitor.middleware());

// Request timeout handling
app.use(timeoutManager.timeoutMiddleware(30000));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));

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
  // Run startup probe before initializing the application
  const { healthCheckSystem } = await import("./services/healthCheckSystem");
  
  console.log('=== RUNNING STARTUP PROBE ===');
  const startupResult = await healthCheckSystem.startupProbe();
  
  if (!startupResult.success) {
    console.error('⚠️ Startup probe failed but continuing in degraded mode');
    // In production, you might want to fail fast here
    // process.exit(1);
  } else {
    console.log('✅ Startup probe passed successfully');
  }
  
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

  // Password protection middleware - protects the entire site
  const SITE_PASSWORD = process.env.SITE_PASSWORD || "fashion2024"; // Set your password here
  
  // Session setup for password protection
  const session = await import("express-session");
  app.use(session.default({
    secret: process.env.SESSION_SECRET || "fashion-app-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  }));

  // Password authentication endpoint
  app.post('/password-auth', (req: any, res) => {
    const { password } = req.body;
    if (password === SITE_PASSWORD) {
      req.session.authenticated = true;
      res.json({ success: true });
    } else {
      res.status(401).json({ success: false, message: 'Invalid password' });
    }
  });

  // Password protection middleware
  app.use((req: any, res, next) => {
    // Allow access to password auth endpoint and static assets
    if (req.path === '/password-auth' || req.path.startsWith('/attached_assets')) {
      return next();
    }
    
    // Check if user is authenticated
    if (req.session.authenticated) {
      return next();
    }
    
    // Serve password protection page for all other requests
    if (req.path.startsWith('/api')) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    
    // Serve password entry form
    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Access Protected - Fashion App</title>
        <style>
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #000000 0%, #333333 100%);
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            color: white;
          }
          .container {
            background: white;
            color: black;
            padding: 3rem;
            border-radius: 0;
            border: 3px solid black;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 400px;
            text-align: center;
          }
          h1 {
            margin: 0 0 1rem 0;
            font-size: 1.75rem;
            font-weight: 700;
            color: black;
          }
          p {
            margin: 0 0 2rem 0;
            color: #666;
            line-height: 1.5;
          }
          .input-group {
            margin-bottom: 1.5rem;
            text-align: left;
          }
          label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: black;
          }
          input[type="password"] {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid black;
            border-radius: 0;
            font-size: 1rem;
            box-sizing: border-box;
          }
          input[type="password"]:focus {
            outline: none;
            border-color: #666;
          }
          button {
            width: 100%;
            background: black;
            color: white;
            border: none;
            padding: 0.75rem;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            border-radius: 0;
            transition: background-color 0.2s;
          }
          button:hover {
            background: #333;
          }
          .error {
            color: #dc2626;
            margin-top: 0.5rem;
            font-size: 0.875rem;
            display: none;
          }
          .loading {
            display: none;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🔒 Protected Access</h1>
          <p>This fashion application is password protected. Please enter the access code to continue.</p>
          
          <form id="passwordForm">
            <div class="input-group">
              <label for="password">Access Code</label>
              <input type="password" id="password" name="password" placeholder="Enter password" required>
            </div>
            <button type="submit" id="submitBtn">
              <span class="submit-text">Access Application</span>
              <span class="loading">Verifying...</span>
            </button>
            <div class="error" id="error">Invalid password. Please try again.</div>
          </form>
        </div>

        <script>
          document.getElementById('passwordForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const submitBtn = document.getElementById('submitBtn');
            const error = document.getElementById('error');
            const submitText = submitBtn.querySelector('.submit-text');
            const loading = submitBtn.querySelector('.loading');
            
            // Show loading state
            submitBtn.disabled = true;
            submitText.style.display = 'none';
            loading.style.display = 'inline';
            error.style.display = 'none';
            
            try {
              const response = await fetch('/password-auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
              });
              
              const result = await response.json();
              
              if (result.success) {
                window.location.reload();
              } else {
                error.style.display = 'block';
                document.getElementById('password').value = '';
                document.getElementById('password').focus();
              }
            } catch (err) {
              error.textContent = 'Connection error. Please try again.';
              error.style.display = 'block';
            }
            
            // Reset button state
            submitBtn.disabled = false;
            submitText.style.display = 'inline';
            loading.style.display = 'none';
          });
          
          // Focus password input on page load
          document.getElementById('password').focus();
        </script>
      </body>
      </html>
    `);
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

  // Sentry error handler - must be before any other error middleware
  if (process.env.SENTRY_DSN && Sentry.Handlers && Sentry.Handlers.errorHandler) {
    app.use(Sentry.Handlers.errorHandler());
  }

  app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = status >= 500 
      ? "Something went wrong on our end. Please try again later."
      : err.message || "Unable to complete your request. Please try again.";

    // Capture error context for Sentry
    if (process.env.SENTRY_DSN) {
      Sentry.withScope((scope) => {
        scope.setContext('request', {
          url: req.url,
          method: req.method,
          headers: req.headers,
          query: req.query,
          body: req.body,
        });
        
        // Add user context if available
        if ((req as any).user) {
          scope.setUser({
            id: (req as any).user.id,
            email: (req as any).user.email,
            username: (req as any).user.username,
          });
        }
        
        // Add additional tags
        scope.setTag('error.status', status);
        scope.setTag('error.path', req.path);
        
        // Send to Sentry if it's a server error
        if (status >= 500) {
          Sentry.captureException(err);
        }
      });
    }

    res.status(status).json({ message });
    
    // Log errors locally
    if (process.env.NODE_ENV === 'production') {
      console.error('Production error:', err);
    } else {
      console.error('Development error:', err);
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

// Graceful shutdown with Sentry
process.on('SIGTERM', async () => {
  log('SIGTERM signal received: closing HTTP server');
  if (process.env.SENTRY_DSN) {
    await Sentry.close(2000);
  }
  process.exit(0);
});

process.on('SIGINT', async () => {
  log('SIGINT signal received: closing HTTP server');
  if (process.env.SENTRY_DSN) {
    await Sentry.close(2000);
  }
  process.exit(0);
});

// Capture unhandled rejections
process.on('unhandledRejection', (error: Error) => {
  console.error('Unhandled Rejection:', error);
  if (process.env.SENTRY_DSN) {
    Sentry.captureException(error);
  }
});

process.on('uncaughtException', (error: Error) => {
  console.error('Uncaught Exception:', error);
  if (process.env.SENTRY_DSN) {
    Sentry.captureException(error);
  }
  process.exit(1);
});
