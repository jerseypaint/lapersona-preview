import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GoLive } from "@/components/go-live";
import { LiveChat } from "@/components/live-chat";
import { 
  Search, TrendingUp, Star, Users, Eye, Play, Radio,
  MessageCircle, Filter, Grid, List
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LiveStream {
  id: string;
  title: string;
  description: string;
  category: string;
  streamer: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  viewers: number;
  status: 'live' | 'starting-soon' | 'ended';
  thumbnail?: string;
}

export default function UpdatedLiveStreams() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("discover");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStreamId, setSelectedStreamId] = useState<string | null>(null);
  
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
  
  // Sample live streams data
  const [liveStreams] = useState<LiveStream[]>([
    {
      id: "stream-1",
      title: "LIVE: Milan Fashion Week 2025",
      description: "Exclusive coverage from Milan Fashion Week",
      category: "fashion-shows",
      streamer: {
        name: "Isabella Rossi",
        username: "@fashionoracle",
        avatar: "👑",
        verified: true
      },
      viewers: 8473,
      status: "live"
    },
    {
      id: "stream-2",
      title: "Celebrity Styling Masterclass",
      description: "Learn from Hollywood's top stylists",
      category: "styling",
      streamer: {
        name: "Alex Chen",
        username: "@styleguru",
        avatar: "⭐",
        verified: true
      },
      viewers: 3892,
      status: "live"
    },
    {
      id: "stream-3",
      title: "Sustainable Fashion Summit",
      description: "Industry leaders discuss eco-conscious fashion",
      category: "discussion",
      streamer: {
        name: "Green Fashion",
        username: "@ecostyle",
        avatar: "🌱",
        verified: false
      },
      viewers: 1247,
      status: "starting-soon"
    }
  ]);
  
  const filteredStreams = liveStreams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         stream.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || stream.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  const StreamCard = ({ stream }: { stream: LiveStream }) => (
    <Card className="bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-all cursor-pointer"
          onClick={() => setSelectedStreamId(stream.id)}>
      <CardContent className="p-4">
        <div className="relative aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-lg mb-3 overflow-hidden">
          {stream.status === "live" && (
            <Badge variant="destructive" className="absolute top-2 left-2 animate-pulse">
              <Radio className="w-3 h-3 mr-1" />
              LIVE
            </Badge>
          )}
          {stream.status === "starting-soon" && (
            <Badge variant="outline" className="absolute top-2 left-2 text-yellow-400 border-yellow-400">
              Starting Soon
            </Badge>
          )}
          <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded px-2 py-1">
            <Eye className="w-3 h-3 text-white" />
            <span className="text-xs text-white">{stream.viewers.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-white line-clamp-2">{stream.title}</h3>
          <p className="text-sm text-white/60 line-clamp-1">{stream.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs">
                {stream.streamer.avatar}
              </div>
              <div>
                <p className="text-xs text-white font-medium">{stream.streamer.name}</p>
                <p className="text-xs text-white/40">{stream.streamer.username}</p>
              </div>
            </div>
            {stream.streamer.verified && (
              <Badge variant="outline" className="text-blue-400 border-blue-400">
                Verified
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
  
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Live Streams</h1>
          <p className="text-white/60">Watch fashion shows, styling sessions, and more in real-time</p>
        </div>
        
        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-6">
          <TabsList className="bg-white/5">
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="go-live">Go Live</TabsTrigger>
            <TabsTrigger value="chat">Chat Rooms</TabsTrigger>
          </TabsList>
          
          <TabsContent value="discover" className="mt-6 space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4" />
                <Input
                  placeholder="Search streams..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-[180px] bg-white/5 border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="fashion-shows">Fashion Shows</SelectItem>
                  <SelectItem value="styling">Styling Sessions</SelectItem>
                  <SelectItem value="discussion">Discussions</SelectItem>
                  <SelectItem value="shopping">Shopping Live</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex gap-2">
                <Button
                  size="icon"
                  variant={viewMode === "grid" ? "default" : "outline"}
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant={viewMode === "list" ? "default" : "outline"}
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            {/* Live Streams Grid */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStreams.map(stream => (
                  <StreamCard key={stream.id} stream={stream} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredStreams.map(stream => (
                  <Card key={stream.id} className="bg-black/40 backdrop-blur-xl border-white/10">
                    <CardContent className="p-4 flex gap-4">
                      <div className="w-40 h-24 bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-lg relative flex-shrink-0">
                        {stream.status === "live" && (
                          <Badge variant="destructive" className="absolute top-2 left-2 animate-pulse">
                            LIVE
                          </Badge>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-1">{stream.title}</h3>
                        <p className="text-sm text-white/60 mb-2">{stream.description}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs">
                              {stream.streamer.avatar}
                            </div>
                            <span className="text-sm text-white">{stream.streamer.name}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3 text-white/60" />
                            <span className="text-sm text-white/60">{stream.viewers.toLocaleString()} viewers</span>
                          </div>
                        </div>
                      </div>
                      <Button onClick={() => setSelectedStreamId(stream.id)}>
                        <Play className="w-4 h-4 mr-2" />
                        Watch
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            
            {filteredStreams.length === 0 && (
              <Card className="bg-black/40 backdrop-blur-xl border-white/10">
                <CardContent className="p-12 text-center">
                  <p className="text-white/60">No live streams found matching your criteria</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          
          <TabsContent value="go-live" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <GoLive />
              </div>
              <div className="lg:col-span-1">
                <Card className="bg-black/40 backdrop-blur-xl border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Stream Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Badge className="mt-0.5">1</Badge>
                      <p className="text-sm text-white/80">Test your camera and microphone before going live</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Badge className="mt-0.5">2</Badge>
                      <p className="text-sm text-white/80">Choose good lighting and a clean background</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Badge className="mt-0.5">3</Badge>
                      <p className="text-sm text-white/80">Engage with your audience through chat</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Badge className="mt-0.5">4</Badge>
                      <p className="text-sm text-white/80">Keep your stream title clear and descriptive</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Badge className="mt-0.5">5</Badge>
                      <p className="text-sm text-white/80">Stream regularly to build an audience</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="chat" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <LiveChat 
                  roomId={selectedStreamId || "general-chat"}
                  enableGifts={true}
                  enableReactions={true}
                  enableTypingIndicator={true}
                />
              </div>
              <div className="lg:col-span-1">
                <Card className="bg-black/40 backdrop-blur-xl border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Active Chat Rooms
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {["general-chat", "fashion-talk", "styling-tips", "brand-discussion"].map(roomId => (
                      <Button
                        key={roomId}
                        variant="outline"
                        className="w-full justify-between"
                        onClick={() => setSelectedStreamId(roomId)}
                      >
                        <span className="capitalize">{roomId.replace("-", " ")}</span>
                        <Badge variant="outline" className="text-white/60">
                          <Users className="w-3 h-3 mr-1" />
                          {Math.floor(Math.random() * 500 + 50)}
                        </Badge>
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}