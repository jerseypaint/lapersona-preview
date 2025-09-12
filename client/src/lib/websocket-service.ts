/**
 * Centralized WebSocket Service with Auto-Reconnect
 * Handles all WebSocket connections for live streaming, chat, and real-time features
 */

import { EventEmitter } from 'events';

export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp?: string;
  roomId?: string;
  userId?: string;
}

export interface WebSocketConfig {
  url?: string;
  reconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  heartbeatInterval?: number;
  messageQueueSize?: number;
}

export enum ConnectionState {
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  RECONNECTING = 'RECONNECTING',
  DISCONNECTED = 'DISCONNECTED',
  ERROR = 'ERROR'
}

class WebSocketService extends EventEmitter {
  private ws: WebSocket | null = null;
  private config: Required<WebSocketConfig>;
  private reconnectAttempts = 0;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private messageQueue: WebSocketMessage[] = [];
  private connectionState: ConnectionState = ConnectionState.DISCONNECTED;
  private lastPongReceived = Date.now();
  private isManualClose = false;
  private roomSubscriptions = new Set<string>();
  private streamSubscriptions = new Set<string>();

  constructor(config?: WebSocketConfig) {
    super();
    this.config = {
      url: this.buildWebSocketUrl(),
      reconnect: config?.reconnect ?? true,
      reconnectInterval: config?.reconnectInterval ?? 1000,
      maxReconnectAttempts: config?.maxReconnectAttempts ?? 10,
      heartbeatInterval: config?.heartbeatInterval ?? 30000,
      messageQueueSize: config?.messageQueueSize ?? 100
    };
  }

  private buildWebSocketUrl(): string {
    const isSecure = window.location.protocol === 'https:';
    const protocol = isSecure ? 'wss:' : 'ws:';
    const host = window.location.hostname;
    const port = window.location.port || (isSecure ? '443' : '5000');
    
    // For standard ports, don't include them in the URL
    if ((isSecure && port === '443') || (!isSecure && port === '80')) {
      return `${protocol}//${host}/ws`;
    }
    
    return `${protocol}//${host}:${port}/ws`;
  }

  public connect(url?: string): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      console.log('[WebSocket] Already connected');
      return;
    }

    this.isManualClose = false;
    const wsUrl = url || this.config.url;
    
    try {
      console.log(`[WebSocket] Connecting to ${wsUrl}`);
      this.setConnectionState(ConnectionState.CONNECTING);
      
      this.ws = new WebSocket(wsUrl);
      this.setupEventHandlers();
    } catch (error) {
      console.error('[WebSocket] Connection error:', error);
      this.setConnectionState(ConnectionState.ERROR);
      this.scheduleReconnect();
    }
  }

  private setupEventHandlers(): void {
    if (!this.ws) return;

    this.ws.onopen = () => {
      console.log('[WebSocket] Connected successfully');
      this.setConnectionState(ConnectionState.CONNECTED);
      this.reconnectAttempts = 0;
      this.startHeartbeat();
      this.flushMessageQueue();
      this.resubscribeToRooms();
      this.emit('connected');
    };

    this.ws.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data);
        
        // Handle heartbeat
        if (message.type === 'pong') {
          this.lastPongReceived = Date.now();
          return;
        }
        
        // Emit message to appropriate handlers
        this.emit('message', message);
        
        // Emit specific events based on message type
        if (message.type && message.roomId) {
          this.emit(`${message.type}:${message.roomId}`, message.data);
        } else if (message.type) {
          this.emit(message.type, message.data);
        }
      } catch (error) {
        console.error('[WebSocket] Error parsing message:', error);
        this.emit('error', error);
      }
    };

    this.ws.onerror = (error) => {
      console.error('[WebSocket] Error:', error);
      this.setConnectionState(ConnectionState.ERROR);
      this.emit('error', error);
    };

    this.ws.onclose = (event) => {
      console.log('[WebSocket] Connection closed', event.code, event.reason);
      this.stopHeartbeat();
      
      if (!this.isManualClose) {
        this.setConnectionState(ConnectionState.DISCONNECTED);
        this.emit('disconnected', event);
        
        if (this.config.reconnect && this.reconnectAttempts < this.config.maxReconnectAttempts) {
          this.scheduleReconnect();
        }
      }
    };
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimeout) return;
    
    this.reconnectAttempts++;
    const delay = Math.min(
      this.config.reconnectInterval * Math.pow(2, this.reconnectAttempts - 1),
      30000
    );
    
    console.log(`[WebSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.config.maxReconnectAttempts})`);
    this.setConnectionState(ConnectionState.RECONNECTING);
    
    this.reconnectTimeout = setTimeout(() => {
      this.reconnectTimeout = null;
      this.connect();
    }, delay);
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    
    this.heartbeatInterval = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        // Check if we received a pong recently
        const timeSinceLastPong = Date.now() - this.lastPongReceived;
        if (timeSinceLastPong > this.config.heartbeatInterval * 2) {
          console.warn('[WebSocket] No pong received, reconnecting...');
          this.ws.close();
          return;
        }
        
        this.send({ type: 'ping' });
      }
    }, this.config.heartbeatInterval);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  private flushMessageQueue(): void {
    while (this.messageQueue.length > 0 && this.ws?.readyState === WebSocket.OPEN) {
      const message = this.messageQueue.shift();
      if (message) {
        this.send(message);
      }
    }
  }

  private resubscribeToRooms(): void {
    // Resubscribe to chat rooms
    this.roomSubscriptions.forEach(roomId => {
      this.send({ type: 'join_room', data: { roomId } });
    });
    
    // Resubscribe to live streams
    this.streamSubscriptions.forEach(streamId => {
      this.send({ type: 'join_stream', data: { streamId } });
    });
  }

  private setConnectionState(state: ConnectionState): void {
    if (this.connectionState !== state) {
      this.connectionState = state;
      this.emit('stateChange', state);
    }
  }

  public send(message: WebSocketMessage): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(JSON.stringify({
          ...message,
          timestamp: message.timestamp || new Date().toISOString()
        }));
      } catch (error) {
        console.error('[WebSocket] Error sending message:', error);
        this.queueMessage(message);
      }
    } else {
      this.queueMessage(message);
    }
  }

  private queueMessage(message: WebSocketMessage): void {
    if (this.messageQueue.length >= this.config.messageQueueSize) {
      this.messageQueue.shift(); // Remove oldest message
    }
    this.messageQueue.push(message);
    console.log(`[WebSocket] Message queued (${this.messageQueue.length} in queue)`);
  }

  // Room management
  public joinRoom(roomId: string): void {
    this.roomSubscriptions.add(roomId);
    this.send({ type: 'join_room', data: { roomId } });
  }

  public leaveRoom(roomId: string): void {
    this.roomSubscriptions.delete(roomId);
    this.send({ type: 'leave_room', data: { roomId } });
  }

  // Stream management
  public joinStream(streamId: string): void {
    this.streamSubscriptions.add(streamId);
    this.send({ type: 'join_stream', data: { streamId } });
  }

  public leaveStream(streamId: string): void {
    this.streamSubscriptions.delete(streamId);
    this.send({ type: 'leave_stream', data: { streamId } });
  }

  // Chat functionality
  public sendChatMessage(roomId: string, message: string, replyTo?: string): void {
    this.send({
      type: 'chat_message',
      roomId,
      data: { message, replyTo }
    });
  }

  public sendTypingIndicator(roomId: string, isTyping: boolean): void {
    this.send({
      type: 'typing',
      roomId,
      data: { isTyping }
    });
  }

  // Stream functionality
  public startStream(streamConfig: any): void {
    this.send({
      type: 'start_stream',
      data: streamConfig
    });
  }

  public endStream(streamId: string): void {
    this.send({
      type: 'end_stream',
      data: { streamId }
    });
  }

  public sendStreamStats(streamId: string, stats: any): void {
    this.send({
      type: 'stream_stats',
      data: { streamId, stats }
    });
  }

  // Utility methods
  public getConnectionState(): ConnectionState {
    return this.connectionState;
  }

  public isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  public getQueueSize(): number {
    return this.messageQueue.length;
  }

  public clearMessageQueue(): void {
    this.messageQueue = [];
  }

  public disconnect(): void {
    this.isManualClose = true;
    
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
    
    this.stopHeartbeat();
    
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    
    this.setConnectionState(ConnectionState.DISCONNECTED);
    this.roomSubscriptions.clear();
    this.streamSubscriptions.clear();
    this.clearMessageQueue();
  }

  // Fallback to polling if WebSocket fails completely
  public async startPolling(endpoint: string, interval = 5000): Promise<void> {
    console.log('[WebSocket] Falling back to polling mode');
    
    const poll = async () => {
      try {
        const response = await fetch(endpoint);
        const data = await response.json();
        this.emit('poll_data', data);
      } catch (error) {
        console.error('[WebSocket] Polling error:', error);
      }
    };
    
    // Start polling
    setInterval(poll, interval);
    poll(); // Initial poll
  }
}

// Export singleton instance
export const wsService = new WebSocketService();

// Export hook for React components
import { useEffect, useState } from 'react';

export function useWebSocket() {
  const [connectionState, setConnectionState] = useState(wsService.getConnectionState());
  const [queueSize, setQueueSize] = useState(0);
  
  useEffect(() => {
    const handleStateChange = (state: ConnectionState) => {
      setConnectionState(state);
    };
    
    const handleMessage = () => {
      setQueueSize(wsService.getQueueSize());
    };
    
    wsService.on('stateChange', handleStateChange);
    wsService.on('message', handleMessage);
    
    // Connect if not already connected
    if (!wsService.isConnected()) {
      wsService.connect();
    }
    
    return () => {
      wsService.off('stateChange', handleStateChange);
      wsService.off('message', handleMessage);
    };
  }, []);
  
  return {
    connectionState,
    queueSize,
    isConnected: wsService.isConnected(),
    send: wsService.send.bind(wsService),
    joinRoom: wsService.joinRoom.bind(wsService),
    leaveRoom: wsService.leaveRoom.bind(wsService),
    joinStream: wsService.joinStream.bind(wsService),
    leaveStream: wsService.leaveStream.bind(wsService),
    sendChatMessage: wsService.sendChatMessage.bind(wsService),
    sendTypingIndicator: wsService.sendTypingIndicator.bind(wsService),
    startStream: wsService.startStream.bind(wsService),
    endStream: wsService.endStream.bind(wsService),
    disconnect: wsService.disconnect.bind(wsService)
  };
}

export default wsService;