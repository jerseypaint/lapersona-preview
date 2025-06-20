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
  isDonation?: boolean;
  isGift?: boolean;
  giftType?: string;
}

interface Gift {
  id: string;
  name: string;
  emoji: string;
  price: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  animation?: string;
}

interface Donation {
  id: string;
  userId: string;
  username: string;
  amount: number;
  message: string;
  timestamp: Date;
  isAnonymous: boolean;
}

// Gift catalog with different rarities and prices
const GIFT_CATALOG: Gift[] = [
  { id: 'heart', name: 'Heart', emoji: '❤️', price: 1, rarity: 'common' },
  { id: 'rose', name: 'Rose', emoji: '🌹', price: 5, rarity: 'common' },
  { id: 'star', name: 'Star', emoji: '⭐', price: 10, rarity: 'common' },
  { id: 'fire', name: 'Fire', emoji: '🔥', price: 15, rarity: 'rare' },
  { id: 'crown', name: 'Crown', emoji: '👑', price: 25, rarity: 'rare' },
  { id: 'diamond', name: 'Diamond', emoji: '💎', price: 50, rarity: 'epic' },
  { id: 'rocket', name: 'Rocket', emoji: '🚀', price: 100, rarity: 'epic' },
  { id: 'unicorn', name: 'Unicorn', emoji: '🦄', price: 250, rarity: 'legendary' },
  { id: 'dragon', name: 'Dragon', emoji: '🐉', price: 500, rarity: 'legendary' },
];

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
  
  // Donation and Gift states
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [showDonationPanel, setShowDonationPanel] = useState(false);
  
  // Debug logging
  console.log('Gift panel state:', showGiftPanel);
  const [donationAmount, setDonationAmount] = useState('');
  const [donationMessage, setDonationMessage] = useState('');
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [giftQuantity, setGiftQuantity] = useState(1);
  const [isAnonymousDonation, setIsAnonymousDonation] = useState(false);
  const [userBalance, setUserBalance] = useState(150); // User's virtual currency balance
  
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

  const sendGiftMutation = useMutation({
    mutationFn: (giftData: { giftId: string; quantity: number; streamerId: string }) =>
      fetch(`/api/live-streams/${selectedStream}/gifts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(giftData),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/live-streams/${selectedStream}/chat`] });
      setShowGiftPanel(false);
      setSelectedGift(null);
      setGiftQuantity(1);
    },
  });

  const sendDonationMutation = useMutation({
    mutationFn: (donationData: { amount: number; message: string; isAnonymous: boolean; streamerId: string }) =>
      fetch(`/api/live-streams/${selectedStream}/donations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donationData),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/live-streams/${selectedStream}/chat`] });
      setShowDonationPanel(false);
      setDonationAmount('');
      setDonationMessage('');
      setIsAnonymousDonation(false);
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
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium">Live Streams</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {LIVE_STREAMS.map((stream) => (
                <div
                  key={stream.id}
                  className={`group cursor-pointer transition-all duration-200 rounded-lg overflow-hidden ${
                    selectedStream === stream.id 
                      ? 'ring-2 ring-black bg-gray-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => handleStreamSelection(stream.id)}
                >
                  <div className="flex items-start gap-3 p-3">
                    {/* Thumbnail */}
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-14 bg-gray-100 rounded-md overflow-hidden border border-gray-200">
                        <img
                          src={stream.thumbnailUrl}
                          alt={stream.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.parentElement!.style.background = 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)';
                            target.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center"><div class="w-6 h-6 bg-gray-400 rounded"></div></div>';
                          }}
                        />
                      </div>
                      {stream.isLive && (
                        <div className="absolute -top-1.5 -left-1.5">
                          <Badge className="bg-red-600 text-white text-xs px-1.5 py-0.5 rounded shadow-sm">
                            <Radio className="h-2.5 w-2.5 mr-1" />
                            LIVE
                          </Badge>
                        </div>
                      )}
                      <div className="absolute bottom-0.5 right-0.5 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
                        {formatDuration(stream.duration)}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-start">
                      <div className="mb-2">
                        <h4 className="font-medium text-sm leading-tight line-clamp-2 text-gray-900 mb-1">
                          {stream.title}
                        </h4>
                      </div>
                      
                      <div className="flex items-center gap-1.5 mb-2">
                        <Avatar className="w-4 h-4 flex-shrink-0">
                          <AvatarImage src={stream.streamer.avatar} />
                          <AvatarFallback className="text-xs bg-gray-300 text-gray-700">
                            {stream.streamer.username[0]}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-gray-600 truncate">
                          {stream.streamer.username}
                        </span>
                        {stream.streamer.isVerified && (
                          <Crown className="h-3 w-3 text-yellow-500 flex-shrink-0" />
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-gray-500">
                          <Eye className="h-3 w-3" />
                          <span>{stream.viewerCount.toLocaleString()}</span>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`text-xs px-1.5 py-0.5 ${getCategoryColor(stream.category)}`}
                        >
                          {stream.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setShowDonationPanel(true)}
                  >
                    <Heart className="h-4 w-4 mr-1" />
                    Donate
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      console.log('Gift button clicked, opening panel');
                      setShowGiftPanel(true);
                    }}
                  >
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
        <Card className="lg:col-span-1 bg-gradient-to-b from-white to-gray-50/50 border border-black/10 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-black/5">
            <CardTitle className="text-lg font-medium flex items-center justify-between">
              <div className="flex items-center">
                <div className="relative mr-3">
                  <MessageCircle className="h-5 w-5 text-purple-600" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Live Chat
                </span>
              </div>
              <Badge className="bg-green-100 text-green-700 text-xs">
                {streamChats?.length || 0} active
              </Badge>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-0">
            {/* Chat Messages */}
            <ScrollArea className="h-80 p-3 bg-gradient-to-b from-white to-gray-50/30">
              {chatsLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <div className="animate-spin rounded-full h-8 w-8 border-3 border-purple-200 border-t-purple-600 mx-auto"></div>
                      <div className="absolute inset-0 rounded-full border-2 border-purple-100 animate-ping"></div>
                    </div>
                    <p className="text-gray-600 text-sm font-medium">Connecting to live chat...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {streamChats?.map((chat) => (
                    <div 
                      key={chat.id} 
                      className={`group transition-all duration-500 hover:scale-[1.02] transform ${
                        chat.isSuperchat 
                          ? 'bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-100 border-2 border-yellow-400 p-4 rounded-xl shadow-xl animate-pulse' 
                          : chat.isDonation
                          ? 'bg-gradient-to-r from-red-100 via-pink-100 to-red-100 border-2 border-red-400 p-4 rounded-xl shadow-xl animate-bounce'
                          : chat.isGift
                          ? 'bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-100 border-2 border-purple-400 p-4 rounded-xl shadow-xl animate-pulse'
                          : 'bg-white/80 hover:bg-white/95 border border-transparent hover:border-gray-200 p-3 rounded-lg hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <Avatar className={`ring-2 shadow-lg transition-all duration-300 ${
                            chat.isSuperchat ? 'w-12 h-12 ring-yellow-400' :
                            chat.isDonation ? 'w-12 h-12 ring-red-400' :
                            chat.isGift ? 'w-12 h-12 ring-purple-400' :
                            'w-8 h-8 ring-white'
                          }`}>
                            <AvatarImage src={chat.avatar} />
                            <AvatarFallback className={`text-white text-sm font-bold ${
                              chat.isSuperchat ? 'bg-gradient-to-br from-yellow-500 to-orange-600' :
                              chat.isDonation ? 'bg-gradient-to-br from-red-500 to-pink-600' :
                              chat.isGift ? 'bg-gradient-to-br from-purple-500 to-indigo-600' :
                              'bg-gradient-to-br from-gray-400 to-gray-600'
                            }`}>
                              {chat.username[0]}
                            </AvatarFallback>
                          </Avatar>
                          
                          {chat.isSuperchat && (
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full border-3 border-white animate-bounce shadow-lg">
                              <div className="w-full h-full bg-yellow-400 rounded-full animate-ping"></div>
                              <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">$</span>
                            </div>
                          )}
                          
                          {chat.isDonation && (
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-3 border-white shadow-lg">
                              <Heart className="w-3 h-3 text-white absolute inset-0 m-auto animate-pulse" />
                            </div>
                          )}
                          
                          {chat.isGift && (
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full border-3 border-white shadow-lg animate-spin">
                              <Gift className="w-3 h-3 text-white absolute inset-0 m-auto" />
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1 flex-wrap">
                            <span className="font-semibold text-sm bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                              {chat.username}
                            </span>
                            
                            {chat.badges.map((badge, index) => (
                              <Badge 
                                key={index} 
                                variant="outline" 
                                className="text-xs px-2 py-0.5 bg-gradient-to-r from-purple-100 to-blue-100 border-purple-200 text-purple-700 font-medium"
                              >
                                {badge}
                              </Badge>
                            ))}
                            
                            {chat.isSuperchat && (
                              <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                                <span className="text-xs text-yellow-600 font-bold bg-yellow-100 px-2 py-1 rounded-full">
                                  ${chat.amount}
                                </span>
                              </div>
                            )}
                            
                            {chat.isDonation && (
                              <div className="flex items-center space-x-1">
                                <Heart className="w-3 h-3 text-red-500 animate-pulse" />
                                <span className="text-xs text-red-600 font-bold bg-red-100 px-2 py-1 rounded-full">
                                  Donated ${chat.amount}
                                </span>
                              </div>
                            )}
                            
                            {chat.isGift && (
                              <div className="flex items-center space-x-1">
                                <Gift className="w-3 h-3 text-purple-500 animate-bounce" />
                                <span className="text-xs text-purple-600 font-bold bg-purple-100 px-2 py-1 rounded-full">
                                  {chat.giftType}
                                </span>
                              </div>
                            )}
                          </div>
                          
                          <p className={`text-sm break-words leading-relaxed transition-colors ${
                            chat.isSuperchat ? 'text-yellow-800 font-medium text-base' :
                            chat.isDonation ? 'text-red-800 font-medium text-base' :
                            chat.isGift ? 'text-purple-800 font-medium text-base' :
                            'text-gray-700 group-hover:text-gray-900'
                          }`}>
                            {chat.isGift && chat.giftType && (
                              <span className="inline-block mr-2 text-2xl animate-bounce">
                                {chat.giftType.includes('Rose') ? '🌹'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Heart') ? '❤️'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Star') ? '⭐'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Fire') ? '🔥'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Crown') ? '👑'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Diamond') ? '💎'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Rocket') ? '🚀'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Unicorn') ? '🦄'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) :
                                 chat.giftType.includes('Dragon') ? '🐉'.repeat(Math.min(3, parseInt(chat.giftType) || 1)) : '🎁'}
                              </span>
                            )}
                            {chat.message}
                          </p>
                          
                          <div className="flex items-center justify-between mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs text-gray-400">just now</span>
                            <div className="flex items-center space-x-1">
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-purple-100">
                                <Heart className="h-3 w-3 text-gray-400 hover:text-red-500" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-purple-100">
                                <ThumbsUp className="h-3 w-3 text-gray-400 hover:text-blue-500" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>

            {/* Chat Input */}
            <div className="border-t border-black/10 p-4 bg-gradient-to-r from-gray-50 to-white">
              <form onSubmit={handleSendChat} className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <Input
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Join the conversation..."
                    className="pr-12 border-2 border-gray-200 focus:border-black transition-all duration-300 rounded-xl shadow-sm"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  size="sm"
                  disabled={!chatMessage.trim() || sendChatMutation.isPending}
                  className="bg-black text-white hover:bg-gray-800 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-3">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 rounded-lg"
                  >
                    <ThumbsUp className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="hover:bg-red-50 hover:text-red-600 transition-all duration-200 rounded-lg"
                    onClick={() => setShowDonationPanel(true)}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="hover:bg-purple-50 hover:text-purple-600 transition-all duration-200 rounded-lg"
                    onClick={() => setShowGiftPanel(true)}
                  >
                    <Gift className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 bg-red-100 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium text-red-700">LIVE</span>
                  </div>
                  <span className="text-xs text-gray-600 font-medium">
                    <Eye className="h-3 w-3 inline mr-1" />
                    {currentStream?.viewerCount.toLocaleString()}
                  </span>
                </div>
              </div>
              
              {/* Real-time Activity Feed */}
              <div className="mt-3 p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                <div className="flex items-center justify-center space-x-2 text-xs text-purple-700">
                  <div className="flex space-x-1">
                    <div className="w-1 h-4 bg-purple-400 rounded animate-pulse"></div>
                    <div className="w-1 h-4 bg-purple-400 rounded animate-pulse delay-75"></div>
                    <div className="w-1 h-4 bg-purple-400 rounded animate-pulse delay-150"></div>
                  </div>
                  <span className="font-medium">Live activity: gifts, donations & reactions</span>
                </div>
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

      {/* Gift Panel Dialog */}
      <Dialog open={showGiftPanel} onOpenChange={setShowGiftPanel}>
        <DialogContent className="max-w-2xl bg-white border border-black/20">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5" />
              Send Gift to {currentStream?.streamer?.username || 'Streamer'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* User Balance */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="font-medium">Your Balance</span>
                <span className="text-lg font-bold">{userBalance} coins</span>
              </div>
            </div>

            {/* Gift Catalog */}
            <div>
              <h3 className="font-medium mb-3">Virtual Gifts</h3>
              <div className="grid grid-cols-3 gap-3 max-h-80 overflow-y-auto border border-gray-200 p-3 rounded-lg">
                {GIFT_CATALOG.map((gift) => (
                  <Button
                    key={gift.id}
                    variant={selectedGift?.id === gift.id ? "default" : "outline"}
                    className={`h-24 flex flex-col items-center justify-center space-y-1 transition-all ${
                      selectedGift?.id === gift.id ? 'bg-black text-white ring-2 ring-black' : 'hover:bg-gray-50'
                    } ${
                      gift.rarity === 'legendary' ? 'border-2 border-yellow-400 shadow-md' :
                      gift.rarity === 'epic' ? 'border-2 border-purple-400' :
                      gift.rarity === 'rare' ? 'border-2 border-blue-400' : 'border border-gray-200'
                    }`}
                    onClick={() => {
                      console.log('Gift selected:', gift);
                      setSelectedGift(gift);
                    }}
                    disabled={gift.price * giftQuantity > userBalance}
                  >
                    <span className="text-2xl mb-1">{gift.emoji}</span>
                    <span className="text-xs font-medium text-center">{gift.name}</span>
                    <span className="text-xs opacity-75">{gift.price} coins</span>
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {GIFT_CATALOG.length} gifts available • Click to select
              </p>
            </div>

            {/* Gift Selection */}
            {selectedGift && (
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{selectedGift.emoji}</span>
                    <div>
                      <div className="font-medium">{selectedGift.name}</div>
                      <div className="text-sm text-gray-600">{selectedGift.price} coins each</div>
                    </div>
                  </div>
                  <Badge className={`${
                    selectedGift.rarity === 'legendary' ? 'bg-yellow-500' :
                    selectedGift.rarity === 'epic' ? 'bg-purple-500' :
                    selectedGift.rarity === 'rare' ? 'bg-blue-500' : 'bg-gray-500'
                  } text-white`}>
                    {selectedGift.rarity}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm">Quantity:</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setGiftQuantity(Math.max(1, giftQuantity - 1))}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center">{giftQuantity}</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setGiftQuantity(giftQuantity + 1)}
                    disabled={selectedGift.price * (giftQuantity + 1) > userBalance}
                  >
                    +
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Total Cost:</span>
                  <span className="text-lg font-bold">{selectedGift.price * giftQuantity} coins</span>
                </div>

                <Button 
                  className="w-full bg-black text-white hover:bg-gray-800"
                  onClick={() => currentStream && sendGiftMutation.mutate({
                    giftId: selectedGift.id,
                    quantity: giftQuantity,
                    streamerId: currentStream.streamer.id
                  })}
                  disabled={selectedGift.price * giftQuantity > userBalance || sendGiftMutation.isPending}
                >
                  {sendGiftMutation.isPending ? 'Sending...' : `Send ${giftQuantity} ${selectedGift.name}${giftQuantity > 1 ? 's' : ''}`}
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Donation Panel Dialog */}
      <Dialog open={showDonationPanel} onOpenChange={setShowDonationPanel}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Donate to {currentStream?.streamer.username}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Quick Amount Buttons */}
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 25, 50].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  onClick={() => setDonationAmount(amount.toString())}
                  className="h-12"
                >
                  ${amount}
                </Button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Custom Amount</label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                min="1"
                max="1000"
              />
            </div>

            {/* Donation Message */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Message (optional)</label>
              <textarea
                className="w-full p-2 border border-gray-300 rounded-lg resize-none"
                rows={3}
                placeholder="Say something nice..."
                value={donationMessage}
                onChange={(e) => setDonationMessage(e.target.value)}
                maxLength={200}
              />
            </div>

            {/* Anonymous Option */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="anonymous"
                checked={isAnonymousDonation}
                onChange={(e) => setIsAnonymousDonation(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="anonymous" className="text-sm">
                Donate anonymously
              </label>
            </div>

            {/* Donation Summary */}
            {donationAmount && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Donation Amount:</span>
                  <span className="text-lg font-bold">${donationAmount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Platform Fee (5%):</span>
                  <span className="text-sm">${(parseFloat(donationAmount) * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Streamer Receives:</span>
                  <span className="text-sm font-medium">${(parseFloat(donationAmount) * 0.95).toFixed(2)}</span>
                </div>
              </div>
            )}

            <Button 
              className="w-full bg-black text-white hover:bg-gray-800"
              onClick={() => currentStream && sendDonationMutation.mutate({
                amount: parseFloat(donationAmount),
                message: donationMessage,
                isAnonymous: isAnonymousDonation,
                streamerId: currentStream.streamer.id
              })}
              disabled={!donationAmount || parseFloat(donationAmount) < 1 || sendDonationMutation.isPending}
            >
              {sendDonationMutation.isPending ? 'Processing...' : `Donate $${donationAmount || '0'}`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}