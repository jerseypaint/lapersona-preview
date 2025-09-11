/**
 * WebSocket Configuration
 * Centralized configuration for all WebSocket connections in the application
 */

export const WEBSOCKET_CONFIG = {
  // Base WebSocket configuration
  getBaseUrl(): string {
    const isProduction = import.meta.env.PROD;
    const isSecure = window.location.protocol === 'https:';
    const protocol = isSecure ? 'wss:' : 'ws:';
    const host = window.location.hostname;
    
    // In development, always use port 5000
    // In production, use the same port as the app
    const port = isProduction 
      ? window.location.port || (isSecure ? '443' : '80')
      : '5000';
    
    // For standard ports, don't include them in the URL
    if ((isSecure && port === '443') || (!isSecure && port === '80')) {
      return `${protocol}//${host}`;
    }
    
    return `${protocol}//${host}:${port}`;
  },

  // WebSocket paths for different features
  paths: {
    predictionMarket: '/ws/prediction-market',
    chatRoom: (roomId: string) => `/ws/chat/${roomId}`,
    liveStream: (streamId: string) => `/ws/live/${streamId}`,
    watchParty: (partyId: string) => `/ws/watch-party/${partyId}`,
    notifications: '/ws/notifications',
    analytics: '/ws/analytics'
  },

  // Connection settings
  connection: {
    reconnect: true,
    reconnectInterval: 5000,
    maxReconnectAttempts: 10,
    pingInterval: 30000,
    timeout: 10000
  },

  // Get full WebSocket URL for a specific path
  getUrl(path: string): string {
    return `${this.getBaseUrl()}${path}`;
  },

  // Check if WebSocket is supported
  isSupported(): boolean {
    return 'WebSocket' in window && window.WebSocket !== null;
  },

  // Get WebSocket readyState as string
  getStateString(state: number): string {
    switch (state) {
      case WebSocket.CONNECTING:
        return 'CONNECTING';
      case WebSocket.OPEN:
        return 'OPEN';
      case WebSocket.CLOSING:
        return 'CLOSING';
      case WebSocket.CLOSED:
        return 'CLOSED';
      default:
        return 'UNKNOWN';
    }
  }
};

// Export a function to create WebSocket URLs
export function createWebSocketUrl(path: string): string {
  if (!WEBSOCKET_CONFIG.isSupported()) {
    throw new Error('WebSocket is not supported in this browser');
  }
  
  return WEBSOCKET_CONFIG.getUrl(path);
}

// Export WebSocket connection factory
export function createWebSocketConnection(
  path: string, 
  options?: Partial<typeof WEBSOCKET_CONFIG.connection>
): WebSocket | null {
  if (!WEBSOCKET_CONFIG.isSupported()) {
    console.error('WebSocket is not supported in this browser');
    return null;
  }

  try {
    const url = createWebSocketUrl(path);
    console.log(`Creating WebSocket connection to: ${url}`);
    
    const ws = new WebSocket(url);
    
    // Apply default connection settings
    const settings = { ...WEBSOCKET_CONFIG.connection, ...options };
    
    // Set up automatic reconnection if enabled
    if (settings.reconnect) {
      let reconnectAttempts = 0;
      
      ws.addEventListener('close', (event) => {
        if (reconnectAttempts < settings.maxReconnectAttempts && !event.wasClean) {
          reconnectAttempts++;
          console.log(`WebSocket closed, reconnecting (attempt ${reconnectAttempts}/${settings.maxReconnectAttempts})...`);
          
          setTimeout(() => {
            createWebSocketConnection(path, options);
          }, settings.reconnectInterval);
        }
      });
      
      ws.addEventListener('open', () => {
        reconnectAttempts = 0;
        console.log(`WebSocket connected to ${path}`);
      });
    }
    
    // Set up ping/pong to keep connection alive
    if (settings.pingInterval > 0) {
      let pingInterval: NodeJS.Timeout;
      
      ws.addEventListener('open', () => {
        pingInterval = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'ping' }));
          }
        }, settings.pingInterval);
      });
      
      ws.addEventListener('close', () => {
        if (pingInterval) {
          clearInterval(pingInterval);
        }
      });
    }
    
    return ws;
  } catch (error) {
    console.error(`Failed to create WebSocket connection to ${path}:`, error);
    return null;
  }
}

// Export default configuration
export default WEBSOCKET_CONFIG;