import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Play, Pause, Volume2, VolumeX, Maximize, Settings, Users,
  Heart, MessageCircle, Share2, Gift, Star, Crown, Mic, MicOff,
  Video, VideoOff, Monitor, Camera, Send, ThumbsUp, Eye, Radio
} from "lucide-react";

interface LiveStream {
  id: string;
  title: string;
  streamer: {
    id: string;
    username: string;
    avatar?: string;
    isVerified: boolean;
    followerCount: number;
  };
  category: 'styling' | 'haul' | 'tutorial' | 'review' | 'event' | 'q&a';
  viewerCount: number;
  startTime: Date;
  duration: number;
  thumbnailUrl: string;
  isLive: boolean;
  tags: string[];
  description: string;
}

interface StreamChat {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  isSuperchat?: boolean;
  amount?: number;
  badges: string[];
}

const LIVE_STREAMS: LiveStream[] = [
  {
    id: 'stream1',
    title: 'Summer 2024 Fashion Haul & Try-On',
    streamer: {
      id: 'user1',
      username: 'FashionMaven',
      avatar: '/api/placeholder/40/40',
      isVerified: true,
      followerCount: 125000
    },
    category: 'haul',
    viewerCount: 2847,
    startTime: new Date(Date.now() - 1800000),
    duration: 1800,
    thumbnailUrl: '/api/placeholder/320/180',
    isLive: true,
    tags: ['summer', 'haul', 'affordable'],
    description: 'Trying on my latest summer finds from various brands!'
  },
  {
    id: 'stream2',
    title: 'How to Style Vintage Pieces - Live Tutorial',
    streamer: {
      id: 'user2',
      username: 'VintageVibes',
      avatar: '/api/placeholder/40/40',
      isVerified: true,
      followerCount: 89000
    },
    category: 'tutorial',
    viewerCount: 1523,
    startTime: new Date(Date.now() - 3600000),
    duration: 3600,
    thumbnailUrl: '/api/placeholder/320/180',
    isLive: true,
    tags: ['vintage', 'styling', 'tips'],
    description: 'Learn how to incorporate vintage pieces into modern outfits'
  },
  {
    id: 'stream3',
    title: 'Designer vs. Dupes: Can You Tell the Difference?',
    streamer: {
      id: 'user3',
      username: 'LuxuryLess',
      avatar: '/api/placeholder/40/40',
      isVerified: false,
      followerCount: 45000
    },
    category: 'review',
    viewerCount: 892,
    startTime: new Date(Date.now() - 900000),
    duration: 900,
    thumbnailUrl: '/api/placeholder/320/180',
    isLive: true,
    tags: ['designer', 'dupes', 'comparison'],
    description: 'Testing expensive vs affordable fashion alternatives'
  }
];

export function LiveStream() {
  const [selectedStream, setSelectedStream] = useState<string>('stream1');
  const [chatMessage, setChatMessage] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isStreamMuted, setIsStreamMuted] = useState(false);
  const [streamVolume, setStreamVolume] = useState(80);
  const [showStreamSettings, setShowStreamSettings] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const queryClient = useQueryClient();

  const { data: streamChats, isLoading: chatsLoading } = useQuery({
    queryKey: [`/api/live-streams/${selectedStream}/chat`],
    select: (data) => data as StreamChat[]
  });

  const { data: streamDetails } = useQuery({
    queryKey: [`/api/live-streams/${selectedStream}`],
    select: (data) => data as LiveStream
  });

  const sendChatMutation = useMutation({
    mutationFn: (message: string) =>
      fetch(`/api/live-streams/${selectedStream}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/live-streams/${selectedStream}/chat`] });
      setChatMessage('');
    },
  });

  const followStreamerMutation = useMutation({
    mutationFn: (streamerId: string) =>
      fetch(`/api/users/${streamerId}/follow`, {
        method: 'POST',
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/live-streams/${selectedStream}`] });
    },
  });

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatMessage.trim()) {
      sendChatMutation.mutate(chatMessage.trim());
    }
  };

  const handleStreamSelection = (streamId: string) => {
    setSelectedStream(streamId);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const currentStream = LIVE_STREAMS.find(stream => stream.id === selectedStream);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'styling': return 'bg-purple-100 text-purple-800';
      case 'haul': return 'bg-pink-100 text-pink-800';
      case 'tutorial': return 'bg-blue-100 text-blue-800';
      case 'review': return 'bg-yellow-100 text-yellow-800';
      case 'event': return 'bg-red-100 text-red-800';
      case 'q&a': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}:${minutes.toString().padStart(2, '0')}:00` : `${minutes}:00`;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-wide">Fashion Live Streams</h1>
          <p className="text-gray-600 mt-1">Watch fashion content creators live</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className="bg-red-100 text-red-800 border-red-200">
            <Radio className="h-3 w-3 mr-1" />
            {LIVE_STREAMS.filter(s => s.isLive).length} Live Now
          </Badge>
          <Button className="bg-black text-white hover:bg-gray-800">
            <Video className="h-4 w-4 mr-2" />
            Go Live
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Stream List */}
        <Card className="lg:col-span-1 bg-white border border-black/10">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Live Streams</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {LIVE_STREAMS.map((stream) => (
              <div
                key={stream.id}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedStream === stream.id ? 'ring-2 ring-black' : ''
                }`}
                onClick={() => handleStreamSelection(stream.id)}
              >
                <div className="relative">
                  <img
                    src={stream.thumbnailUrl}
                    alt={stream.title}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  {stream.isLive && (
                    <Badge className="absolute top-2 left-2 bg-red-600 text-white">
                      <Radio className="h-3 w-3 mr-1" />
                      LIVE
                    </Badge>
                  )}
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {formatDuration(stream.duration)}
                  </div>
                </div>
                
                <div className="mt-2">
                  <h4 className="font-medium text-sm line-clamp-2">{stream.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <Avatar className="w-5 h-5">
                      <AvatarImage src={stream.streamer.avatar} />
                      <AvatarFallback>{stream.streamer.username[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-600">{stream.streamer.username}</span>
                    {stream.streamer.isVerified && <Crown className="h-3 w-3 text-yellow-500" />}
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant="outline" className={getCategoryColor(stream.category)}>
                      {stream.category}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Eye className="h-3 w-3 text-gray-500" />
                      <span className="text-xs text-gray-500">{stream.viewerCount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Main Stream Player */}
        <Card className="lg:col-span-2 bg-white border border-black/10">
          <CardContent className="p-0">
            {/* Video Player */}
            <div className="relative bg-black rounded-t-lg overflow-hidden">
              <video
                ref={videoRef}
                className="w-full h-80 object-cover"
                poster={currentStream?.thumbnailUrl}
                controls
                muted={isStreamMuted}
              >
                <source src="/api/placeholder/video" type="video/mp4" />
                Your browser does not support video playback.
              </video>
              
              {/* Live Indicator */}
              {currentStream?.isLive && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white animate-pulse">
                    <Radio className="h-3 w-3 mr-1" />
                    LIVE
                  </Badge>
                </div>
              )}
              
              {/* Viewer Count */}
              <div className="absolute top-4 right-4 bg-black/80 text-white text-sm px-3 py-1 rounded-full">
                <Eye className="h-4 w-4 mr-1 inline" />
                {currentStream?.viewerCount.toLocaleString()}
              </div>
              
              {/* Stream Controls */}
              <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/50 text-white hover:bg-black/70"
                  onClick={() => setIsStreamMuted(!isStreamMuted)}
                >
                  {isStreamMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/50 text-white hover:bg-black/70"
                  onClick={toggleFullscreen}
                >
                  <Maximize className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/50 text-white hover:bg-black/70"
                  onClick={() => setShowStreamSettings(true)}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stream Info */}
            <div className="p-4">
              <h2 className="text-xl font-medium mb-2">{currentStream?.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{currentStream?.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={currentStream?.streamer.avatar} />
                    <AvatarFallback>{currentStream?.streamer.username[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{currentStream?.streamer.username}</span>
                      {currentStream?.streamer.isVerified && <Crown className="h-4 w-4 text-yellow-500" />}
                    </div>
                    <span className="text-sm text-gray-600">
                      {currentStream?.streamer.followerCount.toLocaleString()} followers
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => currentStream && followStreamerMutation.mutate(currentStream.streamer.id)}
                  >
                    <Heart className="h-4 w-4 mr-1" />
                    Follow
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Gift className="h-4 w-4 mr-1" />
                    Gift
                  </Button>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {currentStream?.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Chat */}
        <Card className="lg:col-span-1 bg-white border border-black/10">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center">
              <MessageCircle className="h-5 w-5 mr-2" />
              Live Chat
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-0">
            {/* Chat Messages */}
            <ScrollArea className="h-80 p-4">
              {chatsLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black mx-auto"></div>
                    <p className="text-gray-600 text-sm">Loading chat...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {streamChats?.map((chat) => (
                    <div key={chat.id} className={`${chat.isSuperchat ? 'bg-yellow-50 border border-yellow-200 p-2 rounded' : ''}`}>
                      <div className="flex items-start space-x-2">
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={chat.avatar} />
                          <AvatarFallback>{chat.username[0]}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-1 mb-1">
                            <span className="font-medium text-sm">{chat.username}</span>
                            {chat.badges.map((badge, index) => (
                              <Badge key={index} variant="outline" className="text-xs px-1 py-0">
                                {badge}
                              </Badge>
                            ))}
                            {chat.isSuperchat && (
                              <span className="text-xs text-yellow-600 font-medium">
                                ${chat.amount}
                              </span>
                            )}
                          </div>
                          <p className="text-sm break-words">{chat.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>

            {/* Chat Input */}
            <div className="border-t border-black/10 p-4">
              <form onSubmit={handleSendChat} className="flex items-center space-x-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Say something..."
                  className="flex-1"
                />
                <Button 
                  type="submit" 
                  size="sm"
                  disabled={!chatMessage.trim() || sendChatMutation.isPending}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Heart className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Gift className="h-3 w-3" />
                  </Button>
                </div>
                <span className="text-xs text-gray-500">
                  {currentStream?.viewerCount.toLocaleString()} watching
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stream Categories */}
      <Card className="bg-white border border-black/10">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Browse by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['styling', 'haul', 'tutorial', 'review', 'event', 'q&a'].map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center space-y-2"
              >
                <div className={`p-2 rounded-lg ${getCategoryColor(category)}`}>
                  <Video className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium capitalize">{category}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}