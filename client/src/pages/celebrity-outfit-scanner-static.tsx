import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Heart, MessageCircle, Share, Search, ShoppingBag, Eye, TrendingUp, Sparkles, Zap, Scan, Cpu, Stars, Wand2, Target, Clock, DollarSign, Tag, Users, Camera, MapPin, Calendar, Star, BarChart3, ArrowUpRight, ExternalLink, Info, Filter, Layers, Play, Pause, RotateCw, Download, Bookmark, Globe, Mic, Video, Image, Palette, Settings, RefreshCw, Binary, Radar, Fingerprint, Brain, Maximize, Minimize, Volume2, VolumeX, Monitor, Smartphone, Tablet, Gamepad2, Shuffle, SkipBack, SkipForward, FastForward, Rewind, Repeat, Lock, Unlock, Shield, Activity, Zap as Lightning, Wifi, WifiOff, Bluetooth, Battery, Sun, Moon, CloudRain, Wind, Thermometer, Compass } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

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
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [selectedCelebrity, setSelectedCelebrity] = useState<string | null>(null);
  const [isRealTimeMode, setIsRealTimeMode] = useState(false);
  const [aiAnalysisMode, setAiAnalysisMode] = useState(false);
  const [view3D, setView3D] = useState(false);
  const [filterMode, setFilterMode] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceSearch, setVoiceSearch] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [deviceMode, setDeviceMode] = useState('desktop');
  const [predictiveMode, setPredictiveMode] = useState(false);
  const [weatherContext, setWeatherContext] = useState('sunny');
  const [timeOfDay, setTimeOfDay] = useState('day');
  const [autoRefresh, setAutoRefresh] = useState(false);

  const { data: outfits, isLoading } = useQuery<IdentifiedOutfit[]>({
    queryKey: ['/api/celebrity-outfits/search'],
  });

  const { data: trendingData } = useQuery<{
    trending: Array<{ item: OutfitItem; appearances: number; growthRate: number; }>
  }>({
    queryKey: ['/api/celebrity-outfits/trending'],
  });

  const handleSearch = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 3000);
  };

  const handleVoiceSearch = () => {
    setVoiceSearch(!voiceSearch);
    setIsRecording(!isRecording);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Bold Fashion Header */}
        <div className="text-center mb-24 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent blur-3xl"></div>
          <div className="relative">
            <h1 className="text-8xl md:text-9xl font-black mb-6 tracking-tighter bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              STYLE
            </h1>
            <h2 className="text-5xl md:text-6xl font-light tracking-widest text-gray-300 mb-8">
              INTELLIGENCE
            </h2>
            
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent mx-auto"></div>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                Decode celebrity fashion with cutting-edge AI analysis
              </p>
              <div className="flex items-center justify-center space-x-12 text-sm text-gray-500 uppercase tracking-widest">
                <span>Instant Recognition</span>
                <span className="w-2 h-2 bg-white rounded-full opacity-50"></span>
                <span>Global Marketplace</span>
                <span className="w-2 h-2 bg-white rounded-full opacity-50"></span>
                <span>Trend Prediction</span>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Control Panel */}
        <div className="flex items-center justify-center space-x-8 mb-20">
          <button
            onClick={() => setIsRealTimeMode(!isRealTimeMode)}
            className={`group relative px-10 py-4 bg-gradient-to-r from-gray-900 to-black border border-gray-700 rounded-none text-sm font-medium tracking-widest uppercase transition-all duration-700 hover:border-white overflow-hidden ${
              isRealTimeMode ? 'text-black bg-white border-white' : 'text-white'
            }`}
          >
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <div className="relative flex items-center gap-3 group-hover:text-black">
              <Radar className="w-4 h-4" />
              Live Mode
            </div>
          </button>
          
          <button
            onClick={() => setAiAnalysisMode(!aiAnalysisMode)}
            className={`group relative px-10 py-4 bg-gradient-to-r from-gray-900 to-black border border-gray-700 rounded-none text-sm font-medium tracking-widest uppercase transition-all duration-700 hover:border-white overflow-hidden ${
              aiAnalysisMode ? 'text-black bg-white border-white' : 'text-white'
            }`}
          >
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <div className="relative flex items-center gap-3 group-hover:text-black">
              <Brain className="w-4 h-4" />
              AI Analysis
            </div>
          </button>
          
          <button
            onClick={() => setView3D(!view3D)}
            className={`group relative px-10 py-4 bg-gradient-to-r from-gray-900 to-black border border-gray-700 rounded-none text-sm font-medium tracking-widest uppercase transition-all duration-700 hover:border-white overflow-hidden ${
              view3D ? 'text-black bg-white border-white' : 'text-white'
            }`}
          >
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <div className="relative flex items-center gap-3 group-hover:text-black">
              <Layers className="w-4 h-4" />
              3D View
            </div>
          </button>
          
          <button
            onClick={() => setVoiceSearch(!voiceSearch)}
            className={`group relative px-10 py-4 bg-gradient-to-r from-gray-900 to-black border border-gray-700 rounded-none text-sm font-medium tracking-widest uppercase transition-all duration-700 hover:border-white overflow-hidden ${
              voiceSearch ? 'text-black bg-white border-white' : 'text-white'
            }`}
          >
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <div className="relative flex items-center gap-3 group-hover:text-black">
              <Mic className="w-4 h-4" />
              Voice Search
            </div>
          </button>
        </div>
        
        {/* Advanced System Controls */}
        <div className="flex items-center justify-center space-x-3 mt-6">
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
              isFullscreen ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400/50' : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </button>
          
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
              soundEnabled ? 'bg-orange-500/20 text-orange-400 border-orange-400/50' : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          
          <Select value={deviceMode} onValueChange={setDeviceMode}>
            <SelectTrigger className="w-40 bg-black/60 border-white/30 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black/95 border-white/20">
              <SelectItem value="desktop" className="text-white"><Monitor className="w-4 h-4 mr-2 inline" />Desktop</SelectItem>
              <SelectItem value="mobile" className="text-white"><Smartphone className="w-4 h-4 mr-2 inline" />Mobile</SelectItem>
              <SelectItem value="tablet" className="text-white"><Tablet className="w-4 h-4 mr-2 inline" />Tablet</SelectItem>
            </SelectContent>
          </Select>
          
          <button
            onClick={() => setPredictiveMode(!predictiveMode)}
            className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
              predictiveMode ? 'bg-purple-500/20 text-purple-400 border-purple-400/50' : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            <Activity className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
              autoRefresh ? 'bg-green-500/20 text-green-400 border-green-400/50' : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            <Repeat className="w-5 h-5" />
          </button>
        </div>
        
        {/* Environmental Context Panel */}
        <div className="mt-8 p-6 bg-gradient-to-r from-black/80 via-black/90 to-black/80 rounded-xl border border-white/20 backdrop-blur-xl">
          <h3 className="text-white font-mono text-lg mb-4 flex items-center gap-2">
            <Compass className="w-5 h-5" />
            ENVIRONMENTAL CONTEXT MATRIX
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-mono">WEATHER</label>
              <Select value={weatherContext} onValueChange={setWeatherContext}>
                <SelectTrigger className="bg-black/60 border-white/30 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-black/95 border-white/20">
                  <SelectItem value="sunny" className="text-white"><Sun className="w-4 h-4 mr-2 inline" />Sunny</SelectItem>
                  <SelectItem value="rainy" className="text-white"><CloudRain className="w-4 h-4 mr-2 inline" />Rainy</SelectItem>
                  <SelectItem value="windy" className="text-white"><Wind className="w-4 h-4 mr-2 inline" />Windy</SelectItem>
                  <SelectItem value="cold" className="text-white"><Thermometer className="w-4 h-4 mr-2 inline" />Cold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-mono">TIME</label>
              <Select value={timeOfDay} onValueChange={setTimeOfDay}>
                <SelectTrigger className="bg-black/60 border-white/30 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-black/95 border-white/20">
                  <SelectItem value="day" className="text-white"><Sun className="w-4 h-4 mr-2 inline" />Daytime</SelectItem>
                  <SelectItem value="night" className="text-white"><Moon className="w-4 h-4 mr-2 inline" />Nighttime</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-mono">CONNECTION</label>
              <div className="flex items-center gap-2 p-2 bg-black/60 rounded-lg border border-white/30">
                <Wifi className="w-4 h-4 text-green-400" />
                <span className="text-white text-sm font-mono">ONLINE</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-mono">POWER</label>
              <div className="flex items-center gap-2 p-2 bg-black/60 rounded-lg border border-white/30">
                <Battery className="w-4 h-4 text-green-400" />
                <span className="text-white text-sm font-mono">100%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Search Interface */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="relative group">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search celebrity, brand, or style..."
              className="w-full px-12 py-8 text-xl bg-black border-2 border-gray-800 text-white placeholder-gray-500 rounded-none font-light tracking-wider focus:border-white transition-all duration-500 focus:outline-none"
            />
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex items-center space-x-6">
              <Search className="text-gray-500 w-6 h-6 group-focus-within:text-white transition-colors duration-300" />
              <Button
                onClick={handleSearch}
                disabled={isScanning}
                className="px-8 py-3 bg-white text-black font-medium text-sm tracking-widest uppercase hover:bg-gray-200 transition-all duration-300 rounded-none"
              >
                {isScanning ? "Scanning" : "Search"}
              </Button>
            </div>
          </div>
        </div>

        {/* Minimal Filters */}
        <div className="flex items-center justify-between mb-16 max-w-6xl mx-auto border-b border-gray-800 pb-8">
          <div className="flex items-center space-x-12">
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="text-white font-medium text-sm tracking-widest uppercase">Style Filter</span>
            </div>
            
            <Select value={filterMode} onValueChange={setFilterMode}>
              <SelectTrigger className="w-56 bg-black border border-gray-700 text-white rounded-none font-light hover:border-white transition-colors duration-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black border-gray-700 rounded-none">
                <SelectItem value="all" className="text-white font-light hover:bg-gray-800">All Styles</SelectItem>
                <SelectItem value="luxury" className="text-white font-light hover:bg-gray-800">Luxury</SelectItem>
                <SelectItem value="streetwear" className="text-white font-light hover:bg-gray-800">Streetwear</SelectItem>
                <SelectItem value="formal" className="text-white font-light hover:bg-gray-800">Formal</SelectItem>
                <SelectItem value="casual" className="text-white font-light hover:bg-gray-800">Casual</SelectItem>
                <SelectItem value="vintage" className="text-white font-light hover:bg-gray-800">Vintage</SelectItem>
                <SelectItem value="avant-garde" className="text-white font-light hover:bg-gray-800">Avant-garde</SelectItem>
                <SelectItem value="minimalist" className="text-white font-light hover:bg-gray-800">Minimalist</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-12">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-5 h-5 text-gray-500" />
              <span className="text-white font-medium text-sm tracking-widest uppercase">Sort Order</span>
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-64 bg-black border border-gray-700 text-white rounded-none font-light hover:border-white transition-colors duration-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black border-gray-700 rounded-none">
                <SelectItem value="trending" className="text-white font-light hover:bg-gray-800">Trending Now</SelectItem>
                <SelectItem value="recent" className="text-white font-light hover:bg-gray-800">Most Recent</SelectItem>
                <SelectItem value="price-high" className="text-white font-light hover:bg-gray-800">Price: High to Low</SelectItem>
                <SelectItem value="price-low" className="text-white font-light hover:bg-gray-800">Price: Low to High</SelectItem>
                <SelectItem value="engagement" className="text-white font-light hover:bg-gray-800">Highest Engagement</SelectItem>
                <SelectItem value="influence" className="text-white font-light hover:bg-gray-800">Trend Influence</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div>
          <Tabs defaultValue="outfits" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-black border-2 border-gray-800 rounded-none p-1">
              <TabsTrigger value="outfits" className="text-gray-400 data-[state=active]:bg-white data-[state=active]:text-black font-medium tracking-widest uppercase rounded-none transition-all duration-500 py-4">
                <Eye className="w-4 h-4 mr-3" />
                Discover
              </TabsTrigger>
              <TabsTrigger value="trending" className="text-gray-400 data-[state=active]:bg-white data-[state=active]:text-black font-medium tracking-widest uppercase rounded-none transition-all duration-500 py-4">
                <TrendingUp className="w-4 h-4 mr-3" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-gray-400 data-[state=active]:bg-white data-[state=active]:text-black font-medium tracking-widest uppercase rounded-none transition-all duration-500 py-4">
                <BarChart3 className="w-4 h-4 mr-3" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="brands" className="text-gray-400 data-[state=active]:bg-white data-[state=active]:text-black font-medium tracking-widest uppercase rounded-none transition-all duration-500 py-4">
                <Tag className="w-4 h-4 mr-3" />
                Brands
              </TabsTrigger>
            </TabsList>

            <TabsContent value="outfits" className="space-y-6">
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="bg-gray-900 border border-gray-700 rounded-none shadow-2xl hover:shadow-white/10 transition-all duration-700 overflow-hidden">
                      <CardContent className="p-0">
                        <div className="w-full h-80 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border-b border-gray-700">
                          <Camera className="w-16 h-16 text-gray-600" />
                        </div>
                        <div className="p-8 space-y-6">
                          <div className="h-3 bg-gray-700 rounded-none" />
                          <div className="h-2 bg-gray-800 rounded-none w-3/4" />
                          <div className="h-2 bg-gray-800 rounded-none w-1/2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {outfits?.map((outfit: IdentifiedOutfit, index: number) => (
                    <Card key={index} className="bg-gray-900 border border-gray-700 rounded-none shadow-2xl hover:shadow-white/10 transition-all duration-700 overflow-hidden group">
                      <div className="relative">
                        <div className="w-full h-80 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                          <Camera className="w-20 h-20 text-gray-600" />
                        </div>
                        
                        <div className="absolute top-8 right-8 space-y-3">
                          <Badge className="bg-white text-black border-none rounded-none px-4 py-2 text-xs font-medium tracking-widest uppercase">
                            Live
                          </Badge>
                          {outfit.viralScore && outfit.viralScore > 80 && (
                            <Badge className="bg-red-600 text-white border-none rounded-none px-4 py-2 text-xs font-medium tracking-widest uppercase">
                              Viral
                            </Badge>
                          )}
                        </div>
                        
                        <div className="absolute bottom-8 left-8 right-8">
                          <div className="flex items-center justify-between text-white text-sm">
                            <span className="font-light tracking-wider uppercase">{outfit.platform}</span>
                            <span className="font-light">{new Date(outfit.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <CardContent className="p-10 space-y-8 bg-white">
                        <div className="flex items-start justify-between">
                          <h3 className="text-2xl font-light text-black tracking-wider leading-tight">{outfit.celebrityName}</h3>
                          <Badge variant="outline" className="border-gray-400 text-gray-600 rounded-none px-4 py-1 font-light tracking-wide">
                            {outfit.items.length} items
                          </Badge>
                        </div>
                        
                        <div className="space-y-6">
                          <div className="flex items-center justify-between border-b border-gray-300 pb-3">
                            <span className="text-gray-600 font-light text-sm tracking-widest uppercase">Total Value</span>
                            <span className="text-black font-light text-xl">${outfit.totalValue.toLocaleString()}</span>
                          </div>
                          
                          <div className="flex items-center justify-between border-b border-gray-300 pb-3">
                            <span className="text-gray-600 font-light text-sm tracking-widest uppercase">Engagement</span>
                            <span className="text-black font-light">{(outfit.engagement.likes / 1000).toFixed(1)}K</span>
                          </div>
                          
                          {outfit.occasion && (
                            <div className="flex items-center justify-between border-b border-gray-300 pb-3">
                              <span className="text-gray-600 font-light text-sm tracking-widest uppercase">Occasion</span>
                              <span className="text-black font-light capitalize">{outfit.occasion}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-6">
                          <h4 className="text-black font-medium text-sm tracking-widest uppercase border-b border-gray-300 pb-3">Featured Items</h4>
                          {outfit.items.slice(0, 3).map((item, i) => (
                            <div key={i} className="p-6 bg-gray-100 border border-gray-300 rounded-none space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-black text-sm font-light tracking-wide">{item.brand} {item.type}</span>
                                <Badge className="bg-black text-white text-xs rounded-none px-3 py-1 font-medium tracking-widest uppercase">
                                  {item.confidence}%
                                </Badge>
                              </div>
                              
                              {item.price && (
                                <div className="flex items-center justify-between">
                                  <span className="text-gray-600 text-xs font-light tracking-widest uppercase">Price</span>
                                  <span className="text-black font-light text-sm">${item.price.toLocaleString()}</span>
                                </div>
                              )}
                              
                              {item.purchaseLinks && item.purchaseLinks.length > 0 && (
                                <div className="space-y-3">
                                  <span className="text-gray-600 text-xs font-light tracking-widest uppercase">Shop At</span>
                                  <div className="flex flex-wrap gap-3">
                                    {item.purchaseLinks.slice(0, 3).map((link, linkI) => (
                                      <a
                                        key={linkI}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-xs rounded-none hover:bg-gray-800 transition-colors font-medium tracking-widest uppercase"
                                      >
                                        <ShoppingBag className="w-3 h-3" />
                                        {link.retailer}
                                        {link.price && <span className="text-white/70">• {link.price}</span>}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between pt-6 border-t border-gray-300">
                          <div className="flex items-center space-x-6">
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-black p-3">
                              <Heart className="w-5 h-5" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-black p-3">
                              <MessageCircle className="w-5 h-5" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-black p-3">
                              <Share className="w-5 h-5" />
                            </Button>
                          </div>
                          
                          <Button className="bg-black text-white hover:bg-gray-800 rounded-none px-8 py-3 font-medium tracking-widest uppercase">
                            <ShoppingBag className="w-4 h-4 mr-3" />
                            Shop
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Other tabs would be implemented here with similar static structure */}
          </Tabs>
        </div>
      </div>
    </div>
  );
}