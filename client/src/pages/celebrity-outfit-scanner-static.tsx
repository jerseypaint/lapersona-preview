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
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Main Header */}
        <div className="text-center mb-16 relative">
          <h1 className="text-7xl md:text-8xl font-black mb-8 tracking-tighter relative">
            <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
              CELEBRITY
            </span>
            <br />
            <span className="bg-gradient-to-r from-gray-200 via-white to-gray-400 bg-clip-text text-transparent">
              SCANNER
            </span>
          </h1>

          <div className="space-y-4">
            <p className="text-xl md:text-2xl text-white/80 font-mono tracking-wide max-w-4xl mx-auto leading-relaxed">
              AI-POWERED FASHION INTELLIGENCE PLATFORM
            </p>
            <p className="text-lg text-white/60 font-mono max-w-3xl mx-auto">
              ADVANCED CELEBRITY STYLE RECOGNITION • REAL-TIME TREND ANALYSIS • LUXURY MARKETPLACE INTEGRATION
            </p>
          </div>
        </div>

        {/* Premium Control Panel */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          <button
            onClick={() => setIsRealTimeMode(!isRealTimeMode)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
              isRealTimeMode 
              ? 'bg-green-500/20 text-green-400 border-green-400/50' 
              : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            <Radar className="w-4 h-4" />
            LIVE MODE
          </button>
          
          <button
            onClick={() => setAiAnalysisMode(!aiAnalysisMode)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
              aiAnalysisMode 
              ? 'bg-purple-500/20 text-purple-400 border-purple-400/50' 
              : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            <Brain className="w-4 h-4" />
            AI ANALYSIS
          </button>
          
          <button
            onClick={() => setView3D(!view3D)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
              view3D 
              ? 'bg-blue-500/20 text-blue-400 border-blue-400/50' 
              : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            <Layers className="w-4 h-4" />
            3D VIEW
          </button>
          
          <button
            onClick={() => setVoiceSearch(!voiceSearch)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
              voiceSearch 
              ? 'bg-red-500/20 text-red-400 border-red-400/50' 
              : 'bg-black/60 text-white border-white/30'
            } border`}
          >
            <Mic className="w-4 h-4" />
            VOICE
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

        {/* Search Interface */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          <div className="relative flex-1 max-w-2xl">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter celebrity name, brand, or style description..."
              className="w-full px-6 py-4 text-lg bg-black/60 border-white/30 text-white placeholder-white/50 backdrop-blur-xl font-mono"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 w-6 h-6" />
          </div>
          
          <Button
            onClick={handleSearch}
            disabled={isScanning}
            className="px-8 py-4 bg-gradient-to-r from-white to-gray-200 text-black font-mono text-lg shadow-2xl hover:shadow-white/25 transition-all duration-300"
          >
            {isScanning ? (
              <div className="flex items-center gap-2">
                <Scan className="w-5 h-5" />
                SCANNING...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                ANALYZE
              </div>
            )}
          </Button>
        </div>

        {/* Filters and Sort */}
        <div className="flex items-center justify-between mb-8 bg-black/40 p-4 rounded-xl border border-white/20 backdrop-blur-xl">
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-white/60" />
              <span className="text-white/80 font-mono text-sm">FILTERS:</span>
            </div>
            
            <Select value={filterMode} onValueChange={setFilterMode}>
              <SelectTrigger className="w-40 bg-black/60 border-white/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-white/20">
                <SelectItem value="all" className="text-white">All Styles</SelectItem>
                <SelectItem value="luxury" className="text-white">Luxury Only</SelectItem>
                <SelectItem value="streetwear" className="text-white">Streetwear</SelectItem>
                <SelectItem value="formal" className="text-white">Formal</SelectItem>
                <SelectItem value="casual" className="text-white">Casual</SelectItem>
                <SelectItem value="vintage" className="text-white">Vintage</SelectItem>
                <SelectItem value="avant-garde" className="text-white">Avant-garde</SelectItem>
                <SelectItem value="minimalist" className="text-white">Minimalist</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-white/60" />
              <span className="text-white/80 font-mono text-sm">SORT BY:</span>
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-black/60 border-white/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-white/20">
                <SelectItem value="trending" className="text-white">Trending</SelectItem>
                <SelectItem value="recent" className="text-white">Most Recent</SelectItem>
                <SelectItem value="price-high" className="text-white">Price: High to Low</SelectItem>
                <SelectItem value="price-low" className="text-white">Price: Low to High</SelectItem>
                <SelectItem value="engagement" className="text-white">Highest Engagement</SelectItem>
                <SelectItem value="influence" className="text-white">Trend Influence</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div>
          <Tabs defaultValue="outfits" className="space-y-6">
            <TabsList className="grid w-full grid-cols-8 bg-gradient-to-r from-black/90 via-black/95 to-black/90 border-white/20 backdrop-blur-lg">
              <TabsTrigger value="outfits" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-white/15 data-[state=active]:to-white/5 data-[state=active]:text-white font-mono tracking-wide">
                <Eye className="w-4 h-4 mr-1" />
                SCAN
              </TabsTrigger>
              <TabsTrigger value="trending" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-black/80 data-[state=active]:to-white/10 data-[state=active]:text-white font-mono tracking-wide">
                <TrendingUp className="w-4 h-4 mr-1" />
                VIRAL
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-white/15 data-[state=active]:to-white/5 data-[state=active]:text-white font-mono tracking-wide">
                <BarChart3 className="w-4 h-4 mr-1" />
                ANALYTICS
              </TabsTrigger>
              <TabsTrigger value="brands" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-black/80 data-[state=active]:to-white/10 data-[state=active]:text-white font-mono tracking-wide">
                <Tag className="w-4 h-4 mr-1" />
                BRANDS
              </TabsTrigger>
              <TabsTrigger value="ai-builder" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple/15 data-[state=active]:to-purple/5 data-[state=active]:text-white font-mono tracking-wide">
                <Brain className="w-4 h-4 mr-1" />
                AI BUILD
              </TabsTrigger>
              <TabsTrigger value="live-feed" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-green/15 data-[state=active]:to-green/5 data-[state=active]:text-white font-mono tracking-wide">
                <Radar className="w-4 h-4 mr-1" />
                LIVE
              </TabsTrigger>
              <TabsTrigger value="ar-studio" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink/15 data-[state=active]:to-pink/5 data-[state=active]:text-white font-mono tracking-wide">
                <Gamepad2 className="w-4 h-4 mr-1" />
                AR STUDIO
              </TabsTrigger>
              <TabsTrigger value="neural" className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow/15 data-[state=active]:to-yellow/5 data-[state=active]:text-white font-mono tracking-wide">
                <Lightning className="w-4 h-4 mr-1" />
                NEURAL
              </TabsTrigger>
            </TabsList>

            <TabsContent value="outfits" className="space-y-6">
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-xl">
                      <CardContent className="p-6">
                        <div className="w-full h-64 bg-white/10 rounded-lg mb-4" />
                        <div className="space-y-2">
                          <div className="h-4 bg-white/20 rounded" />
                          <div className="h-4 bg-white/10 rounded w-3/4" />
                          <div className="h-4 bg-white/10 rounded w-1/2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {outfits?.map((outfit: IdentifiedOutfit, index: number) => (
                    <Card key={index} className="bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-xl hover:border-white/40 transition-all duration-300 overflow-hidden group">
                      <div className="relative">
                        <div className="w-full h-64 bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                          <Camera className="w-16 h-16 text-white/30" />
                        </div>
                        
                        <div className="absolute top-4 right-4 space-y-2">
                          <Badge className="bg-green-500/20 text-green-400 border-green-400/50">
                            LIVE
                          </Badge>
                          {outfit.viralScore && outfit.viralScore > 80 && (
                            <Badge className="bg-red-500/20 text-red-400 border-red-400/50">
                              VIRAL
                            </Badge>
                          )}
                        </div>
                        
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between text-white/80 text-sm">
                            <span className="font-mono">{outfit.platform.toUpperCase()}</span>
                            <span className="font-mono">{new Date(outfit.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-bold text-white">{outfit.celebrityName}</h3>
                          <Badge variant="outline" className="border-white/30 text-white">
                            {outfit.items.length} ITEMS
                          </Badge>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-white/70 font-mono text-sm">TOTAL VALUE</span>
                            <span className="text-white font-mono text-lg">${outfit.totalValue.toLocaleString()}</span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-white/70 font-mono text-sm">ENGAGEMENT</span>
                            <span className="text-white font-mono">{(outfit.engagement.likes / 1000).toFixed(1)}K</span>
                          </div>
                          
                          {outfit.occasion && (
                            <div className="flex items-center justify-between">
                              <span className="text-white/70 font-mono text-sm">OCCASION</span>
                              <span className="text-white font-mono">{outfit.occasion.toUpperCase()}</span>
                            </div>
                          )}
                        </div>
                        
                        <Separator className="bg-white/20" />
                        
                        <div className="space-y-2">
                          <h4 className="text-white font-mono text-sm">KEY ITEMS</h4>
                          {outfit.items.slice(0, 3).map((item, i) => (
                            <div key={i} className="p-3 bg-white/5 rounded border border-white/10 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-white/90 text-sm font-medium">{item.brand} {item.type}</span>
                                <Badge className="bg-white/10 text-white/80 text-xs">
                                  {item.confidence}% MATCH
                                </Badge>
                              </div>
                              
                              {item.price && (
                                <div className="flex items-center justify-between">
                                  <span className="text-white/70 text-xs">PRICE</span>
                                  <span className="text-white font-mono text-sm">${item.price.toLocaleString()}</span>
                                </div>
                              )}
                              
                              {item.purchaseLinks && item.purchaseLinks.length > 0 && (
                                <div className="space-y-1">
                                  <span className="text-white/70 text-xs">SHOP NOW</span>
                                  <div className="flex flex-wrap gap-1">
                                    {item.purchaseLinks.slice(0, 3).map((link, linkI) => (
                                      <a
                                        key={linkI}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-2 py-1 bg-white/10 text-white/90 text-xs rounded hover:bg-white/20 transition-colors"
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
                        
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="ghost" className="text-white/60 hover:text-white">
                              <Heart className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-white/60 hover:text-white">
                              <MessageCircle className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-white/60 hover:text-white">
                              <Share className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <Button size="sm" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                            <ShoppingBag className="w-4 h-4 mr-2" />
                            SHOP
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