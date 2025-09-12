import { Router } from "express";
import * as Sentry from "@sentry/node";

export function registerSentryTestRoutes(router: Router) {
  // Test endpoint to verify Sentry error tracking
  router.get("/api/sentry/test-error", (req, res) => {
    throw new Error("Test error for Sentry - This is intentional!");
  });

  // Test endpoint for handled errors
  router.get("/api/sentry/test-handled", (req, res) => {
    try {
      // Simulate some operation that fails
      throw new Error("Handled test error for Sentry");
    } catch (error) {
      // Capture the error with Sentry
      Sentry.captureException(error, {
        tags: {
          test: true,
          endpoint: '/api/sentry/test-handled'
        },
        extra: {
          query: req.query,
          headers: req.headers
        }
      });
      
      res.status(500).json({ 
        message: "Error captured and sent to Sentry",
        error: (error as Error).message 
      });
    }
  });

  // Test endpoint for performance monitoring
  router.get("/api/sentry/test-performance", async (req, res) => {
    const transaction = Sentry.startTransaction({
      op: "test",
      name: "Test Performance Transaction",
    });

    Sentry.getCurrentScope().setSpan(transaction);

    try {
      // Simulate some async operations
      const span1 = transaction.startChild({
        op: "db",
        description: "Simulated database query",
      });
      await new Promise(resolve => setTimeout(resolve, 100));
      span1.finish();

      const span2 = transaction.startChild({
        op: "http",
        description: "Simulated API call",
      });
      await new Promise(resolve => setTimeout(resolve, 200));
      span2.finish();

      res.json({ 
        message: "Performance test completed",
        transactionId: transaction.traceId 
      });
    } finally {
      transaction.finish();
    }
  });

  // Test endpoint for breadcrumbs
  router.get("/api/sentry/test-breadcrumbs", (req, res) => {
    // Add custom breadcrumbs
    Sentry.addBreadcrumb({
      message: "User requested test breadcrumbs",
      level: "info",
      category: "test",
      data: {
        query: req.query,
      },
    });

    Sentry.addBreadcrumb({
      message: "Processing test request",
      level: "debug",
      category: "test",
    });

    // Trigger an error to see breadcrumbs in action
    if (req.query.trigger_error === 'true') {
      throw new Error("Error with breadcrumbs context");
    }

    res.json({ 
      message: "Breadcrumbs added successfully",
      tip: "Add ?trigger_error=true to see breadcrumbs with an error" 
    });
  });
}