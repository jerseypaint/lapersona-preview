import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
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
  Diamond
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

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Premium Header with Live Stats */}
      <div className="bg-gradient-to-r from-purple-900 via-black to-purple-900 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent mb-2">
                🌟 LAPERSONA Live Fashion Shows
              </h1>
              <p className="text-xl text-purple-200">
                Immersive fashion experiences with AI insights, virtual front row access, and real-time shopping
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-4 mb-2">
                <Badge className="bg-red-600 text-white px-4 py-2 text-lg animate-pulse">
                  <div className="w-3 h-3 bg-white rounded-full mr-2 animate-ping"></div>
                  LIVE NOW
                </Badge>
                <div className="text-purple-200">
                  <Coins className="h-5 w-5 inline mr-2" />
                  {userPoints} Points
                </div>
              </div>
              <div className="text-sm text-purple-300">
                🌍 {currentShow?.viewers.toLocaleString()} viewers worldwide
              </div>
            </div>
          </div>
          
          {/* Live Global Stats Bar */}
          <div className="grid grid-cols-4 gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-purple-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{fashionShows.filter(s => s.status === 'live').length}</div>
              <div className="text-sm text-purple-200">Shows Live</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">298K</div>
              <div className="text-sm text-purple-200">Active Viewers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">15</div>
              <div className="text-sm text-purple-200">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">47</div>
              <div className="text-sm text-purple-200">Designers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Enhanced Show List */}
          <Card className="lg:col-span-1 bg-gray-900 border-purple-500/30">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-white">
                <span className="flex items-center">
                  <Sparkles className="h-5 w-5 mr-2 text-purple-400" />
                  Fashion Shows
                </span>
                <Button variant="ghost" size="sm" className="text-purple-400 hover:bg-purple-500/20">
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
                      ? 'border-purple-500 bg-purple-900/30 shadow-lg shadow-purple-500/25' 
                      : 'border-gray-700 hover:border-purple-500/50 bg-gray-800/50'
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
                      <h4 className="font-bold text-white text-sm">{show.designer}</h4>
                      <div className="flex items-center text-yellow-400">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        <span className="text-xs">{show.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-purple-300 mb-2">{show.category}</p>
                    
                    {/* Enhanced Features Icons */}
                    <div className="flex items-center space-x-2 mb-2">
                      {show.vrExperience && (
                        <Badge variant="outline" className="text-xs border-purple-400 text-purple-300">
                          <Eye className="h-3 w-3 mr-1" />
                          VR
                        </Badge>
                      )}
                      {show.aiInsights && (
                        <Badge variant="outline" className="text-xs border-blue-400 text-blue-300">
                          <Zap className="h-3 w-3 mr-1" />
                          AI
                        </Badge>
                      )}
                      {show.backstageAccess && (
                        <Badge variant="outline" className="text-xs border-green-400 text-green-300">
                          <Camera className="h-3 w-3 mr-1" />
                          Backstage
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-400">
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
                        <span key={index} className="text-xs bg-purple-800/50 text-purple-200 px-2 py-1 rounded-full">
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
          <Card className="lg:col-span-2 bg-gray-900 border-purple-500/30 overflow-hidden">
            <CardContent className="p-0">
              {/* Immersive Video Player */}
              <div className="relative bg-black overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-purple-900 via-black to-blue-900 flex items-center justify-center relative">
                  <div className="text-center text-white z-10">
                    <div 
                      className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer transition-all duration-300 ${
                        isPlaying ? 'bg-purple-600/40 animate-pulse' : 'bg-white/20 hover:bg-purple-600/60'
                      }`}
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-12 w-12 ml-1" /> : <Play className="h-12 w-12 ml-1" />}
                    </div>
                    <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                      {currentShow?.designer}
                    </h3>
                    <p className="text-purple-200 mb-4">{currentShow?.title}</p>
                    
                    {/* Progress Bar */}
                    <div className="w-64 mx-auto">
                      <Progress 
                        value={(currentPlayTime / totalDuration) * 100} 
                        className="h-2 bg-white/20"
                      />
                      <div className="flex justify-between text-xs text-purple-300 mt-1">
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
                    <Badge className="bg-gradient-to-r from-red-600 to-red-500 text-white animate-pulse px-4 py-2 text-sm">
                      <div className="w-3 h-3 bg-white rounded-full mr-2 animate-ping"></div>
                      🔴 LIVE
                    </Badge>
                  </div>
                )}
                
                {/* Virtual Front Row Button */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-purple-600/80 text-white hover:bg-purple-700/90 backdrop-blur-sm"
                    onClick={() => setShowVirtualFrontRow(!showVirtualFrontRow)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Virtual Front Row {showVirtualFrontRow && "✓"}
                  </Button>
                </div>

                {/* Enhanced Viewer Stats */}
                <div className="absolute top-4 right-4 flex items-center space-x-3">
                  <div className="bg-black/80 text-white text-sm px-3 py-2 rounded-full backdrop-blur-sm flex items-center">
                    <Users className="h-4 w-4 mr-2 text-purple-400" />
                    <span className="font-bold">{currentShow?.viewers.toLocaleString()}</span>
                    <span className="text-purple-300 ml-1">watching</span>
                  </div>
                  <div className="bg-black/80 text-white text-sm px-3 py-2 rounded-full backdrop-blur-sm flex items-center">
                    <Globe className="h-4 w-4 mr-2 text-blue-400" />
                    <span className="font-bold">15</span>
                    <span className="text-blue-300 ml-1">countries</span>
                  </div>
                </div>

                {/* Camera Selection Panel */}
                <div className="absolute bottom-20 left-4 flex flex-col space-y-2">
                  {virtualCameras.map((camera) => (
                    <Button
                      key={camera.id}
                      variant="ghost"
                      size="sm"
                      className={`text-xs px-3 py-1 backdrop-blur-sm ${
                        selectedCamera === camera.id 
                          ? 'bg-purple-600 text-white' 
                          : 'bg-black/60 text-white hover:bg-purple-600/70'
                      }`}
                      onClick={() => setSelectedCamera(camera.id)}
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
                    className={`backdrop-blur-sm ${volume[0] > 0 ? 'bg-purple-600/80 text-white' : 'bg-black/60 text-white'} hover:bg-purple-700/90`}
                    onClick={() => setVolume(volume[0] > 0 ? [0] : [80])}
                  >
                    {volume[0] > 0 ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-black/60 text-white hover:bg-purple-600/80 backdrop-blur-sm"
                    onClick={() => setShowBehindScenes(!showBehindScenes)}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-black/60 text-white hover:bg-purple-600/80 backdrop-blur-sm"
                    onClick={() => setShowAIInsights(!showAIInsights)}
                  >
                    <Zap className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="bg-black/60 text-white hover:bg-purple-600/80 backdrop-blur-sm"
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
              <div className="p-6 bg-gray-900 text-white">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <h2 className="text-3xl font-bold mr-4 bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                        {currentShow?.title}
                      </h2>
                      <div className="flex items-center text-yellow-400">
                        <Star className="h-5 w-5 mr-1 fill-current" />
                        <span className="font-bold">{currentShow?.rating}</span>
                        <span className="text-sm text-gray-400 ml-1">/5.0</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 mb-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-purple-400" />
                        {currentShow?.location}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-blue-400" />
                        {currentShow?.date} at {currentShow?.time}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-green-400" />
                        {currentShow?.duration}
                      </div>
                      <div className="flex items-center">
                        <ShoppingBag className="h-4 w-4 mr-2 text-pink-400" />
                        {currentShow?.shoppableOutfits} shoppable items
                      </div>
                    </div>

                    {/* Languages Available */}
                    <div className="mb-4">
                      <span className="text-sm text-gray-400 mr-2">Available in:</span>
                      {currentShow?.languages.map((lang, index) => (
                        <Badge key={lang} variant="outline" className="mr-2 text-xs border-gray-600 text-gray-300">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <Button variant="outline" size="sm" className="border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Save Show
                    </Button>
                    <Button variant="outline" size="sm" className="border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-pink-500 text-pink-400 hover:bg-pink-600 hover:text-white"
                      onClick={() => setShowShoppableOutfits(!showShoppableOutfits)}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Shop Look
                    </Button>
                  </div>
                </div>

                {/* Enhanced Tags and Features */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-purple-600 text-white">{currentShow?.category}</Badge>
                    <Badge className="bg-blue-600 text-white">{currentShow?.season}</Badge>
                    <Badge className="bg-pink-600 text-white">{currentShow?.designer}</Badge>
                    <Badge className="bg-green-600 text-white">{currentShow?.exclusivity}</Badge>
                  </div>

                  {/* Show Highlights */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Show Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentShow?.highlights.map((highlight, index) => (
                        <span key={index} className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-gray-700">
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
          <Card className="lg:col-span-1 bg-gray-900 border-purple-500/30">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-white">
                <span className="flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2 text-purple-400" />
                  Live Experience
                </span>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-purple-400 hover:bg-purple-500/20"
                    onClick={() => setShowChat(!showChat)}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                  <div className="text-xs text-purple-300 bg-purple-800/50 px-2 py-1 rounded-full">
                    {userPoints} pts
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="chat" className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-gray-800">
                  <TabsTrigger value="chat" className="text-xs">Chat</TabsTrigger>
                  <TabsTrigger value="shop" className="text-xs">Shop</TabsTrigger>
                  <TabsTrigger value="schedule" className="text-xs">Shows</TabsTrigger>
                  <TabsTrigger value="ai" className="text-xs">AI</TabsTrigger>
                </TabsList>

                {/* Live Chat Tab */}
                <TabsContent value="chat" className="space-y-3">
                  <div className="bg-gray-800 rounded-lg p-3 max-h-64 overflow-y-auto space-y-2">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="text-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-purple-300">{msg.user}</span>
                          <div className="flex items-center text-xs text-gray-400">
                            <Coins className="h-3 w-3 mr-1" />
                            {msg.points}
                          </div>
                        </div>
                        <p className="text-gray-200 text-xs">{msg.message}</p>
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
                      className="bg-gray-800 border-gray-700 text-white text-sm"
                    />
                    <Button 
                      size="sm" 
                      onClick={sendChatMessage}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {/* Quick Reactions */}
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="text-xs border-gray-700 text-gray-300 hover:bg-red-600">
                      ❤️ Love
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-700 text-gray-300 hover:bg-yellow-600">
                      🔥 Fire
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-700 text-gray-300 hover:bg-blue-600">
                      👏 Clap
                    </Button>
                  </div>
                </TabsContent>

                {/* Shoppable Outfits Tab */}
                <TabsContent value="shop" className="space-y-3">
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((outfit) => (
                      <div key={outfit} className="bg-gray-800 rounded-lg p-3 border border-gray-700">
                        <div className="flex items-center space-x-3">
                          <img
                            src="/api/placeholder/60/80"
                            alt={`Look ${outfit}`}
                            className="w-12 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-white">Look {outfit}</h4>
                            <p className="text-xs text-gray-400">From runway minute {outfit * 3}:30</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-purple-400 font-bold text-sm">$2,890</span>
                              <div className="flex space-x-1">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="p-1 text-pink-400 hover:bg-pink-600/20"
                                  onClick={() => toggleFavoriteOutfit(`outfit-${outfit}`)}
                                >
                                  <Heart className="h-3 w-3" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="p-1 text-green-400 hover:bg-green-600/20"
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
                  
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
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
          <Card className="bg-gradient-to-r from-purple-900 via-black to-blue-900 border-purple-500/30">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <Eye className="h-6 w-6 mr-3 text-purple-400" />
                Virtual Front Row Experiences
                <Badge className="ml-3 bg-gold-500 text-black">VIP EXCLUSIVE</Badge>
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
                      <Badge className="bg-purple-600 text-white mb-2">360° VIEW</Badge>
                      <h4 className="font-bold">Immersive Runway</h4>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2 text-white">360° Runway Experience</h3>
                  <p className="text-sm text-purple-200 mb-3">Feel like you're sitting front row with 360° virtual reality views</p>
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white">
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
                      <Badge className="bg-green-600 text-white mb-2">EXCLUSIVE</Badge>
                      <h4 className="font-bold">Backstage</h4>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2 text-white">Backstage Access</h3>
                  <p className="text-sm text-blue-200 mb-3">Go behind the scenes with exclusive backstage footage and interviews</p>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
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
                      <Badge className="bg-yellow-600 text-black mb-2">AI POWERED</Badge>
                      <h4 className="font-bold">Style AI</h4>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2 text-white">AI Style Insights</h3>
                  <p className="text-sm text-pink-200 mb-3">Get real-time AI analysis of trends, colors, and styling tips</p>
                  <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                    <Zap className="h-4 w-4 mr-2" />
                    Get AI Insights
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Engagement Features */}
          <Card className="bg-gray-900 border-purple-500/30">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-white">
                <span className="flex items-center">
                  <Flame className="h-6 w-6 mr-3 text-orange-400" />
                  Live Engagement & Rewards
                </span>
                <div className="flex items-center space-x-3">
                  <Badge className="bg-orange-600 text-white">EARN POINTS</Badge>
                  <div className="text-sm text-purple-300">Your Points: {userPoints}</div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
                  <MessageCircle className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                  <h4 className="font-semibold text-white mb-1">Live Chat</h4>
                  <p className="text-xs text-gray-400 mb-3">Join the conversation with fashion enthusiasts worldwide</p>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                    Join Chat
                  </Button>
                </div>

                <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
                  <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-green-400" />
                  <h4 className="font-semibold text-white mb-1">Shop Live</h4>
                  <p className="text-xs text-gray-400 mb-3">Purchase runway looks instantly as models walk</p>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                    Shop Now
                  </Button>
                </div>

                <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
                  <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
                  <h4 className="font-semibold text-white mb-1">Style Quiz</h4>
                  <p className="text-xs text-gray-400 mb-3">Test your fashion knowledge and earn rewards</p>
                  <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 text-black w-full">
                    Take Quiz
                  </Button>
                </div>

                <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
                  <Gift className="h-8 w-8 mx-auto mb-2 text-pink-400" />
                  <h4 className="font-semibold text-white mb-1">VIP Rewards</h4>
                  <p className="text-xs text-gray-400 mb-3">Unlock exclusive content and early access</p>
                  <Button size="sm" className="bg-pink-600 hover:bg-pink-700 text-white w-full">
                    View Rewards
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}