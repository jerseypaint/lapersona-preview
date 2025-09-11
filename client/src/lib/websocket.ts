/**
 * WebSocket utility for creating reliable WebSocket connections
 * Handles reconnection, proper URL construction, and error handling
 */

export interface WebSocketConfig {
  path: string;
  reconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  pingInterval?: number;
}

export interface WebSocketHandlers {
  onOpen?: (event: Event) => void;
  onMessage?: (data: any) => void;
  onError?: (error: Event) => void;
  onClose?: (event: CloseEvent) => void;
  onReconnecting?: (attempt: number) => void;
}

export class ReliableWebSocket {
  private ws: WebSocket | null = null;
  private config: Required<WebSocketConfig>;
  private handlers: WebSocketHandlers;
  private reconnectAttempts = 0;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private pingInterval: NodeJS.Timeout | null = null;
  private isManualClose = false;
  private url: string;

  constructor(config: WebSocketConfig, handlers: WebSocketHandlers = {}) {
    this.config = {
      path: config.path,
      reconnect: config.reconnect ?? true,
      reconnectInterval: config.reconnectInterval ?? 5000,
      maxReconnectAttempts: config.maxReconnectAttempts ?? 10,
      pingInterval: config.pingInterval ?? 30000
    };
    this.handlers = handlers;
    this.url = this.buildUrl();
  }

  private buildUrl(): string {
    const isSecure = window.location.protocol === 'https:';
    const protocol = isSecure ? 'wss:' : 'ws:';
    const host = window.location.hostname;
    const port = window.location.port || (isSecure ? '443' : '5000');
    
    // For standard ports, don't include them in the URL
    if ((isSecure && port === '443') || (!isSecure && port === '80')) {
      return `${protocol}//${host}${this.config.path}`;
    }
    
    return `${protocol}//${host}:${port}${this.config.path}`;
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      console.log('WebSocket already connected');
      return;
    }

    this.isManualClose = false;
    
    try {
      console.log(`Connecting to WebSocket: ${this.url}`);
      this.ws = new WebSocket(this.url);

      this.ws.onopen = (event) => {
        console.log(`WebSocket connected to ${this.config.path}`);
        this.reconnectAttempts = 0;
        this.startPing();
        this.handlers.onOpen?.(event);
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          // Handle ping/pong internally
          if (data.type === 'pong') {
            return;
          }
          
          this.handlers.onMessage?.(data);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
          // Try to pass raw data if JSON parsing fails
          this.handlers.onMessage?.(event.data);
        }
      };

      this.ws.onerror = (error) => {
        console.error(`WebSocket error on ${this.config.path}:`, error);
        this.stopPing();
        this.handlers.onError?.(error);
      };

      this.ws.onclose = (event) => {
        console.log(`WebSocket closed for ${this.config.path}`);
        this.stopPing();
        this.handlers.onClose?.(event);
        
        // Attempt reconnection if not manually closed
        if (!this.isManualClose && this.config.reconnect && 
            this.reconnectAttempts < this.config.maxReconnectAttempts) {
          this.reconnect();
        }
      };
    } catch (error) {
      console.error(`Failed to create WebSocket for ${this.config.path}:`, error);
      this.handlers.onError?.(new Event('error'));
      
      if (this.config.reconnect && this.reconnectAttempts < this.config.maxReconnectAttempts) {
        this.reconnect();
      }
    }
  }

  private reconnect(): void {
    this.reconnectAttempts++;
    this.handlers.onReconnecting?.(this.reconnectAttempts);
    
    console.log(
      `Reconnecting to ${this.config.path} (attempt ${this.reconnectAttempts}/${this.config.maxReconnectAttempts})...`
    );
    
    this.reconnectTimeout = setTimeout(() => {
      this.connect();
    }, this.config.reconnectInterval);
  }

  private startPing(): void {
    if (this.config.pingInterval <= 0) return;
    
    this.pingInterval = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.send({ type: 'ping' });
      }
    }, this.config.pingInterval);
  }

  private stopPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  send(data: any): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      const message = typeof data === 'string' ? data : JSON.stringify(data);
      this.ws.send(message);
    } else {
      console.warn(`Cannot send message, WebSocket is not open for ${this.config.path}`);
    }
  }

  close(): void {
    this.isManualClose = true;
    
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
    
    this.stopPing();
    
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  getState(): number | undefined {
    return this.ws?.readyState;
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}

// Factory function for creating WebSocket connections
export function createWebSocket(
  path: string,
  handlers?: WebSocketHandlers,
  config?: Partial<WebSocketConfig>
): ReliableWebSocket {
  return new ReliableWebSocket(
    { path, ...config },
    handlers
  );
}

// WebSocket readyState constants for reference
export const WS_STATE = {
  CONNECTING: 0,
  OPEN: 1,
  CLOSING: 2,
  CLOSED: 3
} as const;