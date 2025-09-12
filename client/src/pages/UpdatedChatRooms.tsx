import { useEffect, useState } from "react";
import { LiveChat } from "@/components/live-chat";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, MessageCircle, TrendingUp, Globe, Lock } from "lucide-react";

interface ChatRoom {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  isPrivate: boolean;
  category: string;
  trending?: boolean;
}

export default function UpdatedChatRooms() {
  const [selectedRoom, setSelectedRoom] = useState<string>("general");
  
  // Initialize WebSocket service
  useEffect(() => {
    const loadWsService = async () => {
      try {
        const { wsService } = await import('@/lib/websocket-service');
        (window as any).wsService = wsService;
        wsService.connect();
      } catch (error) {
        console.error('Failed to load WebSocket service:', error);
      }
    };
    loadWsService();
  }, []);
  
  const chatRooms: ChatRoom[] = [
    {
      id: "general",
      name: "General Fashion",
      description: "General fashion discussions and trends",
      memberCount: 2847,
      isPrivate: false,
      category: "general",
      trending: true
    },
    {
      id: "styling",
      name: "Styling Tips & Advice",
      description: "Get and share styling advice",
      memberCount: 1523,
      isPrivate: false,
      category: "styling"
    },
    {
      id: "luxury",
      name: "Luxury Brands",
      description: "Discuss high-end fashion and luxury items",
      memberCount: 892,
      isPrivate: false,
      category: "brands"
    },
    {
      id: "marketplace",
      name: "Buy & Sell",
      description: "Fashion marketplace discussions",
      memberCount: 3421,
      isPrivate: false,
      category: "marketplace",
      trending: true
    },
    {
      id: "events",
      name: "Fashion Events",
      description: "Fashion events and meetups",
      memberCount: 756,
      isPrivate: false,
      category: "events"
    },
    {
      id: "vip",
      name: "VIP Lounge",
      description: "Exclusive discussions for premium members",
      memberCount: 234,
      isPrivate: true,
      category: "premium"
    }
  ];
  
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Chat Rooms</h1>
          <p className="text-white/60">Connect with the fashion community in real-time</p>
        </div>
        
        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Room List */}
          <div className="lg:col-span-1 space-y-3">
            <Card className="bg-black/40 backdrop-blur-xl border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-white">Available Rooms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {chatRooms.map(room => (
                  <Button
                    key={room.id}
                    variant={selectedRoom === room.id ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedRoom(room.id)}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        {room.isPrivate ? (
                          <Lock className="w-4 h-4 text-yellow-400" />
                        ) : (
                          <Globe className="w-4 h-4 text-white/60" />
                        )}
                        <span className="text-sm">{room.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {room.trending && (
                          <TrendingUp className="w-3 h-3 text-green-400" />
                        )}
                        <Badge variant="outline" className="text-xs">
                          {room.memberCount}
                        </Badge>
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
            
            {/* Room Stats */}
            <Card className="bg-black/40 backdrop-blur-xl border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-white">Room Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-white/60">Total Users</span>
                  <span className="text-sm text-white font-medium">
                    {chatRooms.reduce((sum, room) => sum + room.memberCount, 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-white/60">Active Rooms</span>
                  <span className="text-sm text-white font-medium">{chatRooms.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-white/60">Messages Today</span>
                  <span className="text-sm text-white font-medium">24.8K</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Chat Area */}
          <div className="lg:col-span-3">
            <div className="h-[600px]">
              <LiveChat
                roomId={selectedRoom}
                enableGifts={true}
                enableReactions={true}
                enableTypingIndicator={true}
                maxMessages={100}
              />
            </div>
            
            {/* Room Info */}
            <Card className="mt-4 bg-black/40 backdrop-blur-xl border-white/10">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">
                      {chatRooms.find(r => r.id === selectedRoom)?.name}
                    </h3>
                    <p className="text-sm text-white/60 mt-1">
                      {chatRooms.find(r => r.id === selectedRoom)?.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-white/60" />
                      <span className="text-sm text-white/60">
                        {chatRooms.find(r => r.id === selectedRoom)?.memberCount} members
                      </span>
                    </div>
                    {chatRooms.find(r => r.id === selectedRoom)?.trending && (
                      <Badge variant="outline" className="text-green-400 border-green-400">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}