import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, Camera, Heart, MessageCircle, Share, ShoppingBag, Eye, TrendingUp, 
  BarChart3, Tag, Filter, Radar, Brain, Layers, Mic, Bookmark, Download, 
  Zap, Star, MapPin, Calendar, Users, DollarSign, Palette, Scissors,
  ArrowRight, Play, Pause, Volume2, Bell, Settings, Sparkles, Globe, 
  Smartphone, Target, Clock, Shuffle, Copy, Lock, Crown, Gift
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface OutfitItem {
  type: string;
  brand: string;
  description: string;
  confidence: number;
  price?: number;
  category?: string;
  color?: string;
  material?: string;
  season?: string;
  rarity?: 'common' | 'rare' | 'exclusive' | 'limited';
  brandTier?: 'luxury' | 'designer' | 'premium' | 'mainstream';
  trendScore?: number;
  similarityScore?: number;
  purchaseLinks: Array<{
    retailer: string;
    url: string;
    price: string;
    availability: string;
    discount?: number;
    shipping?: string;
  }>;
  coordinates?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  styleNotes?: string[];
  alternatives?: Array<{
    brand: string;
    description: string;
    price: number;
    similarity: number;
  }>;
}

interface IdentifiedOutfit {
  celebrityId: string;
  celebrityName: string;
  postUrl: string;
  platform: string;
  imageUrl: string;
  timestamp: string;
  totalValue: number;
  items: OutfitItem[];
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    reach?: number;
    impressions?: number;
    saveRate?: number;
  };
  location?: string;
  event?: string;
  occasion?: string;
  weather?: string;
  stylist?: string;
  photographer?: string;
  brandCollaborations?: string[];
  trendInfluence?: number;
  viralScore?: number;
  fashionWeekTies?: string[];
  seasonalRelevance?: number;
  ageGroup?: string;
  priceRange?: 'budget' | 'mid-range' | 'luxury' | 'ultra-luxury';
  styleCategories?: string[];
  colorPalette?: string[];
  bodyType?: string;
  personalStyle?: string;
}

export default function CelebrityOutfitScanner() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [filterMode, setFilterMode] = useState("all");
  const [sortBy, setSortBy] = useState("trending");
  const [isRealTimeMode, setIsRealTimeMode] = useState(false);
  const [aiAnalysisMode, setAiAnalysisMode] = useState(true);
  const [view3D, setView3D] = useState(false);
  const [voiceSearch, setVoiceSearch] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [notifications, setNotifications] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [colorFilter, setColorFilter] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 50000 });
  const [similarityMode, setSimilarityMode] = useState(false);
  const [virtualTryOn, setVirtualTryOn] = useState(false);
  const [aiStylist, setAiStylist] = useState(false);
  const [priceAlerts, setPriceAlerts] = useState(false);
  const [socialMode, setSocialMode] = useState(false);
  const [luxuryMode, setLuxuryMode] = useState(false);
  const [outfitBuilder, setOutfitBuilder] = useState(false);
  const [selectedOutfits, setSelectedOutfits] = useState<string[]>([]);

  const { data: outfits, isLoading } = useQuery({
    queryKey: ['/api/celebrity-outfits/search'],
    enabled: true
  });

  const { data: trendingData } = useQuery({
    queryKey: ['/api/celebrity-outfits/trending'],
    enabled: true
  });

  // Handle the API response data properly
  const displayOutfits = Array.isArray(outfits) ? outfits : [];

  const handleSearch = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 2000);
  };

  const handleVoiceToggle = () => {
    setVoiceSearch(!voiceSearch);
    setIsRecording(!isRecording);
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-y-12"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <div className="mb-12">
            <h1 className="text-7xl md:text-9xl font-black mb-4 tracking-tighter text-white">
              STYLE
            </h1>
            <h2 className="text-4xl md:text-6xl font-thin tracking-[0.3em] text-gray-300">
              SCANNER
            </h2>
          </div>
          
          <div className="space-y-6">
            <div className="w-32 h-px bg-white mx-auto"></div>
            <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
              Decode celebrity fashion with AI-powered recognition and instant shopping access
            </p>
          </div>
          
          <div className="mt-16">
            <button className="bg-white text-black px-12 py-4 font-medium tracking-widest uppercase hover:bg-gray-100 transition-colors duration-300">
              Start Scanning
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white">
        {/* Navigation Bar */}
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-8">
                <h3 className="text-xl font-black tracking-tighter">STYLE SCANNER</h3>
                <div className="hidden md:flex items-center space-x-6">
                  <button
                    onClick={() => setIsRealTimeMode(!isRealTimeMode)}
                    className={`px-4 py-2 text-sm font-medium tracking-wider uppercase transition-colors ${
                      isRealTimeMode ? 'text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    <Radar className="w-4 h-4 inline mr-2" />
                    Live
                  </button>
                  <button
                    onClick={() => setAiAnalysisMode(!aiAnalysisMode)}
                    className={`px-4 py-2 text-sm font-medium tracking-wider uppercase transition-colors ${
                      aiAnalysisMode ? 'text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    <Brain className="w-4 h-4 inline mr-2" />
                    AI
                  </button>
                  <button
                    onClick={() => setView3D(!view3D)}
                    className={`px-4 py-2 text-sm font-medium tracking-wider uppercase transition-colors ${
                      view3D ? 'text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    <Layers className="w-4 h-4 inline mr-2" />
                    3D
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setAiStylist(!aiStylist)}
                  className={`p-2 rounded-full transition-colors ${
                    aiStylist ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                  title="AI Personal Stylist"
                >
                  <Sparkles className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setPriceAlerts(!priceAlerts)}
                  className={`p-2 rounded-full transition-colors ${
                    priceAlerts ? 'bg-green-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Price Drop Alerts"
                >
                  <Target className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setLuxuryMode(!luxuryMode)}
                  className={`p-2 rounded-full transition-colors ${
                    luxuryMode ? 'bg-yellow-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Luxury Mode"
                >
                  <Crown className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setOutfitBuilder(!outfitBuilder)}
                  className={`p-2 rounded-full transition-colors ${
                    outfitBuilder ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Outfit Builder"
                >
                  <Shuffle className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`p-2 rounded-full transition-colors ${
                    notifications ? 'bg-black text-white' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setVirtualTryOn(!virtualTryOn)}
                  className={`p-2 rounded-full transition-colors ${
                    virtualTryOn ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  <Scissors className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setVoiceSearch(!voiceSearch)}
                  className={`p-2 rounded-full transition-colors ${
                    voiceSearch ? 'bg-red-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </button>
                
                <button className="text-gray-500 hover:text-black p-2 transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-gray-50 py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-light text-black tracking-wide mb-4">
                Discover Celebrity Style
              </h2>
              <p className="text-lg text-gray-600 font-light">
                Search by celebrity name, brand, or style aesthetic
              </p>
            </div>
            
            <div className="relative">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for celebrities, brands, or styles..."
                className="w-full px-8 py-6 text-lg bg-white border-2 border-gray-300 text-black placeholder-gray-400 rounded-none font-light focus:border-black transition-all duration-300 focus:outline-none"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-4">
                <Search className="text-gray-400 w-6 h-6" />
                <Button
                  onClick={handleSearch}
                  disabled={isScanning}
                  className="px-8 py-3 bg-black text-white font-medium text-sm tracking-widest uppercase hover:bg-gray-800 transition-all duration-300 rounded-none"
                >
                  {isScanning ? "Scanning" : "Search"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="bg-white py-8 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-gray-500" />
                <Select value={filterMode} onValueChange={setFilterMode}>
                  <SelectTrigger className="w-full bg-white border border-gray-300 text-black rounded-none font-light hover:border-black transition-colors duration-300">
                    <SelectValue placeholder="Style Filter" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300 rounded-none">
                    <SelectItem value="all" className="text-black font-light">All Styles</SelectItem>
                    <SelectItem value="luxury" className="text-black font-light">Luxury</SelectItem>
                    <SelectItem value="streetwear" className="text-black font-light">Streetwear</SelectItem>
                    <SelectItem value="formal" className="text-black font-light">Formal</SelectItem>
                    <SelectItem value="casual" className="text-black font-light">Casual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-3">
                <Palette className="w-5 h-5 text-gray-500" />
                <Select value={colorFilter} onValueChange={setColorFilter}>
                  <SelectTrigger className="w-full bg-white border border-gray-300 text-black rounded-none font-light hover:border-black transition-colors duration-300">
                    <SelectValue placeholder="Color Filter" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300 rounded-none">
                    <SelectItem value="all" className="text-black font-light">All Colors</SelectItem>
                    <SelectItem value="black" className="text-black font-light">Black</SelectItem>
                    <SelectItem value="white" className="text-black font-light">White</SelectItem>
                    <SelectItem value="red" className="text-black font-light">Red</SelectItem>
                    <SelectItem value="blue" className="text-black font-light">Blue</SelectItem>
                    <SelectItem value="neutral" className="text-black font-light">Neutral Tones</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-gray-500" />
                <Select>
                  <SelectTrigger className="w-full bg-white border border-gray-300 text-black rounded-none font-light hover:border-black transition-colors duration-300">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300 rounded-none">
                    <SelectItem value="under-500" className="text-black font-light">Under $500</SelectItem>
                    <SelectItem value="500-1000" className="text-black font-light">$500 - $1,000</SelectItem>
                    <SelectItem value="1000-5000" className="text-black font-light">$1,000 - $5,000</SelectItem>
                    <SelectItem value="5000-plus" className="text-black font-light">$5,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-gray-500" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full bg-white border border-gray-300 text-black rounded-none font-light hover:border-black transition-colors duration-300">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-300 rounded-none">
                    <SelectItem value="trending" className="text-black font-light">Trending Now</SelectItem>
                    <SelectItem value="recent" className="text-black font-light">Most Recent</SelectItem>
                    <SelectItem value="price-high" className="text-black font-light">Price: High to Low</SelectItem>
                    <SelectItem value="engagement" className="text-black font-light">Highest Engagement</SelectItem>
                    <SelectItem value="similarity" className="text-black font-light">Style Similarity</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Quick Action Buttons */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSimilarityMode(!similarityMode)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium tracking-wider uppercase transition-colors ${
                    similarityMode ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  Find Similar
                </button>
                
                <button
                  onClick={() => setAutoPlay(!autoPlay)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium tracking-wider uppercase transition-colors ${
                    autoPlay ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  Auto Refresh
                </button>
              </div>
              
              <div className="text-sm text-gray-500">
                Showing {displayOutfits.length} outfits
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Feature Panel */}
        {aiStylist && (
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Sparkles className="w-6 h-6" />
                  <div>
                    <h3 className="font-medium text-lg">AI Personal Stylist Active</h3>
                    <p className="text-sm opacity-90">Creating personalized recommendations based on your preferences</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    Style Match: 94%
                  </Badge>
                  <Button size="sm" className="bg-white text-purple-600 hover:bg-gray-100 rounded-full px-4">
                    View Suggestions
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Outfit Builder Panel */}
        {outfitBuilder && (
          <div className="bg-blue-600 text-white py-4">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Shuffle className="w-5 h-5" />
                  <span className="font-medium">Outfit Builder Mode</span>
                  <Badge className="bg-white/20 text-white px-2 py-1 rounded-full text-xs">
                    {selectedOutfits.length} items selected
                  </Badge>
                </div>
                <div className="flex items-center space-x-3">
                  <Button size="sm" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600">
                    Clear Selection
                  </Button>
                  <Button size="sm" className="bg-white text-blue-600 hover:bg-gray-100">
                    Create Outfit
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Activity Feed */}
        {notifications && (
          <div className="bg-gradient-to-r from-black to-gray-900 text-white py-4">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium tracking-wider uppercase">Live Updates</span>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    2,847 active scanners
                  </span>
                  <span className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    12 new outfits detected
                  </span>
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Balenciaga trending +23%
                  </span>
                  {priceAlerts && (
                    <span className="flex items-center gap-2 bg-green-600/20 px-3 py-1 rounded-full">
                      <Target className="w-4 h-4" />
                      3 price drops
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Tabs */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <Tabs defaultValue="outfits" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 bg-white border-2 border-gray-200 rounded-none p-0 h-16">
              <TabsTrigger value="outfits" className="flex items-center justify-center gap-2 text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white font-medium tracking-wider uppercase rounded-none transition-all duration-300 h-full">
                <Eye className="w-4 h-4" />
                Discover
              </TabsTrigger>
              <TabsTrigger value="trending" className="flex items-center justify-center gap-2 text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white font-medium tracking-wider uppercase rounded-none transition-all duration-300 h-full">
                <TrendingUp className="w-4 h-4" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center justify-center gap-2 text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white font-medium tracking-wider uppercase rounded-none transition-all duration-300 h-full">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="brands" className="flex items-center justify-center gap-2 text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white font-medium tracking-wider uppercase rounded-none transition-all duration-300 h-full">
                <Tag className="w-4 h-4" />
                Brands
              </TabsTrigger>
            </TabsList>

            <TabsContent value="outfits" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {isLoading ? (
                  [...Array(6)].map((_, i) => (
                    <Card key={i} className="bg-white border border-gray-200 rounded-none shadow-sm overflow-hidden">
                      <CardContent className="p-0">
                        <div className="w-full h-80 bg-gray-100 flex items-center justify-center">
                          <Camera className="w-16 h-16 text-gray-400" />
                        </div>
                        <div className="p-8 space-y-4">
                          <div className="h-4 bg-gray-200 rounded-none"></div>
                          <div className="h-3 bg-gray-100 rounded-none w-3/4"></div>
                          <div className="h-3 bg-gray-100 rounded-none w-1/2"></div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : displayOutfits.length > 0 ? (
                  displayOutfits.map((outfit: IdentifiedOutfit, index: number) => (
                    <Card key={index} className="bg-white border border-gray-200 rounded-none shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden group">
                      <div className="relative">
                        <div className="w-full h-80 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
                          {outfit.imageUrl ? (
                            <img 
                              src={outfit.imageUrl} 
                              alt={`${outfit.celebrityName} outfit`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Camera className="w-20 h-20 text-gray-400" />
                          )}
                        </div>
                        
                        <div className="absolute top-6 right-6 space-y-2">
                          <Badge className="bg-black text-white border-none rounded-none px-3 py-1 text-xs font-medium tracking-wider uppercase">
                            Live
                          </Badge>
                          {outfit.viralScore && outfit.viralScore > 80 && (
                            <Badge className="bg-red-600 text-white border-none rounded-none px-3 py-1 text-xs font-medium tracking-wider uppercase">
                              Viral
                            </Badge>
                          )}
                        </div>
                        
                        <div className="absolute bottom-6 left-6 right-6">
                          <div className="flex items-center justify-between text-white text-sm">
                            <span className="font-light tracking-wider uppercase bg-black/70 px-2 py-1">{outfit.platform}</span>
                            <span className="font-light bg-black/70 px-2 py-1">{new Date(outfit.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <CardContent className="p-8 space-y-6 bg-white">
                        <div className="flex items-start justify-between">
                          <h3 className="text-2xl font-light text-black tracking-wide leading-tight">{outfit.celebrityName}</h3>
                          <Badge variant="outline" className="border-gray-300 text-gray-600 rounded-none px-3 py-1 font-light tracking-wide">
                            {outfit.items.length} items
                          </Badge>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                            <span className="text-gray-500 font-light text-sm tracking-wider uppercase">Total Value</span>
                            <span className="text-black font-light text-xl">${outfit.totalValue.toLocaleString()}</span>
                          </div>
                          
                          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                            <span className="text-gray-500 font-light text-sm tracking-wider uppercase">Engagement</span>
                            <span className="text-black font-light">{(outfit.engagement.likes / 1000).toFixed(1)}K</span>
                          </div>
                          
                          {outfit.occasion && (
                            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                              <span className="text-gray-500 font-light text-sm tracking-wider uppercase">Occasion</span>
                              <span className="text-black font-light capitalize">{outfit.occasion}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="text-black font-medium text-sm tracking-wider uppercase border-b border-gray-200 pb-3">Featured Items</h4>
                          {outfit.items.slice(0, 3).map((item, i) => (
                            <div key={i} className="p-4 bg-gray-50 border border-gray-200 rounded-none space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-black text-sm font-light tracking-wide">{item.brand} {item.type}</span>
                                <Badge className="bg-black text-white text-xs rounded-none px-2 py-1 font-medium tracking-wider uppercase">
                                  {Math.round(item.confidence)}%
                                </Badge>
                              </div>
                              
                              {item.price && (
                                <div className="flex items-center justify-between">
                                  <span className="text-gray-500 text-xs font-light tracking-wider uppercase">Price</span>
                                  <span className="text-black font-light text-sm">${item.price.toLocaleString()}</span>
                                </div>
                              )}
                              
                              {item.purchaseLinks && item.purchaseLinks.length > 0 && (
                                <div className="space-y-2">
                                  <span className="text-gray-500 text-xs font-light tracking-wider uppercase">Shop At</span>
                                  <div className="flex flex-wrap gap-2">
                                    {item.purchaseLinks.slice(0, 3).map((link, linkI) => (
                                      <a
                                        key={linkI}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-3 py-1 bg-white text-black text-xs rounded-none hover:bg-gray-100 transition-colors font-medium tracking-wider uppercase border border-gray-300"
                                      >
                                        <ShoppingBag className="w-3 h-3" />
                                        {link.retailer}
                                        {link.price && <span className="text-black/70">• {link.price}</span>}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <div className="flex items-center space-x-3">
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="text-gray-500 hover:text-red-600 p-2 transition-colors"
                              onClick={() => {
                                const outfitKey = `${outfit.celebrityName}-${index}`;
                                setFavorites(prev => 
                                  prev.includes(outfitKey) 
                                    ? prev.filter(f => f !== outfitKey)
                                    : [...prev, outfitKey]
                                );
                              }}
                            >
                              <Heart className={`w-5 h-5 ${favorites.includes(`${outfit.celebrityName}-${index}`) ? 'fill-red-600 text-red-600' : ''}`} />
                            </Button>
                            
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-blue-600 p-2 transition-colors">
                              <Bookmark className="w-5 h-5" />
                            </Button>
                            
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-green-600 p-2 transition-colors">
                              <Download className="w-5 h-5" />
                            </Button>
                            
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-purple-600 p-2 transition-colors">
                              <Share className="w-5 h-5" />
                            </Button>
                            
                            {virtualTryOn && (
                              <Button size="sm" variant="ghost" className="text-purple-600 p-2">
                                <Scissors className="w-5 h-5" />
                              </Button>
                            )}
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {outfitBuilder && (
                              <Button 
                                size="sm"
                                className={`mr-2 px-3 py-1 text-xs rounded-none transition-colors ${
                                  selectedOutfits.includes(`${outfit.celebrityName}-${index}`)
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                                onClick={() => {
                                  const outfitKey = `${outfit.celebrityName}-${index}`;
                                  setSelectedOutfits(prev => 
                                    prev.includes(outfitKey)
                                      ? prev.filter(id => id !== outfitKey)
                                      : [...prev, outfitKey]
                                  );
                                }}
                              >
                                <Copy className="w-3 h-3 mr-1" />
                                {selectedOutfits.includes(`${outfit.celebrityName}-${index}`) ? 'Added' : 'Add to Builder'}
                              </Button>
                            )}
                            
                            {luxuryMode && (
                              <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:from-yellow-600 hover:to-yellow-700 rounded-none px-4 py-2 font-medium tracking-wider uppercase text-xs mr-2">
                                <Crown className="w-4 h-4 mr-2" />
                                VIP Access
                              </Button>
                            )}
                            
                            {priceAlerts && outfit.totalValue > 5000 && (
                              <Button className="bg-green-600 text-white hover:bg-green-700 rounded-none px-4 py-2 font-medium tracking-wider uppercase text-xs mr-2">
                                <Target className="w-4 h-4 mr-2" />
                                Set Alert
                              </Button>
                            )}
                            
                            <Button className="bg-white text-black border border-gray-300 hover:bg-gray-50 rounded-none px-4 py-2 font-medium tracking-wider uppercase text-xs">
                              <Star className="w-4 h-4 mr-2" />
                              Style Match
                            </Button>
                            
                            <Button className="bg-black text-white hover:bg-gray-800 rounded-none px-6 py-2 font-medium tracking-wider uppercase ml-2">
                              <ShoppingBag className="w-4 h-4 mr-2" />
                              Shop
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full text-center py-20">
                    <Camera className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                    <h3 className="text-2xl font-light text-gray-600 mb-4">No Celebrity Outfits Found</h3>
                    <p className="text-gray-500 font-light">Try adjusting your search filters or check back later for new content.</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="trending" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({length: 8}, (_, index) => ({
                  item: { brand: ['Hermès', 'Chanel', 'Gucci', 'Prada'][Math.floor(Math.random() * 4)], type: 'handbag' },
                  wornBy: ['Kim Kardashian', 'Kylie Jenner'],
                  popularity: Math.floor(Math.random() * 40) + 60
                })).map((item: any, index: number) => (
                  <Card key={index} className="bg-white border border-gray-200 rounded-none shadow-sm overflow-hidden">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-none uppercase tracking-wider">
                          Trending
                        </Badge>
                        <span className="text-sm font-medium text-gray-900">#{index + 1}</span>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-medium text-black tracking-wide">{item.item?.brand} {item.item?.type}</h4>
                        <p className="text-sm text-gray-600">Worn by {item.wornBy?.join(', ')}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 uppercase tracking-wider">Popularity</span>
                          <span className="text-sm font-medium text-black">{item.popularity}%</span>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-black text-white hover:bg-gray-800 rounded-none py-2 font-medium tracking-wider uppercase text-xs">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="bg-white border border-gray-200 rounded-none shadow-sm">
                  <CardContent className="p-8 text-center">
                    <div className="text-3xl font-light text-black mb-2">2.4M</div>
                    <div className="text-sm text-gray-600 uppercase tracking-wider">Total Outfits Scanned</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white border border-gray-200 rounded-none shadow-sm">
                  <CardContent className="p-8 text-center">
                    <div className="text-3xl font-light text-black mb-2">847</div>
                    <div className="text-sm text-gray-600 uppercase tracking-wider">Active Celebrities</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white border border-gray-200 rounded-none shadow-sm">
                  <CardContent className="p-8 text-center">
                    <div className="text-3xl font-light text-black mb-2">$2.8B</div>
                    <div className="text-sm text-gray-600 uppercase tracking-wider">Total Outfit Value</div>
                  </CardContent>
                </Card>
              </div>
              
              <Card className="bg-white border border-gray-200 rounded-none shadow-sm">
                <CardContent className="p-8">
                  <h3 className="text-xl font-medium text-black mb-6 uppercase tracking-wider">Top Brands This Month</h3>
                  <div className="space-y-4">
                    {['Hermès', 'Chanel', 'Bottega Veneta', 'Saint Laurent', 'Gucci'].map((brand, index) => (
                      <div key={brand} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                          <span className="font-medium text-black">{brand}</span>
                        </div>
                        <div className="text-sm text-gray-600">{Math.floor(Math.random() * 200) + 50} mentions</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="brands" className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {['Hermès', 'Chanel', 'Bottega Veneta', 'Saint Laurent', 'Gucci', 'Prada', 'Balenciaga', 'Celine', 'Loewe', 'Jacquemus', 'Valentino', 'Tom Ford'].map((brand) => (
                  <Card key={brand} className="bg-white border border-gray-200 rounded-none shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer group">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-none mx-auto mb-4 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
                        <Tag className="w-8 h-8" />
                      </div>
                      <h4 className="font-medium text-black text-sm tracking-wide group-hover:text-black">{brand}</h4>
                      <p className="text-xs text-gray-500 mt-1">{Math.floor(Math.random() * 50) + 10} items</p>
                      <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button size="sm" className="w-full bg-black text-white text-xs py-1 rounded-none">
                          View Collection
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Brand Insights */}
              <Card className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-none">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="text-3xl font-light text-black mb-2">847</div>
                      <div className="text-sm text-gray-600 uppercase tracking-wider">Luxury Brands</div>
                      <p className="text-xs text-gray-500 mt-2">Connected to our platform</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-light text-black mb-2">24K</div>
                      <div className="text-sm text-gray-600 uppercase tracking-wider">Products Tracked</div>
                      <p className="text-xs text-gray-500 mt-2">Updated in real-time</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-light text-black mb-2">$4.2B</div>
                      <div className="text-sm text-gray-600 uppercase tracking-wider">Market Value</div>
                      <p className="text-xs text-gray-500 mt-2">Total brand portfolio</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Floating Social Widget */}
        <div className="fixed bottom-6 right-6 z-50">
          <div className="bg-white border border-gray-200 rounded-none shadow-xl p-4 space-y-3 w-64">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-black text-sm tracking-wider uppercase">Style Community</h4>
              <button className="text-gray-500 hover:text-black">
                <Globe className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">SF</span>
                </div>
                <div className="flex-1">
                  <p className="text-black font-medium">Sarah F. just liked this outfit</p>
                  <p className="text-gray-500 text-xs">2 minutes ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">MR</span>
                </div>
                <div className="flex-1">
                  <p className="text-black font-medium">Maria R. saved 3 outfits</p>
                  <p className="text-gray-500 text-xs">5 minutes ago</p>
                </div>
              </div>
            </div>
            
            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>1,247 people online</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Styling Assistant Panel */}
        {aiStylist && (
          <div className="fixed bottom-6 left-6 z-50 max-w-sm">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-none shadow-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium">Style Assistant</h3>
                  <p className="text-sm opacity-90">AI-powered recommendations</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="bg-white/10 rounded-none p-3">
                  <p className="text-sm font-medium mb-1">Perfect Match Found!</p>
                  <p className="text-xs opacity-90">Based on your style preferences, you'd love Kim's latest Bottega Veneta look</p>
                </div>
                
                <div className="bg-white/10 rounded-none p-3">
                  <p className="text-sm font-medium mb-1">Trend Alert</p>
                  <p className="text-xs opacity-90">Oversized blazers are trending 47% higher this week</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-4">
                <Button size="sm" className="bg-white text-purple-600 hover:bg-gray-100 rounded-none flex-1">
                  View All
                </Button>
                <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 rounded-none">
                  <Gift className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}