import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Send, Users, MessageCircle, Hash, Crown, Heart, 
  Settings, Mic, MicOff, Video, VideoOff, Phone,
  MoreVertical, Pin, Reply, Smile, Image, Gift, X
} from "lucide-react";

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  type: 'text' | 'image' | 'system' | 'gift';
  reactions?: Array<{
    emoji: string;
    count: number;
    users: string[];
  }>;
  replyTo?: string;
  isPinned?: boolean;
}

interface ChatRoom {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  isPrivate: boolean;
  category: 'general' | 'styling' | 'brands' | 'marketplace' | 'events';
  moderators: string[];
  onlineMembers: Array<{
    id: string;
    username: string;
    avatar?: string;
    status: 'online' | 'away' | 'busy';
    role: 'member' | 'moderator' | 'admin';
  }>;
}

const CHAT_ROOMS: ChatRoom[] = [
  {
    id: 'general',
    name: 'General Fashion',
    description: 'General fashion discussions and trends',
    memberCount: 2847,
    isPrivate: false,
    category: 'general',
    moderators: ['mod1', 'mod2'],
    onlineMembers: [
      { id: '1', username: 'StyleGuru', status: 'online', role: 'moderator' },
      { id: '2', username: 'FashionLover', status: 'online', role: 'member' },
      { id: '3', username: 'TrendSetter', status: 'away', role: 'member' },
      { id: '4', username: 'DesignerDream', status: 'online', role: 'member' },
    ]
  },
  {
    id: 'styling',
    name: 'Styling Tips & Advice',
    description: 'Get and share styling advice',
    memberCount: 1523,
    isPrivate: false,
    category: 'styling',
    moderators: ['mod3'],
    onlineMembers: [
      { id: '5', username: 'StyleCoach', status: 'online', role: 'moderator' },
      { id: '6', username: 'FashionNewbie', status: 'online', role: 'member' },
    ]
  },
  {
    id: 'luxury',
    name: 'Luxury Brands',
    description: 'Discuss high-end fashion and luxury items',
    memberCount: 892,
    isPrivate: false,
    category: 'brands',
    moderators: ['mod4'],
    onlineMembers: [
      { id: '7', username: 'LuxuryLover', status: 'online', role: 'member' },
      { id: '8', username: 'DesignerDeals', status: 'busy', role: 'member' },
    ]
  },
  {
    id: 'marketplace',
    name: 'Buy & Sell',
    description: 'Fashion marketplace discussions',
    memberCount: 3421,
    isPrivate: false,
    category: 'marketplace',
    moderators: ['mod5', 'mod6'],
    onlineMembers: [
      { id: '9', username: 'SellerPro', status: 'online', role: 'member' },
      { id: '10', username: 'BargainHunter', status: 'online', role: 'member' },
    ]
  }
];

export function ChatRoom() {
  const [selectedRoom, setSelectedRoom] = useState<string>('general');
  const [message, setMessage] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [isVoiceConnected, setIsVoiceConnected] = useState(false);
  const [isVideoConnected, setIsVideoConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: messages, isLoading } = useQuery({
    queryKey: [`/api/chat-rooms/${selectedRoom}/messages`],
    select: (data) => data as ChatMessage[]
  });

  const sendMessageMutation = useMutation({
    mutationFn: (messageData: { roomId: string; message: string; replyTo?: string }) =>
      fetch(`/api/chat-rooms/${messageData.roomId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageData.message,
          replyTo: messageData.replyTo
        }),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/chat-rooms/${selectedRoom}/messages`] });
      setMessage('');
      setReplyTo(null);
      scrollToBottom();
    },
  });

  const reactToMessageMutation = useMutation({
    mutationFn: ({ messageId, emoji }: { messageId: string; emoji: string }) =>
      fetch(`/api/chat-rooms/${selectedRoom}/messages/${messageId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emoji }),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/chat-rooms/${selectedRoom}/messages`] });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessageMutation.mutate({
        roomId: selectedRoom,
        message: message.trim(),
        replyTo: replyTo || undefined
      });
    }
  };

  const handleReaction = (messageId: string, emoji: string) => {
    reactToMessageMutation.mutate({ messageId, emoji });
  };

  const currentRoom = CHAT_ROOMS.find(room => room.id === selectedRoom);
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'general': return 'bg-blue-100 text-blue-800';
      case 'styling': return 'bg-purple-100 text-purple-800';
      case 'brands': return 'bg-yellow-100 text-yellow-800';
      case 'marketplace': return 'bg-green-100 text-green-800';
      case 'events': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-wide">Fashion Community Chat</h1>
          <p className="text-gray-600 mt-1">Connect with fashion enthusiasts worldwide</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant={isVoiceConnected ? "default" : "outline"}
            size="sm"
            onClick={() => setIsVoiceConnected(!isVoiceConnected)}
            className={isVoiceConnected ? "bg-green-600 text-white" : ""}
          >
            {isVoiceConnected ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          </Button>
          <Button
            variant={isVideoConnected ? "default" : "outline"}
            size="sm"
            onClick={() => setIsVideoConnected(!isVideoConnected)}
            className={isVideoConnected ? "bg-green-600 text-white" : ""}
          >
            {isVideoConnected ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Room List */}
        <Card className="lg:col-span-1 bg-white border border-black/10">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center">
              <Hash className="h-5 w-5 mr-2" />
              Chat Rooms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {CHAT_ROOMS.map((room) => (
              <div
                key={room.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedRoom === room.id 
                    ? 'bg-black text-white' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => setSelectedRoom(room.id)}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-sm">{room.name}</h4>
                  <Badge variant="outline" className={getCategoryColor(room.category)}>
                    {room.category}
                  </Badge>
                </div>
                <p className={`text-xs ${selectedRoom === room.id ? 'text-gray-300' : 'text-gray-600'}`}>
                  {room.description}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className={`text-xs ${selectedRoom === room.id ? 'text-gray-300' : 'text-gray-500'}`}>
                    {room.memberCount.toLocaleString()} members
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className={`text-xs ${selectedRoom === room.id ? 'text-gray-300' : 'text-gray-500'}`}>
                      {room.onlineMembers.length} online
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Main Chat Area */}
        <Card className="lg:col-span-2 bg-white border border-black/10">
          <CardHeader className="border-b border-black/10">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-medium flex items-center">
                  <Hash className="h-5 w-5 mr-2" />
                  {currentRoom?.name}
                </CardTitle>
                <p className="text-sm text-gray-600">{currentRoom?.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline">
                  <Users className="h-3 w-3 mr-1" />
                  {currentRoom?.memberCount.toLocaleString()}
                </Badge>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {/* Messages Area */}
            <ScrollArea className="h-96 p-4">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
                    <p className="text-gray-600">Loading messages...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages?.map((msg) => (
                    <div key={msg.id} className="group relative">
                      {msg.replyTo && (
                        <div className="ml-12 mb-1 text-xs text-gray-500 border-l-2 border-gray-300 pl-2">
                          Replying to message
                        </div>
                      )}
                      
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={msg.avatar} />
                          <AvatarFallback>{msg.username[0]}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-sm">{msg.username}</span>
                            <span className="text-xs text-gray-500">
                              {new Date(msg.timestamp).toLocaleTimeString()}
                            </span>
                            {msg.isPinned && <Pin className="h-3 w-3 text-yellow-500" />}
                          </div>
                          
                          <p className="text-sm text-gray-800 break-words">{msg.message}</p>
                          
                          {msg.reactions && msg.reactions.length > 0 && (
                            <div className="flex items-center space-x-1 mt-2">
                              {msg.reactions.map((reaction, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  className="h-6 text-xs px-2"
                                  onClick={() => handleReaction(msg.id, reaction.emoji)}
                                >
                                  {reaction.emoji} {reaction.count}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="flex items-center space-x-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleReaction(msg.id, '❤️')}
                            >
                              <Heart className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setReplyTo(msg.id)}
                            >
                              <Reply className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t border-black/10 p-4">
              {replyTo && (
                <div className="mb-2 p-2 bg-gray-50 rounded text-sm flex items-center justify-between">
                  <span>Replying to message</span>
                  <Button variant="ghost" size="sm" onClick={() => setReplyTo(null)}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
              
              <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                <Button type="button" variant="ghost" size="sm">
                  <Image className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="sm">
                  <Smile className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="sm">
                  <Gift className="h-4 w-4" />
                </Button>
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Message #${currentRoom?.name.toLowerCase()}`}
                  className="flex-1"
                />
                <Button 
                  type="submit" 
                  disabled={!message.trim() || sendMessageMutation.isPending}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Online Members */}
        <Card className="lg:col-span-1 bg-white border border-black/10">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Online ({currentRoom?.onlineMembers.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentRoom?.onlineMembers.map((member) => (
              <div key={member.id} className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.username[0]}</AvatarFallback>
                  </Avatar>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`}></div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm truncate">{member.username}</span>
                    {member.role === 'moderator' && <Crown className="h-3 w-3 text-yellow-500" />}
                    {member.role === 'admin' && <Crown className="h-3 w-3 text-purple-500" />}
                  </div>
                  <span className="text-xs text-gray-500 capitalize">{member.status}</span>
                </div>
                
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}