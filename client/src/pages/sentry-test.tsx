import { useState } from "react";
import * as Sentry from "@sentry/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Bug, Zap, Info, Activity, Database } from "lucide-react";

export default function SentryTest() {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // Test client-side unhandled error
  const testUnhandledError = () => {
    addResult("Triggering unhandled error...");
    throw new Error("Test unhandled error from Sentry test page!");
  };

  // Test client-side handled error
  const testHandledError = () => {
    try {
      throw new Error("Test handled error from Sentry test page");
    } catch (error) {
      Sentry.captureException(error, {
        tags: {
          test: true,
          component: 'sentry-test-page'
        },
        level: 'error'
      });
      addResult("Handled error captured and sent to Sentry");
    }
  };

  // Test client-side message
  const testMessage = () => {
    Sentry.captureMessage("Test message from Sentry test page", "info");
    addResult("Test message sent to Sentry");
  };

  // Test breadcrumbs
  const testBreadcrumbs = () => {
    Sentry.addBreadcrumb({
      message: "User clicked test breadcrumbs button",
      level: "info",
      category: "user-action",
      data: {
        buttonId: "test-breadcrumbs",
        timestamp: new Date().toISOString()
      }
    });

    Sentry.addBreadcrumb({
      message: "Processing test breadcrumbs",
      level: "debug",
      category: "test"
    });

    addResult("Breadcrumbs added");
    
    // Trigger an error to see breadcrumbs
    setTimeout(() => {
      try {
        throw new Error("Error with breadcrumb context");
      } catch (error) {
        Sentry.captureException(error);
        addResult("Error with breadcrumbs sent to Sentry");
      }
    }, 100);
  };

  // Test user context
  const testUserContext = () => {
    Sentry.setUser({
      id: "test-user-123",
      email: "test@persona.fashion",
      username: "testuser",
      segment: "premium"
    });
    
    Sentry.captureMessage("Message with user context", "info");
    addResult("User context set and message sent");
  };

  // Test server-side error
  const testServerError = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/sentry/test-error");
      const data = await response.json();
      addResult(`Server response: ${JSON.stringify(data)}`);
    } catch (error) {
      addResult(`Server error triggered: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Test server-side handled error
  const testServerHandledError = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/sentry/test-handled");
      const data = await response.json();
      addResult(`Server handled error: ${data.message}`);
    } catch (error) {
      addResult(`Error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Test performance monitoring
  const testPerformance = async () => {
    setIsLoading(true);
    const transaction = Sentry.startTransaction({
      name: "test-performance",
      op: "test"
    });

    Sentry.getCurrentScope().setSpan(transaction);

    try {
      const span1 = transaction.startChild({
        op: "http",
        description: "Test API call"
      });

      const response = await fetch("/api/sentry/test-performance");
      const data = await response.json();
      
      span1.finish();
      
      addResult(`Performance test completed: ${data.message}`);
    } catch (error) {
      addResult(`Performance test error: ${error}`);
    } finally {
      transaction.finish();
      setIsLoading(false);
    }
  };

  // Test async error
  const testAsyncError = async () => {
    addResult("Triggering async error...");
    await new Promise(resolve => setTimeout(resolve, 100));
    throw new Error("Async error from Sentry test page!");
  };

  // Clear results
  const clearResults = () => {
    setTestResults([]);
    addResult("Results cleared");
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Sentry Integration Test</h1>
        <p className="text-gray-600">Test error tracking and performance monitoring</p>
      </div>

      <Alert className="mb-8">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Testing Environment Only</AlertTitle>
        <AlertDescription>
          This page is for testing Sentry integration. It intentionally triggers errors
          to verify error tracking is working correctly.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Client-side tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bug className="w-5 h-5" />
              Client-Side Error Tests
            </CardTitle>
            <CardDescription>Test React/browser error tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={testHandledError}
              variant="outline"
              className="w-full"
              data-testid="button-test-handled-error"
            >
              Test Handled Error
            </Button>
            <Button 
              onClick={testUnhandledError}
              variant="destructive"
              className="w-full"
              data-testid="button-test-unhandled-error"
            >
              Test Unhandled Error (Will Crash)
            </Button>
            <Button 
              onClick={testAsyncError}
              variant="destructive"
              className="w-full"
              data-testid="button-test-async-error"
            >
              Test Async Error
            </Button>
            <Button 
              onClick={testMessage}
              variant="outline"
              className="w-full"
              data-testid="button-test-message"
            >
              <Info className="w-4 h-4 mr-2" />
              Send Test Message
            </Button>
          </CardContent>
        </Card>

        {/* Server-side tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Server-Side Error Tests
            </CardTitle>
            <CardDescription>Test Node.js/Express error tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={testServerHandledError}
              variant="outline"
              className="w-full"
              disabled={isLoading}
              data-testid="button-test-server-handled"
            >
              Test Server Handled Error
            </Button>
            <Button 
              onClick={testServerError}
              variant="destructive"
              className="w-full"
              disabled={isLoading}
              data-testid="button-test-server-error"
            >
              Test Server Unhandled Error
            </Button>
          </CardContent>
        </Card>

        {/* Context tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Context & Debugging Tests
            </CardTitle>
            <CardDescription>Test breadcrumbs and user context</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={testBreadcrumbs}
              variant="outline"
              className="w-full"
              data-testid="button-test-breadcrumbs"
            >
              Test Breadcrumbs
            </Button>
            <Button 
              onClick={testUserContext}
              variant="outline"
              className="w-full"
              data-testid="button-test-user-context"
            >
              Test User Context
            </Button>
          </CardContent>
        </Card>

        {/* Performance tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Performance Monitoring
            </CardTitle>
            <CardDescription>Test transaction and span tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={testPerformance}
              variant="outline"
              className="w-full"
              disabled={isLoading}
              data-testid="button-test-performance"
            >
              Test Performance Monitoring
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Results */}
      <Card>
        <CardHeader>
          <CardTitle>Test Results</CardTitle>
          <CardDescription>
            View test execution results and Sentry responses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-4 max-h-96 overflow-y-auto">
            {testResults.length === 0 ? (
              <p className="text-gray-500">No test results yet. Click a test button above.</p>
            ) : (
              <div className="space-y-2">
                {testResults.map((result, index) => (
                  <div key={index} className="font-mono text-sm">
                    {result}
                  </div>
                ))}
              </div>
            )}
          </div>
          <Button 
            onClick={clearResults}
            variant="outline"
            data-testid="button-clear-results"
          >
            Clear Results
          </Button>
        </CardContent>
      </Card>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Check your Sentry dashboard to verify errors are being tracked correctly.</p>
        <p className="mt-2">
          Environment: <span className="font-semibold">{import.meta.env.MODE}</span> | 
          Sentry: <span className="font-semibold">{import.meta.env.VITE_SENTRY_DSN ? 'Configured' : 'Not Configured'}</span>
        </p>
      </div>
    </div>
  );
}