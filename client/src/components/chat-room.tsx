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
  MoreVertical, Pin, Reply, Smile, Image, Gift, X,
  Search, Star, TrendingUp, Zap, Calendar, MapPin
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
  },
  {
    id: 'events',
    name: 'Fashion Events',
    description: 'NYC fashion events and meetups',
    memberCount: 756,
    isPrivate: false,
    category: 'events',
    moderators: ['mod7'],
    onlineMembers: [
      { id: '11', username: 'EventHost', status: 'online', role: 'moderator' },
      { id: '12', username: 'PartyGoer', status: 'online', role: 'member' },
    ]
  }
];

export function ChatRoom() {
  const [selectedRoom, setSelectedRoom] = useState<string>('general');
  const [message, setMessage] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [isVoiceConnected, setIsVoiceConnected] = useState(false);
  const [isVideoConnected, setIsVideoConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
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
      case 'general': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'styling': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'brands': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'marketplace': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'events': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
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

  const filteredRooms = CHAT_ROOMS.filter(room => 
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-screen flex flex-col bg-black text-white">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-8 border-b border-white/10 bg-gradient-to-r from-gray-900/50 to-black">
        <div>
          <h1 className="text-5xl font-light tracking-wide text-white mb-2">Ultra Fashion Community</h1>
          <p className="text-gray-400 text-xl">Connect with fashion enthusiasts worldwide</p>
          <div className="flex items-center space-x-6 mt-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-300">2,847 members online</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-green-400" />
              <span className="text-gray-300">+124 today</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="lg"
            onClick={() => setIsVoiceConnected(!isVoiceConnected)}
            className={isVoiceConnected ? "bg-green-600 text-white hover:bg-green-700 border border-green-600" : "border border-white/20 text-white hover:bg-gray-800 hover:text-white"}
          >
            {isVoiceConnected ? <Mic className="h-5 w-5 mr-2" /> : <MicOff className="h-5 w-5 mr-2" />}
            Voice Chat
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => setIsVideoConnected(!isVideoConnected)}
            className={isVideoConnected ? "bg-green-600 text-white hover:bg-green-700 border border-green-600" : "border border-white/20 text-white hover:bg-gray-800 hover:text-white"}
          >
            {isVideoConnected ? <Video className="h-5 w-5 mr-2" /> : <VideoOff className="h-5 w-5 mr-2" />}
            Video Call
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="border border-white/20 text-white hover:bg-gray-800 hover:text-white"
          >
            <Phone className="h-5 w-5 mr-2" />
            Direct Call
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Enhanced Room List */}
        <div className="w-96 bg-gray-900/50 border-r border-white/10 flex flex-col">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-medium flex items-center text-white mb-4">
              <Hash className="h-7 w-7 mr-3" />
              Fashion Rooms
            </h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rooms..."
                className="pl-10 bg-gray-800/50 border-white/10 text-white placeholder:text-gray-400"
              />
            </div>
            <p className="text-gray-400">Join conversations about style, trends, and fashion</p>
          </div>
          
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className={`p-5 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    selectedRoom === room.id 
                      ? 'bg-black border-2 border-white text-white shadow-2xl' 
                      : 'bg-gray-800/50 hover:bg-gray-700/50 text-white border border-white/10'
                  }`}
                  onClick={() => setSelectedRoom(room.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-lg">{room.name}</h4>
                    <Badge 
                      variant="outline" 
                      className={selectedRoom === room.id ? "border-white text-white" : getCategoryColor(room.category)}
                    >
                      {room.category}
                    </Badge>
                  </div>
                  <p className={`text-sm mb-4 ${selectedRoom === room.id ? 'text-gray-300' : 'text-gray-400'}`}>
                    {room.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${selectedRoom === room.id ? 'text-gray-200' : 'text-gray-300'}`}>
                      {room.memberCount.toLocaleString()} members
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className={`text-sm font-medium ${selectedRoom === room.id ? 'text-gray-200' : 'text-gray-300'}`}>
                        {room.onlineMembers.length} online
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Enhanced Main Chat Area */}
        <div className="flex-1 bg-gray-900/30 flex flex-col">
          <div className="p-6 border-b border-white/10 bg-gradient-to-r from-black to-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-medium flex items-center text-white">
                  <Hash className="h-6 w-6 mr-3" />
                  {currentRoom?.name}
                  {currentRoom?.isPrivate && <Crown className="h-5 w-5 ml-2 text-yellow-500" />}
                </h3>
                <p className="text-gray-400 text-lg mt-1">{currentRoom?.description}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline" className="border-white/20 text-white">
                    <Users className="h-4 w-4 mr-2" />
                    {currentRoom?.memberCount.toLocaleString()} members
                  </Badge>
                  <Badge variant="outline" className="border-white/20 text-white">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {messages?.length || 0} messages
                  </Badge>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="lg" className="border border-white/20 text-white hover:bg-gray-800 hover:text-white">
                  <Star className="h-5 w-5 mr-2" />
                  Favorite
                </Button>
                <Button variant="ghost" size="lg" className="border border-white/20 text-white hover:bg-gray-800 hover:text-white">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Enhanced Messages Area */}
          <div className="flex-1 flex">
            <div className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 p-6">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
                      <p className="text-gray-400 text-lg">Loading messages...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {messages?.map((msg) => (
                      <div key={msg.id} className="group relative">
                        {msg.replyTo && (
                          <div className="ml-16 mb-2 text-sm text-gray-500 border-l-2 border-purple-500/50 pl-4">
                            <Reply className="h-3 w-3 inline mr-1" />
                            Replying to message
                          </div>
                        )}
                        
                        <div className="flex items-start space-x-4">
                          <Avatar className="w-12 h-12 border-2 border-white/10">
                            <AvatarImage src={msg.avatar} />
                            <AvatarFallback className="bg-black text-white border border-white/20">
                              {msg.username[0]}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="font-semibold text-white text-lg">{msg.username}</span>
                              <span className="text-sm text-gray-400">
                                {new Date(msg.timestamp).toLocaleTimeString()}
                              </span>
                              {msg.isPinned && <Pin className="h-4 w-4 text-yellow-500" />}
                            </div>
                            
                            <p className="text-gray-300 text-base leading-relaxed break-words mb-3">{msg.message}</p>
                            
                            {msg.reactions && msg.reactions.length > 0 && (
                              <div className="flex items-center space-x-2 mb-2">
                                {msg.reactions.map((reaction, index) => (
                                  <Button
                                    key={index}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 text-sm px-3 border border-white/20 text-white hover:bg-gray-800 hover:text-white"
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
                                className="text-white hover:bg-gray-800 hover:text-white"
                                onClick={() => handleReaction(msg.id, '❤️')}
                              >
                                <Heart className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-white hover:bg-gray-800 hover:text-white"
                                onClick={() => setReplyTo(msg.id)}
                              >
                                <Reply className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800 hover:text-white">
                                <MoreVertical className="h-4 w-4" />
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

              {/* Enhanced Message Input */}
              <div className="border-t border-white/10 p-6 bg-gradient-to-r from-black to-gray-900/50">
                {replyTo && (
                  <div className="mb-4 p-3 bg-gray-800/50 rounded-lg text-sm flex items-center justify-between">
                    <span className="text-gray-300">Replying to message</span>
                    <Button variant="ghost" size="sm" onClick={() => setReplyTo(null)} className="text-white">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
                <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
                  <Button type="button" variant="ghost" size="lg" className="text-white hover:bg-gray-800 hover:text-white">
                    <Image className="h-5 w-5" />
                  </Button>
                  <Button type="button" variant="ghost" size="lg" className="text-white hover:bg-gray-800 hover:text-white">
                    <Smile className="h-5 w-5" />
                  </Button>
                  <Button type="button" variant="ghost" size="lg" className="text-white hover:bg-gray-800 hover:text-white">
                    <Gift className="h-5 w-5" />
                  </Button>
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Message #${currentRoom?.name.toLowerCase()}`}
                    className="flex-1 h-12 text-lg bg-gray-800/50 border-white/10 text-white placeholder:text-gray-400"
                  />
                  <Button 
                    type="submit" 
                    disabled={!message.trim() || sendMessageMutation.isPending}
                    size="lg"
                    className="bg-white text-black hover:bg-gray-200 px-8"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Send
                  </Button>
                </form>
              </div>
            </div>

            {/* Enhanced Online Members Panel */}
            <div className="w-80 bg-gray-900/50 border-l border-white/10 flex flex-col">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-xl font-medium text-white mb-2">Online Members</h3>
                <p className="text-gray-400">
                  {currentRoom?.onlineMembers.length} of {currentRoom?.memberCount.toLocaleString()} members
                </p>
              </div>
              
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {currentRoom?.onlineMembers.map((member) => (
                    <div key={member.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors">
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback className="bg-black text-white border border-white/20">
                            {member.username[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(member.status)} rounded-full border-2 border-black`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-medium truncate">{member.username}</span>
                          {member.role === 'moderator' && <Crown className="h-4 w-4 text-yellow-500" />}
                          {member.role === 'admin' && <Zap className="h-4 w-4 text-purple-500" />}
                        </div>
                        <span className="text-sm text-gray-400 capitalize">{member.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}