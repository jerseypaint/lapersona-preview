import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, Calendar, MapPin, Users, Heart, Share2, Clock, Star, Video, Camera, Mic, Settings,
  Download, Bookmark, Filter, Maximize, Volume2, MessageCircle, Gift, Trophy, Zap, Eye,
  Palette, ShoppingBag, Send, ThumbsUp, VolumeX, Pause, SkipForward, SkipBack, Fullscreen,
  PictureInPicture2, Headphones, Radio, Sparkles, Target, Globe, Coins, Flame, Award,
  Crown, Diamond, ZoomIn, ZoomOut, Move, RotateCw, Focus, Aperture, Image, Layers,
  Monitor, Smartphone, Tablet, Info, X, Folder, Copy, CheckCircle, CreditCard, Truck,
  Shield, Package, Tv, Wifi, BarChart3, TrendingUp, ChevronRight, Grid3X3, List,
  BookOpen, Search, Bell, Lightbulb, Gamepad2, Scissors, Ruler, PenTool, MousePointer,
  Compass, Feather, Gem, Hexagon, Layers3, Megaphone, Microscope, Palette as PaletteIcon,
  Shuffle, Sliders, Sun, Moon, Umbrella, Wind, Zap as ZapIcon
} from "lucide-react";

export default function FashionAuthorityLive() {
  const [selectedShow, setSelectedShow] = useState("chanel-fw-2024");
  const [activeTab, setActiveTab] = useState("live-runway");
  const [viewMode, setViewMode] = useState("immersive");
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState([85]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [chatMessage, setChatMessage] = useState("");
  const [userPoints, setUserPoints] = useState(3750);
  const [selectedCamera, setSelectedCamera] = useState("main-runway");
  const [streamQuality, setStreamQuality] = useState("4K Ultra");
  const [currentPlayTime, setCurrentPlayTime] = useState(1847); // 30:47
  const [totalDuration, setTotalDuration] = useState(2700); // 45:00
  const [filterLocation, setFilterLocation] = useState("all");
  const [authorityLevel, setAuthorityLevel] = useState("Fashion Elite");
  const [premiumAccess, setPremiumAccess] = useState(true);
  const { toast } = useToast();

  // Enhanced chat with expert commentary
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: "Anna Wintour", role: "Editor-in-Chief", message: "The craftsmanship in this collection is absolutely extraordinary", timestamp: "30:45", points: 5000, verified: true, expert: true },
    { id: 2, user: "Suzy Menkes", role: "Fashion Critic", message: "Notice the revolutionary approach to sustainable luxury", timestamp: "30:46", points: 4200, verified: true, expert: true },
    { id: 3, user: "FashionInsider_Pro", role: "Industry Expert", message: "That hand-beaded sequin work took 300 hours to complete", timestamp: "30:47", points: 2100, verified: true, expert: false },
    { id: 4, user: "StyleMaven_VIP", role: "Fashion Authority", message: "The cultural references are incredible - pure genius", timestamp: "30:48", points: 1850, verified: true, expert: false }
  ]);

  // Comprehensive fashion shows data
  const fashionShows = [
    {
      id: "chanel-fw-2024",
      designer: "Chanel",
      collection: "Fall/Winter 2024 Haute Couture",
      location: "Paris",
      venue: "Grand Palais Éphémère",
      date: "2024-03-05",
      time: "14:00 CET",
      status: "live",
      viewers: 287000,
      totalLooks: 67,
      duration: "52 min",
      thumbnail: "/api/placeholder/500/300",
      category: "Haute Couture",
      season: "Fall/Winter 2024",
      exclusivity: "Ultra VIP Access",
      rating: 4.9,
      reviewScore: 4.87,
      reviews: 47,
      views: "4.8M",
      backstageAccess: true,
      designerPresent: true,
      vrExperience: true,
      aiInsights: true,
      multiAngle: true,
      shoppableOutfits: 45,
      languages: ["English", "French", "Spanish", "Chinese", "Japanese", "Italian"],
      highlights: ["Tweed Renaissance", "Digital Innovation", "Sustainable Luxury", "Celebrity Front Row"],
      authorityLevel: "Master Class",
      premiumFeatures: ["360° Runway View", "Backstage Exclusive", "Designer Commentary", "Close-up Details"],
      culturalImpact: 9.2,
      technicalInnovation: 8.8,
      commercialViability: 9.5,
      trendsetting: 9.7,
      fashionWeekRanking: 1,
      globalInfluence: 95,
      pressAttendance: 340,
      celebrityAttendance: 89,
      buyerInterest: 96,
      socialMediaBuzz: 98
    },
    {
      id: "dior-couture-2024",
      designer: "Dior",
      collection: "Spring/Summer 2024 Haute Couture",
      location: "Paris",
      venue: "Musée Rodin",
      date: "2024-01-22",
      time: "15:00 CET",
      status: "archived",
      viewers: 342000,
      totalLooks: 54,
      duration: "48 min",
      thumbnail: "/api/placeholder/500/300",
      category: "Haute Couture",
      season: "Spring/Summer 2024",
      exclusivity: "Ultra VIP Access",
      rating: 4.95,
      reviewScore: 4.91,
      reviews: 62,
      views: "6.2M",
      backstageAccess: true,
      designerPresent: true,
      vrExperience: true,
      aiInsights: true,
      multiAngle: true,
      shoppableOutfits: 38,
      languages: ["English", "French", "Spanish", "Chinese", "Japanese", "Italian", "Arabic"],
      highlights: ["Artisanal Excellence", "Floral Poetry", "Architectural Silhouettes", "Garden Dreams"],
      authorityLevel: "Legendary",
      premiumFeatures: ["Private Atelier Tour", "Craftsman Interviews", "Historical Context", "Technical Breakdown"],
      culturalImpact: 9.5,
      technicalInnovation: 9.1,
      commercialViability: 8.9,
      trendsetting: 9.3,
      fashionWeekRanking: 2,
      globalInfluence: 97,
      pressAttendance: 385,
      celebrityAttendance: 127,
      buyerInterest: 94,
      socialMediaBuzz: 96
    },
    {
      id: "versace-ss-2024",
      designer: "Versace",
      collection: "Spring/Summer 2024 Ready-to-Wear",
      location: "Milan",
      venue: "Via Gesù Flagship",
      date: "2024-02-28",
      time: "18:30 CET",
      status: "archived",
      viewers: 198000,
      totalLooks: 48,
      duration: "42 min",
      thumbnail: "/api/placeholder/500/300",
      category: "Ready-to-Wear",
      season: "Spring/Summer 2024",
      exclusivity: "VIP Access",
      rating: 4.7,
      reviewScore: 4.65,
      reviews: 34,
      views: "3.1M",
      backstageAccess: true,
      designerPresent: false,
      vrExperience: false,
      aiInsights: true,
      multiAngle: true,
      shoppableOutfits: 42,
      languages: ["English", "Italian", "French", "Spanish"],
      highlights: ["Medusa Power", "Vibrant Maximalism", "Modern Goddess", "Street Luxury"],
      authorityLevel: "Expert",
      premiumFeatures: ["Designer Archives", "Brand Heritage", "Style Evolution", "Market Analysis"],
      culturalImpact: 8.6,
      technicalInnovation: 7.9,
      commercialViability: 9.2,
      trendsetting: 8.4,
      fashionWeekRanking: 8,
      globalInfluence: 89,
      pressAttendance: 275,
      celebrityAttendance: 156,
      buyerInterest: 91,
      socialMediaBuzz: 94
    }
  ];

  // Enhanced runway looks with detailed analysis
  const runwayLooks = [
    {
      id: 1,
      lookNumber: "Look 01",
      designer: "Chanel",
      model: "Gigi Hadid",
      description: "Iconic black tweed jacket with hand-embroidered gold chain details, pleated silk skirt with micro-quilting",
      extendedDescription: "This masterpiece showcases Gabrielle Chanel's timeless codes reimagined for 2024. The tweed is woven in Scotland using traditional techniques, while the gold chains are crafted by Lesage. The pleated skirt features 47 individual panels, each hand-finished by master seamstresses.",
      image: "/api/placeholder/400/600",
      detailImages: ["/api/placeholder/200/300", "/api/placeholder/200/300", "/api/placeholder/200/300"],
      tags: ["Signature Tweed", "Heritage Craft", "Timeless Elegance", "Sustainable"],
      materials: ["Scottish Tweed", "Silk Crepe", "18K Gold Chain", "Mother-of-Pearl Buttons"],
      techniques: ["Hand-embroidery", "Micro-quilting", "Traditional Pleating", "Lesage Beadwork"],
      price: "$45,000",
      availability: "Made-to-Order",
      productionTime: "16-20 weeks",
      likes: 12847,
      shares: 1089,
      saves: 5634,
      comments: 347,
      expertRating: 9.4,
      culturalSignificance: 9.8,
      craftmanshipScore: 9.6,
      innovationLevel: 8.2,
      timelessness: 9.9,
      wearability: 7.8,
      seasonalRelevance: 9.1,
      trendPotential: 8.9,
      editorialPickups: 23,
      celebAdoptions: 7,
      retailerInterest: 98,
      pressFeatures: 45,
      size: "FR 36-44 Available",
      fit: "Contemporary Chanel Cut",
      careInstructions: "Professional Dry Clean Only",
      sustainability: "Certified Sustainable Materials",
      ethicalProduction: "Fair Trade Certified",
      brandStory: "Continues Gabrielle Chanel's vision of liberating women's fashion"
    },
    {
      id: 2,
      lookNumber: "Look 02",
      designer: "Chanel",
      model: "Bella Hadid",
      description: "Avant-garde white silk blouse with architectural pearl details, high-waisted black leather pants with subtle quilting",
      extendedDescription: "A revolutionary interpretation of the classic Chanel blouse, featuring 3D-printed pearl elements that create geometric patterns. The leather pants use innovative eco-leather technology developed exclusively for this collection.",
      image: "/api/placeholder/400/600",
      detailImages: ["/api/placeholder/200/300", "/api/placeholder/200/300", "/api/placeholder/200/300"],
      tags: ["Innovation", "Architectural", "Sustainable Leather", "Modern Classic"],
      materials: ["Organic Silk", "Eco-Leather", "3D-Printed Pearls", "Recycled Hardware"],
      techniques: ["3D-Printing", "Laser-cutting", "Hand-setting", "Eco-processing"],
      price: "$18,500",
      availability: "Limited Edition",
      productionTime: "12-14 weeks",
      likes: 9823,
      shares: 876,
      saves: 4521,
      comments: 289,
      expertRating: 8.9,
      culturalSignificance: 8.7,
      craftmanshipScore: 9.1,
      innovationLevel: 9.6,
      timelessness: 8.4,
      wearability: 8.8,
      seasonalRelevance: 9.3,
      trendPotential: 9.4,
      editorialPickups: 18,
      celebAdoptions: 12,
      retailerInterest: 89,
      pressFeatures: 31,
      size: "XS-XL Available",
      fit: "Contemporary Fit",
      careInstructions: "Specialist Leather Care Required",
      sustainability: "Carbon Neutral Production",
      ethicalProduction: "Verified Ethical Supply Chain",
      brandStory: "Represents Chanel's commitment to sustainable innovation"
    }
  ];

  // Expert reviews from fashion authorities
  const expertReviews = [
    {
      id: 1,
      reviewer: "Anna Wintour",
      title: "Editor-in-Chief, Vogue",
      credentials: "40+ years fashion authority",
      profileImage: "/api/placeholder/60/60",
      review: "This collection represents a masterful evolution of Chanel's DNA. Virginie Viard has achieved something remarkable - honoring the past while boldly embracing the future. The craftsmanship is beyond exceptional.",
      detailedReview: "What strikes me most profoundly about this collection is its sophisticated dialogue between heritage and innovation. Each piece tells a story not just of luxury, but of purposeful design. The sustainability initiatives don't compromise the house's standards - they elevate them. This is fashion at its most intelligent and beautiful.",
      rating: 5.0,
      aspects: {
        creativity: 4.9,
        craftsmanship: 5.0,
        commercialAppeal: 4.7,
        culturalImpact: 4.8,
        sustainability: 4.6
      },
      timestamp: "2 hours ago",
      verified: true,
      expertLevel: "Legendary",
      influence: 98,
      followUp: "I predict this collection will influence fashion for the next decade."
    },
    {
      id: 2,
      reviewer: "Suzy Menkes",
      title: "International Fashion Critic",
      credentials: "International Herald Tribune, Vogue International",
      profileImage: "/api/placeholder/60/60",
      review: "Virginie Viard continues to astound with her ability to capture the essence of Chanel while making it utterly contemporary. This collection strikes the perfect balance between respect for the archive and fresh creative vision.",
      detailedReview: "The technical execution here is flawless. From the hand-worked tweeds to the innovative use of sustainable materials, every detail has been considered. The silhouettes are both familiar and surprising - a difficult balance that few designers achieve so effortlessly.",
      rating: 4.8,
      aspects: {
        creativity: 4.7,
        craftsmanship: 5.0,
        commercialAppeal: 4.6,
        culturalImpact: 4.9,
        sustainability: 4.8
      },
      timestamp: "3 hours ago",
      verified: true,
      expertLevel: "Master",
      influence: 94,
      followUp: "This reinforces why Chanel remains fashion's most influential house."
    }
  ];

  // Advanced camera angles and virtual experiences
  const virtualCameras = [
    { id: "main-runway", name: "Main Runway", description: "Perfect front-row perspective", technology: "8K Ultra HD", features: ["Zoom Control", "Pan/Tilt"] },
    { id: "backstage", name: "Backstage Exclusive", description: "Behind-the-scenes access", technology: "4K Multi-Cam", features: ["Model Prep", "Designer Views"] },
    { id: "detail-cam", name: "Craft Detail Cam", description: "Extreme close-ups of craftsmanship", technology: "Macro 4K", features: ["40x Zoom", "Detail Focus"] },
    { id: "audience-360", name: "360° Audience", description: "Full atmospheric experience", technology: "VR Compatible", features: ["360° View", "Spatial Audio"] },
    { id: "aerial-view", name: "Aerial Perspective", description: "Birds-eye view of entire show", technology: "Drone 4K", features: ["Dynamic Movement", "Wide Angle"] },
    { id: "designer-booth", name: "Designer's View", description: "From the designer's perspective", technology: "Personal Cam", features: ["Exclusive Commentary", "Personal Insights"] }
  ];

  const currentShow = fashionShows.find(show => show.id === selectedShow);
  
  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentPlayTime(prev => (prev + 1) % totalDuration);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, totalDuration]);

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
        role: "Fashion Enthusiast",
        message: chatMessage,
        timestamp: formatTime(currentPlayTime),
        points: userPoints,
        verified: false,
        expert: false
      }]);
      setChatMessage("");
      setUserPoints(prev => prev + 15);
      toast({
        title: "Message sent!",
        description: "You earned 15 authority points for participation",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Ultra-Premium Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-4 mb-3">
                <Crown className="w-12 h-12 text-black" />
                <div>
                  <h1 className="text-6xl font-bold text-black mb-2">
                    Fashion Authority LIVE
                  </h1>
                  <p className="text-xl text-gray-600">
                    The Ultimate Fashion Experience - Live Shows, Expert Analysis, Immersive Access
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <Badge className="bg-black text-white px-4 py-2 text-sm">
                  {authorityLevel}
                </Badge>
                <Badge className="bg-red-600 text-white px-4 py-2 text-sm animate-pulse">
                  <div className="w-3 h-3 bg-white rounded-full mr-2 animate-ping"></div>
                  LIVE: {currentShow?.designer} - {currentShow?.collection}
                </Badge>
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-black" />
                  <span className="font-semibold">{userPoints.toLocaleString()} Authority Points</span>
                </div>
              </div>
            </div>
            <div className="text-right space-y-2">
              <div className="text-3xl font-bold text-black">
                {currentShow?.viewers.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Global Viewers</div>
              <div className="flex items-center gap-2 justify-end">
                <Globe className="h-4 w-4 text-gray-600" />
                <span className="text-sm text-gray-600">Live from {currentShow?.venue}</span>
              </div>
            </div>
          </div>
          
          {/* Advanced Global Stats Dashboard */}
          <div className="grid grid-cols-6 gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-black">{fashionShows.filter(s => s.status === 'live').length}</div>
              <div className="text-xs text-gray-600">Live Shows</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">847K</div>
              <div className="text-xs text-gray-600">Total Viewers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">23</div>
              <div className="text-xs text-gray-600">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">156</div>
              <div className="text-xs text-gray-600">Designers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">3.2M</div>
              <div className="text-xs text-gray-600">Social Engagement</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">$2.8B</div>
              <div className="text-xs text-gray-600">Market Impact</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Platform Interface */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Enhanced Show Selector */}
          <Card className="xl:col-span-1 bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-black">
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-black" />
                  <span>Fashion Shows</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="text-black">
                    <Filter className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-black">
                    <Bell className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Advanced Filters */}
              <div className="space-y-2">
                <Select value={filterLocation} onValueChange={setFilterLocation}>
                  <SelectTrigger className="w-full bg-white border-gray-300 text-black">
                    <SelectValue placeholder="Filter by location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="paris">Paris Fashion Week</SelectItem>
                    <SelectItem value="milan">Milan Fashion Week</SelectItem>
                    <SelectItem value="new-york">New York Fashion Week</SelectItem>
                    <SelectItem value="london">London Fashion Week</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select>
                  <SelectTrigger className="w-full bg-white border-gray-300 text-black">
                    <SelectValue placeholder="Authority Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="legendary">Legendary</SelectItem>
                    <SelectItem value="master">Master Class</SelectItem>
                    <SelectItem value="expert">Expert</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Show Cards with Enhanced Details */}
              {fashionShows.map((show) => (
                <div
                  key={show.id}
                  className={`cursor-pointer rounded-xl p-4 border transition-all duration-300 ${
                    selectedShow === show.id 
                      ? 'border-black bg-gray-100 shadow-lg transform scale-105' 
                      : 'border-gray-200 hover:border-black bg-gray-50 hover:transform hover:scale-102'
                  }`}
                  onClick={() => setSelectedShow(show.id)}
                >
                  <div className="relative mb-3">
                    <img
                      src={show.thumbnail}
                      alt={show.collection}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 left-2 flex gap-1">
                      <Badge className={`text-xs ${
                        show.status === 'live' ? 'bg-red-600 animate-pulse' : 'bg-gray-600'
                      }`}>
                        {show.status === 'live' ? 'LIVE' : 'ARCHIVED'}
                      </Badge>
                      <Badge className="bg-black text-white text-xs">
                        {show.authorityLevel}
                      </Badge>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      {show.totalLooks} looks
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-bold text-sm text-black">{show.designer}</h4>
                    <p className="text-xs text-gray-600">{show.collection}</p>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center text-gray-500">
                        <MapPin className="h-3 w-3 mr-1" />
                        {show.venue}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Eye className="h-3 w-3 mr-1" />
                        {show.views}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center">
                        <Star className="h-3 w-3 mr-1 text-yellow-500 fill-current" />
                        <span className="font-semibold">{show.reviewScore}</span>
                      </div>
                      <span className="text-gray-500">{show.reviews} expert reviews</span>
                    </div>

                    {/* Authority Metrics */}
                    <div className="space-y-1 pt-2 border-t border-gray-200">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Cultural Impact</span>
                        <span className="font-semibold text-black">{show.culturalImpact}/10</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Global Influence</span>
                        <span className="font-semibold text-black">{show.globalInfluence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Immersive Experience */}
          <div className="xl:col-span-3 space-y-6">
            {/* Premium Video Player */}
            <Card className="bg-black text-white border-gray-800">
              <CardContent className="p-0">
                <div className="relative">
                  {/* Video Display */}
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center relative overflow-hidden">
                    <img 
                      src={currentShow?.thumbnail} 
                      alt="Live Show"
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Live Stream Overlay */}
                    <div className="absolute top-4 left-4 flex items-center gap-3">
                      <Badge className="bg-red-600 text-white px-3 py-1 animate-pulse">
                        <div className="w-2 h-2 bg-white rounded-full mr-2 animate-ping"></div>
                        LIVE
                      </Badge>
                      <Badge className="bg-black/70 text-white px-3 py-1">
                        {streamQuality}
                      </Badge>
                      <Badge className="bg-black/70 text-white px-3 py-1">
                        {currentShow?.viewers.toLocaleString()} viewers
                      </Badge>
                    </div>

                    {/* Camera Controls */}
                    <div className="absolute top-4 right-4">
                      <Select value={selectedCamera} onValueChange={setSelectedCamera}>
                        <SelectTrigger className="w-48 bg-black/70 border-white/30 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-black border-gray-700 text-white">
                          {virtualCameras.map((camera) => (
                            <SelectItem key={camera.id} value={camera.id} className="text-white hover:bg-gray-800">
                              <div>
                                <div className="font-medium">{camera.name}</div>
                                <div className="text-xs text-gray-400">{camera.description}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Center Play Controls */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button
                        size="lg"
                        variant="ghost"
                        className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 text-white"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                      </Button>
                    </div>

                    {/* Bottom Controls */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <div className="space-y-3">
                        {/* Progress Bar */}
                        <div className="flex items-center gap-3 text-sm">
                          <span>{formatTime(currentPlayTime)}</span>
                          <Progress value={(currentPlayTime / totalDuration) * 100} className="flex-1 h-2" />
                          <span>{formatTime(totalDuration)}</span>
                        </div>
                        
                        {/* Control Buttons */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="text-white">
                              <SkipBack className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-white" onClick={() => setIsPlaying(!isPlaying)}>
                              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-white">
                              <SkipForward className="h-4 w-4" />
                            </Button>
                            
                            <div className="flex items-center gap-2 ml-4">
                              <Volume2 className="h-4 w-4" />
                              <Slider
                                value={volume}
                                onValueChange={setVolume}
                                max={100}
                                step={1}
                                className="w-24"
                              />
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="text-white">
                              <Settings className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-white">
                              <PictureInPicture2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-white" onClick={() => setIsFullscreen(!isFullscreen)}>
                              <Fullscreen className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Tabbed Content */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="bg-white border border-black p-1 rounded-xl grid grid-cols-6 w-full">
                <TabsTrigger value="live-runway" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
                  <Camera className="w-4 h-4 mr-2" />
                  Live Runway
                </TabsTrigger>
                <TabsTrigger value="authority-analysis" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
                  <Crown className="w-4 h-4 mr-2" />
                  Expert Analysis
                </TabsTrigger>
                <TabsTrigger value="backstage" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
                  <Eye className="w-4 h-4 mr-2" />
                  Backstage
                </TabsTrigger>
                <TabsTrigger value="craft-details" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
                  <Gem className="w-4 h-4 mr-2" />
                  Craft Details
                </TabsTrigger>
                <TabsTrigger value="market-impact" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Market Impact
                </TabsTrigger>
                <TabsTrigger value="shopping" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Shop Live
                </TabsTrigger>
              </TabsList>

              {/* Live Runway Content */}
              <TabsContent value="live-runway" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {runwayLooks.map((look) => (
                    <Card key={look.id} className="bg-white border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                      <div className="relative">
                        <img
                          src={look.image}
                          alt={look.lookNumber}
                          className="w-full h-80 object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-black text-white">{look.lookNumber}</Badge>
                        </div>
                        <div className="absolute top-3 right-3 flex gap-2">
                          <Button variant="secondary" size="sm" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                            <Heart className="h-4 w-4 text-black" />
                          </Button>
                          <Button variant="secondary" size="sm" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                            <Share2 className="h-4 w-4 text-black" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <div>
                          <h4 className="font-bold text-black mb-1">{look.lookNumber} - {look.model}</h4>
                          <p className="text-sm text-gray-600">{look.description}</p>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {look.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs border-black text-black">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-lg font-bold text-black">{look.price}</div>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">
                            {look.availability}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span>{look.likes.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span>{look.expertRating}/10</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-gray-200">
                          <div className="flex justify-between items-center text-xs text-gray-600 mb-2">
                            <span>Craftsmanship Score</span>
                            <span className="font-semibold">{look.craftmanshipScore}/10</span>
                          </div>
                          <Progress value={look.craftmanshipScore * 10} className="h-1" />
                        </div>

                        <Button className="w-full bg-black text-white hover:bg-gray-800">
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          View Details & Shop
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Expert Authority Analysis */}
              <TabsContent value="authority-analysis" className="space-y-6">
                <div className="grid gap-6">
                  {expertReviews.map((review) => (
                    <Card key={review.id} className="bg-white border-gray-200 p-6">
                      <div className="flex items-start gap-4">
                        <img
                          src={review.profileImage}
                          alt={review.reviewer}
                          className="w-16 h-16 rounded-full border-2 border-black"
                        />
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-bold text-lg text-black">{review.reviewer}</h4>
                              <p className="text-sm text-gray-600">{review.title}</p>
                              <p className="text-xs text-gray-500">{review.credentials}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={`${review.expertLevel === 'Legendary' ? 'bg-yellow-500 text-black' : 'bg-black text-white'}`}>
                                {review.expertLevel}
                              </Badge>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`h-4 w-4 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          <blockquote className="text-black italic border-l-4 border-black pl-4">
                            "{review.review}"
                          </blockquote>

                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h5 className="font-semibold text-black mb-2">Detailed Analysis:</h5>
                            <p className="text-sm text-gray-700">{review.detailedReview}</p>
                          </div>

                          {/* Detailed Scoring */}
                          <div className="grid grid-cols-5 gap-4">
                            {Object.entries(review.aspects).map(([aspect, score]) => (
                              <div key={aspect} className="text-center">
                                <div className="text-xs text-gray-600 capitalize mb-1">{aspect}</div>
                                <div className="text-lg font-bold text-black">{score}</div>
                                <Progress value={score * 20} className="h-1" />
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{review.timestamp}</span>
                            <span>Influence Score: {review.influence}/100</span>
                          </div>

                          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                            <p className="text-sm font-medium text-blue-900">{review.followUp}</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Additional tabs would continue with similar detailed content... */}
              <TabsContent value="backstage" className="space-y-6">
                <div className="text-center py-12">
                  <Camera className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-black mb-2">Backstage Access</h3>
                  <p className="text-gray-600 mb-4">Exclusive behind-the-scenes content</p>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <Crown className="h-4 w-4 mr-2" />
                    Unlock VIP Access
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="craft-details" className="space-y-6">
                <div className="text-center py-12">
                  <Gem className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-black mb-2">Craft Details</h3>
                  <p className="text-gray-600 mb-4">Detailed craftsmanship analysis</p>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <Microscope className="h-4 w-4 mr-2" />
                    Explore Techniques
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="market-impact" className="space-y-6">
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-black mb-2">Market Impact</h3>
                  <p className="text-gray-600 mb-4">Real-time market analysis and trends</p>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="shopping" className="space-y-6">
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-black mb-2">Shop Live</h3>
                  <p className="text-gray-600 mb-4">Purchase pieces directly from the runway</p>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Browse Collection
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Enhanced Expert Chat & Insights */}
          <Card className="xl:col-span-1 bg-white border-gray-200 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-black">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-black" />
                  <span>Expert Commentary</span>
                </div>
                <Badge className="bg-black text-white text-xs">
                  Live
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Chat Messages */}
              <div className="h-64 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-gray-300">
                {chatMessages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-sm text-black">{message.user}</span>
                        {message.verified && <CheckCircle className="h-3 w-3 text-blue-500" />}
                        {message.expert && <Crown className="h-3 w-3 text-yellow-500" />}
                      </div>
                      <Badge className="text-xs bg-gray-100 text-gray-600">
                        {message.role}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">{message.message}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{message.timestamp}</span>
                      <span>{message.points} pts</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Share your expert thoughts..."
                  className="flex-1 bg-white border-gray-300 text-black"
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                />
                <Button 
                  onClick={sendChatMessage} 
                  size="sm"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>

              {/* Quick Authority Actions */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <h4 className="font-semibold text-black">Authority Actions</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="border-black text-black">
                    <Heart className="h-3 w-3 mr-1" />
                    Save Look
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black">
                    <Star className="h-3 w-3 mr-1" />
                    Rate Show
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black">
                    <Share2 className="h-3 w-3 mr-1" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black">
                    <Download className="h-3 w-3 mr-1" />
                    Download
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