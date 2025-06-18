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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 text-black relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Elegant Fashion Header */}
        <div className="text-center mb-20 relative">
          <div className="mb-8">
            <h1 className="text-6xl md:text-7xl font-thin mb-4 tracking-wide text-slate-900 leading-tight">
              CELEBRITY
            </h1>
            <h2 className="text-4xl md:text-5xl font-light tracking-wider text-slate-700 italic">
              Style Scanner
            </h2>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <p className="text-lg text-slate-600 font-light tracking-wide leading-relaxed max-w-2xl mx-auto">
              Discover the fashion secrets behind celebrity style with our advanced AI-powered platform
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-slate-500 font-light">
              <span>Real-time Analysis</span>
              <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
              <span>Luxury Marketplace</span>
              <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
              <span>Trend Forecasting</span>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>
        </div>

        {/* Sophisticated Control Panel */}
        <div className="flex items-center justify-center space-x-6 mb-16">
          <button
            onClick={() => setIsRealTimeMode(!isRealTimeMode)}
            className={`flex items-center gap-3 px-8 py-4 rounded-full font-light text-sm tracking-wide transition-all duration-500 border ${
              isRealTimeMode 
              ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <Radar className="w-4 h-4" />
            Live Mode
          </button>
          
          <button
            onClick={() => setAiAnalysisMode(!aiAnalysisMode)}
            className={`flex items-center gap-3 px-8 py-4 rounded-full font-light text-sm tracking-wide transition-all duration-500 border ${
              aiAnalysisMode 
              ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <Brain className="w-4 h-4" />
            AI Analysis
          </button>
          
          <button
            onClick={() => setView3D(!view3D)}
            className={`flex items-center gap-3 px-8 py-4 rounded-full font-light text-sm tracking-wide transition-all duration-500 border ${
              view3D 
              ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <Layers className="w-4 h-4" />
            3D View
          </button>
          
          <button
            onClick={() => setVoiceSearch(!voiceSearch)}
            className={`flex items-center gap-3 px-8 py-4 rounded-full font-light text-sm tracking-wide transition-all duration-500 border ${
              voiceSearch 
              ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <Mic className="w-4 h-4" />
            Voice Search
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

        {/* Refined Search Interface */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by celebrity, brand, or style..."
              className="w-full px-8 py-6 text-lg bg-white border-2 border-slate-200 text-slate-800 placeholder-slate-400 rounded-2xl font-light tracking-wide focus:border-slate-400 transition-all duration-300 shadow-lg"
            />
            <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex items-center space-x-3">
              <Search className="text-slate-400 w-5 h-5" />
              <Button
                onClick={handleSearch}
                disabled={isScanning}
                className="px-6 py-2 bg-slate-900 text-white font-light text-sm tracking-wide rounded-full hover:bg-slate-800 transition-all duration-300 shadow-md"
              >
                {isScanning ? "Analyzing..." : "Discover"}
              </Button>
            </div>
          </div>
        </div>

        {/* Elegant Filters */}
        <div className="flex items-center justify-between mb-12 max-w-6xl mx-auto">
          <div className="flex items-center space-x-8">
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="text-slate-700 font-light text-sm tracking-wide">Filter by Style</span>
            </div>
            
            <Select value={filterMode} onValueChange={setFilterMode}>
              <SelectTrigger className="w-48 bg-white border border-slate-200 text-slate-800 rounded-lg font-light">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-slate-200 rounded-xl shadow-xl">
                <SelectItem value="all" className="text-slate-800 font-light">All Styles</SelectItem>
                <SelectItem value="luxury" className="text-slate-800 font-light">Luxury</SelectItem>
                <SelectItem value="streetwear" className="text-slate-800 font-light">Streetwear</SelectItem>
                <SelectItem value="formal" className="text-slate-800 font-light">Formal</SelectItem>
                <SelectItem value="casual" className="text-slate-800 font-light">Casual</SelectItem>
                <SelectItem value="vintage" className="text-slate-800 font-light">Vintage</SelectItem>
                <SelectItem value="avant-garde" className="text-slate-800 font-light">Avant-garde</SelectItem>
                <SelectItem value="minimalist" className="text-slate-800 font-light">Minimalist</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-4 h-4 text-slate-500" />
              <span className="text-slate-700 font-light text-sm tracking-wide">Sort by</span>
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-56 bg-white border border-slate-200 text-slate-800 rounded-lg font-light">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-slate-200 rounded-xl shadow-xl">
                <SelectItem value="trending" className="text-slate-800 font-light">Trending Now</SelectItem>
                <SelectItem value="recent" className="text-slate-800 font-light">Most Recent</SelectItem>
                <SelectItem value="price-high" className="text-slate-800 font-light">Price: High to Low</SelectItem>
                <SelectItem value="price-low" className="text-slate-800 font-light">Price: Low to High</SelectItem>
                <SelectItem value="engagement" className="text-slate-800 font-light">Highest Engagement</SelectItem>
                <SelectItem value="influence" className="text-slate-800 font-light">Trend Influence</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div>
          <Tabs defaultValue="outfits" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white border border-slate-200 rounded-2xl p-2 shadow-lg">
              <TabsTrigger value="outfits" className="text-slate-600 data-[state=active]:bg-slate-900 data-[state=active]:text-white font-light tracking-wide rounded-xl transition-all duration-300">
                <Eye className="w-4 h-4 mr-2" />
                Discover
              </TabsTrigger>
              <TabsTrigger value="trending" className="text-slate-600 data-[state=active]:bg-slate-900 data-[state=active]:text-white font-light tracking-wide rounded-xl transition-all duration-300">
                <TrendingUp className="w-4 h-4 mr-2" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-slate-600 data-[state=active]:bg-slate-900 data-[state=active]:text-white font-light tracking-wide rounded-xl transition-all duration-300">
                <BarChart3 className="w-4 h-4 mr-2" />
                Insights
              </TabsTrigger>
              <TabsTrigger value="brands" className="text-slate-600 data-[state=active]:bg-slate-900 data-[state=active]:text-white font-light tracking-wide rounded-xl transition-all duration-300">
                <Tag className="w-4 h-4 mr-2" />
                Brands
              </TabsTrigger>
            </TabsList>

            <TabsContent value="outfits" className="space-y-6">
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="bg-white border border-slate-200 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500">
                      <CardContent className="p-8">
                        <div className="w-full h-72 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl mb-6 flex items-center justify-center">
                          <Camera className="w-12 h-12 text-slate-400" />
                        </div>
                        <div className="space-y-4">
                          <div className="h-4 bg-slate-200 rounded-full" />
                          <div className="h-3 bg-slate-100 rounded-full w-3/4" />
                          <div className="h-3 bg-slate-100 rounded-full w-1/2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {outfits?.map((outfit: IdentifiedOutfit, index: number) => (
                    <Card key={index} className="bg-white border border-slate-200 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                      <div className="relative">
                        <div className="w-full h-72 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                          <Camera className="w-16 h-16 text-white/40" />
                        </div>
                        
                        <div className="absolute top-6 right-6 space-y-2">
                          <Badge className="bg-slate-900 text-white border-none rounded-full px-3 py-1 text-xs font-light tracking-wide">
                            Live
                          </Badge>
                          {outfit.viralScore && outfit.viralScore > 80 && (
                            <Badge className="bg-red-500 text-white border-none rounded-full px-3 py-1 text-xs font-light tracking-wide">
                              Viral
                            </Badge>
                          )}
                        </div>
                        
                        <div className="absolute bottom-6 left-6 right-6">
                          <div className="flex items-center justify-between text-white/90 text-sm">
                            <span className="font-light tracking-wide">{outfit.platform}</span>
                            <span className="font-light">{new Date(outfit.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <CardContent className="p-8 space-y-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-2xl font-light text-slate-900 tracking-wide">{outfit.celebrityName}</h3>
                          <Badge variant="outline" className="border-slate-300 text-slate-600 rounded-full px-3 py-1 font-light">
                            {outfit.items.length} pieces
                          </Badge>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500 font-light text-sm tracking-wide">Total Value</span>
                            <span className="text-slate-900 font-light text-xl">${outfit.totalValue.toLocaleString()}</span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500 font-light text-sm tracking-wide">Engagement</span>
                            <span className="text-slate-900 font-light">{(outfit.engagement.likes / 1000).toFixed(1)}K likes</span>
                          </div>
                          
                          {outfit.occasion && (
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500 font-light text-sm tracking-wide">Occasion</span>
                              <span className="text-slate-900 font-light capitalize">{outfit.occasion}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
                        
                        <div className="space-y-4">
                          <h4 className="text-slate-900 font-light text-sm tracking-wide">Featured Items</h4>
                          {outfit.items.slice(0, 3).map((item, i) => (
                            <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-slate-800 text-sm font-light">{item.brand} {item.type}</span>
                                <Badge className="bg-slate-900 text-white text-xs rounded-full px-2 py-1 font-light">
                                  {item.confidence}% match
                                </Badge>
                              </div>
                              
                              {item.price && (
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500 text-xs font-light tracking-wide">Price</span>
                                  <span className="text-slate-800 font-light text-sm">${item.price.toLocaleString()}</span>
                                </div>
                              )}
                              
                              {item.purchaseLinks && item.purchaseLinks.length > 0 && (
                                <div className="space-y-2">
                                  <span className="text-slate-500 text-xs font-light tracking-wide">Available at</span>
                                  <div className="flex flex-wrap gap-2">
                                    {item.purchaseLinks.slice(0, 3).map((link, linkI) => (
                                      <a
                                        key={linkI}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-3 py-1 bg-slate-900 text-white text-xs rounded-full hover:bg-slate-800 transition-colors font-light tracking-wide"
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
                        
                        <div className="flex items-center justify-between pt-4">
                          <div className="flex items-center space-x-4">
                            <Button size="sm" variant="ghost" className="text-slate-500 hover:text-slate-700 p-2">
                              <Heart className="w-5 h-5" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-slate-500 hover:text-slate-700 p-2">
                              <MessageCircle className="w-5 h-5" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-slate-500 hover:text-slate-700 p-2">
                              <Share className="w-5 h-5" />
                            </Button>
                          </div>
                          
                          <Button className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-6 py-2 font-light tracking-wide">
                            <ShoppingBag className="w-4 h-4 mr-2" />
                            Shop Look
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