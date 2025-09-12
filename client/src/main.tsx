import * as Sentry from "@sentry/react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Initialize Sentry for React error tracking and performance monitoring
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE || 'development',
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration({
        // Mask all text and inputs for privacy
        maskAllText: true,
        maskAllInputs: true,
        // Only capture replays on errors
        sessionSampleRate: 0,
        errorSampleRate: import.meta.env.MODE === 'production' ? 0.1 : 1.0,
      }),
    ],
    
    // Performance Monitoring
    tracesSampleRate: import.meta.env.MODE === 'production' ? 0.1 : 1.0,
    
    // Release tracking
    release: import.meta.env.VITE_APP_VERSION || 'unknown',
    
    // Additional options
    attachStacktrace: true,
    normalizeDepth: 10,
    maxBreadcrumbs: 50,
    
    // Configure breadcrumbs
    beforeBreadcrumb(breadcrumb) {
      // Filter out sensitive data from breadcrumbs
      if (breadcrumb.type === 'navigation' && breadcrumb.data?.to?.includes('checkout')) {
        breadcrumb.data.to = '[REDACTED_CHECKOUT_URL]';
      }
      return breadcrumb;
    },
    
    // Configure error filtering
    beforeSend(event, hint) {
      // Filter out specific errors
      const error = hint.originalException;
      
      // Don't send network errors in development
      if (import.meta.env.MODE === 'development' && error?.name === 'NetworkError') {
        return null;
      }
      
      // Filter out ResizeObserver errors (common and usually harmless)
      if (error?.message?.includes('ResizeObserver')) {
        return null;
      }
      
      // Add additional context
      event.tags = {
        ...event.tags,
        component: 'frontend',
        platform: 'persona-fashion',
      };
      
      // Add user context if available
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          event.user = {
            id: user.id,
            email: user.email,
            username: user.username,
          };
        } catch (e) {
          // Ignore parsing errors
        }
      }
      
      return event;
    },
    
    // Transport options
    transportOptions: {
      // Keep connections alive for better performance
      keepalive: true,
    },
  });
  
  console.log("Sentry initialized for React error tracking");
}

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root element not found");
}

const root = createRoot(container);

// Wrap the app with Sentry's ErrorBoundary for better error handling
const AppWithErrorBoundary = import.meta.env.VITE_SENTRY_DSN
  ? Sentry.withErrorBoundary(App, {
      fallback: ({ error, resetError }) => (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-md w-full p-6 bg-white rounded-lg shadow-lg">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Oops! Something went wrong</h1>
            <p className="text-gray-600 mb-4">
              We've encountered an unexpected error. Our team has been notified and is working on a fix.
            </p>
            <details className="mb-4">
              <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                Error details
              </summary>
              <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto">
                {error?.message || 'Unknown error'}
              </pre>
            </details>
            <button
              onClick={resetError}
              className="w-full bg-black text-white py-2 px-4 rounded hover:bg-gray-800 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      ),
      showDialog: false,
    })
  : App;

root.render(<AppWithErrorBoundary />);