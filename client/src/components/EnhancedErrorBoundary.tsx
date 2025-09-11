import { Component, ErrorInfo, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, Bug, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  level?: 'page' | 'component' | 'critical';
  componentName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  retryCount: number;
  errorHistory: Array<{ error: Error; timestamp: Date }>;
}

interface ErrorMetrics {
  totalErrors: number;
  errorRate: number;
  lastError: Date | null;
  errorTypes: Map<string, number>;
}

// Global error metrics tracking
class ErrorMetricsTracker {
  private static instance: ErrorMetricsTracker;
  private metrics: ErrorMetrics = {
    totalErrors: 0,
    errorRate: 0,
    lastError: null,
    errorTypes: new Map()
  };
  private errorQueue: Array<{ error: Error; timestamp: Date }> = [];

  static getInstance(): ErrorMetricsTracker {
    if (!ErrorMetricsTracker.instance) {
      ErrorMetricsTracker.instance = new ErrorMetricsTracker();
    }
    return ErrorMetricsTracker.instance;
  }

  trackError(error: Error) {
    this.metrics.totalErrors++;
    this.metrics.lastError = new Date();
    
    const errorType = error.name || 'Unknown';
    this.metrics.errorTypes.set(
      errorType,
      (this.metrics.errorTypes.get(errorType) || 0) + 1
    );

    this.errorQueue.push({ error, timestamp: new Date() });
    if (this.errorQueue.length > 100) {
      this.errorQueue.shift();
    }

    // Calculate error rate (errors per minute)
    const oneMinuteAgo = Date.now() - 60000;
    const recentErrors = this.errorQueue.filter(
      e => e.timestamp.getTime() > oneMinuteAgo
    );
    this.metrics.errorRate = recentErrors.length;

    // Send to monitoring service
    this.sendToMonitoring(error);
  }

  private sendToMonitoring(error: Error) {
    const errorData = {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      metrics: {
        totalErrors: this.metrics.totalErrors,
        errorRate: this.metrics.errorRate
      },
      userAgent: navigator.userAgent,
      url: window.location.href,
      sessionId: this.getSessionId()
    };

    // Send to monitoring endpoint
    fetch('/api/monitoring/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(errorData)
    }).catch(err => console.error('Failed to log error to monitoring:', err));
  }

  private getSessionId(): string {
    let sessionId = sessionStorage.getItem('errorSessionId');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('errorSessionId', sessionId);
    }
    return sessionId;
  }

  getMetrics(): ErrorMetrics {
    return { ...this.metrics };
  }
}

// Enhanced error boundary with comprehensive features
export class EnhancedErrorBoundary extends Component<Props, State> {
  private metricsTracker: ErrorMetricsTracker;

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
      errorHistory: []
    };
    this.metricsTracker = ErrorMetricsTracker.getInstance();
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Track error metrics
    this.metricsTracker.trackError(error);

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Enhanced Error Boundary caught:', {
        error,
        errorInfo,
        componentName: this.props.componentName,
        level: this.props.level
      });
    }

    // Call custom error handler
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Update error history
    this.setState(prevState => ({
      errorInfo,
      errorHistory: [
        ...prevState.errorHistory,
        { error, timestamp: new Date() }
      ].slice(-5) // Keep last 5 errors
    }));

    // Send detailed error report
    this.sendErrorReport(error, errorInfo);
  }

  private sendErrorReport(error: Error, errorInfo: ErrorInfo) {
    const report = {
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      errorInfo: {
        componentStack: errorInfo.componentStack
      },
      context: {
        level: this.props.level || 'component',
        componentName: this.props.componentName,
        retryCount: this.state.retryCount,
        timestamp: new Date().toISOString()
      },
      environment: {
        userAgent: navigator.userAgent,
        url: window.location.href,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        }
      }
    };

    // Send to error tracking service
    fetch('/api/errors/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(report)
    }).catch(err => console.error('Failed to send error report:', err));
  }

  private handleReset = () => {
    this.setState(prevState => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState.retryCount + 1
    }));
  };

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  private renderErrorUI() {
    const { error, retryCount, errorHistory } = this.state;
    const { level = 'component', componentName } = this.props;
    const metrics = this.metricsTracker.getMetrics();

    if (level === 'critical') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-900 via-black to-gray-900 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full bg-black/80 backdrop-blur-xl border-red-500/20">
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <AlertTriangle className="h-12 w-12 text-red-500 animate-pulse" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Critical Error</h1>
                  <p className="text-gray-400">The application encountered a critical error</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded">
                  <p className="text-red-400 font-mono text-sm">
                    {error?.message || 'Unknown error occurred'}
                  </p>
                </div>

                {process.env.NODE_ENV === 'development' && (
                  <details className="cursor-pointer">
                    <summary className="text-gray-400 hover:text-white">
                      Technical Details
                    </summary>
                    <div className="mt-2 p-3 bg-gray-900 rounded text-xs text-gray-500 font-mono overflow-auto max-h-40">
                      <pre>{error?.stack}</pre>
                    </div>
                  </details>
                )}
              </div>

              <div className="flex gap-3">
                <Button onClick={this.handleReload} variant="default">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reload Application
                </Button>
                <Button onClick={this.handleGoHome} variant="outline">
                  <Home className="h-4 w-4 mr-2" />
                  Go to Home
                </Button>
              </div>
            </div>
          </Card>
        </div>
      );
    }

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${level === 'page' ? 'min-h-screen' : 'min-h-[400px]'} 
            flex items-center justify-center p-4`}
        >
          <Card className="max-w-md w-full bg-gray-900/90 backdrop-blur border-gray-800">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Bug className="h-8 w-8 text-yellow-500" />
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {level === 'page' ? 'Page Error' : 'Component Error'}
                  </h2>
                  {componentName && (
                    <p className="text-sm text-gray-400">{componentName}</p>
                  )}
                </div>
              </div>

              <p className="text-gray-300 mb-4">
                {error?.message || 'Something went wrong while loading this content'}
              </p>

              {retryCount > 2 && (
                <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded">
                  <p className="text-yellow-400 text-sm">
                    Multiple errors detected. The component may be experiencing issues.
                  </p>
                </div>
              )}

              {metrics.errorRate > 5 && (
                <div className="mb-4 p-3 bg-orange-900/20 border border-orange-500/30 rounded">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-orange-400" />
                    <p className="text-orange-400 text-sm">
                      High error rate detected ({metrics.errorRate} errors/min)
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button onClick={this.handleReset} size="sm">
                  Try Again
                </Button>
                {level === 'page' && (
                  <Button onClick={this.handleReload} variant="outline" size="sm">
                    Reload Page
                  </Button>
                )}
              </div>

              {errorHistory.length > 1 && (
                <div className="mt-4 pt-4 border-t border-gray-800">
                  <p className="text-xs text-gray-500">
                    Error history: {errorHistory.length} errors in this session
                  </p>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    );
  }

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return <>{this.props.fallback}</>;
      }

      return this.renderErrorUI();
    }

    return this.props.children;
  }
}

// Component-level error boundary wrapper
export const withErrorBoundary = <P extends object>(
  Component: React.ComponentType<P>,
  componentName?: string
) => {
  return (props: P) => (
    <EnhancedErrorBoundary level="component" componentName={componentName}>
      <Component {...props} />
    </EnhancedErrorBoundary>
  );
};

// Page-level error boundary wrapper
export const withPageErrorBoundary = <P extends object>(
  Component: React.ComponentType<P>,
  pageName?: string
) => {
  return (props: P) => (
    <EnhancedErrorBoundary level="page" componentName={pageName}>
      <Component {...props} />
    </EnhancedErrorBoundary>
  );
};