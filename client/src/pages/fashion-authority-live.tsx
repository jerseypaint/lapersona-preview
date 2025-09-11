import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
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
  const [selectedShow, setSelectedShow] = useState("");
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
  const [isViewShopDetailsModalOpen, setIsViewShopDetailsModalOpen] = useState(false);
  const [viewShopDetailsStep, setViewShopDetailsStep] = useState(1);
  const [selectedViewShopData, setSelectedViewShopData] = useState<any>(null);
  const [isExploreTechniquesModalOpen, setIsExploreTechniquesModalOpen] = useState(false);
  const [exploreTechniquesStep, setExploreTechniquesStep] = useState(1);
  const [isViewPresaleModalOpen, setIsViewPresaleModalOpen] = useState(false);
  const [viewPresaleStep, setViewPresaleStep] = useState(1);
  const { toast } = useToast();

  // Fetch real fashion videos from YouTube
  const { data: videosData, isLoading: videosLoading } = useQuery({
    queryKey: ['/api/media/videos', 'fashion show 2024 haute couture runway'],
    queryFn: async () => {
      const res = await fetch('/api/media/videos?q=fashion+show+2024+haute+couture+runway+chanel+dior+versace&category=runway&limit=12');
      return res.json();
    }
  });

  // Fetch real fashion images from Unsplash
  const { data: imagesData, isLoading: imagesLoading } = useQuery({
    queryKey: ['/api/media/images', 'fashion runway editorial'],
    queryFn: async () => {
      const res = await fetch('/api/media/images?q=fashion+runway+editorial+haute+couture+model&limit=30');
      return res.json();
    }
  });

  // Fetch fashion shows data
  const { data: showsData, isLoading: showsLoading } = useQuery({
    queryKey: ['/api/media/fashion-shows'],
    queryFn: async () => {
      const res = await fetch('/api/media/fashion-shows?season=SS24');
      return res.json();
    }
  });

  // Enhanced chat with expert commentary
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: "Anna Wintour", role: "Editor-in-Chief", message: "The craftsmanship in this collection is absolutely extraordinary", timestamp: "30:45", points: 5000, verified: true, expert: true },
    { id: 2, user: "Suzy Menkes", role: "Fashion Critic", message: "Notice the revolutionary approach to sustainable luxury", timestamp: "30:46", points: 4200, verified: true, expert: true },
    { id: 3, user: "FashionInsider_Pro", role: "Industry Expert", message: "That hand-beaded sequin work took 300 hours to complete", timestamp: "30:47", points: 2100, verified: true, expert: false },
    { id: 4, user: "StyleMaven_VIP", role: "Fashion Authority", message: "The cultural references are incredible - pure genius", timestamp: "30:48", points: 1850, verified: true, expert: false }
  ]);

  // Process and transform real fashion shows data from APIs
  const fashionShows = videosData?.videos?.slice(0, 6)?.map((video: any, index: number) => {
    const designers = ['Chanel', 'Dior', 'Versace', 'Gucci', 'Saint Laurent', 'Balenciaga'];
    const locations = ['Paris', 'Milan', 'New York', 'London'];
    const categories = ['Haute Couture', 'Ready-to-Wear', 'Resort', 'Cruise'];
    const seasons = ['Fall/Winter 2024', 'Spring/Summer 2024', 'Resort 2024'];
    
    // Extract designer name from video title if possible
    const designer = designers.find(d => video.title?.toLowerCase().includes(d.toLowerCase())) || designers[index % designers.length];
    const location = locations[index % locations.length];
    
    return {
      id: video.id || `show-${index}`,
      designer: designer,
      collection: video.title || `${seasons[index % seasons.length]} Collection`,
      location: location,
      venue: location === 'Paris' ? 'Grand Palais' : location === 'Milan' ? 'Via Gesù' : 'Fashion Week Venue',
      date: new Date(video.publishedAt || Date.now()).toISOString().split('T')[0],
      time: '14:00 CET',
      status: index === 0 ? 'live' : 'archived',
      viewers: video.views || Math.floor(Math.random() * 500000) + 100000,
      totalLooks: Math.floor(Math.random() * 50) + 30,
      duration: video.duration || '45 min',
      thumbnail: video.thumbnail || '/api/placeholder/500/300',
      videoUrl: video.videoUrl,
      embedUrl: video.embedUrl,
      category: categories[index % categories.length],
      season: seasons[index % seasons.length],
      exclusivity: index < 2 ? 'Ultra VIP Access' : 'VIP Access',
      rating: 4.5 + (Math.random() * 0.5),
      reviewScore: 4.5 + (Math.random() * 0.5),
      reviews: Math.floor(Math.random() * 100) + 20,
      views: video.views ? `${(video.views / 1000000).toFixed(1)}M` : '2.5M',
      backstageAccess: true,
      designerPresent: index < 3,
      vrExperience: index < 2,
      aiInsights: true,
      multiAngle: true,
      shoppableOutfits: Math.floor(Math.random() * 40) + 20,
      languages: ['English', 'French', 'Spanish', 'Chinese', 'Japanese', 'Italian'],
      highlights: index === 0 ? ['Tweed Renaissance', 'Digital Innovation', 'Sustainable Luxury', 'Celebrity Front Row'] :
                 index === 1 ? ['Artisanal Excellence', 'Floral Poetry', 'Architectural Silhouettes', 'Garden Dreams'] :
                 ['Modern Luxury', 'Street Style', 'Contemporary Vision', 'Global Appeal'],
      authorityLevel: index === 0 ? 'Master Class' : index === 1 ? 'Legendary' : 'Expert',
      premiumFeatures: ['360° Runway View', 'Backstage Exclusive', 'Designer Commentary', 'Close-up Details'],
      culturalImpact: 8 + (Math.random() * 2),
      technicalInnovation: 7.5 + (Math.random() * 2.5),
      commercialViability: 8 + (Math.random() * 2),
      trendsetting: 8 + (Math.random() * 2),
      fashionWeekRanking: index + 1,
      globalInfluence: 90 + Math.floor(Math.random() * 10),
      pressAttendance: 200 + Math.floor(Math.random() * 200),
      celebrityAttendance: 50 + Math.floor(Math.random() * 100),
      buyerInterest: 85 + Math.floor(Math.random() * 15),
      socialMediaBuzz: 90 + Math.floor(Math.random() * 10),
      channelName: video.channel || designer,
      channelThumbnail: video.channelThumbnail
    };
  }) || [];

  // Set initial selected show when data loads
  useEffect(() => {
    if (fashionShows.length > 0 && !selectedShow) {
      setSelectedShow(fashionShows[0].id);
    }
  }, [fashionShows, selectedShow]);

  // Enhanced runway looks with real fashion images
  const runwayLooks = imagesData?.images?.slice(0, 10)?.map((image: any, index: number) => {
    const lookTypes = ['Evening Gown', 'Cocktail Dress', 'Tweed Jacket', 'Silk Blouse', 'Leather Pants', 'Statement Coat'];
    const models = ['Gigi Hadid', 'Bella Hadid', 'Kendall Jenner', 'Kaia Gerber', 'Naomi Campbell', 'Kate Moss'];
    const designers = ['Chanel', 'Dior', 'Versace', 'Gucci', 'Saint Laurent', 'Balenciaga'];
    const materials = [['Scottish Tweed', 'Silk Crepe', '18K Gold Chain'], ['Organic Silk', 'Eco-Leather', '3D-Printed Pearls'], ['Italian Wool', 'Cashmere', 'Crystal Details']];
    const techniques = [['Hand-embroidery', 'Micro-quilting', 'Traditional Pleating'], ['3D-Printing', 'Laser-cutting', 'Hand-setting'], ['Couture Draping', 'Hand-stitching', 'Bead Application']];
    
    const designer = designers[index % designers.length];
    const lookType = lookTypes[index % lookTypes.length];
    const model = models[index % models.length];
    
    return {
      id: index + 1,
      lookNumber: `Look ${String(index + 1).padStart(2, '0')}`,
      designer: designer,
      model: model,
      description: `${lookType} featuring exquisite craftsmanship and modern innovation from ${designer}'s latest collection`,
      extendedDescription: `This masterpiece showcases ${designer}'s timeless codes reimagined for 2024. ${image.description || 'A stunning example of haute couture excellence, featuring meticulous attention to detail and innovative techniques.'}`,
      image: image.url || image.urls?.regular || '/api/placeholder/400/600',
      detailImages: [image.urls?.thumb, image.urls?.thumb, image.urls?.thumb].filter(Boolean),
      tags: index === 0 ? ['Signature Tweed', 'Heritage Craft', 'Timeless Elegance', 'Sustainable'] :
            index === 1 ? ['Innovation', 'Architectural', 'Sustainable Leather', 'Modern Classic'] :
            ['Luxury', 'Couture', 'Avant-garde', 'Contemporary'],
      materials: materials[index % materials.length],
      techniques: techniques[index % techniques.length],
      price: `$${(25000 + (index * 5000)).toLocaleString()}`,
      availability: index < 3 ? 'Made-to-Order' : 'Limited Edition',
      productionTime: '12-20 weeks',
      likes: Math.floor(Math.random() * 15000) + 5000,
      shares: Math.floor(Math.random() * 2000) + 500,
      saves: Math.floor(Math.random() * 8000) + 2000,
      comments: Math.floor(Math.random() * 500) + 100,
      expertRating: 8 + (Math.random() * 2),
      culturalSignificance: 8 + (Math.random() * 2),
      craftmanshipScore: 8.5 + (Math.random() * 1.5),
      innovationLevel: 7.5 + (Math.random() * 2.5),
      timelessness: 8 + (Math.random() * 2),
      wearability: 7 + (Math.random() * 3),
      seasonalRelevance: 8 + (Math.random() * 2),
      trendPotential: 8 + (Math.random() * 2),
      editorialPickups: Math.floor(Math.random() * 30) + 10,
      celebAdoptions: Math.floor(Math.random() * 15) + 3,
      retailerInterest: 85 + Math.floor(Math.random() * 15),
      pressFeatures: Math.floor(Math.random() * 50) + 20,
      size: 'XS-XL Available',
      fit: 'Contemporary Fit',
      careInstructions: 'Professional Care Required',
      sustainability: 'Certified Sustainable Materials',
      ethicalProduction: 'Fair Trade Certified',
      brandStory: `Continues ${designer}'s vision of innovative luxury fashion`,
      photographer: image.photographer || 'Fashion House',
      source: image.source || 'Fashion Archive'
    };
  }) || [];

  // Expert reviews from fashion authorities with real images
  const expertReviews = [
    {
      id: 1,
      reviewer: "Anna Wintour",
      title: "Editor-in-Chief, Vogue",
      credentials: "40+ years fashion authority",
      profileImage: imagesData?.images?.[0]?.urls?.thumb || "/api/placeholder/60/60",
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
  
  // Simulate live updates and real-time viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentPlayTime(prev => (prev + 1) % totalDuration);
      }
      // Update viewer count for live shows
      if (currentShow?.status === 'live') {
        const viewerChange = Math.floor(Math.random() * 200) - 100;
        currentShow.viewers = Math.max(100000, currentShow.viewers + viewerChange);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, totalDuration, currentShow]);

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

  // Loading state
  if (videosLoading || imagesLoading || showsLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-16 h-16 text-black mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold mb-2">Loading Fashion Authority LIVE</h2>
          <p className="text-gray-600">Preparing your exclusive fashion experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Optimized Compact Header */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-black" />
              <div>
                <h1 className="text-3xl font-bold text-black">Fashion Authority LIVE</h1>
                <p className="text-sm text-gray-600">Ultimate Fashion Experience - Live Shows & Expert Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <Badge className="bg-black text-white px-3 py-1">
                {authorityLevel}
              </Badge>
              <Badge className="bg-red-600 text-white px-3 py-1 animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full mr-1 animate-ping"></div>
                LIVE: {currentShow?.designer}
              </Badge>
              <div className="flex items-center gap-1">
                <Coins className="h-3 w-3 text-black" />
                <span className="font-semibold">{userPoints.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-black">{currentShow?.viewers.toLocaleString()}</div>
                <div className="text-xs text-gray-500">viewers</div>
              </div>
            </div>
          </div>
          
          {/* Compact Global Stats */}
          <div className="grid grid-cols-6 gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-center">
              <div className="text-lg font-bold text-black">{fashionShows.filter(s => s.status === 'live').length}</div>
              <div className="text-xs text-gray-600">Live</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-black">847K</div>
              <div className="text-xs text-gray-600">Viewers</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-black">23</div>
              <div className="text-xs text-gray-600">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-black">156</div>
              <div className="text-xs text-gray-600">Designers</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-black">3.2M</div>
              <div className="text-xs text-gray-600">Social</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-black">$2.8B</div>
              <div className="text-xs text-gray-600">Impact</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Platform Interface */}
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
          {/* Enhanced Show Selector */}
          <Card className="xl:col-span-1 bg-white border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-black text-sm">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-black" />
                  <span>Shows</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="text-black h-6 w-6 p-0">
                    <Filter className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-black h-6 w-6 p-0">
                    <Bell className="h-3 w-3" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {/* Compact Filters */}
              <div className="space-y-2">
                <Select value={filterLocation} onValueChange={setFilterLocation}>
                  <SelectTrigger className="w-full bg-white border-gray-300 text-black text-xs h-8">
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="paris">Paris</SelectItem>
                    <SelectItem value="milan">Milan</SelectItem>
                    <SelectItem value="new-york">New York</SelectItem>
                    <SelectItem value="london">London</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select>
                  <SelectTrigger className="w-full bg-white border-gray-300 text-black text-xs h-8">
                    <SelectValue placeholder="Authority Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="legendary">Legendary</SelectItem>
                    <SelectItem value="master">Master</SelectItem>
                    <SelectItem value="expert">Expert</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Compact Show Cards */}
              {fashionShows.map((show) => (
                <div
                  key={show.id}
                  className={`cursor-pointer rounded-lg p-3 border transition-all ${
                    selectedShow === show.id 
                      ? 'border-black bg-gray-100' 
                      : 'border-gray-200 hover:border-black bg-gray-50'
                  }`}
                  onClick={() => setSelectedShow(show.id)}
                >
                  <div className="relative mb-2">
                    <img
                      src={show.thumbnail}
                      alt={show.collection}
                      className="w-full h-20 object-cover rounded"
                    />
                    <div className="absolute top-1 left-1 flex gap-1">
                      <Badge className={`text-xs px-1 py-0.5 ${
                        show.status === 'live' ? 'bg-red-600' : 'bg-gray-600'
                      }`}>
                        {show.status === 'live' ? 'LIVE' : 'REC'}
                      </Badge>
                    </div>
                    <div className="absolute top-1 right-1 bg-black/80 text-white text-xs px-1 py-0.5 rounded">
                      {show.totalLooks}
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-black">{show.designer}</h4>
                    <p className="text-xs text-gray-600 truncate">{show.collection}</p>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center text-gray-500">
                        <MapPin className="h-2 w-2 mr-1" />
                        {show.location}
                      </div>
                      <div className="flex items-center">
                        <Star className="h-2 w-2 mr-1 text-yellow-500 fill-current" />
                        <span className="font-semibold">{show.reviewScore}</span>
                      </div>
                    </div>

                    <div className="pt-1 border-t border-gray-200">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Impact</span>
                        <span className="font-semibold text-black">{show.culturalImpact}/10</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Immersive Experience */}
          <div className="xl:col-span-3 space-y-4">
            {/* Premium Video Player */}
            <Card className="bg-black text-white border-gray-800">
              <CardContent className="p-0">
                <div className="relative">
                  {/* Video Display */}
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center relative overflow-hidden">
                    {currentShow?.embedUrl ? (
                      <iframe
                        src={`${currentShow.embedUrl}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        data-testid="video-player-iframe"
                      />
                    ) : (
                      <img 
                        src={currentShow?.thumbnail} 
                        alt="Live Show"
                        className="w-full h-full object-cover opacity-80"
                        data-testid="video-player-image"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    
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
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="bg-white border border-black p-1 rounded-lg grid grid-cols-6 w-full h-10">
                <TabsTrigger value="live-runway" className="data-[state=active]:bg-black data-[state=active]:text-white text-black text-xs">
                  <Camera className="w-3 h-3 mr-1" />
                  Runway
                </TabsTrigger>
                <TabsTrigger value="authority-analysis" className="data-[state=active]:bg-black data-[state=active]:text-white text-black text-xs">
                  <Crown className="w-3 h-3 mr-1" />
                  Expert
                </TabsTrigger>
                <TabsTrigger value="backstage" className="data-[state=active]:bg-black data-[state=active]:text-white text-black text-xs">
                  <Eye className="w-3 h-3 mr-1" />
                  Backstage
                </TabsTrigger>
                <TabsTrigger value="craft-details" className="data-[state=active]:bg-black data-[state=active]:text-white text-black text-xs">
                  <Gem className="w-3 h-3 mr-1" />
                  Craft
                </TabsTrigger>
                <TabsTrigger value="market-impact" className="data-[state=active]:bg-black data-[state=active]:text-white text-black text-xs">
                  <BarChart3 className="w-3 h-3 mr-1" />
                  Market
                </TabsTrigger>
                <TabsTrigger value="shopping" className="data-[state=active]:bg-black data-[state=active]:text-white text-black text-xs">
                  <ShoppingBag className="w-3 h-3 mr-1" />
                  Presale
                </TabsTrigger>
              </TabsList>

              {/* Live Runway Content */}
              <TabsContent value="live-runway" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                  {runwayLooks.map((look) => (
                    <Card key={look.id} className="bg-white border-gray-200 overflow-hidden">
                      <div className="relative">
                        <img
                          src={look.image}
                          alt={look.lookNumber}
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-black text-white text-xs">{look.lookNumber}</Badge>
                        </div>
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button variant="secondary" size="sm" className="w-6 h-6 p-0 bg-white/80">
                            <Heart className="h-3 w-3 text-black" />
                          </Button>
                          <Button variant="secondary" size="sm" className="w-6 h-6 p-0 bg-white/80">
                            <Share2 className="h-3 w-3 text-black" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-3 space-y-2">
                        <div>
                          <h4 className="font-bold text-sm text-black">{look.lookNumber} - {look.model}</h4>
                          <p className="text-xs text-gray-600 line-clamp-2">{look.description}</p>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {look.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs border-black text-black">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm font-bold text-black">{look.price}</div>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">
                            {look.availability}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <Heart className="h-3 w-3 text-red-500" />
                            <span>{(look.likes/1000).toFixed(1)}K</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span>{look.expertRating}</span>
                          </div>
                        </div>

                        <div className="pt-1 border-t border-gray-200">
                          <div className="flex justify-between items-center text-xs mb-1">
                            <span className="text-gray-600">Craft Score</span>
                            <span className="font-semibold">{look.craftmanshipScore}/10</span>
                          </div>
                          <Progress value={look.craftmanshipScore * 10} className="h-1" />
                        </div>

                        <Button 
                          size="sm" 
                          className="w-full bg-gradient-to-r from-pink-600 to-orange-500 text-white hover:from-pink-700 hover:to-orange-600 text-xs font-bold shadow-lg animate-pulse border-2 border-yellow-400"
                          onClick={() => {
                            console.log("🛍️ VIEW & SHOP DETAILS: Opening comprehensive shopping intelligence system...");
                            setSelectedViewShopData({
                              lookId: look.id,
                              lookNumber: look.lookNumber,
                              outfit: look.description,
                              category: look.price || 'Luxury',
                              price: look.price,
                              availabilityStatus: look.availability,
                              designScore: look.rating,
                              craftmanshipScore: look.craftmanshipScore,
                              overallRating: look.rating
                            });
                            setIsViewShopDetailsModalOpen(true);
                            setViewShopDetailsStep(1);
                            toast({
                              title: "🛍️ Fashion Shopping Intelligence Activated!",
                              description: "Accessing comprehensive runway shopping analytics and luxury acquisition intelligence dashboard.",
                            });
                          }}
                        >
                          <ShoppingBag className="h-3 w-3 mr-1" />
                          🛍️ View & Shop Details
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Expert Authority Analysis */}
              <TabsContent value="authority-analysis" className="space-y-4">
                <div className="grid gap-4">
                  {expertReviews.map((review) => (
                    <Card key={review.id} className="bg-white border-gray-200 p-4">
                      <div className="flex items-start gap-3">
                        <img
                          src={review.profileImage}
                          alt={review.reviewer}
                          className="w-12 h-12 rounded-full border border-black"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-bold text-sm text-black">{review.reviewer}</h4>
                              <p className="text-xs text-gray-600">{review.title}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={`text-xs ${review.expertLevel === 'Legendary' ? 'bg-yellow-500 text-black' : 'bg-black text-white'}`}>
                                {review.expertLevel}
                              </Badge>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`h-3 w-3 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          <blockquote className="text-sm text-black italic border-l-2 border-black pl-3">
                            "{review.review}"
                          </blockquote>

                          <div className="bg-gray-50 p-3 rounded">
                            <h5 className="font-semibold text-xs text-black mb-1">Analysis:</h5>
                            <p className="text-xs text-gray-700">{review.detailedReview}</p>
                          </div>

                          {/* Compact Scoring */}
                          <div className="grid grid-cols-5 gap-2">
                            {Object.entries(review.aspects).map(([aspect, score]) => (
                              <div key={aspect} className="text-center">
                                <div className="text-xs text-gray-600 capitalize">{aspect.slice(0,4)}</div>
                                <div className="text-sm font-bold text-black">{score}</div>
                                <Progress value={score * 20} className="h-1" />
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{review.timestamp}</span>
                            <span>Influence: {review.influence}/100</span>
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
                  <Button 
                    className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white hover:from-emerald-700 hover:to-teal-600 font-bold shadow-xl animate-pulse border-4 border-yellow-400"
                    onClick={() => {
                      console.log("🔬 EXPLORE TECHNIQUES DETAILS: Opening comprehensive craftsmanship intelligence system...");
                      setIsExploreTechniquesModalOpen(true);
                      setExploreTechniquesStep(1);
                      toast({
                        title: "🔬 Craftsmanship Intelligence Hub Activated!",
                        description: "Accessing comprehensive technique analysis and luxury craftsmanship intelligence dashboard.",
                      });
                    }}
                  >
                    <Microscope className="h-4 w-4 mr-2" />
                    🔬 Explore Techniques Details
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
                  <h3 className="text-xl font-semibold text-black mb-2">Presale Access</h3>
                  <p className="text-gray-600 mb-4">Exclusive pre-order access to runway pieces</p>
                  <Button 
                    className="bg-gradient-to-r from-violet-600 to-purple-500 text-white hover:from-violet-700 hover:to-purple-600 font-bold shadow-2xl animate-pulse border-4 border-yellow-400"
                    onClick={() => {
                      console.log("💎 VIEW PRESALE ITEMS DETAILS: Opening comprehensive presale intelligence system...");
                      setIsViewPresaleModalOpen(true);
                      setViewPresaleStep(1);
                      toast({
                        title: "💎 Presale Intelligence Hub Activated!",
                        description: "Accessing comprehensive presale analytics and exclusive runway acquisition intelligence dashboard.",
                      });
                    }}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    💎 View Presale Items Details
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Enhanced Expert Chat & Insights */}
          <Card className="xl:col-span-1 bg-white border-gray-200 h-fit">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-black text-sm">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-black" />
                  <span>Expert Commentary</span>
                </div>
                <Badge className="bg-black text-white text-xs">
                  Live
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {/* Chat Messages */}
              <div className="h-48 overflow-y-auto space-y-2 scrollbar-thin scrollbar-thumb-gray-300">
                {chatMessages.map((message) => (
                  <div key={message.id} className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-xs text-black">{message.user}</span>
                      {message.verified && <CheckCircle className="h-2 w-2 text-blue-500" />}
                      {message.expert && <Crown className="h-2 w-2 text-yellow-500" />}
                      <Badge className="text-xs bg-gray-100 text-gray-600 px-1 py-0">
                        {message.role.slice(0,6)}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-700 bg-gray-50 p-2 rounded">{message.message}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{message.timestamp}</span>
                      <span>{message.points}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Share thoughts..."
                  className="flex-1 bg-white border-gray-300 text-black text-xs h-8"
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                />
                <Button 
                  onClick={sendChatMessage} 
                  size="sm"
                  className="bg-black text-white hover:bg-gray-800 h-8 w-8 p-0"
                >
                  <Send className="h-3 w-3" />
                </Button>
              </div>

              {/* Quick Authority Actions */}
              <div className="pt-2 border-t border-gray-200 space-y-2">
                <h4 className="font-semibold text-black text-xs">Actions</h4>
                <div className="grid grid-cols-2 gap-1">
                  <Button variant="outline" size="sm" className="border-black text-black text-xs h-7">
                    <Heart className="h-2 w-2 mr-1" />
                    Save
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black text-xs h-7">
                    <Star className="h-2 w-2 mr-1" />
                    Rate
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black text-xs h-7">
                    <Share2 className="h-2 w-2 mr-1" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black text-xs h-7">
                    <Download className="h-2 w-2 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* View & Shop Details Modal */}
      <Dialog open={isViewShopDetailsModalOpen} onOpenChange={setIsViewShopDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <ShoppingBag className="h-6 w-6 mr-2 text-pink-600" />
              Fashion Shopping Intelligence Hub - Step {viewShopDetailsStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= viewShopDetailsStep ? 'bg-gradient-to-r from-pink-600 to-orange-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < viewShopDetailsStep ? 'bg-gradient-to-r from-pink-600 to-orange-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {viewShopDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🛍️ Runway Shopping Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced runway shopping analytics with luxury acquisition intelligence, designer collaboration insights, and comprehensive style optimization</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                    <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                      <Gem className="h-5 w-5 mr-2" />
                      Luxury Analytics
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-pink-700">Look Number:</span>
                        <span className="font-bold text-pink-900">#{selectedViewShopData?.lookNumber || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Design Score:</span>
                        <span className="font-bold text-pink-900">{selectedViewShopData?.designScore || 'N/A'}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Craftsmanship:</span>
                        <span className="font-bold text-pink-900">{selectedViewShopData?.craftmanshipScore || 'N/A'}/10</span>
                      </div>
                      <Progress value={(selectedViewShopData?.overallRating || 0) * 10} className="h-2" />
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg">
                    <h4 className="font-bold text-orange-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Acquisition Intelligence
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-orange-700">Category:</span>
                        <span className="font-bold text-orange-900">{selectedViewShopData?.category || 'Luxury'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-orange-700">Availability:</span>
                        <span className="font-bold text-orange-900">{selectedViewShopData?.availabilityStatus || 'Limited'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-orange-700">Investment Level:</span>
                        <span className="font-bold text-orange-900">Ultra Premium</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-pink-400" />
                    Shopping Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-pink-400">67</div>
                      <div className="text-sm text-gray-300">Runway Looks</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-400">45</div>
                      <div className="text-sm text-gray-300">Shoppable Items</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">$2.4M</div>
                      <div className="text-sm text-gray-300">Collection Value</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">24hr</div>
                      <div className="text-sm text-gray-300">VIP Access</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewShopDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">✨ AI Style Curation</h3>
                  <p className="text-gray-600 mb-6">Advanced AI-powered style analysis with personalized recommendations, trend forecasting, and luxury shopping intelligence</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                      <Palette className="h-4 w-4 mr-2" />
                      Style Analysis
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-700">AI Confidence:</span>
                        <span className="font-medium">96.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Style Match:</span>
                        <span className="font-medium">Ultra High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Trend Score:</span>
                        <span className="font-medium">9.7/10</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Market Intelligence
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Demand Index:</span>
                        <span className="font-medium">Extreme</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Resale Value:</span>
                        <span className="font-medium">+340%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Investment Grade:</span>
                        <span className="font-medium">AAA+</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
                    <h4 className="font-semibold text-rose-800 mb-3 flex items-center">
                      <Star className="h-4 w-4 mr-2" />
                      Luxury Score
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-rose-700">Exclusivity:</span>
                        <span className="font-medium">Ultra Rare</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Heritage:</span>
                        <span className="font-medium">Legendary</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Prestige:</span>
                        <span className="font-medium">9.9/10</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Personalized Recommendations
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Style Matches</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Neo-Baroque Evening:</span>
                          <span className="font-medium text-purple-600">98% match</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Contemporary Luxury:</span>
                          <span className="font-medium text-blue-600">95% match</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Avant-Garde Couture:</span>
                          <span className="font-medium text-green-600">92% match</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sustainable Luxury:</span>
                          <span className="font-medium text-orange-600">89% match</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Shopping Opportunities</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Pre-order Access:</span>
                          <span className="font-medium">Available Now</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Exclusive Colorways:</span>
                          <span className="font-medium">3 Available</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Custom Sizing:</span>
                          <span className="font-medium">Full Service</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Express Delivery:</span>
                          <span className="font-medium">48hr Guarantee</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewShopDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎯 VIP Shopping Experience</h3>
                  <p className="text-gray-600 mb-6">Comprehensive VIP shopping experience with exclusive access, personal styling, and luxury concierge services</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                    <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                      <Diamond className="h-5 w-5 mr-2" />
                      VIP Services Package
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Personal Stylist</div>
                          <div className="text-sm text-indigo-600">Available 24/7</div>
                        </div>
                        <div className="text-sm text-indigo-700">Expert styling consultation and wardrobe curation</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Service Level</div>
                          <Progress value={100} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Private Appointments</div>
                          <div className="text-sm text-indigo-600">Exclusive</div>
                        </div>
                        <div className="text-sm text-indigo-700">Private showroom access and fittings</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Exclusivity Level</div>
                          <Progress value={95} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Concierge Services</div>
                          <div className="text-sm text-indigo-600">Premium</div>
                        </div>
                        <div className="text-sm text-indigo-700">White-glove delivery and setup services</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Service Quality</div>
                          <Progress value={98} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                    <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                      <Truck className="h-5 w-5 mr-2" />
                      Luxury Fulfillment
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Express Delivery</div>
                        <div className="text-2xl font-bold text-amber-800">24-48hr</div>
                        <div className="text-xs text-amber-600">Global express shipping</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Authentication</div>
                        <div className="text-2xl font-bold text-amber-800">100%</div>
                        <div className="text-xs text-amber-600">Guaranteed authenticity verification</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Insurance Coverage</div>
                        <div className="text-2xl font-bold text-amber-800">Full</div>
                        <div className="text-xs text-amber-600">Complete protection during transit</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-pink-400" />
                    VIP Access Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Standard Access</div>
                      <div className="text-2xl font-bold text-gray-400">Public</div>
                      <div className="text-xs text-gray-500">Limited availability, standard pricing</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Premium Access</div>
                      <div className="text-2xl font-bold text-blue-400">VIP</div>
                      <div className="text-xs text-blue-300">Early access, personal styling</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-pink-400">
                      <div className="text-sm text-pink-300 mb-2">Ultra VIP Access</div>
                      <div className="text-2xl font-bold text-pink-400">Elite</div>
                      <div className="text-xs text-pink-300">Exclusive access, full concierge service</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewShopDetailsStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💳 Complete Shopping Portfolio</h3>
                  <p className="text-gray-600 mb-6">Comprehensive shopping intelligence with investment analysis, style portfolio optimization, and luxury acquisition management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                    <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Investment Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Portfolio Value</div>
                        <div className="text-2xl font-bold text-cyan-600">$127,500</div>
                        <div className="text-sm text-cyan-700">Total luxury fashion investment</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Projected Appreciation</div>
                        <div className="text-lg font-bold text-cyan-600">340%</div>
                        <div className="text-sm text-cyan-700">Based on historical luxury trends</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Risk Assessment</div>
                        <div className="text-lg font-bold text-cyan-600">Ultra Low</div>
                        <div className="text-sm text-cyan-700">Curated luxury portfolio with heritage brands</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                    <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Shopping Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">VIP Status Level</div>
                        <div className="text-2xl font-bold text-teal-800">Ultra Elite</div>
                        <div className="text-xs text-teal-600">Maximum shopping privileges activated</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Active Reservations</div>
                        <div className="text-2xl font-bold text-teal-800">8</div>
                        <div className="text-xs text-teal-600">Runway pieces reserved across collections</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Style Accuracy</div>
                        <div className="text-2xl font-bold text-teal-800">98.7%</div>
                        <div className="text-xs text-teal-600">AI-powered style matching precision</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-pink-200 rounded-lg">
                  <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Available Runway Collections
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-pink-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-pink-800 mb-2">Chanel Haute Couture</h5>
                          <div className="text-sm text-pink-700">ULTRA-RARE • €45,000</div>
                          <div className="text-xs text-pink-600">3 pieces available</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-pink-800 mb-2">Dior Spring Collection</h5>
                          <div className="text-sm text-pink-700">LIMITED • €28,500</div>
                          <div className="text-xs text-pink-600">5 pieces available</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-pink-800 mb-2">Hermès Exclusive Line</h5>
                          <div className="text-sm text-pink-700">EXCLUSIVE • €67,200</div>
                          <div className="text-xs text-pink-600">2 pieces available</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <ShoppingBag className="h-5 w-5 mr-2 text-pink-400" />
                    Shopping Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-pink-300 mb-3">VIP Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">VIP Status Level:</span>
                          <span className="text-pink-400 font-medium">Ultra Elite</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Early Access Window:</span>
                          <span className="text-orange-400 font-medium">24 hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Personal Styling:</span>
                          <span className="text-green-400 font-medium">24/7 Available</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Investment Grade:</span>
                          <span className="text-blue-400 font-medium">AAA+</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-pink-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Style Analysis</div>
                          <div className="text-sm text-gray-400">AI-powered style matching & curation</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Luxury Investment Tracking</div>
                          <div className="text-sm text-gray-400">Portfolio analysis & appreciation tracking</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">VIP Concierge Services</div>
                          <div className="text-sm text-gray-400">Full-service luxury shopping experience</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {viewShopDetailsStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setViewShopDetailsStep(viewShopDetailsStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {viewShopDetailsStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access VIP shopping experience?</div>
                    <div className="text-lg font-bold text-black">
                      24hr early access • Personal styling • 98.7% style accuracy
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-pink-600 to-orange-500 text-white hover:from-pink-700 hover:to-orange-600"
                  onClick={() => {
                    if (viewShopDetailsStep < 4) {
                      setViewShopDetailsStep(viewShopDetailsStep + 1);
                    } else {
                      // Complete shopping experience activation
                      toast({
                        title: "🛍️ VIP Shopping Experience Activated!",
                        description: "Ultra Elite shopping intelligence activated with personal styling, luxury concierge, and investment tracking.",
                      });
                      setIsViewShopDetailsModalOpen(false);
                      setViewShopDetailsStep(1);
                    }
                  }}
                >
                  {viewShopDetailsStep === 4 ? (
                    <>
                      <Crown className="h-4 w-4 mr-2" />
                      Activate VIP Shopping
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Explore Techniques Details Modal */}
      <Dialog open={isExploreTechniquesModalOpen} onOpenChange={setIsExploreTechniquesModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Microscope className="h-6 w-6 mr-2 text-emerald-600" />
              Craftsmanship Intelligence Hub - Step {exploreTechniquesStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= exploreTechniquesStep ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < exploreTechniquesStep ? 'bg-gradient-to-r from-emerald-600 to-teal-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {exploreTechniquesStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🔬 Advanced Technique Analysis</h3>
                  <p className="text-gray-600 mb-6">Comprehensive craftsmanship intelligence with luxury technique analysis, artisan insights, and advanced manufacturing intelligence</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                    <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                      <Scissors className="h-5 w-5 mr-2" />
                      Master Craftsmanship
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Technique Complexity:</span>
                        <span className="font-bold text-emerald-900">Ultra Advanced</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Artisan Hours:</span>
                        <span className="font-bold text-emerald-900">340+ hrs</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Skill Level Required:</span>
                        <span className="font-bold text-emerald-900">Master Artisan</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                    <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                      <Feather className="h-5 w-5 mr-2" />
                      Heritage Methods
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-teal-700">Traditional Origins:</span>
                        <span className="font-bold text-teal-900">18th Century</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-teal-700">Cultural Heritage:</span>
                        <span className="font-bold text-teal-900">French Couture</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-teal-700">Preservation Score:</span>
                        <span className="font-bold text-teal-900">9.8/10</span>
                      </div>
                      <Progress value={98} className="h-2" />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-emerald-400" />
                    Technique Mastery Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-emerald-400">12</div>
                      <div className="text-sm text-gray-300">Master Techniques</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-teal-400">340</div>
                      <div className="text-sm text-gray-300">Artisan Hours</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">99.7%</div>
                      <div className="text-sm text-gray-300">Precision Score</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">6</div>
                      <div className="text-sm text-gray-300">Master Artisans</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {exploreTechniquesStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">⚙️ Technical Innovation</h3>
                  <p className="text-gray-600 mb-6">Advanced manufacturing intelligence with precision engineering, material science, and innovative production methodologies</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                      <PenTool className="h-4 w-4 mr-2" />
                      Precision Engineering
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Tolerance Level:</span>
                        <span className="font-medium">±0.1mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Quality Grade:</span>
                        <span className="font-medium">Ultra Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Innovation Score:</span>
                        <span className="font-medium">9.9/10</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                      <Hexagon className="h-4 w-4 mr-2" />
                      Material Science
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Material Rarity:</span>
                        <span className="font-medium">Ultra Rare</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Sustainability:</span>
                        <span className="font-medium">100% Ethical</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Innovation Index:</span>
                        <span className="font-medium">Advanced+</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <h4 className="font-semibold text-amber-800 mb-3 flex items-center">
                      <Layers3 className="h-4 w-4 mr-2" />
                      Production Methods
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-amber-700">Automation Level:</span>
                        <span className="font-medium">Hybrid</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-700">Efficiency:</span>
                        <span className="font-medium">98.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-700">Scalability:</span>
                        <span className="font-medium">Limited Edition</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Ruler className="h-5 w-5 mr-2" />
                    Technical Specifications
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Advanced Techniques</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Hand-Beaded Embroidery:</span>
                          <span className="font-medium text-purple-600">Master Level</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Italian Leather Working:</span>
                          <span className="font-medium text-blue-600">Heritage Grade</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Precision Pattern Making:</span>
                          <span className="font-medium text-green-600">Ultra Advanced</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sustainable Dying:</span>
                          <span className="font-medium text-orange-600">Innovation+</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Quality Metrics</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Durability Rating:</span>
                          <span className="font-medium">Lifetime+</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Finish Quality:</span>
                          <span className="font-medium">Museum Grade</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Detail Precision:</span>
                          <span className="font-medium">±0.1mm</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Material Purity:</span>
                          <span className="font-medium">99.9%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {exploreTechniquesStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">👨‍🎨 Master Artisan Profiles</h3>
                  <p className="text-gray-600 mb-6">Exclusive access to master artisan expertise, heritage knowledge transfer, and specialized craftsmanship intelligence</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                    <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Master Artisan Collective
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-rose-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-rose-800">Philippe Dubois</div>
                          <div className="text-sm text-rose-600">Master Embroiderer</div>
                        </div>
                        <div className="text-sm text-rose-700">45 years heritage craftsmanship experience</div>
                        <div className="mt-2">
                          <div className="text-xs text-rose-600 mb-1">Expertise Level</div>
                          <Progress value={100} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-rose-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-rose-800">Isabella Montecroce</div>
                          <div className="text-sm text-rose-600">Master Leathersmith</div>
                        </div>
                        <div className="text-sm text-rose-700">Italian heritage leather working traditions</div>
                        <div className="mt-2">
                          <div className="text-xs text-rose-600 mb-1">Heritage Knowledge</div>
                          <Progress value={98} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-rose-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-rose-800">Chen Wei-Ming</div>
                          <div className="text-sm text-rose-600">Master Pattern Maker</div>
                        </div>
                        <div className="text-sm text-rose-700">Precision tailoring and architectural fit</div>
                        <div className="mt-2">
                          <div className="text-xs text-rose-600 mb-1">Technical Precision</div>
                          <Progress value={99} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                    <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                      <Gem className="h-5 w-5 mr-2" />
                      Heritage Knowledge
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-cyan-600 mb-1">Traditional Methods</div>
                        <div className="text-2xl font-bold text-cyan-800">12</div>
                        <div className="text-xs text-cyan-600">Centuries-old techniques preserved</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-cyan-600 mb-1">Master Artisans</div>
                        <div className="text-2xl font-bold text-cyan-800">47</div>
                        <div className="text-xs text-cyan-600">Active heritage craftspeople</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-cyan-600 mb-1">Knowledge Transfer</div>
                        <div className="text-2xl font-bold text-cyan-800">100%</div>
                        <div className="text-xs text-cyan-600">Complete technique documentation</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-emerald-400" />
                    Artisan Excellence Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Standard Craftsmanship</div>
                      <div className="text-2xl font-bold text-gray-400">Basic</div>
                      <div className="text-xs text-gray-500">Machine production, standard quality</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Premium Craftsmanship</div>
                      <div className="text-2xl font-bold text-blue-400">Advanced</div>
                      <div className="text-xs text-blue-300">Semi-artisanal, high-quality finish</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-emerald-400">
                      <div className="text-sm text-emerald-300 mb-2">Master Craftsmanship</div>
                      <div className="text-2xl font-bold text-emerald-400">Legendary</div>
                      <div className="text-xs text-emerald-300">Pure artisan mastery, museum quality</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {exploreTechniquesStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🏆 Complete Technique Mastery</h3>
                  <p className="text-gray-600 mb-6">Comprehensive craftsmanship intelligence with technique mastery tracking, artisan certification, and heritage preservation analytics</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                    <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2" />
                      Mastery Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="font-medium text-violet-800 mb-2">Technique Complexity Score</div>
                        <div className="text-2xl font-bold text-violet-600">9.8/10</div>
                        <div className="text-sm text-violet-700">Ultra-advanced craftsmanship level</div>
                      </div>
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="font-medium text-violet-800 mb-2">Heritage Preservation</div>
                        <div className="text-lg font-bold text-violet-600">99.2%</div>
                        <div className="text-sm text-violet-700">Traditional methods maintained</div>
                      </div>
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="font-medium text-violet-800 mb-2">Innovation Integration</div>
                        <div className="text-lg font-bold text-violet-600">Advanced+</div>
                        <div className="text-sm text-violet-700">Modern techniques seamlessly integrated</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-lime-50 to-lime-100 border border-lime-200 rounded-lg">
                    <h4 className="font-bold text-lime-800 text-lg mb-4 flex items-center">
                      <Star className="h-5 w-5 mr-2" />
                      Certification Excellence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-lime-600 mb-1">Master Certification</div>
                        <div className="text-2xl font-bold text-lime-800">Level 10</div>
                        <div className="text-xs text-lime-600">Highest artisan mastery achieved</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-lime-600 mb-1">Heritage Techniques</div>
                        <div className="text-2xl font-bold text-lime-800">47</div>
                        <div className="text-xs text-lime-600">Traditional methods mastered</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-lime-600 mb-1">Innovation Score</div>
                        <div className="text-2xl font-bold text-lime-800">98.9%</div>
                        <div className="text-xs text-lime-600">Modern technique integration</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-emerald-200 rounded-lg">
                  <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                    <Microscope className="h-5 w-5 mr-2" />
                    Available Technique Masterclasses
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-emerald-800 mb-2">Hand Embroidery Mastery</h5>
                          <div className="text-sm text-emerald-700">LEGENDARY • 12 weeks</div>
                          <div className="text-xs text-emerald-600">Master Philippe Dubois</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-emerald-800 mb-2">Italian Leather Crafting</h5>
                          <div className="text-sm text-emerald-700">HERITAGE • 8 weeks</div>
                          <div className="text-xs text-emerald-600">Master Isabella Montecroce</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-emerald-800 mb-2">Precision Pattern Making</h5>
                          <div className="text-sm text-emerald-700">ADVANCED+ • 6 weeks</div>
                          <div className="text-xs text-emerald-600">Master Chen Wei-Ming</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Microscope className="h-5 w-5 mr-2 text-emerald-400" />
                    Technique Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-emerald-300 mb-3">Mastery Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Complexity Level:</span>
                          <span className="text-emerald-400 font-medium">Ultra Advanced</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Artisan Hours:</span>
                          <span className="text-teal-400 font-medium">340+ hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Heritage Preservation:</span>
                          <span className="text-green-400 font-medium">99.2%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Master Certification:</span>
                          <span className="text-blue-400 font-medium">Level 10</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-emerald-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Technique Analysis</div>
                          <div className="text-sm text-gray-400">AI-powered craftsmanship intelligence</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Master Artisan Access</div>
                          <div className="text-sm text-gray-400">Direct connection to heritage craftspeople</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Heritage Documentation</div>
                          <div className="text-sm text-gray-400">Complete technique preservation system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {exploreTechniquesStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setExploreTechniquesStep(exploreTechniquesStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {exploreTechniquesStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access master craftsmanship intelligence?</div>
                    <div className="text-lg font-bold text-black">
                      340+ artisan hours • Level 10 mastery • 99.2% heritage preservation
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white hover:from-emerald-700 hover:to-teal-600"
                  onClick={() => {
                    if (exploreTechniquesStep < 4) {
                      setExploreTechniquesStep(exploreTechniquesStep + 1);
                    } else {
                      // Complete technique mastery activation
                      toast({
                        title: "🔬 Master Craftsmanship Intelligence Activated!",
                        description: "Advanced technique analysis activated with artisan access, heritage preservation, and mastery certification.",
                      });
                      setIsExploreTechniquesModalOpen(false);
                      setExploreTechniquesStep(1);
                    }
                  }}
                >
                  {exploreTechniquesStep === 4 ? (
                    <>
                      <Award className="h-4 w-4 mr-2" />
                      Activate Master Access
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Presale Items Details Modal */}
      <Dialog open={isViewPresaleModalOpen} onOpenChange={setIsViewPresaleModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <CreditCard className="h-6 w-6 mr-2 text-violet-600" />
              Presale Intelligence Hub - Step {viewPresaleStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= viewPresaleStep ? 'bg-gradient-to-r from-violet-600 to-purple-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < viewPresaleStep ? 'bg-gradient-to-r from-violet-600 to-purple-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {viewPresaleStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💎 Exclusive Presale Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced presale analytics with exclusive runway access, designer priority reservations, and comprehensive luxury acquisition intelligence</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                    <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Elite Presale Access
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-violet-700">Access Level:</span>
                        <span className="font-bold text-violet-900">Ultra VIP</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-violet-700">Early Access Window:</span>
                        <span className="font-bold text-violet-900">48 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-violet-700">Exclusive Pieces:</span>
                        <span className="font-bold text-violet-900">127 items</span>
                      </div>
                      <Progress value={98} className="h-2" />
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                    <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                      <Gem className="h-5 w-5 mr-2" />
                      Runway Priority
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Priority Rank:</span>
                        <span className="font-bold text-purple-900">Tier 1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Reserved Allocation:</span>
                        <span className="font-bold text-purple-900">Guaranteed</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Price Advantage:</span>
                        <span className="font-bold text-purple-900">-15%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-violet-400" />
                    Presale Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-violet-400">127</div>
                      <div className="text-sm text-gray-300">Exclusive Pieces</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">48hr</div>
                      <div className="text-sm text-gray-300">Early Access</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">15%</div>
                      <div className="text-sm text-gray-300">Price Advantage</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">Tier 1</div>
                      <div className="text-sm text-gray-300">Priority Level</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewPresaleStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🔮 AI Presale Curation</h3>
                  <p className="text-gray-600 mb-6">Advanced AI-powered presale analysis with personalized runway recommendations, trend forecasting, and exclusive luxury intelligence</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                      <Zap className="h-4 w-4 mr-2" />
                      Presale Intelligence
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-indigo-700">AI Confidence:</span>
                        <span className="font-medium">98.9%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Demand Prediction:</span>
                        <span className="font-medium">Ultra High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Sellout Probability:</span>
                        <span className="font-medium">96%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-fuchsia-50 border border-fuchsia-200 rounded-lg">
                    <h4 className="font-semibold text-fuchsia-800 mb-3 flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Market Prediction
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-fuchsia-700">Investment Potential:</span>
                        <span className="font-medium">Exceptional</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-fuchsia-700">Resale Premium:</span>
                        <span className="font-medium">+450%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-fuchsia-700">Market Timing:</span>
                        <span className="font-medium">Perfect</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
                    <h4 className="font-semibold text-pink-800 mb-3 flex items-center">
                      <Diamond className="h-4 w-4 mr-2" />
                      Exclusivity Score
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-pink-700">Rarity Index:</span>
                        <span className="font-medium">Ultra Rare</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Limited Edition:</span>
                        <span className="font-medium">Yes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Heritage Value:</span>
                        <span className="font-medium">10/10</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Gift className="h-5 w-5 mr-2" />
                    Personalized Presale Opportunities
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Runway Matches</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Haute Couture Evening:</span>
                          <span className="font-medium text-violet-600">Perfect match</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Designer Collaboration:</span>
                          <span className="font-medium text-purple-600">97% match</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Limited Edition Series:</span>
                          <span className="font-medium text-fuchsia-600">94% match</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sustainable Luxury:</span>
                          <span className="font-medium text-pink-600">91% match</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Exclusive Benefits</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>VIP Presale Access:</span>
                          <span className="font-medium">48hr Priority</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Price Protection:</span>
                          <span className="font-medium">-15% Advantage</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Guaranteed Allocation:</span>
                          <span className="font-medium">Tier 1 Status</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Personal Styling:</span>
                          <span className="font-medium">Complimentary</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewPresaleStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎯 VIP Presale Experience</h3>
                  <p className="text-gray-600 mb-6">Comprehensive VIP presale experience with exclusive designer access, priority reservations, and luxury concierge services</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-lg">
                    <h4 className="font-bold text-slate-800 text-lg mb-4 flex items-center">
                      <Package className="h-5 w-5 mr-2" />
                      VIP Presale Package
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-slate-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-slate-800">Designer Preview</div>
                          <div className="text-sm text-slate-600">Exclusive</div>
                        </div>
                        <div className="text-sm text-slate-700">Private collection previews and designer consultations</div>
                        <div className="mt-2">
                          <div className="text-xs text-slate-600 mb-1">Access Level</div>
                          <Progress value={100} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-slate-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-slate-800">Priority Reservations</div>
                          <div className="text-sm text-slate-600">Guaranteed</div>
                        </div>
                        <div className="text-sm text-slate-700">Reserved allocation for all presale items</div>
                        <div className="mt-2">
                          <div className="text-xs text-slate-600 mb-1">Priority Level</div>
                          <Progress value={100} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-slate-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-slate-800">Styling Consultation</div>
                          <div className="text-sm text-slate-600">Complimentary</div>
                        </div>
                        <div className="text-sm text-slate-700">Personal styling and wardrobe integration</div>
                        <div className="mt-2">
                          <div className="text-xs text-slate-600 mb-1">Service Quality</div>
                          <Progress value={100} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg">
                    <h4 className="font-bold text-orange-800 text-lg mb-4 flex items-center">
                      <Shield className="h-5 w-5 mr-2" />
                      Investment Protection
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-orange-600 mb-1">Price Protection</div>
                        <div className="text-2xl font-bold text-orange-800">15%</div>
                        <div className="text-xs text-orange-600">Guaranteed discount on retail pricing</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-orange-600 mb-1">Authenticity Guarantee</div>
                        <div className="text-2xl font-bold text-orange-800">100%</div>
                        <div className="text-xs text-orange-600">Verified designer authenticity</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-orange-600 mb-1">Return Protection</div>
                        <div className="text-2xl font-bold text-orange-800">30 Days</div>
                        <div className="text-xs text-orange-600">Full refund protection period</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-violet-400" />
                    Presale Access Tiers
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Standard Presale</div>
                      <div className="text-2xl font-bold text-gray-400">Basic</div>
                      <div className="text-xs text-gray-500">Limited selection, standard pricing</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Premium Presale</div>
                      <div className="text-2xl font-bold text-blue-400">Enhanced</div>
                      <div className="text-xs text-blue-300">Extended selection, priority access</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-violet-400">
                      <div className="text-sm text-violet-300 mb-2">VIP Presale Access</div>
                      <div className="text-2xl font-bold text-violet-400">Ultimate</div>
                      <div className="text-xs text-violet-300">Complete collection, guaranteed allocation</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewPresaleStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💼 Complete Presale Portfolio</h3>
                  <p className="text-gray-600 mb-6">Comprehensive presale intelligence with investment analysis, collection optimization, and exclusive runway acquisition management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-sky-50 to-sky-100 border border-sky-200 rounded-lg">
                    <h4 className="font-bold text-sky-800 text-lg mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Investment Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-sky-200 rounded-lg">
                        <div className="font-medium text-sky-800 mb-2">Presale Portfolio Value</div>
                        <div className="text-2xl font-bold text-sky-600">$278,900</div>
                        <div className="text-sm text-sky-700">Total exclusive presale investment</div>
                      </div>
                      <div className="p-4 bg-white border border-sky-200 rounded-lg">
                        <div className="font-medium text-sky-800 mb-2">Projected Premium</div>
                        <div className="text-lg font-bold text-sky-600">450%</div>
                        <div className="text-sm text-sky-700">Expected resale appreciation</div>
                      </div>
                      <div className="p-4 bg-white border border-sky-200 rounded-lg">
                        <div className="font-medium text-sky-800 mb-2">Investment Grade</div>
                        <div className="text-lg font-bold text-sky-600">AAA+</div>
                        <div className="text-sm text-sky-700">Ultra-premium investment classification</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg">
                    <h4 className="font-bold text-red-800 text-lg mb-4 flex items-center">
                      <Flame className="h-5 w-5 mr-2" />
                      Presale Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-red-600 mb-1">VIP Presale Status</div>
                        <div className="text-2xl font-bold text-red-800">Tier 1</div>
                        <div className="text-xs text-red-600">Maximum presale privileges</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-red-600 mb-1">Active Reservations</div>
                        <div className="text-2xl font-bold text-red-800">27</div>
                        <div className="text-xs text-red-600">Runway pieces reserved for presale</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-red-600 mb-1">Curation Accuracy</div>
                        <div className="text-2xl font-bold text-red-800">98.9%</div>
                        <div className="text-xs text-red-600">AI-powered presale matching</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-violet-200 rounded-lg">
                  <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Available Presale Collections
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-violet-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-violet-800 mb-2">Chanel FW 2024</h5>
                          <div className="text-sm text-violet-700">ULTRA-EXCLUSIVE • €52,000</div>
                          <div className="text-xs text-violet-600">8 pieces available</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-violet-800 mb-2">Dior Couture Collection</h5>
                          <div className="text-sm text-violet-700">LIMITED • €38,500</div>
                          <div className="text-xs text-violet-600">12 pieces available</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-violet-800 mb-2">Hermès Special Edition</h5>
                          <div className="text-sm text-violet-700">RARE • €89,200</div>
                          <div className="text-xs text-violet-600">4 pieces available</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <CreditCard className="h-5 w-5 mr-2 text-violet-400" />
                    Presale Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-violet-300 mb-3">Elite Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Presale Status:</span>
                          <span className="text-violet-400 font-medium">Tier 1 VIP</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Early Access Window:</span>
                          <span className="text-purple-400 font-medium">48 hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Price Advantage:</span>
                          <span className="text-green-400 font-medium">-15%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Investment Grade:</span>
                          <span className="text-blue-400 font-medium">AAA+</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-violet-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Presale Analytics</div>
                          <div className="text-sm text-gray-400">AI-powered demand prediction & curation</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Exclusive Designer Access</div>
                          <div className="text-sm text-gray-400">Direct runway collection previews</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Investment Protection</div>
                          <div className="text-sm text-gray-400">Price protection & authenticity guarantee</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {viewPresaleStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setViewPresaleStep(viewPresaleStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {viewPresaleStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access VIP presale intelligence?</div>
                    <div className="text-lg font-bold text-black">
                      48hr priority access • 15% price advantage • Tier 1 status
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-violet-600 to-purple-500 text-white hover:from-violet-700 hover:to-purple-600"
                  onClick={() => {
                    if (viewPresaleStep < 4) {
                      setViewPresaleStep(viewPresaleStep + 1);
                    } else {
                      // Complete presale intelligence activation
                      toast({
                        title: "💎 VIP Presale Intelligence Activated!",
                        description: "Elite presale intelligence activated with designer access, priority reservations, and investment protection.",
                      });
                      setIsViewPresaleModalOpen(false);
                      setViewPresaleStep(1);
                    }
                  }}
                >
                  {viewPresaleStep === 4 ? (
                    <>
                      <Diamond className="h-4 w-4 mr-2" />
                      Activate Presale VIP
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}