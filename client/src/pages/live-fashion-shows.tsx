import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Calendar, 
  MapPin, 
  Users, 
  Heart, 
  Share2, 
  Clock,
  Star,
  Video,
  Camera,
  Mic,
  Settings,
  Download,
  Bookmark,
  Filter,
  Maximize,
  Volume2,
  MessageCircle,
  Gift,
  Trophy,
  Zap,
  Eye,
  Palette,
  ShoppingBag,
  Send,
  ThumbsUp,
  VolumeX,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Fullscreen,
  PictureInPicture2,
  Headphones,
  Radio,
  Sparkles,
  Target,
  Globe,
  Coins,
  Flame,
  Award,
  Crown,
  Diamond,
  ZoomIn,
  ZoomOut,
  Move,
  RotateCw,
  Focus,
  Aperture,
  Image,
  Layers,
  Monitor,
  Smartphone,
  Tablet,
  Info,
  X,
  Folder,
  Copy,
  CheckCircle,
  CreditCard,
  Truck,
  Shield,
  Package,
  Tv,
  Wifi,
  BarChart3
} from "lucide-react";

export default function LiveFashionShows() {
  const [selectedShow, setSelectedShow] = useState("paris-fw-2024");
  const [viewMode, setViewMode] = useState("live");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([80]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [showShoppableOutfits, setShowShoppableOutfits] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [userPoints, setUserPoints] = useState(2450);
  const [favoriteOutfits, setFavoriteOutfits] = useState<string[]>([]);
  const [showVirtualFrontRow, setShowVirtualFrontRow] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState("main");
  const [showBehindScenes, setShowBehindScenes] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [currentPlayTime, setCurrentPlayTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(2700); // 45 minutes in seconds
  const [closeUpModalOpen, setCloseUpModalOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState([100]);
  const [focusMode, setFocusMode] = useState("auto");
  const [cameraAngle, setCameraAngle] = useState("front");
  const [detailTracker, setDetailTracker] = useState("garment");
  const [liveStreamModalOpen, setLiveStreamModalOpen] = useState(false);
  const [streamQuality, setStreamQuality] = useState("1080p");
  const [audioTrack, setAudioTrack] = useState("english");
  const [chatEnabled, setChatEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [saveShowModalOpen, setSaveShowModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [shopLookModalOpen, setShopLookModalOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState("favorites");
  const [downloadFormat, setDownloadFormat] = useState("mp4");
  const [downloadQuality, setDownloadQuality] = useState("1080p");
  const { toast } = useToast();
  
  // Chat messages simulation
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: "FashionLover23", message: "This collection is absolutely stunning! 😍", timestamp: "2:34", points: 120 },
    { id: 2, user: "StyleGuru", message: "The silhouettes are revolutionary", timestamp: "2:35", points: 340 },
    { id: 3, user: "DesignExpert", message: "Notice the sustainable fabrics being used", timestamp: "2:36", points: 890 },
    { id: 4, user: "VogueInsider", message: "That evening gown is next level", timestamp: "2:37", points: 560 }
  ]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentPlayTime(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Virtual cameras for immersive experience
  const virtualCameras = [
    { id: "main", name: "Main Runway", angle: "Front View", description: "Full runway perspective" },
    { id: "closeup", name: "Close-up", angle: "Detail View", description: "Focus on garment details" },
    { id: "backstage", name: "Backstage", angle: "Behind Scenes", description: "Exclusive backstage access" },
    { id: "audience", name: "Audience", angle: "360° View", description: "Feel the atmosphere" },
    { id: "designer", name: "Designer Cam", angle: "VIP View", description: "Designer's perspective" }
  ];

  const fashionShows = [
    {
      id: "paris-fw-2024",
      title: "Paris Fashion Week 2024",
      designer: "Chanel",
      location: "Grand Palais, Paris",
      date: "2024-03-05",
      time: "14:00 CET",
      status: "live",
      viewers: 125000,
      duration: "45 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Haute Couture",
      season: "Fall/Winter 2024",
      exclusivity: "VIP Access",
      rating: 4.9,
      backstageAccess: true,
      shoppableOutfits: 24,
      designerPresent: true,
      aiInsights: true,
      vrExperience: true,
      languages: ["English", "French", "Spanish", "Chinese"],
      highlights: ["Sustainable Materials", "Digital Integration", "Celebrity Front Row"]
    },
    {
      id: "milan-ss-2024",
      title: "Milan Fashion Week Spring/Summer",
      designer: "Versace",
      location: "Via Gesù, Milan",
      date: "2024-03-08",
      time: "16:30 CET",
      status: "upcoming",
      viewers: 89000,
      duration: "40 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Ready-to-Wear",
      season: "Spring/Summer 2024",
      exclusivity: "Premium",
      rating: 4.7,
      backstageAccess: true,
      shoppableOutfits: 18,
      designerPresent: false,
      aiInsights: true,
      vrExperience: false,
      languages: ["English", "Italian", "French"],
      highlights: ["Bold Prints", "Mediterranean Inspiration", "Sustainability Focus"]
    },
    {
      id: "nyfw-2024",
      title: "New York Fashion Week",
      designer: "Marc Jacobs",
      location: "Spring Studios, NYC",
      date: "2024-02-28",
      time: "19:00 EST",
      status: "recorded",
      viewers: 67000,
      duration: "35 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Contemporary",
      season: "Fall/Winter 2024",
      exclusivity: "Public",
      rating: 4.5,
      backstageAccess: false,
      shoppableOutfits: 15,
      designerPresent: true,
      aiInsights: false,
      vrExperience: false,
      languages: ["English", "Spanish"],
      highlights: ["Street Style", "Youth Culture", "Urban Aesthetics"]
    },
    {
      id: "london-aw-2024",
      title: "London Fashion Week Autumn/Winter",
      designer: "Burberry",
      location: "Somerset House, London",
      date: "2024-03-12",
      time: "18:00 GMT",
      status: "upcoming",
      viewers: 95000,
      duration: "50 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Luxury",
      season: "Autumn/Winter 2024",
      exclusivity: "VIP Access",
      rating: 4.8,
      backstageAccess: true,
      shoppableOutfits: 28,
      designerPresent: true,
      aiInsights: true,
      vrExperience: true,
      languages: ["English", "French", "German", "Japanese"],
      highlights: ["British Heritage", "Innovation", "Trench Evolution"]
    },
    {
      id: "copenhagen-ss-2024",
      title: "Copenhagen Fashion Week",
      designer: "Ganni",
      location: "Royal Danish Opera House",
      date: "2024-03-15",
      time: "12:00 CET",
      status: "upcoming",
      viewers: 45000,
      duration: "30 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Sustainable",
      season: "Spring/Summer 2024",
      exclusivity: "Premium",
      rating: 4.6,
      backstageAccess: true,
      shoppableOutfits: 12,
      designerPresent: true,
      aiInsights: true,
      vrExperience: false,
      languages: ["English", "Danish", "Swedish"],
      highlights: ["Sustainability", "Scandinavian Minimalism", "Circular Fashion"]
    }
  ];

  const currentShow = fashionShows.find(show => show.id === selectedShow);

  const upcomingShows = fashionShows.filter(show => show.status === "upcoming");
  const liveShows = fashionShows.filter(show => show.status === "live");
  const recordedShows = fashionShows.filter(show => show.status === "recorded");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live": return "bg-red-100 text-red-700";
      case "upcoming": return "bg-blue-100 text-blue-700";
      case "recorded": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "live": return <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>;
      case "upcoming": return <Clock className="h-3 w-3" />;
      case "recorded": return <Video className="h-3 w-3" />;
      default: return null;
    }
  };

  // Helper functions
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const sendChatMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages(prev => [...prev, {
        id: Date.now(),
        user: "You",
        message: chatMessage,
        timestamp: formatTime(currentPlayTime),
        points: userPoints
      }]);
      setChatMessage("");
      setUserPoints(prev => prev + 10); // Earn points for participation
    }
  };

  const toggleFavoriteOutfit = (outfitId: string) => {
    setFavoriteOutfits(prev => 
      prev.includes(outfitId) 
        ? prev.filter(id => id !== outfitId)
        : [...prev, outfitId]
    );
  };

  const handleCloseUpCamera = () => {
    if (selectedCamera === "closeup") {
      setCloseUpModalOpen(true);
    } else {
      setSelectedCamera("closeup");
      setCloseUpModalOpen(true);
    }
  };

  const activateCloseUpMode = () => {
    toast({
      title: "Close-up Camera Activated!",
      description: `Now viewing detailed shots with ${zoomLevel[0]}% zoom and ${focusMode} focus`,
    });
    setCloseUpModalOpen(false);
  };

  const handleLiveStreamClick = () => {
    setLiveStreamModalOpen(true);
  };

  const optimizeLiveStream = () => {
    toast({
      title: "Live Stream Optimized!",
      description: `Streaming in ${streamQuality} with ${audioTrack} audio track. Experience enhanced!`,
    });
    setLiveStreamModalOpen(false);
  };

  const handleSaveShow = () => {
    setSaveShowModalOpen(true);
  };

  const handleShareShow = () => {
    setShareModalOpen(true);
  };

  const handleDownloadShow = () => {
    setDownloadModalOpen(true);
  };

  const handleShopLook = () => {
    setShopLookModalOpen(true);
  };

  const saveToCollection = () => {
    toast({
      title: "Show Saved Successfully!",
      description: `${currentShow?.title} has been saved to your ${selectedCollection} collection`,
    });
    setSaveShowModalOpen(false);
  };

  const shareToSocial = (platform: string) => {
    toast({
      title: "Shared Successfully!",
      description: `${currentShow?.title} has been shared to ${platform}`,
    });
    setShareModalOpen(false);
  };

  const startDownload = () => {
    toast({
      title: "Download Started!",
      description: `Downloading ${currentShow?.title} in ${downloadQuality} ${downloadFormat.toUpperCase()} format`,
    });
    setDownloadModalOpen(false);
  };

  const addToCart = (item: string) => {
    toast({
      title: "Added to Cart!",
      description: `${item} has been added to your shopping cart`,
    });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Premium Header with Live Stats */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl font-bold text-black mb-2">
                🌟 LAPERSONA Live Fashion Shows
              </h1>
              <p className="text-xl text-gray-600">
                Immersive fashion experiences with AI insights, virtual front row access, and real-time shopping
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-4 mb-2">
                <Badge className="bg-red-600 text-white px-4 py-2 text-lg animate-pulse">
                  <div className="w-3 h-3 bg-white rounded-full mr-2 animate-ping"></div>
                  LIVE NOW
                </Badge>
                <div className="text-gray-600">
                  <Coins className="h-5 w-5 inline mr-2" />
                  {userPoints} Points
                </div>
              </div>
              <div className="text-sm text-gray-500">
                🌍 {currentShow?.viewers.toLocaleString()} viewers worldwide
              </div>
            </div>
          </div>
          
          {/* Live Global Stats Bar */}
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-black">{fashionShows.filter(s => s.status === 'live').length}</div>
              <div className="text-sm text-gray-600">Shows Live</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">298K</div>
              <div className="text-sm text-gray-600">Active Viewers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">15</div>
              <div className="text-sm text-gray-600">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">47</div>
              <div className="text-sm text-gray-600">Designers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Enhanced Show List */}
          <Card className="lg:col-span-1 bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-black">
                <span className="flex items-center">
                  <Sparkles className="h-5 w-5 mr-2 text-black" />
                  Fashion Shows
                </span>
                <Button variant="ghost" size="sm" className="text-black hover:bg-gray-100">
                  <Filter className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {fashionShows.map((show) => (
                <div
                  key={show.id}
                  className={`cursor-pointer rounded-xl p-4 border transition-all duration-300 transform hover:scale-105 ${
                    selectedShow === show.id 
                      ? 'border-black bg-gray-100 shadow-lg' 
                      : 'border-gray-200 hover:border-black bg-gray-50'
                  }`}
                  onClick={() => setSelectedShow(show.id)}
                >
                  <div className="relative mb-3">
                    <img
                      src={show.thumbnail}
                      alt={show.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-2 left-2">
                      <Badge className={`text-xs flex items-center gap-1 ${getStatusColor(show.status)} shadow-lg`}>
                        {getStatusIcon(show.status)}
                        {show.status.toUpperCase()}
                      </Badge>
                    </div>

                    {/* Exclusivity Badge */}
                    <div className="absolute top-2 right-2">
                      {show.exclusivity === "VIP Access" && (
                        <Badge className="bg-gold-500 text-black text-xs">
                          <Crown className="h-3 w-3 mr-1" />
                          VIP
                        </Badge>
                      )}
                      {show.exclusivity === "Premium" && (
                        <Badge className="bg-purple-600 text-white text-xs">
                          <Diamond className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>

                    {/* Duration for recorded shows */}
                    {show.status === "recorded" && (
                      <div className="absolute bottom-2 right-2 bg-black/90 text-white text-xs px-2 py-1 rounded-md">
                        {show.duration}
                      </div>
                    )}

                    {/* Live viewer count overlay */}
                    {show.status === "live" && (
                      <div className="absolute bottom-2 left-2 bg-red-600/90 text-white text-xs px-2 py-1 rounded-md flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {show.viewers > 1000 ? `${Math.floor(show.viewers/1000)}K` : show.viewers}
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-black text-sm">{show.designer}</h4>
                      <div className="flex items-center text-yellow-600">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        <span className="text-xs">{show.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-2">{show.category}</p>
                    
                    {/* Enhanced Features Icons */}
                    <div className="flex items-center space-x-2 mb-2">
                      {show.vrExperience && (
                        <Badge variant="outline" className="text-xs border-gray-400 text-gray-600">
                          <Eye className="h-3 w-3 mr-1" />
                          VR
                        </Badge>
                      )}
                      {show.aiInsights && (
                        <Badge variant="outline" className="text-xs border-gray-400 text-gray-600">
                          <Zap className="h-3 w-3 mr-1" />
                          AI
                        </Badge>
                      )}
                      {show.backstageAccess && (
                        <Badge variant="outline" className="text-xs border-gray-400 text-gray-600">
                          <Camera className="h-3 w-3 mr-1" />
                          Backstage
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center">
                        <ShoppingBag className="h-3 w-3 mr-1" />
                        {show.shoppableOutfits} items
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {show.location.split(',')[1] || show.location}
                      </div>
                    </div>

                    {/* Show highlights */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {show.highlights.slice(0, 2).map((highlight, index) => (
                        <span key={index} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Enhanced Main Player */}
          <Card className="lg:col-span-2 bg-white border-gray-200 overflow-hidden">
            <CardContent className="p-0">
              {/* Immersive Video Player */}
              <div className="relative bg-gray-100 overflow-hidden">
                <div className="aspect-video bg-gray-200 flex items-center justify-center relative">
                  <div className="text-center text-black z-10">
                    <div 
                      className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer transition-all duration-300 ${
                        isPlaying ? 'bg-black/20 animate-pulse' : 'bg-gray-300 hover:bg-black/30'
                      }`}
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-12 w-12 ml-1 text-black" /> : <Play className="h-12 w-12 ml-1 text-black" />}
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-black">
                      {currentShow?.designer}
                    </h3>
                    <p className="text-gray-600 mb-4">{currentShow?.title}</p>
                    
                    {/* Progress Bar */}
                    <div className="w-64 mx-auto">
                      <Progress 
                        value={(currentPlayTime / totalDuration) * 100} 
                        className="h-2 bg-gray-300"
                      />
                      <div className="flex justify-between text-xs text-gray-600 mt-1">
                        <span>{formatTime(currentPlayTime)}</span>
                        <span>{formatTime(totalDuration)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Background Elements */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-10 left-10 w-4 h-4 bg-purple-500 rounded-full animate-ping"></div>
                    <div className="absolute top-20 right-20 w-6 h-6 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-20 left-20 w-3 h-3 bg-pink-500 rounded-full animate-bounce"></div>
                  </div>
                </div>
                
                {/* Enhanced Live Indicator */}
                {currentShow?.status === "live" && (
                  <div className="absolute top-4 left-4">
                    <Badge 
                      className="bg-gradient-to-r from-red-600 to-red-500 text-white animate-pulse px-4 py-2 text-sm cursor-pointer hover:from-red-700 hover:to-red-600 transition-colors"
                      onClick={handleLiveStreamClick}
                    >
                      <div className="w-3 h-3 bg-white rounded-full mr-2 animate-ping"></div>
                      🔴 LIVE
                    </Badge>
                  </div>
                )}
                


                {/* Enhanced Viewer Stats */}
                <div className="absolute top-4 right-4 flex items-center space-x-3">
                  <div className="bg-white/90 text-black text-sm px-3 py-2 rounded-full backdrop-blur-sm flex items-center border border-gray-300">
                    <Users className="h-4 w-4 mr-2 text-black" />
                    <span className="font-bold">{currentShow?.viewers.toLocaleString()}</span>
                    <span className="text-gray-600 ml-1">watching</span>
                  </div>
                  <div className="bg-white/90 text-black text-sm px-3 py-2 rounded-full backdrop-blur-sm flex items-center border border-gray-300">
                    <Globe className="h-4 w-4 mr-2 text-black" />
                    <span className="font-bold">15</span>
                    <span className="text-gray-600 ml-1">countries</span>
                  </div>
                </div>

                {/* Camera Selection Panel */}
                <div className="absolute bottom-20 left-4 flex flex-col space-y-2">
                  {virtualCameras.map((camera) => (
                    <Button
                      key={camera.id}
                      variant="ghost"
                      size="sm"
                      className={`text-xs px-3 py-1 backdrop-blur-sm border ${
                        selectedCamera === camera.id 
                          ? 'bg-black text-white border-black' 
                          : 'bg-white/90 text-black border-gray-300 hover:bg-gray-100'
                      }`}
                      onClick={() => camera.id === "closeup" ? handleCloseUpCamera() : setSelectedCamera(camera.id)}
                    >
                      <Camera className="h-3 w-3 mr-2" />
                      {camera.name}
                    </Button>
                  ))}
                </div>
                
                {/* Enhanced Controls */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`backdrop-blur-sm border ${volume[0] > 0 ? 'bg-black text-white border-black' : 'bg-white/90 text-black border-gray-300'} hover:bg-gray-100`}
                    onClick={() => setVolume(volume[0] > 0 ? [0] : [80])}
                  >
                    {volume[0] > 0 ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-white/90 text-black hover:bg-gray-100 backdrop-blur-sm border border-gray-300"
                    onClick={() => setShowBehindScenes(!showBehindScenes)}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-white/90 text-black hover:bg-gray-100 backdrop-blur-sm border border-gray-300"
                    onClick={() => setShowAIInsights(!showAIInsights)}
                  >
                    <Zap className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-white/90 text-black hover:bg-gray-100 backdrop-blur-sm border border-gray-300"
                    onClick={() => setIsFullscreen(!isFullscreen)}
                  >
                    <Fullscreen className="h-4 w-4" />
                  </Button>
                </div>

                {/* Volume Control */}
                <div className="absolute bottom-16 right-4 w-32">
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="opacity-80 hover:opacity-100"
                  />
                </div>
              </div>

              {/* Enhanced Show Info */}
              <div className="p-6 bg-white text-black border-t border-gray-200">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <h2 className="text-3xl font-bold mr-4 text-black">
                        {currentShow?.title}
                      </h2>
                      <div className="flex items-center text-yellow-600">
                        <Star className="h-5 w-5 mr-1 fill-current" />
                        <span className="font-bold">{currentShow?.rating}</span>
                        <span className="text-sm text-gray-600 ml-1">/5.0</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-gray-700" />
                        {currentShow?.location}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-700" />
                        {currentShow?.date} at {currentShow?.time}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-gray-700" />
                        {currentShow?.duration}
                      </div>
                      <div className="flex items-center">
                        <ShoppingBag className="h-4 w-4 mr-2 text-gray-700" />
                        {currentShow?.shoppableOutfits} shoppable items
                      </div>
                    </div>

                    {/* Languages Available */}
                    <div className="mb-4">
                      <span className="text-sm text-gray-600 mr-2">Available in:</span>
                      {currentShow?.languages.map((lang, index) => (
                        <Badge key={lang} variant="outline" className="mr-2 text-xs border-gray-300 text-gray-700">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-gray-300 text-black hover:bg-gray-100"
                      onClick={handleSaveShow}
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      Save Show
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-gray-300 text-black hover:bg-gray-100"
                      onClick={handleShareShow}
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-gray-300 text-black hover:bg-gray-100"
                      onClick={handleDownloadShow}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-gray-300 text-black hover:bg-gray-100"
                      onClick={handleShopLook}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Shop Look
                    </Button>
                  </div>
                </div>

                {/* Enhanced Tags and Features */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-gray-200 text-black">{currentShow?.category}</Badge>
                    <Badge className="bg-gray-200 text-black">{currentShow?.season}</Badge>
                    <Badge className="bg-gray-200 text-black">{currentShow?.designer}</Badge>
                    <Badge className="bg-gray-200 text-black">{currentShow?.exclusivity}</Badge>
                  </div>

                  {/* Show Highlights */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Show Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentShow?.highlights.map((highlight, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-300">
                          ✨ {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Social Sidebar */}
          <Card className="lg:col-span-1 bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-black">
                <span className="flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2 text-gray-700" />
                  Live Experience
                </span>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowChat(!showChat)}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                  <div className="text-xs text-gray-700 bg-gray-200 px-2 py-1 rounded-full">
                    {userPoints} pts
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="chat" className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                  <TabsTrigger value="chat" className="text-xs">Chat</TabsTrigger>
                  <TabsTrigger value="shop" className="text-xs">Shop</TabsTrigger>
                  <TabsTrigger value="schedule" className="text-xs">Shows</TabsTrigger>
                  <TabsTrigger value="ai" className="text-xs">AI</TabsTrigger>
                </TabsList>

                {/* Live Chat Tab */}
                <TabsContent value="chat" className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3 max-h-64 overflow-y-auto space-y-2 border border-gray-200">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="text-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-gray-700">{msg.user}</span>
                          <div className="flex items-center text-xs text-gray-500">
                            <Coins className="h-3 w-3 mr-1" />
                            {msg.points}
                          </div>
                        </div>
                        <p className="text-gray-800 text-xs">{msg.message}</p>
                        <span className="text-xs text-gray-500">{msg.timestamp}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Share your thoughts..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                      className="bg-white border-gray-300 text-black text-sm"
                    />
                    <Button 
                      size="sm" 
                      onClick={sendChatMessage}
                      className="bg-black hover:bg-gray-800 text-white"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {/* Quick Reactions */}
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-gray-600 hover:bg-red-50">
                      ❤️ Love
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-gray-600 hover:bg-yellow-50">
                      🔥 Fire
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-gray-600 hover:bg-blue-50">
                      👏 Clap
                    </Button>
                  </div>
                </TabsContent>

                {/* Shoppable Outfits Tab */}
                <TabsContent value="shop" className="space-y-3">
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((outfit) => (
                      <div key={outfit} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center space-x-3">
                          <img
                            src="/api/placeholder/60/80"
                            alt={`Look ${outfit}`}
                            className="w-12 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-black">Look {outfit}</h4>
                            <p className="text-xs text-gray-600">From runway minute {outfit * 3}:30</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-black font-bold text-sm">$2,890</span>
                              <div className="flex space-x-1">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="p-1 text-gray-600 hover:bg-gray-200"
                                  onClick={() => toggleFavoriteOutfit(`outfit-${outfit}`)}
                                >
                                  <Heart className="h-3 w-3" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="p-1 text-gray-600 hover:bg-gray-200"
                                >
                                  <ShoppingBag className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Shop Full Collection
                  </Button>
                </TabsContent>

                {/* Show Schedule Tab */}
                <TabsContent value="schedule" className="space-y-3">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-purple-300 mb-2">🔴 Live Now</h4>
                    {liveShows.length > 0 ? (
                      liveShows.map((show) => (
                        <div key={show.id} className="p-3 bg-red-900/30 rounded-lg border border-red-700/50">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-sm text-white">{show.designer}</h5>
                            <Badge className="bg-red-600 text-white text-xs animate-pulse">LIVE</Badge>
                          </div>
                          <p className="text-xs text-red-300 mb-1">{show.location}</p>
                          <div className="flex items-center text-xs text-red-400">
                            <Eye className="h-3 w-3 mr-1" />
                            {show.viewers > 1000 ? `${Math.floor(show.viewers/1000)}K` : show.viewers} watching
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400 text-center py-4">No live shows currently</p>
                    )}

                    <h4 className="text-sm font-semibold text-blue-300 mb-2 mt-4">📅 Coming Up</h4>
                    {upcomingShows.slice(0, 2).map((show) => (
                      <div key={show.id} className="p-3 bg-blue-900/30 rounded-lg border border-blue-700/50">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-sm text-white">{show.designer}</h5>
                          <Badge className="bg-blue-600 text-white text-xs">UPCOMING</Badge>
                        </div>
                        <p className="text-xs text-blue-300 mb-1">{show.location}</p>
                        <div className="flex items-center text-xs text-blue-400">
                          <Clock className="h-3 w-3 mr-1" />
                          {show.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* AI Insights Tab */}
                <TabsContent value="ai" className="space-y-3">
                  <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-lg p-4 border border-purple-500/30">
                    <div className="flex items-center mb-3">
                      <Zap className="h-5 w-5 mr-2 text-yellow-400" />
                      <h4 className="font-semibold text-white">AI Fashion Insights</h4>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="text-purple-300 font-medium mb-1">🎨 Color Trends</h5>
                        <p className="text-gray-300 text-xs">Emerald green and gold dominate this collection, suggesting luxury with sustainable undertones.</p>
                      </div>
                      
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="text-blue-300 font-medium mb-1">📏 Silhouette Analysis</h5>
                        <p className="text-gray-300 text-xs">Oversized shoulders and cinched waists create powerful, confident silhouettes.</p>
                      </div>
                      
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="text-green-300 font-medium mb-1">♻️ Sustainability Score</h5>
                        <div className="flex items-center">
                          <Progress value={85} className="flex-1 h-2 bg-gray-700" />
                          <span className="text-green-400 ml-2 text-xs font-bold">85%</span>
                        </div>
                      </div>
                      
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="text-pink-300 font-medium mb-1">💰 Investment Potential</h5>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 text-xs">High</span>
                          <div className="flex">
                            {[1,2,3,4,5].map(i => (
                              <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full mt-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Get Personal Style Insights
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Fashion Week Experiences */}
        <div className="mt-8 space-y-6">
          {/* Virtual Front Row Experience */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-black">
                <Eye className="h-6 w-6 mr-3 text-gray-700" />
                Virtual Front Row Experiences
                <Badge className="ml-3 bg-black text-white">VIP EXCLUSIVE</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src="/api/placeholder/300/400"
                      alt="360° Runway View"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge className="bg-black text-white mb-2">360° VIEW</Badge>
                      <h4 className="font-bold">Immersive Runway</h4>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2 text-black">360° Runway Experience</h3>
                  <p className="text-sm text-gray-600 mb-3">Feel like you're sitting front row with 360° virtual reality views</p>
                  <Button className="bg-black hover:bg-gray-800 text-white">
                    <Eye className="h-4 w-4 mr-2" />
                    Experience VR
                  </Button>
                </div>
                
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src="/api/placeholder/300/400"
                      alt="Backstage Access"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge className="bg-black text-white mb-2">EXCLUSIVE</Badge>
                      <h4 className="font-bold">Backstage</h4>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2 text-black">Backstage Access</h3>
                  <p className="text-sm text-gray-600 mb-3">Go behind the scenes with exclusive backstage footage and interviews</p>
                  <Button className="bg-black hover:bg-gray-800 text-white">
                    <Camera className="h-4 w-4 mr-2" />
                    Go Backstage
                  </Button>
                </div>
                
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src="/api/placeholder/300/400"
                      alt="AI Style Guide"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge className="bg-black text-white mb-2">AI POWERED</Badge>
                      <h4 className="font-bold">Style AI</h4>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2 text-black">AI Style Insights</h3>
                  <p className="text-sm text-gray-600 mb-3">Get real-time AI analysis of trends, colors, and styling tips</p>
                  <Button className="bg-black hover:bg-gray-800 text-white">
                    <Zap className="h-4 w-4 mr-2" />
                    Get AI Insights
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Engagement Features */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-black">
                <span className="flex items-center">
                  <Flame className="h-6 w-6 mr-3 text-gray-700" />
                  Live Engagement & Rewards
                </span>
                <div className="flex items-center space-x-3">
                  <Badge className="bg-black text-white">EARN POINTS</Badge>
                  <div className="text-sm text-gray-600">Your Points: {userPoints}</div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
                  <MessageCircle className="h-8 w-8 mx-auto mb-2 text-gray-700" />
                  <h4 className="font-semibold text-black mb-1">Live Chat</h4>
                  <p className="text-xs text-gray-600 mb-3">Join the conversation with fashion enthusiasts worldwide</p>
                  <Button size="sm" className="bg-black hover:bg-gray-800 text-white w-full">
                    Join Chat
                  </Button>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
                  <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-gray-700" />
                  <h4 className="font-semibold text-black mb-1">Shop Live</h4>
                  <p className="text-xs text-gray-600 mb-3">Purchase runway looks instantly as models walk</p>
                  <Button size="sm" className="bg-black hover:bg-gray-800 text-white w-full">
                    Shop Now
                  </Button>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
                  <Trophy className="h-8 w-8 mx-auto mb-2 text-gray-700" />
                  <h4 className="font-semibold text-black mb-1">Style Quiz</h4>
                  <p className="text-xs text-gray-600 mb-3">Test your fashion knowledge and earn rewards</p>
                  <Button size="sm" className="bg-black hover:bg-gray-800 text-white w-full">
                    Take Quiz
                  </Button>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200">
                  <Gift className="h-8 w-8 mx-auto mb-2 text-gray-700" />
                  <h4 className="font-semibold text-black mb-1">VIP Rewards</h4>
                  <p className="text-xs text-gray-600 mb-3">Unlock exclusive content and early access</p>
                  <Button size="sm" className="bg-black hover:bg-gray-800 text-white w-full">
                    View Rewards
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Stream Control Modal */}
        <Dialog open={liveStreamModalOpen} onOpenChange={setLiveStreamModalOpen}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <div className="w-4 h-4 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                Live Fashion Show Control Center
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Live Stream Preview */}
              <div className="relative bg-black rounded-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-32 h-32 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-red-500 animate-pulse">
                      <div className="text-4xl">🔴</div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">LIVE: {currentShow?.title}</h3>
                    <p className="text-gray-300 mb-4">Ultra HD Fashion Show Streaming</p>
                    <div className="text-sm text-gray-400">
                      Quality: {streamQuality} | Audio: {audioTrack} | Viewers: {currentShow?.viewers.toLocaleString()}
                    </div>
                  </div>
                </div>
                
                {/* Live Overlay Elements */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                  <div className="w-3 h-3 bg-white rounded-full mr-2 animate-ping"></div>
                  LIVE BROADCAST
                </div>
                
                <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm">
                  <Clock className="h-4 w-4 inline mr-1" />
                  {formatTime(currentPlayTime)} / {formatTime(totalDuration)}
                </div>
                
                <div className="absolute bottom-4 left-4 bg-black/80 text-white px-4 py-2 rounded-lg">
                  <div className="text-sm font-medium">{currentShow?.designer} - {currentShow?.season}</div>
                  <div className="text-xs text-gray-300">{currentShow?.location}</div>
                </div>
                
                <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Fullscreen className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Stream Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Video Quality */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Video Quality</Label>
                  <Select value={streamQuality} onValueChange={setStreamQuality}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4k">4K Ultra HD (3840x2160)</SelectItem>
                      <SelectItem value="1440p">1440p QHD (2560x1440)</SelectItem>
                      <SelectItem value="1080p">1080p Full HD (1920x1080)</SelectItem>
                      <SelectItem value="720p">720p HD (1280x720)</SelectItem>
                      <SelectItem value="480p">480p SD (854x480)</SelectItem>
                      <SelectItem value="auto">Auto (Adaptive)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Higher quality requires faster internet connection</p>
                </div>

                {/* Audio Track */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Audio Track</Label>
                  <Select value={audioTrack} onValueChange={setAudioTrack}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select audio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English Commentary</SelectItem>
                      <SelectItem value="french">French Commentary</SelectItem>
                      <SelectItem value="italian">Italian Commentary</SelectItem>
                      <SelectItem value="spanish">Spanish Commentary</SelectItem>
                      <SelectItem value="mandarin">Mandarin Commentary</SelectItem>
                      <SelectItem value="runway">Runway Audio Only</SelectItem>
                      <SelectItem value="music">Music Only</SelectItem>
                      <SelectItem value="silent">Silent Stream</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Professional fashion commentary available</p>
                </div>

                {/* Stream Mode */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Stream Mode</Label>
                  <Select defaultValue="live">
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="live">Live Broadcast</SelectItem>
                      <SelectItem value="replay">Instant Replay</SelectItem>
                      <SelectItem value="vr">VR Experience</SelectItem>
                      <SelectItem value="360">360° View</SelectItem>
                      <SelectItem value="backstage">Backstage Feed</SelectItem>
                      <SelectItem value="multi">Multi-Camera</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Choose your viewing experience</p>
                </div>

                {/* Device Optimization */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Device Mode</Label>
                  <Select defaultValue="desktop">
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Optimize for" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="desktop">Desktop/Laptop</SelectItem>
                      <SelectItem value="tablet">Tablet</SelectItem>
                      <SelectItem value="mobile">Mobile Phone</SelectItem>
                      <SelectItem value="tv">Smart TV</SelectItem>
                      <SelectItem value="vr">VR Headset</SelectItem>
                      <SelectItem value="auto">Auto Detect</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Optimizes streaming for your device</p>
                </div>
              </div>

              {/* Live Analytics Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Real-time Statistics */}
                <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Live Stream Analytics
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Current Viewers:</span>
                      <span className="font-bold text-black text-lg">{currentShow?.viewers.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Peak Viewers:</span>
                      <span className="font-bold text-black">147,892</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Countries:</span>
                      <span className="font-bold text-black">43</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Chat Messages:</span>
                      <span className="font-bold text-black">28,156</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Stream Quality:</span>
                      <span className="font-bold text-green-600">Excellent</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Uptime:</span>
                      <span className="font-bold text-black">23:47</span>
                    </div>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Technical Specifications
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Resolution:</span>
                      <span className="font-medium text-black">{streamQuality === "4k" ? "4K Ultra HD" : streamQuality}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bitrate:</span>
                      <span className="font-medium text-black">15 Mbps</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Frame Rate:</span>
                      <span className="font-medium text-black">60 FPS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Audio Quality:</span>
                      <span className="font-medium text-black">320 kbps</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Latency:</span>
                      <span className="font-medium text-black">2.3 seconds</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CDN Nodes:</span>
                      <span className="font-medium text-black">47 global</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Protocol:</span>
                      <span className="font-medium text-black">HLS/DASH</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Features */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Interactive Features</Label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Live Chat</div>
                      <div className="text-sm text-gray-600">Real-time viewer interaction and comments</div>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={chatEnabled} 
                      onChange={(e) => setChatEnabled(e.target.checked)}
                      className="h-4 w-4" 
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Push Notifications</div>
                      <div className="text-sm text-gray-600">Alerts for key moments and highlights</div>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={notificationsEnabled} 
                      onChange={(e) => setNotificationsEnabled(e.target.checked)}
                      className="h-4 w-4" 
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Shopping Integration</div>
                      <div className="text-sm text-gray-600">Click-to-purchase runway items instantly</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Social Sharing</div>
                      <div className="text-sm text-gray-600">Share moments to social media platforms</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">AI Style Analysis</div>
                      <div className="text-sm text-gray-600">Real-time fashion and trend insights</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Multi-Language Subtitles</div>
                      <div className="text-sm text-gray-600">Automatic subtitles in 12 languages</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Connection Quality */}
              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-bold text-black mb-4 flex items-center">
                  <Wifi className="h-5 w-5 mr-2" />
                  Connection & Performance Status
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">98%</div>
                    <div className="text-sm text-black">Stream Quality</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">45 ms</div>
                    <div className="text-sm text-black">Ping</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">67 Mbps</div>
                    <div className="text-sm text-black">Download</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">12 Mbps</div>
                    <div className="text-sm text-black">Upload</div>
                  </div>
                </div>
              </div>

              {/* Global Viewer Map */}
              <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                <h4 className="font-bold text-black mb-4 flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Global Audience Distribution
                </h4>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center text-sm">
                  <div>
                    <div className="font-bold text-purple-600">🇺🇸 23.4%</div>
                    <div className="text-black">United States</div>
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">🇬🇧 18.7%</div>
                    <div className="text-black">United Kingdom</div>
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">🇫🇷 15.2%</div>
                    <div className="text-black">France</div>
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">🇮🇹 12.8%</div>
                    <div className="text-black">Italy</div>
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">🇯🇵 11.3%</div>
                    <div className="text-black">Japan</div>
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">🌍 18.6%</div>
                    <div className="text-black">Other</div>
                  </div>
                </div>
              </div>

              {/* Stream Controls */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-red-600 text-white hover:bg-red-700"
                  onClick={optimizeLiveStream}
                >
                  <div className="w-4 h-4 bg-white rounded-full mr-2 animate-pulse"></div>
                  Optimize Live Stream ({streamQuality})
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setLiveStreamModalOpen(false)}
                >
                  Close
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Download className="h-4 w-4 mr-2" />
                  Download Stream
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Live Stream
                </Button>
              </div>

              {/* Live Stream Stats */}
              <div className="grid grid-cols-4 gap-4 text-center text-sm">
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">ULTRA HD</div>
                  <div className="text-gray-600">Stream Quality</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">GLOBAL</div>
                  <div className="text-gray-600">43 Countries</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">REAL-TIME</div>
                  <div className="text-gray-600">Live Broadcast</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">24/7</div>
                  <div className="text-gray-600">Always On</div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Close-up Camera Modal */}
        <Dialog open={closeUpModalOpen} onOpenChange={setCloseUpModalOpen}>
          <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Camera className="h-6 w-6 mr-3" />
                Close-up Camera Control - Advanced Detail Viewing
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Camera Preview Section */}
              <div className="relative bg-black rounded-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-gray-600">
                      <ZoomIn className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Close-up Camera Preview</h3>
                    <p className="text-gray-300">Ultra-detailed garment and accessory viewing</p>
                    <div className="mt-4 text-sm text-gray-400">
                      Current Zoom: {zoomLevel[0]}% | Focus: {focusMode} | Angle: {cameraAngle}
                    </div>
                  </div>
                </div>
                
                {/* Live Camera Indicator */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  LIVE DETAIL VIEW
                </div>
                
                {/* Zoom Level Display */}
                <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm flex items-center">
                  <ZoomIn className="h-4 w-4 mr-1" />
                  {zoomLevel[0]}% Zoom
                </div>
                
                {/* Current Model Info */}
                <div className="absolute bottom-4 left-4 bg-black/80 text-white px-4 py-2 rounded-lg">
                  <div className="text-sm font-medium">Look 12: Evening Gown</div>
                  <div className="text-xs text-gray-300">Model: Aria Blackwood | Designer: Chanel</div>
                </div>
                
                {/* Camera Controls Overlay */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Focus className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Aperture className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Image className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Camera Configuration Panel */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Zoom Control */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Zoom Level</Label>
                  <div className="space-y-3">
                    <Slider
                      value={zoomLevel}
                      onValueChange={setZoomLevel}
                      max={500}
                      min={50}
                      step={25}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>50%</span>
                      <span className="font-medium">{zoomLevel[0]}%</span>
                      <span>500%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setZoomLevel([Math.max(50, zoomLevel[0] - 50)])}
                    >
                      <ZoomOut className="h-4 w-4 mr-1" />
                      Out
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setZoomLevel([Math.min(500, zoomLevel[0] + 50)])}
                    >
                      <ZoomIn className="h-4 w-4 mr-1" />
                      In
                    </Button>
                  </div>
                </div>

                {/* Focus Mode */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Focus Mode</Label>
                  <Select value={focusMode} onValueChange={setFocusMode}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select focus mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto Focus</SelectItem>
                      <SelectItem value="manual">Manual Focus</SelectItem>
                      <SelectItem value="macro">Macro (Extreme Detail)</SelectItem>
                      <SelectItem value="portrait">Portrait Mode</SelectItem>
                      <SelectItem value="fabric">Fabric Detail</SelectItem>
                      <SelectItem value="jewelry">Jewelry/Accessories</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Optimizes focus for different fashion elements</p>
                </div>

                {/* Camera Angle */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Camera Angle</Label>
                  <Select value={cameraAngle} onValueChange={setCameraAngle}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select angle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="front">Front View</SelectItem>
                      <SelectItem value="side">Side Profile</SelectItem>
                      <SelectItem value="back">Back Detail</SelectItem>
                      <SelectItem value="overhead">Overhead View</SelectItem>
                      <SelectItem value="low">Low Angle</SelectItem>
                      <SelectItem value="360">360° Rotation</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Choose optimal viewing angle for garment details</p>
                </div>

                {/* Detail Tracker */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Detail Tracker</Label>
                  <Select value={detailTracker} onValueChange={setDetailTracker}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Track details" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="garment">Garment Construction</SelectItem>
                      <SelectItem value="fabric">Fabric Texture</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                      <SelectItem value="shoes">Footwear</SelectItem>
                      <SelectItem value="jewelry">Jewelry Details</SelectItem>
                      <SelectItem value="makeup">Makeup/Hair</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">AI-powered detail tracking and analysis</p>
                </div>
              </div>

              {/* Advanced Camera Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Technical Specifications */}
                <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Technical Specifications
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Resolution:</span>
                      <span className="font-medium text-black">8K Ultra HD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Frame Rate:</span>
                      <span className="font-medium text-black">60 FPS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Dynamic Range:</span>
                      <span className="font-medium text-black">HDR10+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Color Accuracy:</span>
                      <span className="font-medium text-black">99% DCI-P3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Stabilization:</span>
                      <span className="font-medium text-black">AI Gyroscopic</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Low Light:</span>
                      <span className="font-medium text-black">Enhanced</span>
                    </div>
                  </div>
                </div>

                {/* AI Enhancement Features */}
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2" />
                    AI Enhancement Features
                  </h4>
                  <ul className="text-sm text-black space-y-2">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Real-time fabric analysis and texture mapping
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Automatic color correction and enhancement
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Smart object tracking and following
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Depth-of-field adjustment for focus
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Motion blur reduction technology
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Instant detail annotation and labeling
                    </li>
                  </ul>
                </div>
              </div>

              {/* Live Detail Analytics */}
              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-bold text-black mb-4 flex items-center">
                  <Layers className="h-5 w-5 mr-2" />
                  Live Detail Analytics
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">47</div>
                    <div className="text-sm text-black">Details Captured</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">12</div>
                    <div className="text-sm text-black">Fabric Samples</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">8</div>
                    <div className="text-sm text-black">Accessories</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">3</div>
                    <div className="text-sm text-black">Color Palettes</div>
                  </div>
                </div>
              </div>

              {/* Viewing Options */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Advanced Viewing Options</Label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">AI Color Analysis</div>
                      <div className="text-sm text-gray-600">Real-time color matching and palette extraction</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Fabric Texture Detection</div>
                      <div className="text-sm text-gray-600">Identify fabric types and weave patterns</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Construction Analysis</div>
                      <div className="text-sm text-gray-600">Analyze seams, cuts, and garment construction</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Auto-Follow Model</div>
                      <div className="text-sm text-gray-600">Camera automatically follows model movement</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Price Point Detection</div>
                      <div className="text-sm text-gray-600">AI estimates value based on materials and craftsmanship</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Shopping Links Overlay</div>
                      <div className="text-sm text-gray-600">Display purchase options for identified items</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Device Compatibility */}
              <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-bold text-black mb-3">Device Compatibility & Performance</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-3">
                    <Monitor className="h-8 w-8 text-gray-600" />
                    <div>
                      <div className="font-medium text-black">Desktop/Laptop</div>
                      <div className="text-gray-600">Full features, 8K streaming</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Tablet className="h-8 w-8 text-gray-600" />
                    <div>
                      <div className="font-medium text-black">Tablet</div>
                      <div className="text-gray-600">Most features, 4K streaming</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Smartphone className="h-8 w-8 text-gray-600" />
                    <div>
                      <div className="font-medium text-black">Mobile</div>
                      <div className="text-gray-600">Core features, 1080p streaming</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-green-600 text-white hover:bg-green-700"
                  onClick={activateCloseUpMode}
                >
                  <ZoomIn className="h-4 w-4 mr-2" />
                  Activate Close-up Mode ({zoomLevel[0]}%)
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setCloseUpModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Settings className="h-4 w-4 mr-2" />
                  Advanced Settings
                </Button>
              </div>

              {/* Camera Stats */}
              <div className="grid grid-cols-4 gap-4 text-center text-sm">
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">ULTRA HD</div>
                  <div className="text-gray-600">8K Resolution</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">AI POWERED</div>
                  <div className="text-gray-600">Smart Tracking</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">REAL-TIME</div>
                  <div className="text-gray-600">Live Analysis</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">500% MAX</div>
                  <div className="text-gray-600">Zoom Level</div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Save Show Modal */}
        <Dialog open={saveShowModalOpen} onOpenChange={setSaveShowModalOpen}>
          <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Heart className="h-6 w-6 mr-3" />
                Save Fashion Show to Collection
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Show Preview */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center space-x-4">
                  <img
                    src="/api/placeholder/120/160"
                    alt={currentShow?.title}
                    className="w-24 h-32 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-2">{currentShow?.title}</h3>
                    <p className="text-gray-600 mb-1">{currentShow?.designer} - {currentShow?.season}</p>
                    <p className="text-gray-600 mb-1">{currentShow?.location}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {currentShow?.duration} | {currentShow?.viewers.toLocaleString()} viewers
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-yellow-600 mb-2">
                      <Star className="h-5 w-5 mr-1 fill-current" />
                      <span className="font-bold">{currentShow?.rating}/5.0</span>
                    </div>
                    <Badge className="bg-red-600 text-white">LIVE</Badge>
                  </div>
                </div>
              </div>

              {/* Collection Selection */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Choose Collection</Label>
                <Select value={selectedCollection} onValueChange={setSelectedCollection}>
                  <SelectTrigger className="border-black">
                    <SelectValue placeholder="Select collection" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="favorites">⭐ Favorites</SelectItem>
                    <SelectItem value="runway">🚶‍♀️ Runway Shows</SelectItem>
                    <SelectItem value="luxury">💎 Luxury Collections</SelectItem>
                    <SelectItem value="backstage">🎭 Backstage Access</SelectItem>
                    <SelectItem value="inspiration">💡 Style Inspiration</SelectItem>
                    <SelectItem value="watchlater">⏰ Watch Later</SelectItem>
                    <SelectItem value="shoppable">🛍️ Shoppable Looks</SelectItem>
                    <SelectItem value="trending">🔥 Trending Now</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Collection Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-white rounded-lg border border-gray-200 text-center">
                  <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                  <div className="font-bold text-black text-lg">47</div>
                  <div className="text-sm text-gray-600">Favorites</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200 text-center">
                  <Eye className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                  <div className="font-bold text-black text-lg">23</div>
                  <div className="text-sm text-gray-600">Runway Shows</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200 text-center">
                  <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-green-600" />
                  <div className="font-bold text-black text-lg">156</div>
                  <div className="text-sm text-gray-600">Shoppable Items</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200 text-center">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                  <div className="font-bold text-black text-lg">12h</div>
                  <div className="text-sm text-gray-600">Total Watch Time</div>
                </div>
              </div>

              {/* Save Options */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Save Options</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Save Full Show</div>
                      <div className="text-sm text-gray-600">Complete runway show with audio</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Save Highlights Only</div>
                      <div className="text-sm text-gray-600">Key moments and standout looks</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Include Shopping Links</div>
                      <div className="text-sm text-gray-600">Save purchase options for runway items</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Notification Alerts</div>
                      <div className="text-sm text-gray-600">Get notified of similar shows</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-red-600 text-white hover:bg-red-700"
                  onClick={saveToCollection}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Save to {selectedCollection.charAt(0).toUpperCase() + selectedCollection.slice(1)}
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setSaveShowModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Folder className="h-4 w-4 mr-2" />
                  Create New Collection
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Share Show Modal */}
        <Dialog open={shareModalOpen} onOpenChange={setShareModalOpen}>
          <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Share2 className="h-6 w-6 mr-3" />
                Share Fashion Show Experience
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Show Preview */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center space-x-4">
                  <img
                    src="/api/placeholder/120/160"
                    alt={currentShow?.title}
                    className="w-24 h-32 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-2">{currentShow?.title}</h3>
                    <p className="text-gray-600 mb-1">{currentShow?.designer} - {currentShow?.season}</p>
                    <div className="text-sm text-gray-500">
                      Now streaming live with {currentShow?.viewers.toLocaleString()} viewers
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Platforms */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Share to Social Media</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("Instagram")}
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">IG</span>
                    </div>
                    <span className="text-black text-sm">Instagram</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("TikTok")}
                  >
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">TT</span>
                    </div>
                    <span className="text-black text-sm">TikTok</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("Twitter")}
                  >
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">X</span>
                    </div>
                    <span className="text-black text-sm">Twitter/X</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("Facebook")}
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">FB</span>
                    </div>
                    <span className="text-black text-sm">Facebook</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("LinkedIn")}
                  >
                    <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">LI</span>
                    </div>
                    <span className="text-black text-sm">LinkedIn</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("Pinterest")}
                  >
                    <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">P</span>
                    </div>
                    <span className="text-black text-sm">Pinterest</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("YouTube")}
                  >
                    <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">YT</span>
                    </div>
                    <span className="text-black text-sm">YouTube</span>
                  </Button>

                  <Button 
                    variant="outline" 
                    className="h-20 flex-col space-y-2 border-gray-300 hover:bg-blue-50"
                    onClick={() => shareToSocial("WhatsApp")}
                  >
                    <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">WA</span>
                    </div>
                    <span className="text-black text-sm">WhatsApp</span>
                  </Button>
                </div>
              </div>

              {/* Share Link */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Direct Share Link</Label>
                <div className="flex space-x-2">
                  <Input 
                    value={`https://fashionsense.com/live/${currentShow?.id}`}
                    readOnly
                    className="flex-1 bg-gray-50 border-gray-300 text-black"
                  />
                  <Button 
                    variant="outline" 
                    className="border-gray-300 text-black"
                    onClick={() => {
                      navigator.clipboard.writeText(`https://fashionsense.com/live/${currentShow?.id}`);
                      toast({
                        title: "Link Copied!",
                        description: "Share link has been copied to clipboard",
                      });
                    }}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                </div>
              </div>

              {/* QR Code Sharing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label className="text-black font-bold text-lg">QR Code Sharing</Label>
                  <div className="bg-white p-6 rounded-lg border border-gray-200 text-center">
                    <div className="w-32 h-32 bg-gray-200 mx-auto mb-4 rounded-lg flex items-center justify-center">
                      <span className="text-gray-600 text-sm">QR Code</span>
                    </div>
                    <p className="text-sm text-gray-600">Scan to watch live show</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-black font-bold text-lg">Share Statistics</Label>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                      <span className="text-gray-600">Total Shares:</span>
                      <span className="font-bold text-black">2,847</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                      <span className="text-gray-600">Your Shares:</span>
                      <span className="font-bold text-black">12</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                      <span className="text-gray-600">Engagement Rate:</span>
                      <span className="font-bold text-green-600">94.2%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Share Options */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Share Options</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Include Timestamp</div>
                      <div className="text-sm text-gray-600">Share current moment in the show</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Add Personal Note</div>
                      <div className="text-sm text-gray-600">Include your comment with the share</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Shopping Integration</div>
                      <div className="text-sm text-gray-600">Include purchase links for runway items</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Auto-Generate Caption</div>
                      <div className="text-sm text-gray-600">AI creates engaging caption text</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-blue-600 text-white hover:bg-blue-700"
                  onClick={() => shareToSocial("Multiple Platforms")}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share to Selected Platforms
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setShareModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Settings className="h-4 w-4 mr-2" />
                  Advanced Options
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Download Show Modal */}
        <Dialog open={downloadModalOpen} onOpenChange={setDownloadModalOpen}>
          <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Download className="h-6 w-6 mr-3" />
                Download Fashion Show Content
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Show Preview */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center space-x-4">
                  <img
                    src="/api/placeholder/120/160"
                    alt={currentShow?.title}
                    className="w-24 h-32 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-2">{currentShow?.title}</h3>
                    <p className="text-gray-600 mb-1">{currentShow?.designer} - {currentShow?.season}</p>
                    <div className="text-sm text-gray-500">
                      Duration: {currentShow?.duration} | Size: ~2.4 GB (4K)
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-600 text-white mb-2">DOWNLOADABLE</Badge>
                    <div className="text-sm text-gray-600">Premium Content</div>
                  </div>
                </div>
              </div>

              {/* Download Format Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label className="text-black font-bold text-lg">Video Format</Label>
                  <Select value={downloadFormat} onValueChange={setDownloadFormat}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mp4">MP4 (Universal)</SelectItem>
                      <SelectItem value="mov">MOV (Apple/Pro)</SelectItem>
                      <SelectItem value="avi">AVI (Windows)</SelectItem>
                      <SelectItem value="mkv">MKV (High Quality)</SelectItem>
                      <SelectItem value="webm">WebM (Web Optimized)</SelectItem>
                      <SelectItem value="m4v">M4V (iTunes Compatible)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="text-black font-bold text-lg">Video Quality</Label>
                  <Select value={downloadQuality} onValueChange={setDownloadQuality}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4k">4K Ultra HD (3840x2160) - 2.4 GB</SelectItem>
                      <SelectItem value="1440p">1440p QHD (2560x1440) - 1.6 GB</SelectItem>
                      <SelectItem value="1080p">1080p Full HD (1920x1080) - 1.2 GB</SelectItem>
                      <SelectItem value="720p">720p HD (1280x720) - 800 MB</SelectItem>
                      <SelectItem value="480p">480p SD (854x480) - 500 MB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Download Content Options */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Content to Download</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Complete Runway Show</div>
                      <div className="text-sm text-gray-600">Full show from start to finish</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Backstage Footage</div>
                      <div className="text-sm text-gray-600">Behind-the-scenes exclusive content</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Designer Interviews</div>
                      <div className="text-sm text-gray-600">Pre and post-show conversations</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Look Book Gallery</div>
                      <div className="text-sm text-gray-600">High-resolution outfit photos</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Audio Commentary</div>
                      <div className="text-sm text-gray-600">Fashion expert analysis track</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Subtitles & Captions</div>
                      <div className="text-sm text-gray-600">Multi-language subtitle files</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Download Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Info className="h-5 w-5 mr-2" />
                    Download Information
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estimated Size:</span>
                      <span className="font-medium text-black">2.4 GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Download Time:</span>
                      <span className="font-medium text-black">3-8 minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Format:</span>
                      <span className="font-medium text-black">{downloadFormat.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Quality:</span>
                      <span className="font-medium text-black">{downloadQuality}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">License:</span>
                      <span className="font-medium text-black">Personal Use</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Premium Benefits
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-green-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Unlimited downloads
                    </div>
                    <div className="flex items-center text-green-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      4K Ultra HD quality
                    </div>
                    <div className="flex items-center text-green-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Offline viewing
                    </div>
                    <div className="flex items-center text-green-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Commercial license available
                    </div>
                    <div className="flex items-center text-green-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Priority download servers
                    </div>
                  </div>
                </div>
              </div>

              {/* Device Compatibility */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Device Compatibility</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <Monitor className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <div className="font-medium text-black text-sm">Desktop</div>
                    <div className="text-xs text-green-600">✓ Compatible</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <Tablet className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <div className="font-medium text-black text-sm">Tablet</div>
                    <div className="text-xs text-green-600">✓ Compatible</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <Smartphone className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <div className="font-medium text-black text-sm">Mobile</div>
                    <div className="text-xs text-green-600">✓ Compatible</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <Tv className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <div className="font-medium text-black text-sm">Smart TV</div>
                    <div className="text-xs text-green-600">✓ Compatible</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-green-600 text-white hover:bg-green-700"
                  onClick={startDownload}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Start Download ({downloadQuality} {downloadFormat.toUpperCase()})
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setDownloadModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Settings className="h-4 w-4 mr-2" />
                  Advanced Settings
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Shop Look Modal */}
        <Dialog open={shopLookModalOpen} onOpenChange={setShopLookModalOpen}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <ShoppingBag className="h-6 w-6 mr-3" />
                Shop the Runway Look - Live Fashion Commerce
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Current Look Preview */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <img
                      src="/api/placeholder/300/400"
                      alt="Current Look"
                      className="w-full h-64 object-cover rounded-lg mx-auto mb-4"
                    />
                    <div className="text-sm text-gray-600">Current Model: Look 12</div>
                  </div>
                  <div className="md:col-span-2">
                    <h3 className="text-xl font-bold text-black mb-4">Evening Couture Collection</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm font-medium text-gray-700">Designer</div>
                        <div className="text-black font-bold">{currentShow?.designer}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">Season</div>
                        <div className="text-black font-bold">{currentShow?.season}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">Collection</div>
                        <div className="text-black font-bold">Haute Couture</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">Availability</div>
                        <div className="text-green-600 font-bold">In Stock</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 mb-4">
                      <Badge className="bg-red-600 text-white">LIVE RUNWAY</Badge>
                      <Badge className="bg-green-600 text-white">SHOPPABLE</Badge>
                      <Badge className="bg-blue-600 text-white">LIMITED EDITION</Badge>
                    </div>
                    <p className="text-gray-600 text-sm">
                      This stunning evening gown features hand-beaded embellishments, silk chiffon construction, 
                      and a dramatic train. Available for immediate purchase in limited quantities.
                    </p>
                  </div>
                </div>
              </div>

              {/* Shoppable Items Grid */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Runway Items Available for Purchase</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: "Evening Gown", price: "$8,500", brand: "Chanel", status: "Available" },
                    { name: "Diamond Necklace", price: "$15,000", brand: "Cartier", status: "Limited" },
                    { name: "Silk Clutch", price: "$1,200", brand: "Hermès", status: "Available" },
                    { name: "Designer Heels", price: "$950", brand: "Louboutin", status: "Pre-Order" },
                    { name: "Pearl Earrings", price: "$2,800", brand: "Mikimoto", status: "Available" },
                    { name: "Luxury Watch", price: "$12,000", brand: "Rolex", status: "Waitlist" }
                  ].map((item, index) => (
                    <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                      <img
                        src="/api/placeholder/200/250"
                        alt={item.name}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-4">
                        <h4 className="font-semibold text-black mb-1">{item.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">{item.brand}</p>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-lg font-bold text-black">{item.price}</span>
                          <Badge 
                            className={
                              item.status === "Available" ? "bg-green-600 text-white" :
                              item.status === "Limited" ? "bg-orange-600 text-white" :
                              item.status === "Pre-Order" ? "bg-blue-600 text-white" :
                              "bg-gray-600 text-white"
                            }
                          >
                            {item.status}
                          </Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            className="flex-1 bg-black text-white hover:bg-gray-800"
                            onClick={() => addToCart(item.name)}
                          >
                            Add to Cart
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-gray-300 text-black"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete Look Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Package className="h-5 w-5 mr-2" />
                    Complete Look Bundle
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">6 Items Included:</span>
                      <span className="font-bold text-black">$28,450</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Bundle Discount:</span>
                      <span className="font-bold text-green-600">-$2,500 (8.8%)</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-700">Bundle Total:</span>
                        <span className="font-bold text-black text-lg">$25,950</span>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Buy Complete Look
                    </Button>
                  </div>
                </div>

                <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Styling Services
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center text-purple-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Personal stylist consultation
                    </div>
                    <div className="flex items-center text-purple-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Size and fit recommendations
                    </div>
                    <div className="flex items-center text-purple-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Alternative item suggestions
                    </div>
                    <div className="flex items-center text-purple-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Wardrobe coordination tips
                    </div>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700 mt-3">
                      <Users className="h-4 w-4 mr-2" />
                      Book Styling Session
                    </Button>
                  </div>
                </div>
              </div>

              {/* Shopping Features */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Shopping Features</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Virtual Try-On</div>
                      <div className="text-sm text-gray-600">AR preview of items on your body</div>
                    </div>
                    <Button size="sm" variant="outline" className="border-gray-300 text-black">
                      Try Now
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Size Consultation</div>
                      <div className="text-sm text-gray-600">Expert fitting and size advice</div>
                    </div>
                    <Button size="sm" variant="outline" className="border-gray-300 text-black">
                      Get Help
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Express Shipping</div>
                      <div className="text-sm text-gray-600">Next-day delivery available</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Price Alerts</div>
                      <div className="text-sm text-gray-600">Notify when prices drop</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Payment & Shipping Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
                  <CreditCard className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-medium text-black text-sm">Secure Payment</div>
                  <div className="text-xs text-gray-600">256-bit SSL encryption</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
                  <Truck className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-medium text-black text-sm">Fast Shipping</div>
                  <div className="text-xs text-gray-600">24-48 hour delivery</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
                  <Shield className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-medium text-black text-sm">Authenticity</div>
                  <div className="text-xs text-gray-600">100% guaranteed authentic</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    toast({
                      title: "Shopping Cart Updated!",
                      description: "Continue shopping or proceed to checkout",
                    });
                    setShopLookModalOpen(false);
                  }}
                >
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Continue Shopping Live Show
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setShopLookModalOpen(false)}
                >
                  Close
                </Button>
                <Button className="bg-green-600 text-white hover:bg-green-700">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Checkout Now
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}