import React, { Component, ErrorInfo, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  retryCount: number;
}

// Enterprise-grade error boundary with recovery
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to monitoring service
    console.error('Error boundary caught:', error, errorInfo);
    
    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Send error to monitoring service (in production)
    if (process.env.NODE_ENV === 'production') {
      this.logErrorToService(error, errorInfo);
    }

    this.setState({ errorInfo });
  }

  private logErrorToService(error: Error, errorInfo: ErrorInfo) {
    // Send to monitoring service
    const errorData = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    // Send to monitoring endpoint
    fetch('/api/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(errorData)
    }).catch(err => console.error('Failed to log error:', err));
  }

  private handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: this.state.retryCount + 1
    });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback if provided
      if (this.props.fallback) {
        return <>{this.props.fallback}</>;
      }

      // Default error UI
      return (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-screen bg-black flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full bg-gray-900 rounded-lg p-8 border border-gray-800">
              <div className="text-center">
                <div className="text-6xl mb-4">⚠️</div>
                <h1 className="text-2xl font-bold text-white mb-2">
                  Something went wrong
                </h1>
                <p className="text-gray-400 mb-6">
                  We encountered an unexpected error. Please try again or refresh the page.
                </p>
                
                {process.env.NODE_ENV === 'development' && this.state.error && (
                  <details className="text-left mb-6">
                    <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-300">
                      Error details (dev only)
                    </summary>
                    <div className="mt-2 p-3 bg-gray-800 rounded text-xs text-gray-400 overflow-auto max-h-40">
                      <pre>{this.state.error.toString()}</pre>
                      {this.state.errorInfo && (
                        <pre className="mt-2">{this.state.errorInfo.componentStack}</pre>
                      )}
                    </div>
                  </details>
                )}

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={this.handleReset}
                    className="px-6 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={this.handleReload}
                    className="px-6 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
                  >
                    Refresh Page
                  </button>
                </div>

                {this.state.retryCount > 2 && (
                  <p className="mt-4 text-sm text-yellow-500">
                    Multiple errors detected. Please contact support if this persists.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      );
    }

    return this.props.children;
  }
}

// Async error boundary for handling promise rejections
export const AsyncErrorBoundary: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      setError(new Error(event.reason));
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  if (error) {
    return (
      <div className="p-4 bg-red-900/20 border border-red-500 rounded">
        <p className="text-red-500">Async error: {error.message}</p>
        <button
          onClick={() => setError(null)}
          className="mt-2 px-3 py-1 bg-red-500 text-white rounded text-sm"
        >
          Dismiss
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

// Network error boundary
export const NetworkErrorBoundary: React.FC<{ 
  children: ReactNode;
  onRetry?: () => void;
}> = ({ children, onRetry }) => {
  const [isOffline, setIsOffline] = React.useState(!navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOffline) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-4">📡</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Internet Connection</h2>
          <p className="text-gray-400 mb-6">
            Please check your connection and try again.
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-6 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

// Timeout error wrapper
export const TimeoutErrorWrapper: React.FC<{
  children: ReactNode;
  timeout?: number;
  fallback?: ReactNode;
}> = ({ children, timeout = 10000, fallback }) => {
  const [hasTimedOut, setHasTimedOut] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setHasTimedOut(true);
    }, timeout);

    return () => clearTimeout(timer);
  }, [timeout]);

  if (hasTimedOut) {
    return (
      <>
        {fallback || (
          <div className="p-4 text-center text-gray-400">
            <p>This is taking longer than expected...</p>
            <p className="text-sm mt-1">Please wait or refresh the page.</p>
          </div>
        )}
      </>
    );
  }

  return <>{children}</>;
};