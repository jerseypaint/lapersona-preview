import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  Send, MessageCircle, Users, Heart, Gift, Crown, Shield, Star,
  AlertCircle, CheckCircle, Smile, Reply, Pin, MoreVertical,
  Volume2, VolumeX, Settings, X, Sparkles, Zap, WifiOff
} from "lucide-react";
import { useWebSocket, ConnectionState } from "@/lib/websocket-service";
import { useAuth } from "@/hooks/useAuth";

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  type: 'text' | 'system' | 'gift' | 'announcement';
  role?: 'viewer' | 'moderator' | 'vip' | 'host';
  badges?: string[];
  color?: string;
  replyTo?: {
    id: string;
    username: string;
    message: string;
  };
  reactions?: {
    [emoji: string]: string[];
  };
}

interface ChatUser {
  id: string;
  username: string;
  avatar?: string;
  role: 'viewer' | 'moderator' | 'vip' | 'host';
  isTyping?: boolean;
}

interface LiveChatProps {
  roomId: string;
  streamId?: string;
  maxMessages?: number;
  enableGifts?: boolean;
  enableReactions?: boolean;
  enableTypingIndicator?: boolean;
  rateLimit?: number;
}

export function LiveChat({
  roomId,
  streamId,
  maxMessages = 100,
  enableGifts = true,
  enableReactions = true,
  enableTypingIndicator = true,
  rateLimit = 3000 // 3 seconds between messages
}: LiveChatProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const { 
    connectionState, 
    isConnected, 
    joinRoom, 
    leaveRoom, 
    sendChatMessage, 
    sendTypingIndicator 
  } = useWebSocket();
  
  // State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<ChatUser[]>([]);
  const [message, setMessage] = useState('');
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [lastMessageTime, setLastMessageTime] = useState(0);
  const [messageQueue, setMessageQueue] = useState<string[]>([]);
  const [viewerCount, setViewerCount] = useState(0);
  
  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  
  // Join room on mount
  useEffect(() => {
    if (isConnected && roomId) {
      joinRoom(roomId);
      
      // Send system message
      const joinMessage: ChatMessage = {
        id: `system_${Date.now()}`,
        userId: 'system',
        username: 'System',
        message: `You joined the chat`,
        timestamp: new Date(),
        type: 'system'
      };
      setMessages(prev => [...prev, joinMessage]);
    }
    
    return () => {
      if (isConnected && roomId) {
        leaveRoom(roomId);
      }
    };
  }, [isConnected, roomId, joinRoom, leaveRoom]);
  
  // Listen for WebSocket messages
  useEffect(() => {
    const wsService = (window as any).wsService;
    if (!wsService) return;
    
    const handleChatMessage = (data: any) => {
      if (data.roomId !== roomId) return;
      
      const newMessage: ChatMessage = {
        id: data.id || `msg_${Date.now()}_${Math.random()}`,
        userId: data.userId,
        username: data.username,
        avatar: data.avatar,
        message: data.message,
        timestamp: new Date(data.timestamp),
        type: data.type || 'text',
        role: data.role,
        badges: data.badges,
        color: data.color,
        replyTo: data.replyTo,
        reactions: data.reactions || {}
      };
      
      setMessages(prev => {
        const updated = [...prev, newMessage];
        // Keep only the last maxMessages
        if (updated.length > maxMessages) {
          return updated.slice(-maxMessages);
        }
        return updated;
      });
      
      // Auto-scroll if user is near bottom
      const scrollArea = scrollAreaRef.current;
      if (scrollArea) {
        const isNearBottom = scrollArea.scrollHeight - scrollArea.scrollTop - scrollArea.clientHeight < 100;
        if (isNearBottom) {
          setTimeout(scrollToBottom, 100);
        }
      }
      
      // Play sound if not muted (optional)
      if (!isMuted && data.userId !== user?.id) {
        // playMessageSound();
      }
    };
    
    const handleUserJoin = (data: any) => {
      if (data.roomId !== roomId) return;
      
      const newUser: ChatUser = {
        id: data.userId,
        username: data.username,
        avatar: data.avatar,
        role: data.role || 'viewer'
      };
      
      setOnlineUsers(prev => {
        const exists = prev.find(u => u.id === newUser.id);
        if (exists) return prev;
        return [...prev, newUser];
      });
      
      setViewerCount(prev => prev + 1);
    };
    
    const handleUserLeave = (data: any) => {
      if (data.roomId !== roomId) return;
      
      setOnlineUsers(prev => prev.filter(u => u.id !== data.userId));
      setViewerCount(prev => Math.max(0, prev - 1));
    };
    
    const handleTyping = (data: any) => {
      if (data.roomId !== roomId || data.userId === user?.id) return;
      
      if (data.isTyping) {
        setTypingUsers(prev => {
          if (prev.includes(data.username)) return prev;
          return [...prev, data.username];
        });
      } else {
        setTypingUsers(prev => prev.filter(u => u !== data.username));
      }
    };
    
    const handleRoomStats = (data: any) => {
      if (data.roomId !== roomId) return;
      setViewerCount(data.viewerCount || 0);
    };
    
    // Subscribe to events
    wsService.on(`chat_message:${roomId}`, handleChatMessage);
    wsService.on(`user_join:${roomId}`, handleUserJoin);
    wsService.on(`user_leave:${roomId}`, handleUserLeave);
    wsService.on(`typing:${roomId}`, handleTyping);
    wsService.on(`room_stats:${roomId}`, handleRoomStats);
    
    return () => {
      wsService.off(`chat_message:${roomId}`, handleChatMessage);
      wsService.off(`user_join:${roomId}`, handleUserJoin);
      wsService.off(`user_leave:${roomId}`, handleUserLeave);
      wsService.off(`typing:${roomId}`, handleTyping);
      wsService.off(`room_stats:${roomId}`, handleRoomStats);
    };
  }, [roomId, user?.id, isMuted, maxMessages, scrollToBottom]);
  
  // Handle typing indicator
  const handleTyping = useCallback(() => {
    if (!enableTypingIndicator || !isConnected) return;
    
    if (!isTyping) {
      setIsTyping(true);
      sendTypingIndicator(roomId, true);
    }
    
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set new timeout
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      sendTypingIndicator(roomId, false);
    }, 2000);
  }, [isTyping, roomId, isConnected, enableTypingIndicator, sendTypingIndicator]);
  
  // Send message
  const handleSendMessage = useCallback(() => {
    if (!message.trim() || !isConnected) return;
    
    // Rate limiting
    const now = Date.now();
    if (now - lastMessageTime < rateLimit) {
      const remainingTime = Math.ceil((rateLimit - (now - lastMessageTime)) / 1000);
      toast({
        title: "Slow Down",
        description: `Please wait ${remainingTime} seconds before sending another message`,
        variant: "default"
      });
      return;
    }
    
    // Send message
    sendChatMessage(roomId, message, replyTo?.id);
    
    // Clear input and typing
    setMessage('');
    setReplyTo(null);
    setLastMessageTime(now);
    
    if (isTyping) {
      setIsTyping(false);
      sendTypingIndicator(roomId, false);
    }
  }, [message, isConnected, roomId, replyTo, lastMessageTime, rateLimit, isTyping, sendChatMessage, sendTypingIndicator, toast]);
  
  // Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  // Add reaction to message
  const addReaction = (messageId: string, emoji: string) => {
    if (!isConnected || !user) return;
    
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const reactions = { ...msg.reactions };
        if (!reactions[emoji]) {
          reactions[emoji] = [];
        }
        
        if (reactions[emoji].includes(user.id)) {
          reactions[emoji] = reactions[emoji].filter(id => id !== user.id);
        } else {
          reactions[emoji].push(user.id);
        }
        
        return { ...msg, reactions };
      }
      return msg;
    }));
    
    // Send reaction via WebSocket
    // sendReaction(roomId, messageId, emoji);
  };
  
  // Format timestamp
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };
  
  // Get role badge color
  const getRoleBadgeColor = (role?: string) => {
    switch (role) {
      case 'host': return 'bg-red-500';
      case 'moderator': return 'bg-blue-500';
      case 'vip': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };
  
  return (
    <Card className="bg-black/40 backdrop-blur-xl border-white/10 h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Live Chat
            {viewerCount > 0 && (
              <Badge variant="outline" className="text-white/60">
                <Users className="w-3 h-3 mr-1" />
                {viewerCount}
              </Badge>
            )}
          </CardTitle>
          
          <div className="flex items-center gap-2">
            {connectionState === ConnectionState.CONNECTED && (
              <Badge variant="outline" className="text-green-400 border-green-400">
                <CheckCircle className="w-3 h-3" />
              </Badge>
            )}
            {connectionState === ConnectionState.RECONNECTING && (
              <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                <AlertCircle className="w-3 h-3 animate-spin" />
              </Badge>
            )}
            {connectionState === ConnectionState.DISCONNECTED && (
              <Badge variant="outline" className="text-red-400 border-red-400">
                <WifiOff className="w-3 h-3" />
              </Badge>
            )}
            
            <Button
              size="icon"
              variant="ghost"
              className="text-white/60 hover:text-white"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
            
            <Button
              size="icon"
              variant="ghost"
              className="text-white/60 hover:text-white"
              onClick={() => setShowSettings(!showSettings)}
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className="group">
                {msg.type === 'system' ? (
                  <div className="text-center text-xs text-white/40 py-1">
                    {msg.message}
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={msg.avatar} />
                      <AvatarFallback className="text-xs">
                        {msg.username[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-sm font-medium" style={{ color: msg.color || '#ffffff' }}>
                          {msg.username}
                        </span>
                        
                        {msg.role && msg.role !== 'viewer' && (
                          <Badge className={`text-[10px] px-1 py-0 ${getRoleBadgeColor(msg.role)}`}>
                            {msg.role === 'host' && <Crown className="w-2 h-2" />}
                            {msg.role === 'moderator' && <Shield className="w-2 h-2" />}
                            {msg.role === 'vip' && <Star className="w-2 h-2" />}
                          </Badge>
                        )}
                        
                        {msg.badges?.map((badge, i) => (
                          <Badge key={i} variant="outline" className="text-[10px] px-1 py-0">
                            {badge}
                          </Badge>
                        ))}
                        
                        <span className="text-[10px] text-white/40">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                      
                      {msg.replyTo && (
                        <div className="text-xs text-white/40 mb-1 pl-2 border-l-2 border-white/20">
                          @{msg.replyTo.username}: {msg.replyTo.message.substring(0, 50)}...
                        </div>
                      )}
                      
                      <div className="text-sm text-white/80 break-words">
                        {msg.message}
                      </div>
                      
                      {enableReactions && msg.reactions && Object.keys(msg.reactions).length > 0 && (
                        <div className="flex gap-1 mt-1">
                          {Object.entries(msg.reactions).map(([emoji, users]) => (
                            <Button
                              key={emoji}
                              size="sm"
                              variant="ghost"
                              className="h-5 px-1 text-xs"
                              onClick={() => addReaction(msg.id, emoji)}
                            >
                              {emoji} {users.length}
                            </Button>
                          ))}
                        </div>
                      )}
                      
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 mt-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 px-2 text-xs"
                          onClick={() => setReplyTo(msg)}
                        >
                          <Reply className="w-3 h-3" />
                        </Button>
                        
                        {enableReactions && (
                          <>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-xs"
                              onClick={() => addReaction(msg.id, '❤️')}
                            >
                              ❤️
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-xs"
                              onClick={() => addReaction(msg.id, '🔥')}
                            >
                              🔥
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-xs"
                              onClick={() => addReaction(msg.id, '👏')}
                            >
                              👏
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
        
        {/* Typing Indicator */}
        {typingUsers.length > 0 && (
          <div className="px-4 py-1 text-xs text-white/40">
            {typingUsers.slice(0, 3).join(', ')}
            {typingUsers.length > 3 && ` and ${typingUsers.length - 3} others`}
            {' are typing...'}
          </div>
        )}
        
        {/* Reply To */}
        {replyTo && (
          <div className="mx-4 p-2 bg-white/5 rounded-lg flex items-center justify-between">
            <div className="text-xs">
              <span className="text-white/40">Replying to </span>
              <span className="text-white/60">@{replyTo.username}: </span>
              <span className="text-white/40">{replyTo.message.substring(0, 50)}...</span>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="h-4 w-4"
              onClick={() => setReplyTo(null)}
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        )}
        
        {/* Message Input */}
        <div className="p-4 border-t border-white/10">
          {!isConnected ? (
            <div className="text-center text-sm text-white/40">
              Reconnecting to chat...
            </div>
          ) : (
            <div className="flex gap-2">
              {enableGifts && (
                <Button
                  size="icon"
                  variant="outline"
                  className="border-white/10"
                >
                  <Gift className="w-4 h-4" />
                </Button>
              )}
              
              <Input
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  handleTyping();
                }}
                onKeyDown={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 bg-white/5 border-white/10"
                disabled={!isConnected}
              />
              
              <Button
                size="icon"
                onClick={handleSendMessage}
                disabled={!message.trim() || !isConnected}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
        
        {/* Offline Message Queue Indicator */}
        {messageQueue.length > 0 && (
          <div className="px-4 pb-2">
            <Badge variant="outline" className="text-yellow-400 border-yellow-400 text-xs">
              {messageQueue.length} messages queued
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}