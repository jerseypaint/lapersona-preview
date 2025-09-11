import { useEffect, useRef, useState, useCallback } from 'react';
import { ReliableWebSocket } from '@/lib/websocket';

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  type: 'text' | 'image' | 'system' | 'gift';
  roomId: string;
}

interface ChatRoomUpdate {
  type: 'message' | 'user_joined' | 'user_left' | 'typing' | 'reaction';
  data: any;
  roomId: string;
  timestamp: string;
}

export function useChatRoomWebSocket(roomId: string) {
  const wsRef = useRef<ReliableWebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<number>(0);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [reconnectAttempt, setReconnectAttempt] = useState(0);

  const handleMessage = useCallback((data: any) => {
    console.log('Chat WebSocket message received:', data);
    
    switch (data.type) {
      case 'message':
        setMessages(prev => [...prev, data.data as ChatMessage]);
        break;
        
      case 'user_joined':
        setOnlineUsers(data.data.onlineCount);
        if (data.data.username) {
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            userId: 'system',
            username: 'System',
            message: `${data.data.username} joined the chat`,
            timestamp: new Date(),
            type: 'system',
            roomId
          }]);
        }
        break;
        
      case 'user_left':
        setOnlineUsers(data.data.onlineCount);
        if (data.data.username) {
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            userId: 'system',
            username: 'System',
            message: `${data.data.username} left the chat`,
            timestamp: new Date(),
            type: 'system',
            roomId
          }]);
        }
        break;
        
      case 'typing':
        if (data.data.isTyping) {
          setTypingUsers(prev => [...prev, data.data.username]);
        } else {
          setTypingUsers(prev => prev.filter(u => u !== data.data.username));
        }
        break;
        
      case 'reaction':
        // Handle message reactions
        setMessages(prev => prev.map(msg => 
          msg.id === data.data.messageId 
            ? { ...msg, reactions: data.data.reactions }
            : msg
        ));
        break;
        
      case 'initial':
        // Initial data when joining room
        setMessages(data.data.messages || []);
        setOnlineUsers(data.data.onlineCount || 0);
        break;
        
      default:
        console.log('Unknown chat message type:', data.type);
    }
  }, [roomId]);

  const connect = useCallback(() => {
    if (wsRef.current?.isConnected()) {
      console.log('Chat WebSocket already connected');
      return;
    }

    // Create WebSocket connection for chat room
    wsRef.current = new ReliableWebSocket(
      {
        path: `/ws/chat/${roomId}`,
        reconnect: true,
        reconnectInterval: 3000,
        maxReconnectAttempts: 10,
        pingInterval: 30000
      },
      {
        onOpen: () => {
          console.log(`Connected to chat room: ${roomId}`);
          setIsConnected(true);
          setIsReconnecting(false);
          setReconnectAttempt(0);
          
          // Send join room message
          wsRef.current?.send({
            type: 'join',
            data: { roomId }
          });
        },
        onMessage: handleMessage,
        onError: (error) => {
          console.error('Chat WebSocket error:', error);
          setIsConnected(false);
        },
        onClose: () => {
          console.log('Chat WebSocket disconnected');
          setIsConnected(false);
        },
        onReconnecting: (attempt) => {
          setIsReconnecting(true);
          setReconnectAttempt(attempt);
        }
      }
    );

    wsRef.current.connect();
  }, [roomId, handleMessage]);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      // Send leave room message before disconnecting
      wsRef.current.send({
        type: 'leave',
        data: { roomId }
      });
      
      wsRef.current.close();
      wsRef.current = null;
    }
    
    setIsConnected(false);
    setMessages([]);
    setTypingUsers([]);
    setOnlineUsers(0);
  }, [roomId]);

  const sendMessage = useCallback((message: string) => {
    if (wsRef.current?.isConnected()) {
      wsRef.current.send({
        type: 'message',
        data: {
          roomId,
          message,
          timestamp: new Date().toISOString()
        }
      });
    } else {
      console.warn('Cannot send message, WebSocket is not connected');
    }
  }, [roomId]);

  const sendTyping = useCallback((isTyping: boolean) => {
    if (wsRef.current?.isConnected()) {
      wsRef.current.send({
        type: 'typing',
        data: {
          roomId,
          isTyping
        }
      });
    }
  }, [roomId]);

  const sendReaction = useCallback((messageId: string, emoji: string) => {
    if (wsRef.current?.isConnected()) {
      wsRef.current.send({
        type: 'reaction',
        data: {
          roomId,
          messageId,
          emoji
        }
      });
    }
  }, [roomId]);

  // Connect when component mounts or roomId changes
  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    isConnected,
    isReconnecting,
    reconnectAttempt,
    messages,
    typingUsers,
    onlineUsers,
    sendMessage,
    sendTyping,
    sendReaction
  };
}