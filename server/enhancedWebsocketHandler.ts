import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';
import { predictionMarketService } from './predictionMarketService';

interface WSClient {
  ws: WebSocket;
  id: string;
  userId?: string;
  username?: string;
  rooms: Set<string>;
  streams: Set<string>;
  lastPing: number;
  isAlive: boolean;
}

interface WSMessage {
  type: string;
  data: any;
  roomId?: string;
  timestamp?: string;
}

interface ChatMessage {
  id: string;
  roomId: string;
  userId: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  type: 'text' | 'system' | 'gift' | 'announcement';
  role?: 'viewer' | 'moderator' | 'vip' | 'host';
  badges?: string[];
  color?: string;
  replyTo?: any;
  reactions?: any;
}

class EnhancedWebSocketHandler {
  private wss: WebSocketServer | null = null;
  private predictionWss: WebSocketServer | null = null;
  private clients: Map<string, WSClient> = new Map();
  private rooms: Map<string, Set<string>> = new Map();
  private streams: Map<string, Set<string>> = new Map();
  private chatHistory: Map<string, ChatMessage[]> = new Map();
  private typingUsers: Map<string, Map<string, NodeJS.Timeout>> = new Map();
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private marketUpdateInterval: NodeJS.Timeout | null = null;
  private rateLimitMap: Map<string, number[]> = new Map();
  
  // Configuration
  private readonly HEARTBEAT_INTERVAL = 30000;
  private readonly CHAT_HISTORY_LIMIT = 100;
  private readonly RATE_LIMIT_WINDOW = 60000; // 1 minute
  private readonly RATE_LIMIT_MAX_MESSAGES = 30;
  
  initialize(server: Server) {
    // Main WebSocket server for live streaming and chat
    this.wss = new WebSocketServer({ 
      server,
      path: '/ws'
    });
    
    // Keep the existing prediction market WebSocket
    this.predictionWss = new WebSocketServer({ 
      server,
      path: '/ws/prediction-market'
    });
    
    this.setupMainWebSocket();
    this.setupPredictionWebSocket();
    this.startHeartbeat();
  }
  
  private setupMainWebSocket() {
    if (!this.wss) return;
    
    this.wss.on('connection', (ws: WebSocket, req) => {
      const clientId = this.generateClientId();
      console.log(`[WebSocket] New connection: ${clientId}`);
      
      // Create client
      const client: WSClient = {
        ws,
        id: clientId,
        rooms: new Set(),
        streams: new Set(),
        lastPing: Date.now(),
        isAlive: true
      };
      
      this.clients.set(clientId, client);
      
      // Setup ping/pong
      ws.on('pong', () => {
        client.isAlive = true;
        client.lastPing = Date.now();
      });
      
      // Send welcome message
      this.sendToClient(clientId, {
        type: 'connected',
        data: { 
          clientId,
          timestamp: new Date().toISOString()
        }
      });
      
      // Handle messages
      ws.on('message', async (message: string) => {
        try {
          const msg: WSMessage = JSON.parse(message);
          await this.handleMessage(clientId, msg);
        } catch (error) {
          console.error('[WebSocket] Message error:', error);
          this.sendToClient(clientId, {
            type: 'error',
            data: { message: 'Invalid message format' }
          });
        }
      });
      
      // Handle close
      ws.on('close', () => {
        console.log(`[WebSocket] Connection closed: ${clientId}`);
        this.handleDisconnect(clientId);
      });
      
      // Handle error
      ws.on('error', (error) => {
        console.error(`[WebSocket] Error for ${clientId}:`, error);
      });
    });
  }
  
  private setupPredictionWebSocket() {
    if (!this.predictionWss) return;
    
    this.predictionWss.on('connection', (ws: WebSocket) => {
      console.log('[WebSocket] New prediction market connection');
      
      // Send initial data
      this.sendPredictionInitialData(ws);
      
      ws.on('message', async (message: string) => {
        try {
          const msg: WSMessage = JSON.parse(message);
          await this.handlePredictionMessage(ws, msg);
        } catch (error) {
          console.error('[WebSocket] Prediction message error:', error);
        }
      });
      
      ws.on('close', () => {
        console.log('[WebSocket] Prediction connection closed');
      });
    });
    
    // Start market updates
    this.startMarketUpdates();
  }
  
  private async handleMessage(clientId: string, msg: WSMessage) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Rate limiting
    if (!this.checkRateLimit(clientId)) {
      this.sendToClient(clientId, {
        type: 'error',
        data: { message: 'Rate limit exceeded. Please slow down.' }
      });
      return;
    }
    
    switch (msg.type) {
      case 'ping':
        this.sendToClient(clientId, { type: 'pong' });
        break;
        
      case 'auth':
        client.userId = msg.data.userId;
        client.username = msg.data.username;
        this.sendToClient(clientId, {
          type: 'auth_success',
          data: { userId: client.userId }
        });
        break;
        
      case 'join_room':
        this.joinRoom(clientId, msg.data.roomId);
        break;
        
      case 'leave_room':
        this.leaveRoom(clientId, msg.data.roomId);
        break;
        
      case 'join_stream':
        this.joinStream(clientId, msg.data.streamId);
        break;
        
      case 'leave_stream':
        this.leaveStream(clientId, msg.data.streamId);
        break;
        
      case 'chat_message':
        this.handleChatMessage(clientId, msg);
        break;
        
      case 'typing':
        this.handleTypingIndicator(clientId, msg);
        break;
        
      case 'start_stream':
        this.handleStartStream(clientId, msg.data);
        break;
        
      case 'end_stream':
        this.handleEndStream(clientId, msg.data.streamId);
        break;
        
      case 'stream_stats':
        this.handleStreamStats(clientId, msg.data);
        break;
        
      case 'get_chat_history':
        this.sendChatHistory(clientId, msg.data.roomId);
        break;
        
      case 'add_reaction':
        this.handleReaction(clientId, msg);
        break;
        
      default:
        console.log('[WebSocket] Unknown message type:', msg.type);
    }
  }
  
  private joinRoom(clientId: string, roomId: string) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Add client to room
    client.rooms.add(roomId);
    
    // Add to room map
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Set());
    }
    this.rooms.get(roomId)!.add(clientId);
    
    // Send confirmation
    this.sendToClient(clientId, {
      type: 'joined_room',
      data: { roomId }
    });
    
    // Send chat history
    this.sendChatHistory(clientId, roomId);
    
    // Notify others in room
    this.broadcastToRoom(roomId, {
      type: 'user_join',
      roomId,
      data: {
        userId: client.userId,
        username: client.username,
        timestamp: new Date().toISOString()
      }
    }, clientId);
    
    // Send room stats
    this.sendRoomStats(roomId);
  }
  
  private leaveRoom(clientId: string, roomId: string) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Remove from room
    client.rooms.delete(roomId);
    
    // Remove from room map
    const room = this.rooms.get(roomId);
    if (room) {
      room.delete(clientId);
      if (room.size === 0) {
        this.rooms.delete(roomId);
      }
    }
    
    // Send confirmation
    this.sendToClient(clientId, {
      type: 'left_room',
      data: { roomId }
    });
    
    // Notify others in room
    this.broadcastToRoom(roomId, {
      type: 'user_leave',
      roomId,
      data: {
        userId: client.userId,
        username: client.username,
        timestamp: new Date().toISOString()
      }
    }, clientId);
    
    // Send updated room stats
    this.sendRoomStats(roomId);
  }
  
  private joinStream(clientId: string, streamId: string) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Add client to stream
    client.streams.add(streamId);
    
    // Add to stream map
    if (!this.streams.has(streamId)) {
      this.streams.set(streamId, new Set());
    }
    this.streams.get(streamId)!.add(clientId);
    
    // Send confirmation
    this.sendToClient(clientId, {
      type: 'joined_stream',
      data: { streamId }
    });
    
    // Notify streamer of new viewer
    this.broadcastToStream(streamId, {
      type: 'viewer_join',
      data: {
        streamId,
        viewerCount: this.streams.get(streamId)?.size || 0,
        userId: client.userId,
        username: client.username
      }
    }, clientId);
  }
  
  private leaveStream(clientId: string, streamId: string) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Remove from stream
    client.streams.delete(streamId);
    
    // Remove from stream map
    const stream = this.streams.get(streamId);
    if (stream) {
      stream.delete(clientId);
      if (stream.size === 0) {
        this.streams.delete(streamId);
      }
    }
    
    // Send confirmation
    this.sendToClient(clientId, {
      type: 'left_stream',
      data: { streamId }
    });
    
    // Notify streamer of viewer leaving
    this.broadcastToStream(streamId, {
      type: 'viewer_leave',
      data: {
        streamId,
        viewerCount: this.streams.get(streamId)?.size || 0,
        userId: client.userId,
        username: client.username
      }
    }, clientId);
  }
  
  private handleChatMessage(clientId: string, msg: WSMessage) {
    const client = this.clients.get(clientId);
    if (!client || !msg.roomId) return;
    
    // Create chat message
    const chatMessage: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      roomId: msg.roomId,
      userId: client.userId || clientId,
      username: client.username || 'Anonymous',
      message: msg.data.message,
      timestamp: new Date(),
      type: 'text',
      replyTo: msg.data.replyTo
    };
    
    // Store in history
    if (!this.chatHistory.has(msg.roomId)) {
      this.chatHistory.set(msg.roomId, []);
    }
    const history = this.chatHistory.get(msg.roomId)!;
    history.push(chatMessage);
    
    // Limit history size
    if (history.length > this.CHAT_HISTORY_LIMIT) {
      history.shift();
    }
    
    // Broadcast to room
    this.broadcastToRoom(msg.roomId, {
      type: 'chat_message',
      roomId: msg.roomId,
      data: chatMessage
    });
  }
  
  private handleTypingIndicator(clientId: string, msg: WSMessage) {
    const client = this.clients.get(clientId);
    if (!client || !msg.roomId) return;
    
    const roomId = msg.roomId;
    const isTyping = msg.data.isTyping;
    
    // Initialize typing map for room if needed
    if (!this.typingUsers.has(roomId)) {
      this.typingUsers.set(roomId, new Map());
    }
    
    const roomTyping = this.typingUsers.get(roomId)!;
    
    if (isTyping) {
      // Clear existing timeout
      const existingTimeout = roomTyping.get(clientId);
      if (existingTimeout) {
        clearTimeout(existingTimeout);
      }
      
      // Set new timeout
      const timeout = setTimeout(() => {
        roomTyping.delete(clientId);
        this.broadcastTypingUpdate(roomId);
      }, 3000);
      
      roomTyping.set(clientId, timeout);
    } else {
      // Clear timeout and remove
      const existingTimeout = roomTyping.get(clientId);
      if (existingTimeout) {
        clearTimeout(existingTimeout);
      }
      roomTyping.delete(clientId);
    }
    
    // Broadcast typing update
    this.broadcastTypingUpdate(roomId);
  }
  
  private broadcastTypingUpdate(roomId: string) {
    const roomTyping = this.typingUsers.get(roomId);
    if (!roomTyping) return;
    
    const typingUsernames: string[] = [];
    for (const [clientId] of roomTyping) {
      const client = this.clients.get(clientId);
      if (client && client.username) {
        typingUsernames.push(client.username);
      }
    }
    
    this.broadcastToRoom(roomId, {
      type: 'typing',
      roomId,
      data: {
        users: typingUsernames
      }
    });
  }
  
  private handleStartStream(clientId: string, streamConfig: any) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    const streamId = streamConfig.streamId;
    
    // Create stream
    if (!this.streams.has(streamId)) {
      this.streams.set(streamId, new Set());
    }
    
    // Add streamer to their own stream
    this.joinStream(clientId, streamId);
    
    // Broadcast stream started event
    this.broadcast({
      type: 'stream_started',
      data: {
        streamId,
        title: streamConfig.title,
        description: streamConfig.description,
        category: streamConfig.category,
        streamer: {
          userId: client.userId,
          username: client.username
        },
        timestamp: new Date().toISOString()
      }
    });
  }
  
  private handleEndStream(clientId: string, streamId: string) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Notify all viewers
    this.broadcastToStream(streamId, {
      type: 'stream_ended',
      data: {
        streamId,
        timestamp: new Date().toISOString()
      }
    });
    
    // Remove all viewers from stream
    const streamViewers = this.streams.get(streamId);
    if (streamViewers) {
      for (const viewerId of streamViewers) {
        const viewer = this.clients.get(viewerId);
        if (viewer) {
          viewer.streams.delete(streamId);
        }
      }
      this.streams.delete(streamId);
    }
  }
  
  private handleStreamStats(clientId: string, stats: any) {
    // Broadcast stats to all viewers of the stream
    if (stats.streamId) {
      this.broadcastToStream(stats.streamId, {
        type: 'stream_stats',
        data: stats
      }, clientId);
    }
  }
  
  private handleReaction(clientId: string, msg: WSMessage) {
    const client = this.clients.get(clientId);
    if (!client || !msg.roomId) return;
    
    this.broadcastToRoom(msg.roomId, {
      type: 'reaction',
      roomId: msg.roomId,
      data: {
        messageId: msg.data.messageId,
        emoji: msg.data.emoji,
        userId: client.userId,
        username: client.username
      }
    });
  }
  
  private sendChatHistory(clientId: string, roomId: string) {
    const history = this.chatHistory.get(roomId) || [];
    
    this.sendToClient(clientId, {
      type: 'chat_history',
      roomId,
      data: {
        messages: history.slice(-50) // Send last 50 messages
      }
    });
  }
  
  private sendRoomStats(roomId: string) {
    const room = this.rooms.get(roomId);
    const viewerCount = room ? room.size : 0;
    
    this.broadcastToRoom(roomId, {
      type: 'room_stats',
      roomId,
      data: {
        roomId,
        viewerCount
      }
    });
  }
  
  private handleDisconnect(clientId: string) {
    const client = this.clients.get(clientId);
    if (!client) return;
    
    // Leave all rooms
    for (const roomId of client.rooms) {
      this.leaveRoom(clientId, roomId);
    }
    
    // Leave all streams
    for (const streamId of client.streams) {
      this.leaveStream(clientId, streamId);
    }
    
    // Clear typing indicators
    for (const [roomId, roomTyping] of this.typingUsers) {
      const timeout = roomTyping.get(clientId);
      if (timeout) {
        clearTimeout(timeout);
        roomTyping.delete(clientId);
        this.broadcastTypingUpdate(roomId);
      }
    }
    
    // Remove client
    this.clients.delete(clientId);
    
    // Clear rate limit
    this.rateLimitMap.delete(clientId);
  }
  
  private startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      for (const [clientId, client] of this.clients) {
        if (!client.isAlive) {
          console.log(`[WebSocket] Client ${clientId} didn't respond to ping, disconnecting`);
          client.ws.terminate();
          this.handleDisconnect(clientId);
          continue;
        }
        
        client.isAlive = false;
        client.ws.ping();
      }
    }, this.HEARTBEAT_INTERVAL);
  }
  
  private checkRateLimit(clientId: string): boolean {
    const now = Date.now();
    const messages = this.rateLimitMap.get(clientId) || [];
    
    // Remove old messages outside the window
    const recentMessages = messages.filter(
      timestamp => now - timestamp < this.RATE_LIMIT_WINDOW
    );
    
    if (recentMessages.length >= this.RATE_LIMIT_MAX_MESSAGES) {
      return false;
    }
    
    recentMessages.push(now);
    this.rateLimitMap.set(clientId, recentMessages);
    return true;
  }
  
  private sendToClient(clientId: string, message: WSMessage) {
    const client = this.clients.get(clientId);
    if (client && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify({
        ...message,
        timestamp: message.timestamp || new Date().toISOString()
      }));
    }
  }
  
  private broadcast(message: WSMessage) {
    for (const [, client] of this.clients) {
      if (client.ws.readyState === WebSocket.OPEN) {
        client.ws.send(JSON.stringify({
          ...message,
          timestamp: message.timestamp || new Date().toISOString()
        }));
      }
    }
  }
  
  private broadcastToRoom(roomId: string, message: WSMessage, excludeClientId?: string) {
    const room = this.rooms.get(roomId);
    if (!room) return;
    
    for (const clientId of room) {
      if (clientId !== excludeClientId) {
        this.sendToClient(clientId, message);
      }
    }
  }
  
  private broadcastToStream(streamId: string, message: WSMessage, excludeClientId?: string) {
    const stream = this.streams.get(streamId);
    if (!stream) return;
    
    for (const clientId of stream) {
      if (clientId !== excludeClientId) {
        this.sendToClient(clientId, message);
      }
    }
  }
  
  private generateClientId(): string {
    return `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  // Prediction market methods (kept from original)
  private async sendPredictionInitialData(ws: WebSocket) {
    try {
      const predictions = await predictionMarketService.getActivePredictions();
      const leaderboard = await predictionMarketService.getLeaderboard();
      
      ws.send(JSON.stringify({
        type: 'initial',
        data: {
          predictions,
          leaderboard,
          timestamp: new Date().toISOString()
        }
      }));
    } catch (error) {
      console.error('Error sending initial prediction data:', error);
    }
  }
  
  private async handlePredictionMessage(ws: WebSocket, msg: WSMessage) {
    switch (msg.type) {
      case 'subscribe':
        ws.send(JSON.stringify({
          type: 'subscribed',
          data: { predictionId: msg.data.predictionId }
        }));
        break;
        
      case 'ping':
        ws.send(JSON.stringify({ type: 'pong' }));
        break;
        
      default:
        console.log('Unknown prediction message type:', msg.type);
    }
  }
  
  private startMarketUpdates() {
    this.marketUpdateInterval = setInterval(async () => {
      if (!this.predictionWss) return;
      
      try {
        const predictions = await predictionMarketService.getActivePredictions();
        
        const marketUpdate = {
          type: 'market_update',
          data: {
            predictions: predictions.map((p: any) => ({
              ...p,
              volume24h: p.volume24h + Math.floor(Math.random() * 1000 - 500),
              currentOdds: {
                yes: Math.max(1.01, Math.min(9.99, p.currentOdds.yes + (Math.random() - 0.5) * 0.1)),
                no: Math.max(1.01, Math.min(9.99, p.currentOdds.no + (Math.random() - 0.5) * 0.1))
              }
            })),
            timestamp: new Date().toISOString()
          }
        };
        
        this.predictionWss.clients.forEach(client => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(marketUpdate));
          }
        });
      } catch (error) {
        console.error('Error sending market updates:', error);
      }
    }, 10000);
  }
  
  public broadcastBetUpdate(betData: any) {
    if (!this.predictionWss) return;
    
    const message = JSON.stringify({
      type: 'bet_placed',
      data: betData
    });
    
    this.predictionWss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
  
  public broadcastPredictionUpdate(predictionData: any) {
    if (!this.predictionWss) return;
    
    const message = JSON.stringify({
      type: 'prediction_update',
      data: predictionData
    });
    
    this.predictionWss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
  
  public getStats() {
    return {
      totalClients: this.clients.size,
      totalRooms: this.rooms.size,
      totalStreams: this.streams.size,
      roomStats: Array.from(this.rooms.entries()).map(([roomId, clients]) => ({
        roomId,
        clientCount: clients.size
      })),
      streamStats: Array.from(this.streams.entries()).map(([streamId, viewers]) => ({
        streamId,
        viewerCount: viewers.size
      }))
    };
  }
  
  shutdown() {
    // Clear intervals
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }
    if (this.marketUpdateInterval) {
      clearInterval(this.marketUpdateInterval);
    }
    
    // Clear typing timeouts
    for (const roomTyping of this.typingUsers.values()) {
      for (const timeout of roomTyping.values()) {
        clearTimeout(timeout);
      }
    }
    
    // Close all connections
    for (const [, client] of this.clients) {
      client.ws.close();
    }
    this.clients.clear();
    
    // Close WebSocket servers
    if (this.wss) {
      this.wss.close();
    }
    if (this.predictionWss) {
      this.predictionWss.close();
    }
    
    // Clear all maps
    this.rooms.clear();
    this.streams.clear();
    this.chatHistory.clear();
    this.typingUsers.clear();
    this.rateLimitMap.clear();
  }
}

export const enhancedWebsocketHandler = new EnhancedWebSocketHandler();