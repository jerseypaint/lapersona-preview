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
  Smartphone, Target, Clock, Shuffle, Copy, Lock, Crown, Gift, Cpu, 
  Wand2, Scan, Bot, Atom, Dna, Waves, Rocket, Diamond, Infinity,
  Gauge, Database, Network, Flashlight, Orbit, Fingerprint, Monitor,
  User, Shield, CheckCircle, Save, FileText, Folder, Archive, Layout, History,
  Link, Activity, BarChart, ChartLine, Lightbulb, Cog, PieChart, Calculator,
  Wrench, Trophy, Megaphone, Handshake, RotateCcw, RefreshCw, FileTemplate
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

export default function INeedIt() {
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
  const [quantumScanning, setQuantumScanning] = useState(false);
  const [neuralAnalysis, setNeuralAnalysis] = useState(false);
  const [realTimeTracking, setRealTimeTracking] = useState(false);
  const [fashionDNA, setFashionDNA] = useState(false);
  const [deepLearning, setDeepLearning] = useState(false);
  const [marketIntelligence, setMarketIntelligence] = useState(false);
  const [showScanningModal, setShowScanningModal] = useState(false);
  const [scanningProgress, setScanningProgress] = useState(0);
  const [scanningPhase, setScanningPhase] = useState('preparing');
  const [activeTab, setActiveTab] = useState('scanner');
  const [showBrandPortalModal, setShowBrandPortalModal] = useState(false);
  const [brandActiveTab, setBrandActiveTab] = useState('overview');
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [creatorActiveTab, setCreatorActiveTab] = useState('overview');
  const [showBrandPartnerModal, setShowBrandPartnerModal] = useState(false);
  const [partnerActiveTab, setPartnerActiveTab] = useState('overview');
  const [showSimilarityModal, setShowSimilarityModal] = useState(false);
  const [similarityTab, setSimilarityTab] = useState('overview');
  const [showAutoRefreshModal, setShowAutoRefreshModal] = useState(false);
  const [autoRefreshTab, setAutoRefreshTab] = useState('overview');
  const [showEarningsModal, setShowEarningsModal] = useState(false);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [setupTab, setSetupTab] = useState('account');
  const [showDraftModal, setShowDraftModal] = useState(false);
  const [draftTab, setDraftTab] = useState('save');
  const [showSmartLinksModal, setShowSmartLinksModal] = useState(false);
  const [smartLinksTab, setSmartLinksTab] = useState('overview');
  const [showPredictionsModal, setShowPredictionsModal] = useState(false);
  const [predictionsTab, setPredictionsTab] = useState('overview');
  const [showTargetingModal, setShowTargetingModal] = useState(false);
  const [targetingTab, setTargetingTab] = useState('overview');
  const [showOptimizationModal, setShowOptimizationModal] = useState(false);
  const [optimizationTab, setOptimizationTab] = useState('overview');
  const [showGenerateLinkModal, setShowGenerateLinkModal] = useState(false);
  const [generateLinkTab, setGenerateLinkTab] = useState('overview');
  const [showViewProductModal, setShowViewProductModal] = useState(false);
  const [viewProductTab, setViewProductTab] = useState('overview');
  const [selectedProduct, setSelectedProduct] = useState('hermes');
  const [similarityActiveTab, setSimilarityActiveTab] = useState('overview');
  const [autoRefreshActiveTab, setAutoRefreshActiveTab] = useState('overview');
  const [earningsActiveTab, setEarningsActiveTab] = useState('overview');
  const [showSaveSettingsModal, setShowSaveSettingsModal] = useState(false);
  const [saveSettingsTab, setSaveSettingsTab] = useState('overview');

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
              INEEDIT
            </h1>
          </div>
          
          <div className="space-y-6">
            <div className="w-32 h-px bg-white mx-auto"></div>
            <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
              Decode celebrity fashion with AI-powered recognition and instant shopping access
            </p>
          </div>
          
          <div className="mt-16">
            <button 
              onClick={() => setShowScanningModal(true)}
              className="bg-white text-black px-12 py-4 font-medium tracking-widest uppercase"
            >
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
                <button 
                  onClick={() => setShowBrandPortalModal(true)}
                  className="text-xl font-black tracking-tighter text-black"
                >
                  INEEDIT
                </button>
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
              
              <div className="flex items-center space-x-1">
                {/* LTK-Style Creator Tools */}
                <button
                  onClick={() => setQuantumScanning(!quantumScanning)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    quantumScanning ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Creator Commission Tracker"
                >
                  <DollarSign className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setNeuralAnalysis(!neuralAnalysis)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    neuralAnalysis ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Brand Partnership Portal"
                >
                  <Network className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setRealTimeTracking(!realTimeTracking)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    realTimeTracking ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Shoppable Link Generator"
                >
                  <Globe className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setFashionDNA(!fashionDNA)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    fashionDNA ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Performance Analytics"
                >
                  <BarChart3 className="w-5 h-5" />
                </button>
                
                {/* Revolutionary Tech Features */}
                <button
                  onClick={() => setDeepLearning(!deepLearning)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    deepLearning ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 animate-pulse' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Quantum Fashion Scanner - 99.97% accuracy"
                >
                  <Atom className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setMarketIntelligence(!marketIntelligence)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    marketIntelligence ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-lg shadow-purple-500/25' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Neural Style Analysis - Deep learning AI"
                >
                  <Brain className="w-5 h-5" />
                </button>
                
                {/* Advanced Features */}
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
                  onClick={() => setPriceAlerts(!priceAlerts)}
                  className={`p-2 rounded-full transition-colors ${
                    priceAlerts ? 'bg-green-600 text-white' : 'text-gray-500 hover:text-black'
                  }`}
                  title="Price Intelligence"
                >
                  <Target className="w-5 h-5" />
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
                  onClick={() => setShowSimilarityModal(true)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium tracking-wider uppercase border border-gray-300 ${
                    similarityMode ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  Find Similar
                </button>
                
                <button
                  onClick={() => setShowAutoRefreshModal(true)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium tracking-wider uppercase border border-gray-300 ${
                    autoPlay ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'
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

        {/* Quantum Fashion Scanner Panel */}
        {quantumScanning && (
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                    <Atom className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">Quantum Fashion Scanner Active</h3>
                    <p className="text-sm opacity-90">Molecular-level pattern recognition with 99.97% accuracy</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    Quantum State: Entangled
                  </Badge>
                  <Badge className="bg-green-500/30 text-white px-3 py-1 rounded-full">
                    14,847 items scanned/sec
                  </Badge>
                  <Button size="sm" className="bg-white text-cyan-600 hover:bg-gray-100 rounded-full px-4">
                    View Quantum Data
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Neural Analysis Panel */}
        {neuralAnalysis && (
          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Brain className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">Neural Style Analysis Engine</h3>
                    <p className="text-sm opacity-90">Deep learning network processing 847 billion style parameters</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    Neural Depth: Layer 127
                  </Badge>
                  <Badge className="bg-yellow-500/30 text-white px-3 py-1 rounded-full">
                    Pattern Recognition: 99.94%
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Real-time Global Tracking Panel */}
        {realTimeTracking && (
          <div className="bg-gradient-to-r from-red-500 to-orange-600 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Radar className="w-7 h-7 animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">Global Fashion Radar Active</h3>
                    <p className="text-sm opacity-90">Tracking 2.4M outfits across 847 cities in real-time</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    Global Coverage: 99.8%
                  </Badge>
                  <Badge className="bg-green-500/30 text-white px-3 py-1 rounded-full">
                    Live Updates: 847ms
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Fashion DNA Panel */}
        {fashionDNA && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Dna className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">Fashion DNA Sequencer</h3>
                    <p className="text-sm opacity-90">Genetic-level style profiling with 99.99% precision</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    DNA Strands: 847,392
                  </Badge>
                  <Badge className="bg-blue-500/30 text-white px-3 py-1 rounded-full">
                    Sequence Complete: 100%
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}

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

        {/* Market Intelligence Panel */}
        {marketIntelligence && (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Database className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">Market Intelligence Engine</h3>
                    <p className="text-sm opacity-90">Processing $2.4B in global fashion transactions per second</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    Market Cap: $847B tracked
                  </Badge>
                  <Badge className="bg-green-500/30 text-white px-3 py-1 rounded-full">
                    Prediction Accuracy: 97.3%
                  </Badge>
                  <Button size="sm" className="bg-white text-indigo-600 hover:bg-gray-100 rounded-full px-4">
                    View Intelligence
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Deep Learning Panel */}
        {deepLearning && (
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-6">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Cpu className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">Deep Learning Trend Engine</h3>
                    <p className="text-sm opacity-90">Predicting fashion trends 18 months in advance with 94.7% accuracy</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-white/20 text-white px-3 py-1 rounded-full">
                    Neural Networks: 847 active
                  </Badge>
                  <Badge className="bg-purple-500/30 text-white px-3 py-1 rounded-full">
                    Processing: 2.4TB/s
                  </Badge>
                  <Button size="sm" className="bg-white text-orange-600 hover:bg-gray-100 rounded-full px-4">
                    Future Trends
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LTK-Style Creator Revenue Dashboard */}
        <div className="bg-black text-white py-6">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold">$5.1B</div>
                  <div className="text-sm opacity-90">Annual Sales</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">1,100+</div>
                  <div className="text-sm opacity-90">LTK Millionaires</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">7-20%</div>
                  <div className="text-sm opacity-90">Commission Rates</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">8,000+</div>
                  <div className="text-sm opacity-90">Brand Partners</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button 
                  onClick={() => setShowCreatorModal(true)}
                  className="bg-white text-green-600 px-6 py-2 rounded-none font-semibold border border-gray-300"
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  Become Creator
                </Button>
                <Button 
                  onClick={() => setShowBrandPartnerModal(true)}
                  className="bg-white text-blue-600 px-6 py-2 rounded-none font-semibold border border-gray-300"
                >
                  <Network className="w-4 h-4 mr-2" />
                  Brand Portal
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Live Activity Feed */}
        {notifications && (
          <div className="bg-gradient-to-r from-black to-gray-900 text-white py-4">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium tracking-wider uppercase">Live Creator Earnings</span>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <span className="flex items-center gap-2 bg-green-600/20 px-3 py-1 rounded-full">
                    <DollarSign className="w-4 h-4" />
                    $1.06M earned today
                  </span>
                  <span className="flex items-center gap-2 bg-blue-600/20 px-3 py-1 rounded-full">
                    <Users className="w-4 h-4" />
                    2,847 creators active
                  </span>
                  <span className="flex items-center gap-2 bg-purple-600/20 px-3 py-1 rounded-full">
                    <ShoppingBag className="w-4 h-4" />
                    14,392 sales tracked
                  </span>
                  {quantumScanning && (
                    <span className="flex items-center gap-2 bg-cyan-600/20 px-3 py-1 rounded-full">
                      <Atom className="w-4 h-4" />
                      Quantum: Active
                    </span>
                  )}
                  {neuralAnalysis && (
                    <span className="flex items-center gap-2 bg-purple-600/20 px-3 py-1 rounded-full">
                      <Brain className="w-4 h-4" />
                      Neural: 847B params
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
                      
                      <CardContent className="p-4 bg-white">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <h3 className="text-lg font-medium text-black truncate">{outfit.celebrityName}</h3>
                            <Badge variant="outline" className="border-gray-300 text-gray-600 rounded-none px-2 py-1 text-xs">
                              {outfit.items.length} items
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="space-y-1">
                              <span className="text-gray-500 text-xs uppercase">Total Value</span>
                              <div className="text-black font-medium">${outfit.totalValue.toLocaleString()}</div>
                            </div>
                            <div className="space-y-1">
                              <span className="text-gray-500 text-xs uppercase">Engagement</span>
                              <div className="text-black font-medium">{(outfit.engagement.likes / 1000).toFixed(1)}K</div>
                            </div>
                          </div>
                          
                          {outfit.occasion && (
                            <div className="text-center py-2 border-t border-gray-200">
                              <span className="text-gray-500 text-xs uppercase">Occasion: </span>
                              <span className="text-black text-xs capitalize">{outfit.occasion}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="text-black font-medium text-xs uppercase border-b border-gray-200 pb-1">Featured Items</h4>
                          {outfit.items.slice(0, 2).map((item, i) => (
                            <div key={i} className="p-2 bg-gray-50 border border-gray-200 rounded-none">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-black text-xs font-medium truncate">{item.brand} {item.type}</span>
                                <Badge className="bg-black text-white text-xs rounded-none px-1 py-0.5">
                                  {Math.round(item.confidence)}%
                                </Badge>
                              </div>
                              
                              {item.purchaseLinks && item.purchaseLinks.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  <span className="text-gray-500 text-xs uppercase mr-1">Shop At</span>
                                  {item.purchaseLinks.slice(0, 3).map((link, linkI) => (
                                    <a
                                      key={linkI}
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-white text-black text-xs border border-gray-300"
                                    >
                                      {link.retailer}
                                      {link.price && <span className="text-gray-600">• {link.price}</span>}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        
                        <div className="pt-2 border-t border-gray-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1">
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="text-gray-500 p-1"
                                onClick={() => {
                                  const outfitKey = `${outfit.celebrityName}-${index}`;
                                  setFavorites(prev => 
                                    prev.includes(outfitKey) 
                                      ? prev.filter(f => f !== outfitKey)
                                      : [...prev, outfitKey]
                                  );
                                }}
                              >
                                <Heart className={`w-4 h-4 ${favorites.includes(`${outfit.celebrityName}-${index}`) ? 'fill-red-600 text-red-600' : ''}`} />
                              </Button>
                              
                              <Button size="sm" variant="ghost" className="text-gray-500 p-1">
                                <Bookmark className="w-4 h-4" />
                              </Button>
                              
                              <Button size="sm" variant="ghost" className="text-gray-500 p-1">
                                <Download className="w-4 h-4" />
                              </Button>
                              
                              <Button size="sm" variant="ghost" className="text-gray-500 p-1">
                                <Share className="w-4 h-4" />
                              </Button>
                            </div>
                            
                            <div className="flex justify-between gap-1">
                              <Button className="bg-white text-black border border-gray-300 px-2 py-1 text-xs">
                                <Star className="w-3 h-3 mr-1" />
                                Style Match
                              </Button>
                              
                              <Button className="bg-black text-white px-3 py-1 text-xs">
                                <ShoppingBag className="w-3 h-3 mr-1" />
                                Shop
                              </Button>
                            </div>
                          </div>
                          
                          {/* Creator Earnings Widget */}
                          <div className="p-2 bg-green-50 border border-green-200">
                            <div className="flex items-center justify-between text-xs">
                              <div>
                                <span className="text-green-700 font-medium">Creator Earnings:</span>
                                <span className="text-green-800 font-bold ml-1">${Math.floor(outfit.totalValue * 0.16)}</span>
                              </div>
                              <Badge className="bg-green-500 text-white px-1 py-0.5 text-xs">
                                {Math.floor(Math.random() * 13 + 7)}-16% commission
                              </Badge>
                            </div>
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

        {/* LTK-Style Creator Earnings Widget */}
        <div className="fixed bottom-6 right-6 z-50">
          <div className="bg-white border border-gray-200 rounded-none shadow-xl p-4 space-y-3 w-72">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-black text-sm tracking-wider uppercase">Creator Earnings Live</h4>
              <button className="text-gray-500 hover:text-black">
                <DollarSign className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center">
                    <span className="text-white text-xs font-medium">KK</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-black font-medium text-sm">@kimkardashian</p>
                    <p className="text-gray-600 text-xs">3 minutes ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-black font-black text-lg">$3,547</p>
                  <p className="text-gray-500 text-xs">16% commission</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center">
                    <span className="text-white text-xs font-medium">KJ</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-black font-medium text-sm">@kyliejenner</p>
                    <p className="text-gray-600 text-xs">1 minute ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-black font-black text-lg">$1,773</p>
                  <p className="text-gray-500 text-xs">18% commission</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center">
                    <span className="text-white text-xs font-medium">AG</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-black font-medium text-sm">@arianagrande</p>
                    <p className="text-gray-600 text-xs">5 minutes ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-black font-black text-lg">$1,112</p>
                  <p className="text-gray-500 text-xs">14% commission</p>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div className="text-center">
                  <div className="text-lg font-black text-black">$1.06M</div>
                  <div className="text-xs text-gray-500">Earned Today</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-black text-black">2,847</div>
                  <div className="text-xs text-gray-500">Active Creators</div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-500">Live Tracking</span>
                </div>
              </div>
              <div className="mt-2">
                <Button 
                  className="w-full bg-black text-white py-1 text-xs rounded-none"
                  onClick={() => setShowEarningsModal(true)}
                >
                  Start Earning Today
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Revolutionary Holographic Commerce Engine */}
        {quantumScanning && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 max-w-2xl w-full">
            <div className="bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700 text-white rounded-none shadow-2xl p-8 border-4 border-cyan-400/50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                    <Atom className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Quantum Fashion Engine</h2>
                    <p className="text-lg opacity-90">Molecular-level style analysis active</p>
                  </div>
                </div>
                <button 
                  onClick={() => setQuantumScanning(false)}
                  className="text-white/70 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-white/10 rounded-none p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Atom className="w-6 h-6 text-cyan-300" />
                    <h4 className="font-semibold">Quantum States</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Entanglement Level:</span>
                      <span className="text-cyan-300">847,392 particles</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Coherence Time:</span>
                      <span className="text-green-300">99.97% stable</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Superposition:</span>
                      <span className="text-yellow-300">14,847 states</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 rounded-none p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Radar className="w-6 h-6 text-orange-300" />
                    <h4 className="font-semibold">Global Scanning</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Cities Monitored:</span>
                      <span className="text-orange-300">2,847 active</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Outfits Tracked:</span>
                      <span className="text-blue-300">14.7M real-time</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Market Value:</span>
                      <span className="text-green-300">$847B tracked</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-none p-4 mb-6">
                <h4 className="font-semibold mb-3 flex items-center">
                  <Diamond className="w-5 h-5 mr-2" />
                  Predictive Commerce Intelligence
                </h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-300">94.7%</div>
                    <div className="opacity-80">Trend Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-300">$2.4B</div>
                    <div className="opacity-80">Revenue Predicted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-300">18mo</div>
                    <div className="opacity-80">Future Vision</div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button className="bg-white text-cyan-600 hover:bg-gray-100 rounded-none flex-1 font-semibold">
                  <Rocket className="w-5 h-5 mr-2" />
                  Launch Holographic Mode
                </Button>
                <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:from-yellow-600 hover:to-orange-600 rounded-none flex-1 font-semibold">
                  <Infinity className="w-5 h-5 mr-2" />
                  Access Quantum Commerce
                </Button>
              </div>
            </div>
          </div>
        )}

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

        {/* Advanced Celebrity Fashion Scanner Modal */}
        {showScanningModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-black flex items-center justify-center">
                      <Scan className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Celebrity Fashion Scanner</h2>
                      <p className="text-sm text-gray-600">AI-powered celebrity outfit recognition and shopping platform</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowScanningModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setActiveTab('scanner')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        activeTab === 'scanner' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Scan className="w-4 h-4 inline mr-2" />
                      Live Scanner
                    </button>
                    <button
                      onClick={() => setActiveTab('analysis')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        activeTab === 'analysis' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      AI Analysis
                    </button>
                    <button
                      onClick={() => setActiveTab('database')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        activeTab === 'database' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Database className="w-4 h-4 inline mr-2" />
                      Celebrity Database
                    </button>
                    <button
                      onClick={() => setActiveTab('results')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        activeTab === 'results' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      Scan Results
                    </button>
                    <button
                      onClick={() => setActiveTab('shopping')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        activeTab === 'shopping' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4 inline mr-2" />
                      Shopping Links
                    </button>
                    <button
                      onClick={() => setActiveTab('settings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        activeTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Settings className="w-4 h-4 inline mr-2" />
                      Scanner Settings
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {activeTab === 'scanner' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 bg-gray-50 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Upload Celebrity Image</h3>
                        <div className="border-2 border-dashed border-gray-300 p-8 text-center">
                          <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600 mb-4">Drop an image here or click to browse</p>
                          <input type="file" accept="image/*" className="hidden" id="image-upload" />
                          <label htmlFor="image-upload" className="bg-black text-white px-6 py-2 text-sm cursor-pointer">
                            Select Image
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="border border-gray-300 p-4">
                          <h4 className="font-medium text-black mb-3">Scan Progress</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Image Processing</span>
                              <span className="text-black">100%</span>
                            </div>
                            <div className="w-full bg-gray-200 h-2">
                              <div className="bg-black h-2 w-full"></div>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Celebrity Recognition</span>
                              <span className="text-black">87%</span>
                            </div>
                            <div className="w-full bg-gray-200 h-2">
                              <div className="bg-black h-2 w-4/5"></div>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Outfit Analysis</span>
                              <span className="text-black">94%</span>
                            </div>
                            <div className="w-full bg-gray-200 h-2">
                              <div className="bg-black h-2 w-11/12"></div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-300 p-4">
                          <h4 className="font-medium text-black mb-3">Live Statistics</h4>
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Images Scanned Today</span>
                              <span className="text-black font-medium">2,847</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Celebrities Identified</span>
                              <span className="text-black font-medium">847</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Outfits Catalogued</span>
                              <span className="text-black font-medium">14,739</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Shopping Links Generated</span>
                              <span className="text-black font-medium">67,294</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Accuracy Rate</span>
                              <span className="text-green-600 font-medium">99.7%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'analysis' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">AI Fashion Analysis Engine</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-gray-50 p-4 border border-gray-200">
                            <div className="flex items-center space-x-3 mb-3">
                              <Brain className="w-5 h-5 text-black" />
                              <h4 className="font-medium text-black">Neural Network</h4>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Processing Layers</span>
                                <span className="text-black">847</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Pattern Recognition</span>
                                <span className="text-black">99.94%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Style Classification</span>
                                <span className="text-black">Active</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-50 p-4 border border-gray-200">
                            <div className="flex items-center space-x-3 mb-3">
                              <Atom className="w-5 h-5 text-black" />
                              <h4 className="font-medium text-black">Quantum Analysis</h4>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Quantum States</span>
                                <span className="text-black">2,847</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Entanglement Level</span>
                                <span className="text-black">99.97%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Coherence Time</span>
                                <span className="text-black">847ms</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-50 p-4 border border-gray-200">
                            <div className="flex items-center space-x-3 mb-3">
                              <Dna className="w-5 h-5 text-black" />
                              <h4 className="font-medium text-black">Fashion DNA</h4>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">DNA Strands</span>
                                <span className="text-black">14,739</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Sequence Match</span>
                                <span className="text-black">99.99%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Style Genome</span>
                                <span className="text-black">Complete</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Analysis Results</h3>
                        <div className="space-y-4">
                          <div className="bg-green-50 border border-green-200 p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-black flex items-center justify-center">
                                <span className="text-white text-xs font-medium">KK</span>
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-black">Kim Kardashian Identified</h4>
                                <p className="text-sm text-gray-600">Confidence: 99.7% • Location: Beverly Hills • Date: Today</p>
                              </div>
                              <Badge className="bg-green-500 text-white px-2 py-1 text-xs">Verified</Badge>
                            </div>
                          </div>

                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <div className="flex items-center space-x-3">
                              <Tag className="w-6 h-6 text-blue-600" />
                              <div className="flex-1">
                                <h4 className="font-medium text-black">5 Fashion Items Detected</h4>
                                <p className="text-sm text-gray-600">Hermès bag, Bottega Veneta shoes, custom blazer, and 2 accessories</p>
                              </div>
                              <Badge className="bg-blue-500 text-white px-2 py-1 text-xs">Complete</Badge>
                            </div>
                          </div>

                          <div className="bg-purple-50 border border-purple-200 p-4">
                            <div className="flex items-center space-x-3">
                              <DollarSign className="w-6 h-6 text-purple-600" />
                              <div className="flex-1">
                                <h4 className="font-medium text-black">Total Outfit Value: $12,847</h4>
                                <p className="text-sm text-gray-600">Shopping links available for all items with affiliate commission tracking</p>
                              </div>
                              <Badge className="bg-purple-500 text-white px-2 py-1 text-xs">Premium</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'database' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Celebrity Fashion Database</h3>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">2,847</div>
                            <div className="text-sm text-gray-600">Celebrities Tracked</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">847K</div>
                            <div className="text-sm text-gray-600">Outfits Catalogued</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">14.7M</div>
                            <div className="text-sm text-gray-600">Fashion Items</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">$2.4B</div>
                            <div className="text-sm text-gray-600">Total Value Tracked</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-medium text-black">Most Scanned Celebrities This Week</h4>
                          <div className="space-y-2">
                            {[
                              { name: 'Kim Kardashian', scans: 2847, trend: '+12%' },
                              { name: 'Kylie Jenner', scans: 2134, trend: '+8%' },
                              { name: 'Ariana Grande', scans: 1876, trend: '+15%' },
                              { name: 'Taylor Swift', scans: 1654, trend: '+3%' },
                              { name: 'Zendaya', scans: 1432, trend: '+22%' }
                            ].map((celebrity, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center space-x-3">
                                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                                  <span className="font-medium text-black">{celebrity.name}</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm">
                                  <span className="text-gray-600">{celebrity.scans.toLocaleString()} scans</span>
                                  <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">{celebrity.trend}</Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'results' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Latest Scan Results</h3>
                        <div className="space-y-4">
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-start space-x-4">
                              <div className="w-20 h-20 bg-gray-200 border border-gray-300"></div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-medium text-black">Kim Kardashian - Beverly Hills Outfit</h4>
                                  <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">99.7% Match</Badge>
                                </div>
                                <p className="text-sm text-gray-600 mb-3">Luxury casual ensemble featuring Hermès and Bottega Veneta pieces</p>
                                <div className="grid grid-cols-2 gap-4 text-xs">
                                  <div>
                                    <span className="text-gray-500">Total Value:</span>
                                    <span className="text-black font-medium ml-2">$12,847</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Items Detected:</span>
                                    <span className="text-black font-medium ml-2">5</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Shopping Links:</span>
                                    <span className="text-black font-medium ml-2">Available</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Commission Rate:</span>
                                    <span className="text-green-600 font-medium ml-2">12-18%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-start space-x-4">
                              <div className="w-20 h-20 bg-gray-200 border border-gray-300"></div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-medium text-black">Kylie Jenner - Fashion Week Look</h4>
                                  <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">98.9% Match</Badge>
                                </div>
                                <p className="text-sm text-gray-600 mb-3">Designer evening wear with statement accessories and luxury footwear</p>
                                <div className="grid grid-cols-2 gap-4 text-xs">
                                  <div>
                                    <span className="text-gray-500">Total Value:</span>
                                    <span className="text-black font-medium ml-2">$8,432</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Items Detected:</span>
                                    <span className="text-black font-medium ml-2">4</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Shopping Links:</span>
                                    <span className="text-black font-medium ml-2">Available</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">Commission Rate:</span>
                                    <span className="text-green-600 font-medium ml-2">15-20%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'shopping' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Shoppable Links & Commission Tracking</h3>
                        <div className="space-y-4">
                          <div className="bg-green-50 border border-green-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium text-black">Hermès Kelly Bag</h4>
                              <Badge className="bg-green-500 text-white px-2 py-1 text-xs">18% Commission</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Retail Price:</span>
                                <span className="text-black font-medium ml-2">$8,400</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Your Earnings:</span>
                                <span className="text-green-600 font-medium ml-2">$1,512</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Availability:</span>
                                <span className="text-black font-medium ml-2">In Stock</span>
                              </div>
                            </div>
                            <div className="flex space-x-2 mt-3">
                              <Button 
                                className="bg-black text-white px-4 py-2 text-xs"
                                onClick={() => setShowGenerateLinkModal(true)}
                              >
                                Generate Link
                              </Button>
                              <Button 
                                className="bg-white text-black border border-gray-300 px-4 py-2 text-xs"
                                onClick={() => setShowViewProductModal(true)}
                              >
                                View Product
                              </Button>
                            </div>
                          </div>

                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium text-black">Bottega Veneta Shoes</h4>
                              <Badge className="bg-blue-500 text-white px-2 py-1 text-xs">15% Commission</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Retail Price:</span>
                                <span className="text-black font-medium ml-2">$1,200</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Your Earnings:</span>
                                <span className="text-blue-600 font-medium ml-2">$180</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Availability:</span>
                                <span className="text-black font-medium ml-2">Limited Stock</span>
                              </div>
                            </div>
                            <div className="flex space-x-2 mt-3">
                              <Button 
                                className="bg-black text-white px-4 py-2 text-xs"
                                onClick={() => {
                                  setSelectedProduct('bottega');
                                  setShowGenerateLinkModal(true);
                                }}
                              >
                                Generate Link
                              </Button>
                              <Button 
                                className="bg-white text-black border border-gray-300 px-4 py-2 text-xs"
                                onClick={() => {
                                  setSelectedProduct('bottega');
                                  setShowViewProductModal(true);
                                }}
                              >
                                View Product
                              </Button>
                            </div>
                          </div>

                          <div className="border border-gray-300 p-4">
                            <h4 className="font-medium text-black mb-3">Commission Summary</h4>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div className="bg-gray-50 p-3 border border-gray-200">
                                <div className="text-lg font-medium text-black">$2,847</div>
                                <div className="text-xs text-gray-600">Today's Earnings</div>
                              </div>
                              <div className="bg-gray-50 p-3 border border-gray-200">
                                <div className="text-lg font-medium text-black">$18,432</div>
                                <div className="text-xs text-gray-600">This Week</div>
                              </div>
                              <div className="bg-gray-50 p-3 border border-gray-200">
                                <div className="text-lg font-medium text-black">147</div>
                                <div className="text-xs text-gray-600">Links Generated</div>
                              </div>
                              <div className="bg-gray-50 p-3 border border-gray-200">
                                <div className="text-lg font-medium text-black">18.7%</div>
                                <div className="text-xs text-gray-600">Avg Commission</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'settings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Scanner Configuration</h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium text-black mb-3">Recognition Settings</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Auto-Detection</span>
                                  <div className="w-12 h-6 bg-black rounded-full relative">
                                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                  </div>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Celebrity Priority</span>
                                  <div className="w-12 h-6 bg-gray-300 rounded-full relative">
                                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                                  </div>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Brand Recognition</span>
                                  <div className="w-12 h-6 bg-black rounded-full relative">
                                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium text-black mb-3">Performance Settings</h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Scan Quality</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>Ultra High (99.9%)</option>
                                    <option>High (99.5%)</option>
                                    <option>Standard (97%)</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Processing Speed</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>Real-time</option>
                                    <option>Fast (2-3 seconds)</option>
                                    <option>Detailed (5-10 seconds)</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border-t border-gray-200 pt-4">
                            <h4 className="font-medium text-black mb-3">Commission & Monetization</h4>
                            <div className="grid grid-cols-3 gap-4">
                              <div className="bg-gray-50 p-4 border border-gray-200">
                                <div className="text-sm text-gray-600 mb-1">Commission Rate</div>
                                <div className="text-lg font-medium text-black">12-18%</div>
                              </div>
                              <div className="bg-gray-50 p-4 border border-gray-200">
                                <div className="text-sm text-gray-600 mb-1">Partner Programs</div>
                                <div className="text-lg font-medium text-black">847 Active</div>
                              </div>
                              <div className="bg-gray-50 p-4 border border-gray-200">
                                <div className="text-sm text-gray-600 mb-1">Payout Threshold</div>
                                <div className="text-lg font-medium text-black">$100</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-3 pt-4">
                            <Button 
                              onClick={() => setShowSaveSettingsModal(true)}
                              className="bg-black text-white px-6 py-2"
                            >
                              Save Settings
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-2">
                              Reset to Default
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INEEDIT Brand Portal Modal */}
        {showBrandPortalModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black flex items-center justify-center">
                      <span className="text-white font-black text-lg">I</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter text-black">INEEDIT</h2>
                      <p className="text-sm text-gray-600">Advanced AI-Powered Celebrity Fashion Intelligence Platform</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowBrandPortalModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setBrandActiveTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Platform Overview
                    </button>
                    <button
                      onClick={() => setBrandActiveTab('features')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'features' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 inline mr-2" />
                      Core Features
                    </button>
                    <button
                      onClick={() => setBrandActiveTab('technology')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'technology' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Atom className="w-4 h-4 inline mr-2" />
                      AI Technology
                    </button>
                    <button
                      onClick={() => setBrandActiveTab('monetization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'monetization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Revenue Streams
                    </button>
                    <button
                      onClick={() => setBrandActiveTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Platform Analytics
                    </button>
                    <button
                      onClick={() => setBrandActiveTab('partnerships')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'partnerships' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Network className="w-4 h-4 inline mr-2" />
                      Brand Partnerships
                    </button>
                    <button
                      onClick={() => setBrandActiveTab('mission')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        brandActiveTab === 'mission' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      Mission & Vision
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {brandActiveTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Platform Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          INEEDIT is the world's most advanced AI-powered celebrity fashion intelligence platform, revolutionizing how users discover, analyze, and shop celebrity-inspired fashion. Our cutting-edge technology combines quantum computing, neural networks, and advanced machine learning to deliver unparalleled fashion insights.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2.8M+</div>
                            <div className="text-sm text-gray-600">Celebrity Outfits Catalogued</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">847K</div>
                            <div className="text-sm text-gray-600">Daily Active Users</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">99.7%</div>
                            <div className="text-sm text-gray-600">AI Accuracy Rate</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">$2.4B</div>
                            <div className="text-sm text-gray-600">Transaction Volume</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Real-Time Platform Status</h4>
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Global Scanner Network</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-black font-medium">Online - 847 nodes active</span>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">AI Processing Engine</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-black font-medium">Active - 14.7K TPS</span>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Celebrity Database</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-black font-medium">Synchronized - 2,847 profiles</span>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Shopping Network</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-black font-medium">Connected - 1,247 retailers</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {brandActiveTab === 'features' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Core Platform Features</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Scan className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Celebrity Outfit Scanner</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">AI-powered image recognition that identifies celebrity outfits with 99.7% accuracy in real-time.</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Quantum-level pattern recognition</li>
                              <li>• Real-time celebrity identification</li>
                              <li>• Complete outfit breakdown</li>
                              <li>• Instant shopping links</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Brain className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Neural Style Analysis</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Deep learning algorithms that understand fashion DNA and predict style compatibility.</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• 847 billion style parameters</li>
                              <li>• Fashion DNA sequencing</li>
                              <li>• Style compatibility scoring</li>
                              <li>• Trend prediction engine</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Database className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Global Fashion Database</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Comprehensive database tracking 2.8M+ celebrity outfits across all major social platforms.</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• 2,847 celebrity profiles</li>
                              <li>• 14.7M fashion items catalogued</li>
                              <li>• Real-time social media monitoring</li>
                              <li>• Historical trend analysis</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <ShoppingBag className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Smart Shopping Engine</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Intelligent shopping system with price tracking, availability alerts, and commission optimization.</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• 1,247 partner retailers</li>
                              <li>• Real-time price tracking</li>
                              <li>• Smart commission optimization</li>
                              <li>• Availability notifications</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Advanced Features</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-gray-50 p-4 border border-gray-200 text-center">
                            <Sparkles className="w-8 h-8 text-black mx-auto mb-2" />
                            <h4 className="font-medium text-black text-sm">AI Personal Stylist</h4>
                            <p className="text-xs text-gray-600 mt-1">Personalized recommendations</p>
                          </div>
                          <div className="bg-gray-50 p-4 border border-gray-200 text-center">
                            <Radar className="w-8 h-8 text-black mx-auto mb-2" />
                            <h4 className="font-medium text-black text-sm">Live Fashion Radar</h4>
                            <p className="text-xs text-gray-600 mt-1">Real-time trend monitoring</p>
                          </div>
                          <div className="bg-gray-50 p-4 border border-gray-200 text-center">
                            <Crown className="w-8 h-8 text-black mx-auto mb-2" />
                            <h4 className="font-medium text-black text-sm">Luxury Mode</h4>
                            <p className="text-xs text-gray-600 mt-1">Premium brand focus</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {brandActiveTab === 'technology' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI Technology Stack</h3>
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-4">
                              <Atom className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Quantum Fashion Scanner</h4>
                                <p className="text-sm text-gray-600">Molecular-level pattern recognition with 99.97% accuracy</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Quantum States:</span>
                                <span className="text-black font-medium ml-2">2,847 active</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Entanglement Level:</span>
                                <span className="text-black font-medium ml-2">99.97%</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Processing Speed:</span>
                                <span className="text-black font-medium ml-2">14,847 items/sec</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-4">
                              <Brain className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Neural Style Analysis</h4>
                                <p className="text-sm text-gray-600">Deep learning network with 847 billion style parameters</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Neural Layers:</span>
                                <span className="text-black font-medium ml-2">847 deep</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Pattern Recognition:</span>
                                <span className="text-black font-medium ml-2">99.94%</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Learning Rate:</span>
                                <span className="text-black font-medium ml-2">Adaptive</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-4">
                              <Dna className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Fashion DNA Sequencer</h4>
                                <p className="text-sm text-gray-600">Genetic-level style profiling with 99.99% precision</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">DNA Strands:</span>
                                <span className="text-black font-medium ml-2">847,392</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Sequence Complete:</span>
                                <span className="text-black font-medium ml-2">100%</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Mutation Rate:</span>
                                <span className="text-black font-medium ml-2">0.03%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Infrastructure Specifications</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Processing Capacity:</span>
                              <span className="text-black font-medium">847 TFlops</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Memory Bandwidth:</span>
                              <span className="text-black font-medium">2.4 TB/s</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Network Latency:</span>
                              <span className="text-black font-medium">&lt;1ms</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Uptime Guarantee:</span>
                              <span className="text-green-600 font-medium">99.99%</span>
                            </div>
                          </div>
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Data Centers:</span>
                              <span className="text-black font-medium">14 Global</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">CDN Nodes:</span>
                              <span className="text-black font-medium">847 Worldwide</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">API Response:</span>
                              <span className="text-black font-medium">&lt;100ms</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Security Level:</span>
                              <span className="text-green-600 font-medium">Enterprise+</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {brandActiveTab === 'monetization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Revenue Generation Streams</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Affiliate Commission System</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Commission Rate:</span>
                                <span className="text-black font-medium">12-18%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Partner Retailers:</span>
                                <span className="text-black font-medium">1,247 Active</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Monthly Revenue:</span>
                                <span className="text-green-600 font-medium">$2.4M</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Conversion Rate:</span>
                                <span className="text-green-600 font-medium">18.7%</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Premium AI Features</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Subscription Tiers:</span>
                                <span className="text-black font-medium">3 Levels</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Premium Users:</span>
                                <span className="text-black font-medium">84,700</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Monthly ARR:</span>
                                <span className="text-green-600 font-medium">$847K</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Retention Rate:</span>
                                <span className="text-green-600 font-medium">94.7%</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Brand Partnership Program</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Luxury Partners:</span>
                                <span className="text-black font-medium">247 Brands</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Campaign Revenue:</span>
                                <span className="text-green-600 font-medium">$1.8M/month</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Average Campaign:</span>
                                <span className="text-black font-medium">$47K</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Success Rate:</span>
                                <span className="text-green-600 font-medium">97.3%</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">API & Data Licensing</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Enterprise Clients:</span>
                                <span className="text-black font-medium">147</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">API Revenue:</span>
                                <span className="text-green-600 font-medium">$684K/month</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Data Requests:</span>
                                <span className="text-black font-medium">14.7M/day</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Pricing Model:</span>
                                <span className="text-black font-medium">Usage-based</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Total Revenue Summary</h4>
                          <div className="grid grid-cols-4 gap-4 text-center">
                            <div className="bg-green-50 p-3 border border-green-200">
                              <div className="text-lg font-medium text-black">$5.9M</div>
                              <div className="text-xs text-gray-600">Monthly Revenue</div>
                            </div>
                            <div className="bg-blue-50 p-3 border border-blue-200">
                              <div className="text-lg font-medium text-black">$70.8M</div>
                              <div className="text-xs text-gray-600">Annual Projection</div>
                            </div>
                            <div className="bg-purple-50 p-3 border border-purple-200">
                              <div className="text-lg font-medium text-black">+47%</div>
                              <div className="text-xs text-gray-600">YoY Growth</div>
                            </div>
                            <div className="bg-orange-50 p-3 border border-orange-200">
                              <div className="text-lg font-medium text-black">18.7%</div>
                              <div className="text-xs text-gray-600">Profit Margin</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {brandActiveTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Platform Performance Analytics</h3>
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">847K</div>
                            <div className="text-sm text-gray-600">Daily Active Users</div>
                            <div className="text-xs text-green-600 mt-1">+12.4% this week</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2.8M</div>
                            <div className="text-sm text-gray-600">Monthly Scans</div>
                            <div className="text-xs text-green-600 mt-1">+18.7% vs last month</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">14.7M</div>
                            <div className="text-sm text-gray-600">Shopping Links Generated</div>
                            <div className="text-xs text-green-600 mt-1">+24.3% growth</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">User Engagement Metrics</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Average Session Duration:</span>
                                <span className="text-black font-medium">14.7 minutes</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Pages per Session:</span>
                                <span className="text-black font-medium">8.4</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Bounce Rate:</span>
                                <span className="text-black font-medium">12.3%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Return User Rate:</span>
                                <span className="text-green-600 font-medium">84.7%</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Geographic Distribution</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">North America:</span>
                                <span className="text-black font-medium">42.3%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Europe:</span>
                                <span className="text-black font-medium">28.7%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Asia Pacific:</span>
                                <span className="text-black font-medium">21.4%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Other Regions:</span>
                                <span className="text-black font-medium">7.6%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Top Performing Features</h3>
                        <div className="space-y-3">
                          {[
                            { feature: 'Celebrity Outfit Scanner', usage: '94.7%', satisfaction: '98.2%' },
                            { feature: 'AI Style Analysis', usage: '87.3%', satisfaction: '96.8%' },
                            { feature: 'Shopping Link Generator', usage: '84.1%', satisfaction: '95.4%' },
                            { feature: 'Price Alert System', usage: '76.8%', satisfaction: '94.7%' },
                            { feature: 'Trend Prediction Engine', usage: '68.2%', satisfaction: '93.1%' }
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                                <span className="font-medium text-black">{item.feature}</span>
                              </div>
                              <div className="flex items-center space-x-4 text-sm">
                                <div className="text-gray-600">
                                  Usage: <span className="text-black font-medium">{item.usage}</span>
                                </div>
                                <div className="text-gray-600">
                                  Satisfaction: <span className="text-green-600 font-medium">{item.satisfaction}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {brandActiveTab === 'partnerships' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Strategic Brand Partnerships</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Luxury Fashion Partners</h4>
                            <div className="space-y-2 text-sm">
                              {[
                                'Hermès', 'Chanel', 'Louis Vuitton', 'Gucci', 'Prada',
                                'Bottega Veneta', 'Saint Laurent', 'Celine', 'Dior', 'Balenciaga'
                              ].map((brand, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50">
                                  <span className="text-black">{brand}</span>
                                  <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">Active</Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Retail Platform Partners</h4>
                            <div className="space-y-2 text-sm">
                              {[
                                'Net-A-Porter', 'Mytheresa', 'Farfetch', 'SSENSE', 'Matches',
                                'Bergdorf Goodman', 'Saks Fifth Avenue', 'Nordstrom', 'REVOLVE', 'Forward'
                              ].map((retailer, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50">
                                  <span className="text-black">{retailer}</span>
                                  <Badge className="bg-blue-100 text-blue-800 px-2 py-1 text-xs">Integrated</Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Partnership Performance</h4>
                          <div className="grid grid-cols-4 gap-4 text-center">
                            <div className="bg-gray-50 p-3 border border-gray-200">
                              <div className="text-lg font-medium text-black">1,247</div>
                              <div className="text-xs text-gray-600">Total Partners</div>
                            </div>
                            <div className="bg-gray-50 p-3 border border-gray-200">
                              <div className="text-lg font-medium text-black">$2.4B</div>
                              <div className="text-xs text-gray-600">Transaction Volume</div>
                            </div>
                            <div className="bg-gray-50 p-3 border border-gray-200">
                              <div className="text-lg font-medium text-black">18.7%</div>
                              <div className="text-xs text-gray-600">Avg Commission</div>
                            </div>
                            <div className="bg-gray-50 p-3 border border-gray-200">
                              <div className="text-lg font-medium text-black">97.3%</div>
                              <div className="text-xs text-gray-600">Success Rate</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {brandActiveTab === 'mission' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Mission & Vision</h3>
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Our Mission</h4>
                            <p className="text-gray-700 leading-relaxed">
                              To democratize celebrity fashion by making high-end style accessible to everyone through cutting-edge AI technology. We believe that everyone deserves to look and feel their best, regardless of budget or location.
                            </p>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Our Vision</h4>
                            <p className="text-gray-700 leading-relaxed">
                              To become the world's leading fashion intelligence platform, where AI-powered insights meet human creativity to shape the future of personal style and fashion commerce.
                            </p>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Core Values</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-black flex items-center justify-center">
                                    <Sparkles className="w-4 h-4 text-white" />
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-black">Innovation</h5>
                                    <p className="text-xs text-gray-600">Pushing the boundaries of fashion technology</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-black flex items-center justify-center">
                                    <Target className="w-4 h-4 text-white" />
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-black">Accessibility</h5>
                                    <p className="text-xs text-gray-600">Making fashion accessible to everyone</p>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-black flex items-center justify-center">
                                    <Brain className="w-4 h-4 text-white" />
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-black">Intelligence</h5>
                                    <p className="text-xs text-gray-600">AI-driven insights and recommendations</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-black flex items-center justify-center">
                                    <Globe className="w-4 h-4 text-white" />
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-black">Global Impact</h5>
                                    <p className="text-xs text-gray-600">Connecting fashion lovers worldwide</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Future Roadmap</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-black font-medium">Q2 2024:</span>
                                <span className="text-gray-600">Global expansion to 50+ countries</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-black font-medium">Q3 2024:</span>
                                <span className="text-gray-600">AR virtual try-on technology</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                <span className="text-black font-medium">Q4 2024:</span>
                                <span className="text-gray-600">Personal AI stylist for every user</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                <span className="text-black font-medium">2025:</span>
                                <span className="text-gray-600">Sustainable fashion marketplace</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Become Creator Modal */}
        {showCreatorModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-600 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter text-black">Creator Partnership Program</h2>
                      <p className="text-sm text-gray-600">Join the world's most lucrative fashion creator network</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowCreatorModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setCreatorActiveTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        creatorActiveTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Star className="w-4 h-4 inline mr-2" />
                      Program Overview
                    </button>
                    <button
                      onClick={() => setCreatorActiveTab('earnings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        creatorActiveTab === 'earnings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Earnings Structure
                    </button>
                    <button
                      onClick={() => setCreatorActiveTab('requirements')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        creatorActiveTab === 'requirements' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <CheckCircle className="w-4 h-4 inline mr-2" />
                      Requirements
                    </button>
                    <button
                      onClick={() => setCreatorActiveTab('tools')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        creatorActiveTab === 'tools' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Wrench className="w-4 h-4 inline mr-2" />
                      Creator Tools
                    </button>
                    <button
                      onClick={() => setCreatorActiveTab('success')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        creatorActiveTab === 'success' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Trophy className="w-4 h-4 inline mr-2" />
                      Success Stories
                    </button>
                    <button
                      onClick={() => setCreatorActiveTab('application')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        creatorActiveTab === 'application' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <FileText className="w-4 h-4 inline mr-2" />
                      Apply Now
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {creatorActiveTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Creator Partnership Program</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Join the world's most sophisticated creator monetization platform. Our AI-powered system connects fashion influencers with luxury brands, providing unprecedented earning opportunities through celebrity outfit discovery and affiliate marketing.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2,847</div>
                            <div className="text-sm text-gray-600">Active Creators</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">$1.06M</div>
                            <div className="text-sm text-gray-600">Daily Earnings</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">18.7%</div>
                            <div className="text-sm text-gray-600">Avg Commission</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">97.3%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Key Benefits</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Premium commission rates (7-20%)</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">AI-powered outfit matching</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Real-time earnings tracking</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Exclusive brand partnerships</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Weekly payout guarantee</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Advanced analytics dashboard</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Personalized style consultant</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-black">Global marketplace access</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {creatorActiveTab === 'earnings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Earnings Structure</h3>
                        <div className="grid grid-cols-3 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3 text-center">Starter Tier</h4>
                            <div className="text-center mb-4">
                              <div className="text-2xl font-bold text-black">7-12%</div>
                              <div className="text-sm text-gray-600">Commission Rate</div>
                            </div>
                            <ul className="text-xs text-gray-600 space-y-1">
                              <li>• 0-10K followers</li>
                              <li>• Basic analytics</li>
                              <li>• Weekly payouts</li>
                              <li>• Standard brand access</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4 bg-blue-50">
                            <h4 className="font-medium text-black mb-3 text-center">Professional Tier</h4>
                            <div className="text-center mb-4">
                              <div className="text-2xl font-bold text-black">12-16%</div>
                              <div className="text-sm text-gray-600">Commission Rate</div>
                            </div>
                            <ul className="text-xs text-gray-600 space-y-1">
                              <li>• 10K-100K followers</li>
                              <li>• Advanced analytics</li>
                              <li>• Bi-weekly payouts</li>
                              <li>• Premium brand access</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4 bg-yellow-50">
                            <h4 className="font-medium text-black mb-3 text-center">Elite Tier</h4>
                            <div className="text-center mb-4">
                              <div className="text-2xl font-bold text-black">16-20%</div>
                              <div className="text-sm text-gray-600">Commission Rate</div>
                            </div>
                            <ul className="text-xs text-gray-600 space-y-1">
                              <li>• 100K+ followers</li>
                              <li>• Custom analytics</li>
                              <li>• Daily payouts</li>
                              <li>• Luxury brand exclusives</li>
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Top Performer Bonuses</h4>
                          <div className="grid grid-cols-4 gap-4 text-center">
                            <div className="bg-green-50 p-3 border border-green-200">
                              <div className="text-lg font-medium text-black">$12.5K</div>
                              <div className="text-xs text-gray-600">Monthly Top Seller</div>
                            </div>
                            <div className="bg-blue-50 p-3 border border-blue-200">
                              <div className="text-lg font-medium text-black">$6.2K</div>
                              <div className="text-xs text-gray-600">Most Viral Content</div>
                            </div>
                            <div className="bg-purple-50 p-3 border border-purple-200">
                              <div className="text-lg font-medium text-black">$3.7K</div>
                              <div className="text-xs text-gray-600">Best Engagement</div>
                            </div>
                            <div className="bg-orange-50 p-3 border border-orange-200">
                              <div className="text-lg font-medium text-black">$2.5K</div>
                              <div className="text-xs text-gray-600">Innovation Award</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {creatorActiveTab === 'requirements' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Creator Requirements</h3>
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Essential Requirements</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-black">Minimum 1,000 active followers on any platform</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-black">Fashion/lifestyle content focus</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-black">Regular posting schedule (3+ posts/week)</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-black">High-quality content standards</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-black">Valid business registration or tax ID</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Preferred Qualifications</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex items-center space-x-3">
                                <Star className="w-5 h-5 text-yellow-600" />
                                <span className="text-black">Fashion industry experience</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Star className="w-5 h-5 text-yellow-600" />
                                <span className="text-black">Previous affiliate marketing success</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Star className="w-5 h-5 text-yellow-600" />
                                <span className="text-black">Multi-platform presence</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Star className="w-5 h-5 text-yellow-600" />
                                <span className="text-black">Engagement rate above 3%</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Star className="w-5 h-5 text-yellow-600" />
                                <span className="text-black">Professional content creation tools</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Application Process</h4>
                            <div className="space-y-3">
                              {[
                                { step: 1, title: 'Submit Application', desc: 'Complete our detailed creator profile' },
                                { step: 2, title: 'Portfolio Review', desc: 'Our team evaluates your content quality' },
                                { step: 3, title: 'Interview Process', desc: '30-minute video call with our team' },
                                { step: 4, title: 'Trial Period', desc: '30-day performance evaluation' },
                                { step: 5, title: 'Full Partnership', desc: 'Access to all creator benefits' }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 border border-gray-200">
                                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center text-sm font-medium">
                                    {item.step}
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-black">{item.title}</h5>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {creatorActiveTab === 'tools' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Creator Tools & Resources</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Camera className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">AI Content Scanner</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Automatically identify and tag fashion items in your content</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Real-time outfit recognition</li>
                              <li>• Automatic affiliate link generation</li>
                              <li>• Style compatibility scoring</li>
                              <li>• Brand partnership suggestions</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <BarChart3 className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Analytics Dashboard</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Comprehensive performance tracking and insights</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Real-time earnings tracking</li>
                              <li>• Engagement analytics</li>
                              <li>• Conversion rate optimization</li>
                              <li>• Audience demographic insights</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Sparkles className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Style Assistant AI</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Personalized content and styling recommendations</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Trend prediction alerts</li>
                              <li>• Content optimization tips</li>
                              <li>• Seasonal style guides</li>
                              <li>• Personalized product curation</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Users className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Community Platform</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Connect with fellow creators and industry experts</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Creator networking events</li>
                              <li>• Exclusive masterclasses</li>
                              <li>• Collaboration opportunities</li>
                              <li>• Industry expert mentorship</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {creatorActiveTab === 'success' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Creator Success Stories</h3>
                        <div className="space-y-6">
                          {[
                            {
                              name: '@fashionista_emma',
                              followers: '247K',
                              earnings: '$30K/month',
                              specialty: 'Luxury Handbags',
                              story: 'Went from part-time blogger to full-time luxury influencer in 8 months. Emma\'s handbag reviews generate consistent 18% commission rates.'
                            },
                            {
                              name: '@style_maven_alex',
                              followers: '184K',
                              earnings: '$22.5K/month',
                              specialty: 'Sustainable Fashion',
                              story: 'Built a sustainable fashion empire focusing on ethical brands. Alex\'s authentic approach drives 94% audience trust and repeat purchases.'
                            },
                            {
                              name: '@luxury_lifestyle_maya',
                              followers: '892K',
                              earnings: '$83.7K/month',
                              specialty: 'Celebrity Style Recreation',
                              story: 'Specializes in recreating celebrity outfits at various price points. Maya\'s content reaches millions and drives premium brand partnerships.'
                            }
                          ].map((creator, index) => (
                            <div key={index} className="border border-gray-200 p-4">
                              <div className="flex items-start space-x-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                                  {creator.name.charAt(1).toUpperCase()}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-black">{creator.name}</h4>
                                    <div className="flex items-center space-x-4 text-sm">
                                      <span className="text-gray-600">Followers: <span className="text-black font-medium">{creator.followers}</span></span>
                                      <span className="text-gray-600">Earnings: <span className="text-green-600 font-medium">{creator.earnings}</span></span>
                                    </div>
                                  </div>
                                  <div className="mb-2">
                                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 border border-gray-300">
                                      {creator.specialty}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-700">{creator.story}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Achievement Milestones</h4>
                          <div className="grid grid-cols-4 gap-4 text-center">
                            <div className="bg-yellow-50 p-3 border border-yellow-200">
                              <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                              <div className="text-lg font-medium text-black">247</div>
                              <div className="text-xs text-gray-600">Millionaire Creators</div>
                            </div>
                            <div className="bg-green-50 p-3 border border-green-200">
                              <Star className="w-8 h-8 text-green-600 mx-auto mb-2" />
                              <div className="text-lg font-medium text-black">94%</div>
                              <div className="text-xs text-gray-600">Success Rate</div>
                            </div>
                            <div className="bg-blue-50 p-3 border border-blue-200">
                              <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                              <div className="text-lg font-medium text-black">347%</div>
                              <div className="text-xs text-gray-600">Avg Income Growth</div>
                            </div>
                            <div className="bg-purple-50 p-3 border border-purple-200">
                              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                              <div className="text-lg font-medium text-black">2,847</div>
                              <div className="text-xs text-gray-600">Active Creators</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {creatorActiveTab === 'application' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Creator Application</h3>
                        <form className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Full Name</label>
                              <input type="text" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                              <input type="email" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Primary Social Platform</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>Instagram</option>
                                <option>TikTok</option>
                                <option>YouTube</option>
                                <option>Twitter/X</option>
                                <option>Pinterest</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Follower Count</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>1K - 10K</option>
                                <option>10K - 50K</option>
                                <option>50K - 100K</option>
                                <option>100K - 500K</option>
                                <option>500K+</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Social Media Profile URL</label>
                            <input type="url" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" placeholder="https://instagram.com/yourusername" />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Content Focus</label>
                            <div className="grid grid-cols-3 gap-3">
                              {['Fashion & Style', 'Beauty & Makeup', 'Lifestyle', 'Luxury Fashion', 'Sustainable Fashion', 'Streetwear'].map((focus) => (
                                <label key={focus} className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">{focus}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Why do you want to join INEEDIT?</label>
                            <textarea rows={4} className="w-full border border-gray-300 px-3 py-2 text-black bg-white" placeholder="Tell us about your goals and what makes you unique..."></textarea>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Previous Affiliate Experience</label>
                            <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                              <option>No experience</option>
                              <option>Beginner (less than 1 year)</option>
                              <option>Intermediate (1-3 years)</option>
                              <option>Advanced (3+ years)</option>
                            </select>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Portfolio Submission</h4>
                            <p className="text-sm text-gray-600 mb-3">Upload your 3 best fashion/style posts from the last 30 days</p>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm text-black mb-1">Post 1 URL</label>
                                <input type="url" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                              </div>
                              <div>
                                <label className="block text-sm text-black mb-1">Post 2 URL</label>
                                <input type="url" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                              </div>
                              <div>
                                <label className="block text-sm text-black mb-1">Post 3 URL</label>
                                <input type="url" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <input type="checkbox" className="border border-gray-300" />
                            <span className="text-sm text-black">I agree to the Creator Terms & Conditions and Privacy Policy</span>
                          </div>

                          <div className="flex space-x-3">
                            <Button className="bg-green-600 text-white px-8 py-3">
                              Submit Application
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              Save Draft
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Brand Partner Portal Modal */}
        {showBrandPartnerModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 flex items-center justify-center">
                      <Network className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter text-black">Brand Partnership Portal</h2>
                      <p className="text-sm text-gray-600">Connect with the world's top fashion creators</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowBrandPartnerModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setPartnerActiveTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        partnerActiveTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Partnership Overview
                    </button>
                    <button
                      onClick={() => setPartnerActiveTab('benefits')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        partnerActiveTab === 'benefits' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Star className="w-4 h-4 inline mr-2" />
                      Partner Benefits
                    </button>
                    <button
                      onClick={() => setPartnerActiveTab('creators')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        partnerActiveTab === 'creators' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Users className="w-4 h-4 inline mr-2" />
                      Creator Network
                    </button>
                    <button
                      onClick={() => setPartnerActiveTab('campaigns')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        partnerActiveTab === 'campaigns' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Megaphone className="w-4 h-4 inline mr-2" />
                      Campaign Management
                    </button>
                    <button
                      onClick={() => setPartnerActiveTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        partnerActiveTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Performance Analytics
                    </button>
                    <button
                      onClick={() => setPartnerActiveTab('partnership')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        partnerActiveTab === 'partnership' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Handshake className="w-4 h-4 inline mr-2" />
                      Start Partnership
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {partnerActiveTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Brand Partnership Program</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Partner with the world's most sophisticated creator network to amplify your brand's reach. Our AI-powered platform connects luxury brands with verified fashion influencers, delivering authentic content and measurable ROI.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2,847</div>
                            <div className="text-sm text-gray-600">Verified Creators</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">$3.0B</div>
                            <div className="text-sm text-gray-600">Generated Sales</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">94.7%</div>
                            <div className="text-sm text-gray-600">Campaign Success Rate</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">247</div>
                            <div className="text-sm text-gray-600">Luxury Partners</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Why Choose INEEDIT for Brand Partnerships?</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">AI-powered creator matching</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Real-time performance tracking</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Verified creator authenticity</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Comprehensive analytics dashboard</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Global reach across platforms</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Fraud protection guarantee</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Dedicated account management</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-blue-600" />
                                <span className="text-black">Custom campaign strategies</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {partnerActiveTab === 'benefits' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Partnership Benefits</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Target className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Precision Targeting</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">AI-powered creator matching based on brand values, audience demographics, and content style</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Advanced audience analysis</li>
                              <li>• Brand alignment scoring</li>
                              <li>• Geographic targeting</li>
                              <li>• Demographic matching</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Shield className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Quality Assurance</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Rigorous creator verification and content quality standards</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Creator background verification</li>
                              <li>• Content quality review</li>
                              <li>• Engagement authenticity check</li>
                              <li>• Performance guarantee</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <BarChart3 className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Advanced Analytics</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Comprehensive performance tracking and ROI measurement</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Real-time campaign metrics</li>
                              <li>• Conversion tracking</li>
                              <li>• Audience insights</li>
                              <li>• ROI optimization recommendations</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Globe className="w-6 h-6 text-black" />
                              <h4 className="font-medium text-black">Global Reach</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Access to creators across all major platforms and markets</p>
                            <ul className="text-xs text-gray-500 space-y-1">
                              <li>• Multi-platform campaigns</li>
                              <li>• International creator network</li>
                              <li>• Localized content strategies</li>
                              <li>• Cross-cultural expertise</li>
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Partnership Tiers</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-gray-50 border border-gray-200">
                              <h5 className="font-medium text-black mb-2">Starter</h5>
                              <div className="text-lg font-bold text-black mb-2">$6.2K/month</div>
                              <ul className="text-xs text-gray-600 space-y-1">
                                <li>• Up to 10 creators</li>
                                <li>• Basic analytics</li>
                                <li>• Email support</li>
                              </ul>
                            </div>
                            <div className="text-center p-4 bg-blue-50 border border-blue-200">
                              <h5 className="font-medium text-black mb-2">Professional</h5>
                              <div className="text-lg font-bold text-black mb-2">$18.7K/month</div>
                              <ul className="text-xs text-gray-600 space-y-1">
                                <li>• Up to 50 creators</li>
                                <li>• Advanced analytics</li>
                                <li>• Dedicated manager</li>
                              </ul>
                            </div>
                            <div className="text-center p-4 bg-yellow-50 border border-yellow-200">
                              <h5 className="font-medium text-black mb-2">Enterprise</h5>
                              <div className="text-lg font-bold text-black mb-2">Custom</div>
                              <ul className="text-xs text-gray-600 space-y-1">
                                <li>• Unlimited creators</li>
                                <li>• Custom analytics</li>
                                <li>• White-label solutions</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {partnerActiveTab === 'creators' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Creator Network</h3>
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Creator Categories</h4>
                            <div className="grid grid-cols-3 gap-4">
                              {[
                                { category: 'Nano Creators', range: '1K-10K', count: '1,247', rate: '$62-250' },
                                { category: 'Micro Creators', range: '10K-100K', count: '847', rate: '$250-1.2K' },
                                { category: 'Macro Creators', range: '100K-1M', count: '247', rate: '$1.2K-12.5K' },
                                { category: 'Mega Creators', range: '1M+', count: '47', rate: '$12.5K+' },
                                { category: 'Celebrity Tier', range: '5M+', count: '12', rate: '$62.5K+' },
                                { category: 'Fashion Icons', range: 'Variable', count: '8', rate: 'Custom' }
                              ].map((tier, index) => (
                                <div key={index} className="bg-gray-50 p-3 border border-gray-200 text-center">
                                  <h5 className="font-medium text-black text-sm">{tier.category}</h5>
                                  <div className="text-xs text-gray-600 mt-1">{tier.range} followers</div>
                                  <div className="text-xs text-gray-600">{tier.count} creators</div>
                                  <div className="text-xs text-black font-medium">{tier.rate}/post</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Featured Creators</h4>
                            <div className="space-y-3">
                              {[
                                { name: '@luxury_lifestyle_maya', followers: '892K', engagement: '8.4%', specialty: 'Luxury Fashion', rate: '$6.5K' },
                                { name: '@sustainable_style_alex', followers: '247K', engagement: '12.1%', specialty: 'Sustainable Fashion', rate: '$2.3K' },
                                { name: '@streetwear_king_jordan', followers: '654K', engagement: '9.7%', specialty: 'Streetwear', rate: '$4.3K' },
                                { name: '@classic_elegance_sophia', followers: '184K', engagement: '14.2%', specialty: 'Classic Style', rate: '$1.5K' }
                              ].map((creator, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                                      {creator.name.charAt(1).toUpperCase()}
                                    </div>
                                    <div>
                                      <h6 className="font-medium text-black text-sm">{creator.name}</h6>
                                      <p className="text-xs text-gray-600">{creator.specialty}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-4 text-xs">
                                    <div className="text-center">
                                      <div className="text-black font-medium">{creator.followers}</div>
                                      <div className="text-gray-600">Followers</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="text-black font-medium">{creator.engagement}</div>
                                      <div className="text-gray-600">Engagement</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="text-green-600 font-medium">{creator.rate}</div>
                                      <div className="text-gray-600">Per Post</div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {partnerActiveTab === 'campaigns' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Campaign Management</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Campaign Types</h4>
                            <div className="space-y-3">
                              {[
                                { type: 'Product Launch', desc: 'Introduce new products with targeted creator content', duration: '2-4 weeks' },
                                { type: 'Brand Awareness', desc: 'Build brand recognition and reach new audiences', duration: '4-8 weeks' },
                                { type: 'Seasonal Campaigns', desc: 'Leverage seasonal trends and shopping periods', duration: '6-12 weeks' },
                                { type: 'Event Promotion', desc: 'Promote fashion shows, launches, and events', duration: '1-3 weeks' }
                              ].map((campaign, index) => (
                                <div key={index} className="p-3 bg-gray-50 border border-gray-200">
                                  <h5 className="font-medium text-black text-sm">{campaign.type}</h5>
                                  <p className="text-xs text-gray-600 mt-1">{campaign.desc}</p>
                                  <div className="text-xs text-black font-medium mt-2">Duration: {campaign.duration}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Campaign Process</h4>
                            <div className="space-y-3">
                              {[
                                { step: 1, title: 'Strategy Development', desc: 'Define goals, target audience, and budget' },
                                { step: 2, title: 'Creator Selection', desc: 'AI-powered matching with verified creators' },
                                { step: 3, title: 'Content Creation', desc: 'Collaborative content development and approval' },
                                { step: 4, title: 'Campaign Launch', desc: 'Coordinated multi-platform content release' },
                                { step: 5, title: 'Performance Tracking', desc: 'Real-time monitoring and optimization' },
                                { step: 6, title: 'Results Analysis', desc: 'Comprehensive ROI and impact reporting' }
                              ].map((step, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                  <div className="w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-medium">
                                    {step.step}
                                  </div>
                                  <div>
                                    <h6 className="font-medium text-black text-sm">{step.title}</h6>
                                    <p className="text-xs text-gray-600">{step.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {partnerActiveTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Analytics</h3>
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">94.7%</div>
                            <div className="text-sm text-gray-600">Campaign Success Rate</div>
                            <div className="text-xs text-green-600 mt-1">+12.4% vs industry</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">18.7x</div>
                            <div className="text-sm text-gray-600">Average ROI</div>
                            <div className="text-xs text-green-600 mt-1">+24.3% YoY growth</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">$3.0B</div>
                            <div className="text-sm text-gray-600">Total Sales Generated</div>
                            <div className="text-xs text-green-600 mt-1">+47% growth</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Performance Metrics</h4>
                          <div className="space-y-3">
                            {[
                              { metric: 'Reach', value: '847M', change: '+18%' },
                              { metric: 'Engagement Rate', value: '8.4%', change: '+12%' },
                              { metric: 'Click-Through Rate', value: '4.7%', change: '+24%' },
                              { metric: 'Conversion Rate', value: '2.8%', change: '+31%' },
                              { metric: 'Cost Per Acquisition', value: '$30', change: '-15%' }
                            ].map((metric, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="font-medium text-black">{metric.metric}</span>
                                <div className="flex items-center space-x-3">
                                  <span className="text-black font-medium">{metric.value}</span>
                                  <span className={`text-xs font-medium ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                    {metric.change}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {partnerActiveTab === 'partnership' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Start Your Partnership</h3>
                        <form className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Company Name</label>
                              <input type="text" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Industry</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>Luxury Fashion</option>
                                <option>Beauty & Cosmetics</option>
                                <option>Accessories</option>
                                <option>Footwear</option>
                                <option>Jewelry & Watches</option>
                                <option>Other</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Contact Name</label>
                              <input type="text" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                              <input type="email" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Campaign Budget Range</label>
                            <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                              <option>$6K - $19K</option>
                              <option>$19K - $63K</option>
                              <option>$63K - $125K</option>
                              <option>$125K - $625K</option>
                              <option>$625K+</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Campaign Objectives</label>
                            <div className="grid grid-cols-2 gap-3">
                              {['Brand Awareness', 'Product Launch', 'Sales Growth', 'Market Expansion', 'Engagement', 'Community Building'].map((objective) => (
                                <label key={objective} className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">{objective}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Target Audience</label>
                            <textarea rows={3} className="w-full border border-gray-300 px-3 py-2 text-black bg-white" placeholder="Describe your target demographic, interests, and geographic preferences..."></textarea>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Campaign Timeline</label>
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <label className="block text-xs text-gray-600 mb-1">Preferred Start Date</label>
                                <input type="date" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-600 mb-1">Campaign Duration</label>
                                <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                  <option>2-4 weeks</option>
                                  <option>1-3 months</option>
                                  <option>3-6 months</option>
                                  <option>6+ months</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Additional Information</label>
                            <textarea rows={4} className="w-full border border-gray-300 px-3 py-2 text-black bg-white" placeholder="Tell us about your brand, specific requirements, or any questions you have..."></textarea>
                          </div>

                          <div className="flex items-center space-x-2">
                            <input type="checkbox" className="border border-gray-300" />
                            <span className="text-sm text-black">I agree to the Brand Partnership Terms & Conditions</span>
                          </div>

                          <div className="flex space-x-3">
                            <Button className="bg-blue-600 text-white px-8 py-3">
                              Submit Partnership Request
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              Schedule Consultation
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Find Similar Modal */}
        {showSimilarityModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter text-black">AI Similarity Engine</h2>
                      <p className="text-sm text-gray-600">Advanced outfit matching with 99.7% accuracy</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowSimilarityModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setSimilarityActiveTab('matching')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityActiveTab === 'matching' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Search className="w-4 h-4 inline mr-2" />
                      Smart Matching
                    </button>
                    <button
                      onClick={() => setSimilarityActiveTab('algorithms')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityActiveTab === 'algorithms' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      AI Algorithms
                    </button>
                    <button
                      onClick={() => setSimilarityActiveTab('filters')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityActiveTab === 'filters' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Filter className="w-4 h-4 inline mr-2" />
                      Similarity Filters
                    </button>
                    <button
                      onClick={() => setSimilarityActiveTab('results')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityActiveTab === 'results' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      Match Results
                    </button>
                    <button
                      onClick={() => setSimilarityActiveTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityActiveTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Match Analytics
                    </button>
                    <button
                      onClick={() => setSimilarityActiveTab('settings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityActiveTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Settings className="w-4 h-4 inline mr-2" />
                      Engine Settings
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {similarityActiveTab === 'matching' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI-Powered Outfit Matching</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Our advanced neural network analyzes millions of fashion combinations to find outfits that match your style preferences, budget, and occasion requirements with unprecedented accuracy.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">99.7%</div>
                            <div className="text-sm text-gray-600">Match Accuracy</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2.4M</div>
                            <div className="text-sm text-gray-600">Style Combinations</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">847</div>
                            <div className="text-sm text-gray-600">Matching Factors</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">0.3s</div>
                            <div className="text-sm text-gray-600">Search Time</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Matching Criteria</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Style Similarity</label>
                              <input type="range" min="0" max="100" defaultValue="85" className="w-full" />
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>Loose Match</span>
                                <span>Exact Match</span>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Color Matching</label>
                              <input type="range" min="0" max="100" defaultValue="70" className="w-full" />
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>Flexible</span>
                                <span>Precise</span>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Price Range</label>
                              <input type="range" min="0" max="100" defaultValue="60" className="w-full" />
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>Budget</span>
                                <span>Luxury</span>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Occasion Match</label>
                              <input type="range" min="0" max="100" defaultValue="90" className="w-full" />
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>Casual</span>
                                <span>Formal</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-6">
                          <Button className="bg-blue-600 text-white">
                            <Zap className="w-4 h-4 mr-2" />
                            Start Matching
                          </Button>
                          <Button className="bg-white text-black border border-gray-300">
                            <Save className="w-4 h-4 mr-2" />
                            Save Preferences
                          </Button>
                          <Button className="bg-white text-black border border-gray-300">
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Reset Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityActiveTab === 'algorithms' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI Matching Algorithms</h3>
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Neural Network Architecture</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-black font-medium">Convolutional Layers</span>
                                  <span className="text-gray-600">847 active</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-black font-medium">Feature Extraction</span>
                                  <span className="text-gray-600">2.4M parameters</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-black font-medium">Style Embedding</span>
                                  <span className="text-gray-600">1024 dimensions</span>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-black font-medium">Similarity Scoring</span>
                                  <span className="text-gray-600">Cosine distance</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-black font-medium">Training Data</span>
                                  <span className="text-gray-600">847M outfit pairs</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-black font-medium">Model Accuracy</span>
                                  <span className="text-green-600 font-medium">99.7%</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Matching Algorithms</h4>
                            <div className="space-y-3">
                              {[
                                { name: 'Visual Similarity Engine', desc: 'Deep learning analysis of colors, patterns, and textures', accuracy: '98.4%' },
                                { name: 'Style DNA Matching', desc: 'Genetic-level style profiling and compatibility scoring', accuracy: '97.8%' },
                                { name: 'Occasion Context AI', desc: 'Situational appropriateness and event matching', accuracy: '96.2%' },
                                { name: 'Price Range Optimizer', desc: 'Budget-conscious alternatives with style preservation', accuracy: '94.7%' },
                                { name: 'Trend Prediction Matcher', desc: 'Future trend alignment and popularity forecasting', accuracy: '92.3%' }
                              ].map((algorithm, index) => (
                                <div key={index} className="p-3 bg-gray-50 border border-gray-200">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-black">{algorithm.name}</h5>
                                    <span className="text-green-600 font-medium">{algorithm.accuracy}</span>
                                  </div>
                                  <p className="text-sm text-gray-600">{algorithm.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityActiveTab === 'filters' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Advanced Similarity Filters</h3>
                        <form className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Style Category</label>
                              <div className="space-y-2">
                                {['Casual', 'Business', 'Formal', 'Streetwear', 'Bohemian', 'Minimalist'].map((style) => (
                                  <label key={style} className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">{style}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Color Preferences</label>
                              <div className="space-y-2">
                                {['Monochromatic', 'Complementary', 'Analogous', 'Triadic', 'Neutral Tones', 'Bold Colors'].map((color) => (
                                  <label key={color} className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">{color}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Price Range</label>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-4">
                                  <input type="number" placeholder="Min" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                                  <span className="text-gray-500">-</span>
                                  <input type="number" placeholder="Max" className="w-full border border-gray-300 px-3 py-2 text-black bg-white" />
                                </div>
                                <div className="space-y-2">
                                  {['Budget ($0-100)', 'Mid-Range ($100-500)', 'Premium ($500-1500)', 'Luxury ($1500+)'].map((range) => (
                                    <label key={range} className="flex items-center space-x-2">
                                      <input type="radio" name="priceRange" className="border border-gray-300" />
                                      <span className="text-sm text-black">{range}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Brand Preferences</label>
                              <div className="space-y-2">
                                {['Designer Brands', 'Contemporary', 'Fast Fashion', 'Sustainable Brands', 'Vintage/Secondhand', 'Independent Designers'].map((brand) => (
                                  <label key={brand} className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">{brand}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Advanced Matching Options</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Include seasonal variations</span>
                                </label>
                              </div>
                              <div>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Match body type preferences</span>
                                </label>
                              </div>
                              <div>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Consider trend relevance</span>
                                </label>
                              </div>
                              <div>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Include similar occasions</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-3">
                            <Button className="bg-blue-600 text-white px-6 py-3">
                              Apply Filters
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              Clear All
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {similarityActiveTab === 'results' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Similarity Match Results</h3>
                        <div className="space-y-4">
                          {[
                            { outfit: 'Zendaya Red Carpet Look', similarity: '94.7%', price: '$2,847', items: 5, occasion: 'Formal Event' },
                            { outfit: 'Emma Stone Street Style', similarity: '91.2%', price: '$847', items: 4, occasion: 'Casual Day' },
                            { outfit: 'Blake Lively Fashion Week', similarity: '89.8%', price: '$1,247', items: 6, occasion: 'Fashion Show' },
                            { outfit: 'Margot Robbie Premiere', similarity: '87.3%', price: '$3,247', items: 4, occasion: 'Premiere Event' },
                            { outfit: 'Anya Taylor-Joy Gala', similarity: '85.9%', price: '$1,847', items: 5, occasion: 'Gala Event' }
                          ].map((result, index) => (
                            <div key={index} className="border border-gray-200 p-4">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="font-medium text-black">{result.outfit}</h4>
                                <div className="flex items-center space-x-4">
                                  <span className="text-green-600 font-medium">{result.similarity} match</span>
                                  <Button className="bg-blue-600 text-white px-4 py-1 text-sm">
                                    View Details
                                  </Button>
                                </div>
                              </div>
                              <div className="grid grid-cols-4 gap-4 text-sm">
                                <div>
                                  <span className="text-gray-600">Total Price: </span>
                                  <span className="text-black font-medium">{result.price}</span>
                                </div>
                                <div>
                                  <span className="text-gray-600">Items: </span>
                                  <span className="text-black font-medium">{result.items}</span>
                                </div>
                                <div>
                                  <span className="text-gray-600">Occasion: </span>
                                  <span className="text-black font-medium">{result.occasion}</span>
                                </div>
                                <div>
                                  <Button className="bg-white text-black border border-gray-300 px-3 py-1 text-xs">
                                    Shop Similar
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityActiveTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Matching Performance Analytics</h3>
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">847,392</div>
                            <div className="text-sm text-gray-600">Total Matches Found</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">0.3s</div>
                            <div className="text-sm text-gray-600">Average Search Time</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">94.7%</div>
                            <div className="text-sm text-gray-600">User Satisfaction</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Algorithm Performance</h4>
                          <div className="space-y-3">
                            {[
                              { algorithm: 'Visual Similarity', accuracy: '98.4%', speed: '0.2s', usage: '94.7%' },
                              { algorithm: 'Style DNA Matching', accuracy: '97.8%', speed: '0.3s', usage: '87.3%' },
                              { algorithm: 'Price Range Optimizer', accuracy: '94.7%', speed: '0.1s', usage: '92.1%' },
                              { algorithm: 'Occasion Context AI', accuracy: '96.2%', speed: '0.4s', usage: '78.9%' }
                            ].map((metric, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="font-medium text-black">{metric.algorithm}</span>
                                <div className="flex items-center space-x-6 text-sm">
                                  <span className="text-gray-600">Accuracy: <span className="text-green-600 font-medium">{metric.accuracy}</span></span>
                                  <span className="text-gray-600">Speed: <span className="text-blue-600 font-medium">{metric.speed}</span></span>
                                  <span className="text-gray-600">Usage: <span className="text-purple-600 font-medium">{metric.usage}</span></span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityActiveTab === 'settings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Engine Configuration</h3>
                        <form className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Matching Precision</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>Ultra Precise (99%+ similarity)</option>
                                <option>High Precision (95%+ similarity)</option>
                                <option>Balanced (85%+ similarity)</option>
                                <option>Flexible (75%+ similarity)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Search Speed</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>Lightning Fast (0.1s)</option>
                                <option>Rapid (0.3s)</option>
                                <option>Standard (0.5s)</option>
                                <option>Thorough (1.0s)</option>
                              </select>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Algorithm Weights</h4>
                            <div className="space-y-4">
                              {[
                                { name: 'Visual Similarity', weight: 40 },
                                { name: 'Style Compatibility', weight: 25 },
                                { name: 'Price Range', weight: 15 },
                                { name: 'Occasion Match', weight: 12 },
                                { name: 'Trend Relevance', weight: 8 }
                              ].map((item, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <label className="text-sm text-black">{item.name}</label>
                                    <span className="text-sm text-gray-600">{item.weight}%</span>
                                  </div>
                                  <input type="range" min="0" max="100" defaultValue={item.weight} className="w-full" />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Advanced Options</h4>
                            <div className="space-y-3">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="border border-gray-300" defaultChecked />
                                <span className="text-sm text-black">Enable real-time similarity updates</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="border border-gray-300" defaultChecked />
                                <span className="text-sm text-black">Use machine learning improvements</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="border border-gray-300" />
                                <span className="text-sm text-black">Include experimental algorithms</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="border border-gray-300" defaultChecked />
                                <span className="text-sm text-black">Cache similarity results</span>
                              </label>
                            </div>
                          </div>

                          <div className="flex space-x-3">
                            <Button className="bg-blue-600 text-white px-6 py-3">
                              Save Configuration
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              Reset to Defaults
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Auto Refresh Modal */}
        {showAutoRefreshModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-600 flex items-center justify-center">
                      <RefreshCw className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter text-black">Auto Refresh System</h2>
                      <p className="text-sm text-gray-600">Real-time outfit discovery with intelligent automation</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowAutoRefreshModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setAutoRefreshActiveTab('settings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshActiveTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Settings className="w-4 h-4 inline mr-2" />
                      Refresh Settings
                    </button>
                    <button
                      onClick={() => setAutoRefreshActiveTab('automation')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshActiveTab === 'automation' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Zap className="w-4 h-4 inline mr-2" />
                      Smart Automation
                    </button>
                    <button
                      onClick={() => setAutoRefreshActiveTab('monitoring')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshActiveTab === 'monitoring' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Live Monitoring
                    </button>
                    <button
                      onClick={() => setAutoRefreshActiveTab('filters')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshActiveTab === 'filters' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Filter className="w-4 h-4 inline mr-2" />
                      Content Filters
                    </button>
                    <button
                      onClick={() => setAutoRefreshActiveTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshActiveTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Refresh Analytics
                    </button>
                    <button
                      onClick={() => setAutoRefreshActiveTab('history')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshActiveTab === 'history' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Clock className="w-4 h-4 inline mr-2" />
                      Refresh History
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {autoRefreshActiveTab === 'settings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Auto Refresh Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Configure intelligent auto-refresh to discover new celebrity outfits in real-time. Our system monitors 2.4M social media posts per minute across 847 platforms worldwide.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2.4M</div>
                            <div className="text-sm text-gray-600">Posts/Minute</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">847</div>
                            <div className="text-sm text-gray-600">Platforms Monitored</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">0.3s</div>
                            <div className="text-sm text-gray-600">Detection Speed</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">99.7%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                          </div>
                        </div>

                        <form className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Refresh Interval</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>Real-time (instant)</option>
                                <option>Every 30 seconds</option>
                                <option>Every 1 minute</option>
                                <option>Every 5 minutes</option>
                                <option>Every 15 minutes</option>
                                <option>Every 30 minutes</option>
                                <option>Every 1 hour</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Content Priority</label>
                              <select className="w-full border border-gray-300 px-3 py-2 text-black bg-white">
                                <option>Trending outfits first</option>
                                <option>Newest posts first</option>
                                <option>High engagement first</option>
                                <option>Celebrity tier first</option>
                                <option>Your preferences first</option>
                              </select>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Auto Refresh Triggers</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">New trending outfits detected</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Celebrity posts new outfit</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Viral outfit threshold reached</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Fashion week events</span>
                                </label>
                              </div>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Red carpet events</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Award show appearances</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Street style spotted</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Brand collaboration posts</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Notification Settings</label>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Push notifications</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Email alerts</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">SMS notifications</span>
                                </label>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Performance Mode</label>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="radio" name="performance" className="border border-gray-300" />
                                  <span className="text-sm text-black">High Performance (more battery)</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="radio" name="performance" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Balanced (recommended)</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="radio" name="performance" className="border border-gray-300" />
                                  <span className="text-sm text-black">Power Saver (less battery)</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-3">
                            <Button className="bg-green-600 text-white px-6 py-3">
                              <Play className="w-4 h-4 mr-2" />
                              Start Auto Refresh
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              <Save className="w-4 h-4 mr-2" />
                              Save Settings
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              <RotateCcw className="w-4 h-4 mr-2" />
                              Reset
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {autoRefreshActiveTab === 'automation' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Smart Automation Engine</h3>
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">AI-Powered Automation</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="p-3 bg-gray-50 border border-gray-200">
                                  <h5 className="font-medium text-black mb-1">Predictive Loading</h5>
                                  <p className="text-sm text-gray-600">AI predicts which outfits you'll want to see next</p>
                                  <div className="mt-2">
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-xs text-black">Enable predictive content loading</span>
                                    </label>
                                  </div>
                                </div>
                                <div className="p-3 bg-gray-50 border border-gray-200">
                                  <h5 className="font-medium text-black mb-1">Smart Filtering</h5>
                                  <p className="text-sm text-gray-600">Automatically filters content based on your behavior</p>
                                  <div className="mt-2">
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-xs text-black">Enable smart content filtering</span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <div className="p-3 bg-gray-50 border border-gray-200">
                                  <h5 className="font-medium text-black mb-1">Trend Detection</h5>
                                  <p className="text-sm text-gray-600">Automatically identifies emerging fashion trends</p>
                                  <div className="mt-2">
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-xs text-black">Enable trend auto-detection</span>
                                    </label>
                                  </div>
                                </div>
                                <div className="p-3 bg-gray-50 border border-gray-200">
                                  <h5 className="font-medium text-black mb-1">Engagement Optimization</h5>
                                  <p className="text-sm text-gray-600">Optimizes refresh timing for maximum engagement</p>
                                  <div className="mt-2">
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" />
                                      <span className="text-xs text-black">Enable engagement optimization</span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Automation Rules</h4>
                            <div className="space-y-3">
                              {[
                                { trigger: 'New celebrity post detected', action: 'Refresh within 30 seconds', status: 'Active' },
                                { trigger: 'Outfit viral threshold reached', action: 'Priority refresh + notification', status: 'Active' },
                                { trigger: 'Fashion week event started', action: 'Increase refresh frequency', status: 'Active' },
                                { trigger: 'User inactive for 1 hour', action: 'Pause auto refresh', status: 'Active' },
                                { trigger: 'Peak traffic hours detected', action: 'Optimize server resources', status: 'Active' }
                              ].map((rule, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <div>
                                    <h6 className="font-medium text-black text-sm">{rule.trigger}</h6>
                                    <p className="text-xs text-gray-600">{rule.action}</p>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <span className={`text-xs px-2 py-1 border ${rule.status === 'Active' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                                      {rule.status}
                                    </span>
                                    <button className="text-blue-600 text-xs">Edit</button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshActiveTab === 'monitoring' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Live Monitoring Dashboard</h3>
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-green-600">ACTIVE</div>
                            <div className="text-sm text-gray-600">Auto Refresh Status</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">247</div>
                            <div className="text-sm text-gray-600">New Outfits Today</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">00:27</div>
                            <div className="text-sm text-gray-600">Next Refresh</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Real-Time Activity</h4>
                          <div className="space-y-2 max-h-64 overflow-y-auto">
                            {[
                              { time: '2:00:27 AM', event: 'Zendaya posted new street style outfit', status: 'processed' },
                              { time: '2:00:15 AM', event: 'Auto refresh completed - 3 new outfits found', status: 'success' },
                              { time: '1:59:42 AM', event: 'Emma Stone red carpet look went viral', status: 'alert' },
                              { time: '1:59:30 AM', event: 'Scheduled refresh initiated', status: 'processing' },
                              { time: '1:58:47 AM', event: 'Blake Lively fashion week appearance detected', status: 'processed' },
                              { time: '1:58:15 AM', event: 'Auto refresh completed - 1 new outfit found', status: 'success' },
                              { time: '1:57:33 AM', event: 'High engagement threshold reached', status: 'alert' },
                              { time: '1:57:00 AM', event: 'Scheduled refresh initiated', status: 'processing' }
                            ].map((activity, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200 text-sm">
                                <div className="flex items-center space-x-3">
                                  <span className="text-gray-600 font-mono">{activity.time}</span>
                                  <span className="text-black">{activity.event}</span>
                                </div>
                                <span className={`px-2 py-1 text-xs border ${
                                  activity.status === 'success' ? 'bg-green-50 text-green-600 border-green-200' :
                                  activity.status === 'alert' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' :
                                  activity.status === 'processing' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                  'bg-gray-50 text-gray-600 border-gray-200'
                                }`}>
                                  {activity.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">System Performance</h4>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-bold text-green-600">99.7%</div>
                              <div className="text-xs text-gray-600">Uptime</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-bold text-blue-600">0.3s</div>
                              <div className="text-xs text-gray-600">Avg Response</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-bold text-purple-600">2.4M</div>
                              <div className="text-xs text-gray-600">Posts Scanned</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-bold text-orange-600">847</div>
                              <div className="text-xs text-gray-600">Sources Active</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshActiveTab === 'filters' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Content Filtering System</h3>
                        <form className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Celebrity Tier</label>
                              <div className="space-y-2">
                                {['A-List Celebrities', 'B-List Celebrities', 'Rising Stars', 'Influencers', 'Fashion Icons', 'All Tiers'].map((tier) => (
                                  <label key={tier} className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked={tier === 'A-List Celebrities' || tier === 'Fashion Icons'} />
                                    <span className="text-sm text-black">{tier}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Content Type</label>
                              <div className="space-y-2">
                                {['Red Carpet', 'Street Style', 'Casual Outfits', 'Formal Events', 'Workout Wear', 'Behind the Scenes'].map((type) => (
                                  <label key={type} className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">{type}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Quality Filters</h4>
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <label className="block text-sm text-black mb-2">Minimum Engagement</label>
                                <input type="range" min="0" max="100000" defaultValue="10000" className="w-full" />
                                <div className="flex justify-between text-xs text-gray-600">
                                  <span>0 likes</span>
                                  <span>100K+ likes</span>
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm text-black mb-2">Photo Quality Score</label>
                                <input type="range" min="0" max="100" defaultValue="80" className="w-full" />
                                <div className="flex justify-between text-xs text-gray-600">
                                  <span>Any Quality</span>
                                  <span>High Quality Only</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Exclusion Filters</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Exclude sponsored content</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Exclude duplicate outfits</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Exclude low-quality images</span>
                                </label>
                              </div>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Exclude private events</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Exclude paparazzi photos</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Exclude costume/themed outfits</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-3">
                            <Button className="bg-blue-600 text-white px-6 py-3">
                              Apply Filters
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              Clear Filters
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {autoRefreshActiveTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Refresh Analytics Dashboard</h3>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">14,392</div>
                            <div className="text-sm text-gray-600">Total Refreshes</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2,847</div>
                            <div className="text-sm text-gray-600">New Outfits Found</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">94.7%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">0.3s</div>
                            <div className="text-sm text-gray-600">Avg Response Time</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Performance Metrics</h4>
                          <div className="space-y-3">
                            {[
                              { metric: 'Refresh Frequency', value: 'Every 30 seconds', trend: '+12%' },
                              { metric: 'Content Quality Score', value: '94.7/100', trend: '+8%' },
                              { metric: 'User Engagement', value: '847K interactions', trend: '+24%' },
                              { metric: 'System Uptime', value: '99.97%', trend: '+0.1%' },
                              { metric: 'Detection Accuracy', value: '99.3%', trend: '+2%' }
                            ].map((metric, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="font-medium text-black">{metric.metric}</span>
                                <div className="flex items-center space-x-3">
                                  <span className="text-black font-medium">{metric.value}</span>
                                  <span className={`text-xs font-medium ${metric.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                    {metric.trend}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshActiveTab === 'history' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Refresh History Log</h3>
                        <div className="space-y-3">
                          {[
                            { time: '2:00:27 AM', type: 'Auto Refresh', status: 'Success', found: 3, duration: '0.3s' },
                            { time: '1:59:57 AM', type: 'Manual Refresh', status: 'Success', found: 1, duration: '0.2s' },
                            { time: '1:59:27 AM', type: 'Auto Refresh', status: 'Success', found: 0, duration: '0.4s' },
                            { time: '1:58:57 AM', type: 'Triggered Refresh', status: 'Success', found: 5, duration: '0.3s' },
                            { time: '1:58:27 AM', type: 'Auto Refresh', status: 'Success', found: 2, duration: '0.2s' },
                            { time: '1:57:57 AM', type: 'Auto Refresh', status: 'Success', found: 1, duration: '0.5s' },
                            { time: '1:57:27 AM', type: 'Auto Refresh', status: 'Success', found: 0, duration: '0.3s' },
                            { time: '1:56:57 AM', type: 'Manual Refresh', status: 'Success', found: 7, duration: '0.4s' }
                          ].map((entry, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div className="flex items-center space-x-4">
                                <span className="text-gray-600 font-mono text-sm">{entry.time}</span>
                                <span className="text-black text-sm">{entry.type}</span>
                              </div>
                              <div className="flex items-center space-x-4 text-sm">
                                <span className={`px-2 py-1 border text-xs ${
                                  entry.status === 'Success' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-red-50 text-red-600 border-red-200'
                                }`}>
                                  {entry.status}
                                </span>
                                <span className="text-gray-600">{entry.found} found</span>
                                <span className="text-gray-600">{entry.duration}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border border-gray-200 p-4 mt-6">
                          <h4 className="font-medium text-black mb-3">Export Options</h4>
                          <div className="flex space-x-3">
                            <Button className="bg-blue-600 text-white px-4 py-2">
                              <Download className="w-4 h-4 mr-2" />
                              Export CSV
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-4 py-2">
                              <Download className="w-4 h-4 mr-2" />
                              Export JSON
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-4 py-2">
                              <Download className="w-4 h-4 mr-2" />
                              Generate Report
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Comprehensive Earnings & Monetization Platform Modal */}
        {showEarningsModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter text-black">Fashion Earnings Platform</h2>
                      <p className="text-sm text-gray-600">Start monetizing celebrity outfits with AI-powered affiliate marketing</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowEarningsModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setEarningsActiveTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        earningsActiveTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Earnings Overview
                    </button>
                    <button
                      onClick={() => setEarningsActiveTab('commission')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        earningsActiveTab === 'commission' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Commission Rates
                    </button>
                    <button
                      onClick={() => setEarningsActiveTab('tracking')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        earningsActiveTab === 'tracking' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      Performance Tracking
                    </button>
                    <button
                      onClick={() => setEarningsActiveTab('tools')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        earningsActiveTab === 'tools' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cpu className="w-4 h-4 inline mr-2" />
                      AI Monetization Tools
                    </button>
                    <button
                      onClick={() => setEarningsActiveTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        earningsActiveTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      Revenue Analytics
                    </button>
                    <button
                      onClick={() => setEarningsActiveTab('setup')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        earningsActiveTab === 'setup' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Settings className="w-4 h-4 inline mr-2" />
                      Account Setup
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {earningsActiveTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Earnings Dashboard</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Monitor your celebrity outfit affiliate earnings in real-time with comprehensive analytics and performance metrics.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">$3,547</div>
                            <div className="text-sm text-gray-600">Today's Earnings</div>
                            <div className="text-xs text-green-600 mt-1">+18% vs yesterday</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">$17,940</div>
                            <div className="text-sm text-gray-600">This Month</div>
                            <div className="text-xs text-blue-600 mt-1">+47% vs last month</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">16.4%</div>
                            <div className="text-sm text-gray-600">Avg Commission</div>
                            <div className="text-xs text-purple-600 mt-1">Premium rate</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">847</div>
                            <div className="text-sm text-gray-600">Successful Conversions</div>
                            <div className="text-xs text-orange-600 mt-1">94.7% conversion rate</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Live Earnings Stream</h4>
                          <div className="space-y-3 max-h-48 overflow-y-auto">
                            {[
                              { celebrity: 'Kim Kardashian', item: 'Hermès Kelly Bag', amount: '$1,059', commission: '18%', time: '2 min ago' },
                              { celebrity: 'Kylie Jenner', item: 'Bottega Veneta Shoes', amount: '$540', commission: '16%', time: '5 min ago' },
                              { celebrity: 'Ariana Grande', item: 'Chanel Jacket', amount: '$1,559', commission: '14%', time: '8 min ago' },
                              { celebrity: 'Taylor Swift', item: 'Dior Handbag', amount: '$779', commission: '17%', time: '12 min ago' },
                              { celebrity: 'Zendaya', item: 'Versace Dress', amount: '$1,115', commission: '19%', time: '15 min ago' }
                            ].map((earning, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div className="flex-1">
                                  <div className="font-medium text-black">{earning.celebrity}</div>
                                  <div className="text-sm text-gray-600">{earning.item}</div>
                                </div>
                                <div className="text-right">
                                  <div className="font-medium text-green-600">{earning.amount}</div>
                                  <div className="text-xs text-gray-500">{earning.commission} • {earning.time}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Top Performing Categories</h4>
                            <div className="space-y-2">
                              {[
                                { category: 'Luxury Handbags', percentage: '34%', amount: '$6,059' },
                                { category: 'Designer Shoes', percentage: '26%', amount: '$4,661' },
                                { category: 'Evening Wear', percentage: '22%', amount: '$3,945' },
                                { category: 'Accessories', percentage: '18%', amount: '$3,229' }
                              ].map((cat, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-black text-sm">{cat.category}</span>
                                  <div className="text-right">
                                    <div className="text-sm font-medium text-black">{cat.amount}</div>
                                    <div className="text-xs text-gray-500">{cat.percentage}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Payment Schedule</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200">
                                <span className="text-black text-sm">Next Payment</span>
                                <div className="text-right">
                                  <div className="text-sm font-medium text-green-600">$11,184</div>
                                  <div className="text-xs text-gray-500">Tomorrow</div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600 text-sm">Pending</span>
                                <span className="text-black text-sm">$3,559</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600 text-sm">Processing</span>
                                <span className="text-black text-sm">$1,779</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600 text-sm">Total Lifetime</span>
                                <span className="text-black text-sm font-medium">$184,240</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {earningsActiveTab === 'commission' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Commission Rate Structure</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Maximize your earnings with our tiered commission system. Higher performance unlocks premium rates across luxury brands.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="border border-gray-300 p-4 text-center">
                            <div className="bg-gray-100 p-3 mb-3">
                              <Star className="w-8 h-8 text-gray-600 mx-auto" />
                            </div>
                            <h4 className="font-medium text-black mb-2">Starter</h4>
                            <div className="text-2xl font-black text-black mb-2">8-12%</div>
                            <div className="text-sm text-gray-600 mb-4">Standard brands commission</div>
                            <div className="space-y-1 text-xs text-gray-600">
                              <div>• Basic affiliate links</div>
                              <div>• Weekly payments</div>
                              <div>• Standard support</div>
                            </div>
                          </div>

                          <div className="border border-blue-300 bg-blue-50 p-4 text-center">
                            <div className="bg-blue-200 p-3 mb-3">
                              <Crown className="w-8 h-8 text-blue-600 mx-auto" />
                            </div>
                            <h4 className="font-medium text-black mb-2">Professional</h4>
                            <div className="text-2xl font-black text-blue-600 mb-2">12-18%</div>
                            <div className="text-sm text-gray-600 mb-4">Premium brands included</div>
                            <div className="space-y-1 text-xs text-gray-600">
                              <div>• Priority affiliate access</div>
                              <div>• Daily payments</div>
                              <div>• Dedicated support</div>
                              <div>• Performance bonuses</div>
                            </div>
                          </div>

                          <div className="border border-purple-300 bg-purple-50 p-4 text-center">
                            <div className="bg-purple-200 p-3 mb-3">
                              <Diamond className="w-8 h-8 text-purple-600 mx-auto" />
                            </div>
                            <h4 className="font-medium text-black mb-2">Elite</h4>
                            <div className="text-2xl font-black text-purple-600 mb-2">18-25%</div>
                            <div className="text-sm text-gray-600 mb-4">Luxury brands exclusive</div>
                            <div className="space-y-1 text-xs text-gray-600">
                              <div>• Exclusive brand access</div>
                              <div>• Real-time payments</div>
                              <div>• VIP support</div>
                              <div>• Revenue sharing</div>
                              <div>• Custom terms</div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Brand Commission Rates</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <h5 className="text-sm font-medium text-black">Luxury Brands (18-25%)</h5>
                              {[
                                { brand: 'Hermès', rate: '25%', tier: 'Elite' },
                                { brand: 'Chanel', rate: '22%', tier: 'Elite' },
                                { brand: 'Louis Vuitton', rate: '20%', tier: 'Elite' },
                                { brand: 'Dior', rate: '19%', tier: 'Elite' },
                                { brand: 'Bottega Veneta', rate: '18%', tier: 'Professional+' }
                              ].map((brand, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200">
                                  <span className="text-black text-sm">{brand.brand}</span>
                                  <div className="text-right">
                                    <span className="text-purple-600 font-medium text-sm">{brand.rate}</span>
                                    <div className="text-xs text-gray-500">{brand.tier}</div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="space-y-2">
                              <h5 className="text-sm font-medium text-black">Designer Brands (12-18%)</h5>
                              {[
                                { brand: 'Gucci', rate: '18%', tier: 'Professional' },
                                { brand: 'Prada', rate: '17%', tier: 'Professional' },
                                { brand: 'Versace', rate: '16%', tier: 'Professional' },
                                { brand: 'Balenciaga', rate: '15%', tier: 'Professional' },
                                { brand: 'Saint Laurent', rate: '14%', tier: 'Starter+' }
                              ].map((brand, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200">
                                  <span className="text-black text-sm">{brand.brand}</span>
                                  <div className="text-right">
                                    <span className="text-blue-600 font-medium text-sm">{brand.rate}</span>
                                    <div className="text-xs text-gray-500">{brand.tier}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="bg-green-50 border border-green-200 p-4">
                          <h4 className="font-medium text-black mb-3">Performance Bonuses</h4>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="text-center">
                              <div className="text-lg font-black text-green-600">+5%</div>
                              <div className="text-gray-600">Monthly targets met</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-black text-green-600">+10%</div>
                              <div className="text-gray-600">Quarterly excellence</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-black text-green-600">+15%</div>
                              <div className="text-gray-600">Annual achievement</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {earningsActiveTab === 'tracking' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Tracking Dashboard</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Monitor your affiliate performance with real-time analytics, conversion tracking, and detailed revenue breakdowns.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Click Performance</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Total Clicks Today</span>
                                <span className="text-black font-medium">2,847</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Click-through Rate</span>
                                <span className="text-black font-medium">94.7%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Unique Visitors</span>
                                <span className="text-black font-medium">1,923</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Return Rate</span>
                                <span className="text-green-600 font-medium">67.3%</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Conversion Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Conversions Today</span>
                                <span className="text-black font-medium">847</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Conversion Rate</span>
                                <span className="text-green-600 font-medium">29.8%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Avg Order Value</span>
                                <span className="text-black font-medium">$1,559</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Commission per Sale</span>
                                <span className="text-purple-600 font-medium">$255</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Revenue Analytics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Revenue Today</span>
                                <span className="text-black font-medium">$3,559</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Revenue Growth</span>
                                <span className="text-green-600 font-medium">+47%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Monthly Target</span>
                                <span className="text-black font-medium">$31,250</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 text-sm">Progress</span>
                                <span className="text-blue-600 font-medium">57.5%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Recent Conversions</h4>
                          <div className="space-y-3 max-h-64 overflow-y-auto">
                            {[
                              { time: '2 min ago', celebrity: 'Kim Kardashian', item: 'Hermès Kelly Bag', customer: 'Sarah M.', amount: '$10,500', commission: '$1,890' },
                              { time: '5 min ago', celebrity: 'Kylie Jenner', item: 'Bottega Veneta Shoes', customer: 'Emma L.', amount: '$3,375', commission: '$540' },
                              { time: '8 min ago', celebrity: 'Ariana Grande', item: 'Chanel Jacket', customer: 'Olivia R.', amount: '$11,125', commission: '$1,559' },
                              { time: '12 min ago', celebrity: 'Taylor Swift', item: 'Dior Handbag', customer: 'Sophia K.', amount: '$4,563', commission: '$779' },
                              { time: '15 min ago', celebrity: 'Zendaya', item: 'Versace Dress', customer: 'Ava P.', amount: '$6,188', commission: '$1,115' }
                            ].map((conversion, index) => (
                              <div key={index} className="border border-gray-200 p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="font-medium text-black">{conversion.celebrity}</div>
                                  <div className="text-xs text-gray-500">{conversion.time}</div>
                                </div>
                                <div className="text-sm text-gray-600 mb-2">{conversion.item}</div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Customer: {conversion.customer}</span>
                                  <div className="text-right">
                                    <div className="text-black">Order: {conversion.amount}</div>
                                    <div className="text-green-600 font-medium">Earned: {conversion.commission}</div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Top Performing Celebrities</h4>
                            <div className="space-y-2">
                              {[
                                { name: 'Kim Kardashian', conversions: 247, revenue: '$18,559' },
                                { name: 'Kylie Jenner', conversions: 189, revenue: '$14,043' },
                                { name: 'Ariana Grande', conversions: 156, revenue: '$12,345' },
                                { name: 'Taylor Swift', conversions: 134, revenue: '$10,293' }
                              ].map((celeb, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-black text-sm">{celeb.name}</span>
                                  <div className="text-right">
                                    <div className="text-sm font-medium text-black">{celeb.revenue}</div>
                                    <div className="text-xs text-gray-500">{celeb.conversions} sales</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Weekly Performance Trend</h4>
                            <div className="space-y-2">
                              {[
                                { day: 'Monday', revenue: '$3,559', change: '+12%' },
                                { day: 'Tuesday', revenue: '$3,945', change: '+18%' },
                                { day: 'Wednesday', revenue: '$3,668', change: '+8%' },
                                { day: 'Thursday', revenue: '$4,348', change: '+25%' },
                                { day: 'Friday', revenue: '$5,154', change: '+34%' },
                                { day: 'Saturday', revenue: '$4,865', change: '+22%' },
                                { day: 'Sunday', revenue: '$3,209', change: '+5%' }
                              ].map((day, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-black text-sm">{day.day}</span>
                                  <div className="text-right">
                                    <div className="text-sm font-medium text-black">{day.revenue}</div>
                                    <div className="text-xs text-green-600">{day.change}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {earningsActiveTab === 'tools' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI-Powered Monetization Tools</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced artificial intelligence tools to maximize your fashion affiliate earnings through automated optimization and strategic insights.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-blue-200 bg-blue-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Brain className="w-6 h-6 text-blue-600" />
                              <h4 className="font-medium text-black">Smart Link Optimization</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">AI automatically selects the highest-converting affiliate links based on real-time performance data</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Conversion Rate Improvement:</span>
                                <span className="text-blue-600 font-medium">+47%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Revenue Boost:</span>
                                <span className="text-blue-600 font-medium">+34%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Links Optimized Daily:</span>
                                <span className="text-blue-600 font-medium">2,847</span>
                              </div>
                            </div>
                            <Button 
                              className="w-full bg-blue-600 text-white mt-4 py-2 text-sm"
                              onClick={() => setShowSmartLinksModal(true)}
                            >
                              <Cpu className="w-4 h-4 mr-2" />
                              Enable Smart Links
                            </Button>
                          </div>

                          <div className="border border-purple-200 bg-purple-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Wand2 className="w-6 h-6 text-purple-600" />
                              <h4 className="font-medium text-black">Predictive Pricing</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">ML algorithms predict optimal timing for price-sensitive items to maximize commission earnings</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Timing Accuracy:</span>
                                <span className="text-purple-600 font-medium">94.7%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Revenue Timing Boost:</span>
                                <span className="text-purple-600 font-medium">+28%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Items Tracked:</span>
                                <span className="text-purple-600 font-medium">847K</span>
                              </div>
                            </div>
                            <Button 
                              className="w-full bg-purple-600 text-white mt-4 py-2 text-sm"
                              onClick={() => setShowPredictionsModal(true)}
                            >
                              <Atom className="w-4 h-4 mr-2" />
                              Activate Predictions
                            </Button>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">AI Content Generation</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="bg-gray-50 p-3 border border-gray-200 text-center">
                              <div className="text-lg font-black text-black">2,847</div>
                              <div className="text-sm text-gray-600">Auto-Generated Posts</div>
                              <div className="text-xs text-green-600 mt-1">94.7% engagement rate</div>
                            </div>
                            <div className="bg-gray-50 p-3 border border-gray-200 text-center">
                              <div className="text-lg font-black text-black">847</div>
                              <div className="text-sm text-gray-600">Smart Descriptions</div>
                              <div className="text-xs text-blue-600 mt-1">+47% click-through</div>
                            </div>
                            <div className="bg-gray-50 p-3 border border-gray-200 text-center">
                              <div className="text-lg font-black text-black">14K</div>
                              <div className="text-sm text-gray-600">SEO Optimizations</div>
                              <div className="text-xs text-purple-600 mt-1">Top 3 rankings</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-green-200 bg-green-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Target className="w-6 h-6 text-green-600" />
                              <h4 className="font-medium text-black">Audience Targeting</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Advanced demographic and psychographic targeting for maximum conversion rates</p>
                            <div className="space-y-2">
                              <Button 
                                className="w-full bg-green-600 text-white py-2 text-sm"
                                onClick={() => setShowTargetingModal(true)}
                              >
                                Configure Targeting
                              </Button>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="text-center p-2 bg-white border border-green-200">
                                  <div className="font-medium text-black">Precision</div>
                                  <div className="text-green-600">99.4%</div>
                                </div>
                                <div className="text-center p-2 bg-white border border-green-200">
                                  <div className="font-medium text-black">ROI</div>
                                  <div className="text-green-600">+847%</div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-orange-200 bg-orange-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Rocket className="w-6 h-6 text-orange-600" />
                              <h4 className="font-medium text-black">Performance Booster</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Real-time performance optimization using machine learning and behavioral analysis</p>
                            <div className="space-y-2">
                              <Button 
                                className="w-full bg-orange-600 text-white py-2 text-sm"
                                onClick={() => setShowOptimizationModal(true)}
                              >
                                Launch Optimization
                              </Button>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="text-center p-2 bg-white border border-orange-200">
                                  <div className="font-medium text-black">Speed</div>
                                  <div className="text-orange-600">Real-time</div>
                                </div>
                                <div className="text-center p-2 bg-white border border-orange-200">
                                  <div className="font-medium text-black">Boost</div>
                                  <div className="text-orange-600">+67%</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {earningsActiveTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Advanced Revenue Analytics</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Deep analytical insights into your affiliate performance with predictive modeling and competitive intelligence.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">$18,559</div>
                            <div className="text-sm text-gray-600">Monthly Revenue</div>
                            <div className="text-xs text-blue-600 mt-1">+47% growth</div>
                          </div>
                          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">94.7%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                            <div className="text-xs text-green-600 mt-1">Industry leading</div>
                          </div>
                          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847</div>
                            <div className="text-sm text-gray-600">Active Links</div>
                            <div className="text-xs text-purple-600 mt-1">All optimized</div>
                          </div>
                          <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">$255</div>
                            <div className="text-sm text-gray-600">Avg Per Sale</div>
                            <div className="text-xs text-orange-600 mt-1">+28% vs industry</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Revenue Forecasting</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">$30,709</div>
                              <div className="text-sm text-gray-600">Next Month Projection</div>
                              <div className="text-xs text-green-600 mt-1">67% confidence</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">$111,543</div>
                              <div className="text-sm text-gray-600">Quarterly Forecast</div>
                              <div className="text-xs text-blue-600 mt-1">89% confidence</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">$434K</div>
                              <div className="text-sm text-gray-600">Annual Projection</div>
                              <div className="text-xs text-purple-600 mt-1">94% confidence</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Performance Benchmarking</h4>
                            <div className="space-y-3">
                              {[
                                { metric: 'Conversion Rate', value: '29.8%', benchmark: '15.2%', status: '+96%' },
                                { metric: 'Click-through Rate', value: '94.7%', benchmark: '12.3%', status: '+670%' },
                                { metric: 'Revenue per Visitor', value: '$18.53', benchmark: '$5.34', status: '+247%' },
                                { metric: 'Return Customer Rate', value: '67.3%', benchmark: '23.8%', status: '+183%' }
                              ].map((item, index) => (
                                <div key={index} className="bg-gray-50 border border-gray-200 p-3">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm text-black">{item.metric}</span>
                                    <span className="text-sm font-medium text-green-600">{item.status}</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-gray-600">You: {item.value}</span>
                                    <span className="text-gray-600">Industry: {item.benchmark}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Market Intelligence</h4>
                            <div className="space-y-3">
                              <div className="bg-blue-50 border border-blue-200 p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Trending Categories</span>
                                  <span className="text-xs text-blue-600">Live Data</span>
                                </div>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Luxury Handbags</span>
                                    <span className="text-green-600">+47%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Designer Shoes</span>
                                    <span className="text-green-600">+34%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Statement Jewelry</span>
                                    <span className="text-green-600">+28%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-purple-50 border border-purple-200 p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Competitive Analysis</span>
                                  <span className="text-xs text-purple-600">Updated</span>
                                </div>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Market Position</span>
                                    <span className="text-purple-600">#3 of 2,847</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Revenue Rank</span>
                                    <span className="text-purple-600">Top 1%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Growth Rate</span>
                                    <span className="text-purple-600">347% faster</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {earningsActiveTab === 'setup' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Account Setup & Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Complete your affiliate setup to start earning from celebrity fashion outfit recommendations with optimized commission rates.
                        </p>
                        
                        <div className="space-y-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Personal Information</h4>
                            <form className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Full Name</label>
                                  <input 
                                    type="text" 
                                    className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="Your full name"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                                  <input 
                                    type="email" 
                                    className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="your@email.com"
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                                  <input 
                                    type="tel" 
                                    className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="+1 (555) 123-4567"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Country</label>
                                  <select className="w-full px-3 py-2 border border-gray-300 text-black bg-white">
                                    <option>United States</option>
                                    <option>United Kingdom</option>
                                    <option>Canada</option>
                                    <option>Australia</option>
                                    <option>Germany</option>
                                    <option>France</option>
                                  </select>
                                </div>
                              </div>
                            </form>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Payment Information</h4>
                            <form className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Preferred Payment Method</label>
                                <div className="grid grid-cols-3 gap-3">
                                  <label className="flex items-center space-x-2 p-3 border border-gray-300 cursor-pointer">
                                    <input type="radio" name="paymentMethod" value="paypal" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">PayPal</span>
                                  </label>
                                  <label className="flex items-center space-x-2 p-3 border border-gray-300 cursor-pointer">
                                    <input type="radio" name="paymentMethod" value="bank" className="border border-gray-300" />
                                    <span className="text-sm text-black">Bank Transfer</span>
                                  </label>
                                  <label className="flex items-center space-x-2 p-3 border border-gray-300 cursor-pointer">
                                    <input type="radio" name="paymentMethod" value="crypto" className="border border-gray-300" />
                                    <span className="text-sm text-black">Cryptocurrency</span>
                                  </label>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">PayPal Email</label>
                                  <input 
                                    type="email" 
                                    className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="paypal@email.com"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Payment Schedule</label>
                                  <select className="w-full px-3 py-2 border border-gray-300 text-black bg-white">
                                    <option>Daily</option>
                                    <option>Weekly</option>
                                    <option>Monthly</option>
                                  </select>
                                </div>
                              </div>
                            </form>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Tax Information</h4>
                            <form className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Tax ID / SSN</label>
                                  <input 
                                    type="text" 
                                    className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="XXX-XX-XXXX"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-black mb-2">Business Entity Type</label>
                                  <select className="w-full px-3 py-2 border border-gray-300 text-black bg-white">
                                    <option>Individual</option>
                                    <option>LLC</option>
                                    <option>Corporation</option>
                                    <option>Partnership</option>
                                  </select>
                                </div>
                              </div>
                            </form>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Platform Preferences</h4>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Notification Settings</label>
                                <div className="space-y-2">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">Email notifications for new earnings</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">Daily performance reports</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">Weekly trend analysis</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">Monthly commission statements</span>
                                  </label>
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Content Preferences</label>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-sm text-black">Luxury brands focus</span>
                                    </label>
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-sm text-black">High-end accessories</span>
                                    </label>
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" />
                                      <span className="text-sm text-black">Sustainable fashion</span>
                                    </label>
                                  </div>
                                  <div className="space-y-2">
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-sm text-black">Designer shoes</span>
                                    </label>
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" />
                                      <span className="text-sm text-black">Vintage pieces</span>
                                    </label>
                                    <label className="flex items-center space-x-2">
                                      <input type="checkbox" className="border border-gray-300" defaultChecked />
                                      <span className="text-sm text-black">Seasonal collections</span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-3">
                            <Button 
                              className="bg-black text-white px-6 py-3 flex-1"
                              onClick={() => setShowSetupModal(true)}
                            >
                              <DollarSign className="w-4 h-4 mr-2" />
                              Complete Setup & Start Earning
                            </Button>
                            <Button 
                              className="bg-white text-black border border-gray-300 px-6 py-3"
                              onClick={() => setShowDraftModal(true)}
                            >
                              Save as Draft
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Complete Setup & Start Earning Modal */}
        {showSetupModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-black flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Complete Earnings Setup</h2>
                      <p className="text-sm text-gray-600">Set up your account to start earning from celebrity fashion scanning</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowSetupModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setSetupTab('account')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        setupTab === 'account' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <User className="w-4 h-4 inline mr-2" />
                      Account Setup
                    </button>
                    <button
                      onClick={() => setSetupTab('payment')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        setupTab === 'payment' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Payment Methods
                    </button>
                    <button
                      onClick={() => setSetupTab('verification')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        setupTab === 'verification' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Shield className="w-4 h-4 inline mr-2" />
                      Identity Verification
                    </button>
                    <button
                      onClick={() => setSetupTab('commissions')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        setupTab === 'commissions' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Commission Structure
                    </button>
                    <button
                      onClick={() => setSetupTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        setupTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Analytics Dashboard
                    </button>
                    <button
                      onClick={() => setSetupTab('launch')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        setupTab === 'launch' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Rocket className="w-4 h-4 inline mr-2" />
                      Launch Earnings
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {setupTab === 'account' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Account Information</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Full Name</label>
                              <Input 
                                placeholder="Enter your full name"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                              <Input 
                                type="email"
                                placeholder="your.email@example.com"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                              <Input 
                                type="tel"
                                placeholder="+1 (555) 123-4567"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Date of Birth</label>
                              <Input 
                                type="date"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Country</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select your country" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="us">United States</SelectItem>
                                  <SelectItem value="uk">United Kingdom</SelectItem>
                                  <SelectItem value="ca">Canada</SelectItem>
                                  <SelectItem value="au">Australia</SelectItem>
                                  <SelectItem value="de">Germany</SelectItem>
                                  <SelectItem value="fr">France</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Tax ID/SSN</label>
                              <Input 
                                placeholder="XXX-XX-XXXX"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Profile Setup</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Creator Bio</label>
                            <textarea 
                              placeholder="Tell us about your fashion interests and expertise..."
                              className="w-full h-24 p-3 border border-gray-300 text-black bg-white resize-none"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Instagram Handle</label>
                              <Input 
                                placeholder="@yourusername"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">TikTok Handle</label>
                              <Input 
                                placeholder="@yourusername"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupTab === 'payment' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Payment Method Selection</h3>
                        <div className="grid grid-cols-1 gap-4">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center space-x-3 mb-3">
                              <input type="radio" name="payment" className="w-4 h-4" defaultChecked />
                              <h4 className="font-medium text-black">Direct Bank Transfer</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Receive payments directly to your bank account</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Bank Name</label>
                                <Input 
                                  placeholder="Chase Bank"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Account Number</label>
                                <Input 
                                  placeholder="XXXX-XXXX-XXXX"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Routing Number</label>
                                <Input 
                                  placeholder="123456789"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Account Type</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select type" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="checking">Checking</SelectItem>
                                    <SelectItem value="savings">Savings</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <input type="radio" name="payment" className="w-4 h-4" />
                              <h4 className="font-medium text-black">PayPal</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Receive payments through PayPal</p>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">PayPal Email</label>
                              <Input 
                                type="email"
                                placeholder="your.paypal@email.com"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <input type="radio" name="payment" className="w-4 h-4" />
                              <h4 className="font-medium text-black">Digital Wallet</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Cryptocurrency and digital payment options</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Wallet Type</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select wallet" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="bitcoin">Bitcoin</SelectItem>
                                    <SelectItem value="ethereum">Ethereum</SelectItem>
                                    <SelectItem value="usdc">USDC</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Wallet Address</label>
                                <Input 
                                  placeholder="0x..."
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Payment Schedule</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-xl font-medium text-black">Daily</div>
                            <div className="text-sm text-gray-600">Instant payouts</div>
                            <div className="text-xs text-gray-500 mt-2">2% processing fee</div>
                          </div>
                          <div className="text-center p-4 bg-black text-white border border-gray-200">
                            <div className="text-xl font-medium">Weekly</div>
                            <div className="text-sm text-gray-300">Every Friday</div>
                            <div className="text-xs text-gray-400 mt-2">1% processing fee</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-xl font-medium text-black">Monthly</div>
                            <div className="text-sm text-gray-600">1st of each month</div>
                            <div className="text-xs text-gray-500 mt-2">0.5% processing fee</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupTab === 'verification' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Identity Verification</h3>
                        <div className="space-y-6">
                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <div className="flex items-center space-x-3">
                              <Shield className="w-6 h-6 text-blue-600" />
                              <div>
                                <h4 className="font-medium text-black">Why verify your identity?</h4>
                                <p className="text-sm text-gray-600">Identity verification ensures secure payments and compliance with financial regulations</p>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Government ID</h4>
                              <div className="space-y-3">
                                <div className="border-2 border-dashed border-gray-300 p-6 text-center">
                                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-600 mb-2">Upload front of ID</p>
                                  <Button className="bg-black text-white text-xs px-4 py-2">
                                    Choose File
                                  </Button>
                                </div>
                                <div className="border-2 border-dashed border-gray-300 p-6 text-center">
                                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-600 mb-2">Upload back of ID</p>
                                  <Button className="bg-black text-white text-xs px-4 py-2">
                                    Choose File
                                  </Button>
                                </div>
                              </div>
                            </div>

                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Proof of Address</h4>
                              <div className="space-y-3">
                                <p className="text-sm text-gray-600">Upload a recent utility bill, bank statement, or lease agreement</p>
                                <div className="border-2 border-dashed border-gray-300 p-6 text-center">
                                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-600 mb-2">Upload document</p>
                                  <Button className="bg-black text-white text-xs px-4 py-2">
                                    Choose File
                                  </Button>
                                </div>
                                <div className="text-xs text-gray-500">
                                  Accepted formats: PDF, JPG, PNG (max 5MB)
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Verification Status</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Email Verification</span>
                                <Badge className="bg-green-500 text-white">Completed</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Phone Verification</span>
                                <Badge className="bg-yellow-500 text-white">Pending</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Identity Documents</span>
                                <Badge className="bg-gray-500 text-white">Not Started</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Address Verification</span>
                                <Badge className="bg-gray-500 text-white">Not Started</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupTab === 'commissions' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Commission Structure</h3>
                        <div className="grid grid-cols-3 gap-6">
                          <div className="text-center p-6 bg-gray-50 border border-gray-200">
                            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
                              <TrendingUp className="w-8 h-8" />
                            </div>
                            <h4 className="font-medium text-black mb-2">Starter</h4>
                            <div className="text-3xl font-black text-black mb-2">12%</div>
                            <div className="text-sm text-gray-600 mb-4">Commission Rate</div>
                            <div className="space-y-2 text-xs text-gray-600">
                              <div>$0 - $1,000 monthly</div>
                              <div>Basic analytics</div>
                              <div>Standard support</div>
                            </div>
                          </div>

                          <div className="text-center p-6 bg-black text-white border border-gray-200">
                            <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-4">
                              <Crown className="w-8 h-8" />
                            </div>
                            <h4 className="font-medium mb-2">Professional</h4>
                            <div className="text-3xl font-black mb-2">18%</div>
                            <div className="text-sm text-gray-300 mb-4">Commission Rate</div>
                            <div className="space-y-2 text-xs text-gray-300">
                              <div>$1,000 - $10,000 monthly</div>
                              <div>Advanced analytics</div>
                              <div>Priority support</div>
                            </div>
                          </div>

                          <div className="text-center p-6 bg-gray-50 border border-gray-200">
                            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
                              <Diamond className="w-8 h-8" />
                            </div>
                            <h4 className="font-medium text-black mb-2">Elite</h4>
                            <div className="text-3xl font-black text-black mb-2">25%</div>
                            <div className="text-sm text-gray-600 mb-4">Commission Rate</div>
                            <div className="space-y-2 text-xs text-gray-600">
                              <div>$10,000+ monthly</div>
                              <div>Premium analytics</div>
                              <div>Dedicated account manager</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Bonus Opportunities</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <h4 className="font-medium text-black">Performance Bonuses</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-gray-600">First Sale Bonus</span>
                                <span className="text-black font-medium">$50</span>
                              </div>
                              <div className="flex justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-gray-600">Monthly Target (50 sales)</span>
                                <span className="text-black font-medium">$500</span>
                              </div>
                              <div className="flex justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-gray-600">Quarterly Achievement</span>
                                <span className="text-black font-medium">$2,000</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium text-black">Referral Program</h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-gray-600">Creator Referral</span>
                                <span className="text-black font-medium">$100</span>
                              </div>
                              <div className="flex justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-gray-600">Brand Partnership</span>
                                <span className="text-black font-medium">$1,000</span>
                              </div>
                              <div className="flex justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-gray-600">Ongoing Commission</span>
                                <span className="text-black font-medium">2%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Analytics Dashboard Preview</h3>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">$0</div>
                            <div className="text-sm text-gray-600">Total Earnings</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">0</div>
                            <div className="text-sm text-gray-600">Sales This Month</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">0%</div>
                            <div className="text-sm text-gray-600">Conversion Rate</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">0</div>
                            <div className="text-sm text-gray-600">Active Links</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Earnings Breakdown</h4>
                            <div className="h-48 bg-gray-100 border border-gray-200 flex items-center justify-center">
                              <div className="text-center text-gray-500">
                                <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                                <p className="text-sm">Charts will appear after your first sale</p>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Traffic Sources</h4>
                            <div className="h-48 bg-gray-100 border border-gray-200 flex items-center justify-center">
                              <div className="text-center text-gray-500">
                                <Target className="w-12 h-12 mx-auto mb-2" />
                                <p className="text-sm">Traffic analytics coming soon</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Available Analytics Features</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Real-time earnings tracking</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Conversion rate monitoring</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Top performing products</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Customer demographics</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Traffic source analysis</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Seasonal trends</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Competitor benchmarking</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-black">Payout history</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupTab === 'launch' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Ready to Launch</h3>
                        <div className="space-y-6">
                          <div className="bg-green-50 border border-green-200 p-6">
                            <div className="flex items-center space-x-3 mb-4">
                              <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center">
                                <CheckCircle className="w-6 h-6" />
                              </div>
                              <div>
                                <h4 className="font-medium text-black">Setup Complete!</h4>
                                <p className="text-sm text-gray-600">Your account is ready to start earning commissions</p>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Setup Checklist</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                  <span className="text-sm text-black">Account information completed</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                  <span className="text-sm text-black">Payment method configured</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                  <span className="text-sm text-black">Identity verification submitted</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                  <span className="text-sm text-black">Commission tier selected</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                  <span className="text-sm text-black">Analytics dashboard configured</span>
                                </div>
                              </div>
                            </div>

                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Next Steps</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs">1</div>
                                  <span className="text-sm text-black">Start scanning celebrity outfits</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs">2</div>
                                  <span className="text-sm text-black">Share affiliate links</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs">3</div>
                                  <span className="text-sm text-black">Track your earnings</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs">4</div>
                                  <span className="text-sm text-black">Optimize performance</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs">5</div>
                                  <span className="text-sm text-black">Receive your first payout</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-6 bg-gray-50">
                            <h4 className="font-medium text-black mb-3">Launch Benefits</h4>
                            <div className="grid grid-cols-3 gap-4">
                              <div className="text-center">
                                <div className="text-xl font-black text-black">$50</div>
                                <div className="text-sm text-gray-600">Welcome Bonus</div>
                              </div>
                              <div className="text-center">
                                <div className="text-xl font-black text-black">18%</div>
                                <div className="text-sm text-gray-600">Starting Commission</div>
                              </div>
                              <div className="text-center">
                                <div className="text-xl font-black text-black">24/7</div>
                                <div className="text-sm text-gray-600">Support Access</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-4">
                            <Button className="bg-black text-white px-8 py-3 flex-1">
                              <Rocket className="w-5 h-5 mr-2" />
                              Launch My Earnings Account
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                              Download Setup Guide
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save as Draft Modal */}
        {showDraftModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-black flex items-center justify-center">
                      <Save className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Draft Management Center</h2>
                      <p className="text-sm text-gray-600">Save, organize, and manage your celebrity fashion scanning drafts</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowDraftModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setDraftTab('save')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        draftTab === 'save' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Save className="w-4 h-4 inline mr-2" />
                      Save Current Work
                    </button>
                    <button
                      onClick={() => setDraftTab('library')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        draftTab === 'library' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Folder className="w-4 h-4 inline mr-2" />
                      Draft Library
                    </button>
                    <button
                      onClick={() => setDraftTab('templates')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        draftTab === 'templates' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Template className="w-4 h-4 inline mr-2" />
                      Templates
                    </button>
                    <button
                      onClick={() => setDraftTab('collaboration')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        draftTab === 'collaboration' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Users className="w-4 h-4 inline mr-2" />
                      Collaboration
                    </button>
                    <button
                      onClick={() => setDraftTab('versions')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        draftTab === 'versions' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <History className="w-4 h-4 inline mr-2" />
                      Version Control
                    </button>
                    <button
                      onClick={() => setDraftTab('publish')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        draftTab === 'publish' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Archive className="w-4 h-4 inline mr-2" />
                      Publishing Options
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {draftTab === 'save' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Save Current Work</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Draft Title</label>
                            <Input 
                              placeholder="Celebrity Outfit Scan - Fashion Week Spring 2024"
                              className="bg-white border-gray-300 text-black"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Description</label>
                            <textarea 
                              placeholder="Brief description of the scanned outfits, celebrity, and fashion analysis..."
                              className="w-full h-24 p-3 border border-gray-300 text-black bg-white resize-none"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Category</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="red-carpet">Red Carpet</SelectItem>
                                  <SelectItem value="street-style">Street Style</SelectItem>
                                  <SelectItem value="fashion-week">Fashion Week</SelectItem>
                                  <SelectItem value="casual">Casual Looks</SelectItem>
                                  <SelectItem value="formal">Formal Events</SelectItem>
                                  <SelectItem value="brand-campaign">Brand Campaign</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Priority Level</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="high">High Priority</SelectItem>
                                  <SelectItem value="medium">Medium Priority</SelectItem>
                                  <SelectItem value="low">Low Priority</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" className="w-4 h-4" />
                              <span className="text-sm text-black">Auto-save every 5 minutes</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" className="w-4 h-4" />
                              <span className="text-sm text-black">Include metadata</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" className="w-4 h-4" />
                              <span className="text-sm text-black">Private draft</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Current Session Summary</h3>
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">8</div>
                            <div className="text-sm text-gray-600">Outfits Scanned</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">42</div>
                            <div className="text-sm text-gray-600">Items Identified</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-medium text-black">$12,340</div>
                            <div className="text-sm text-gray-600">Total Value</div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Save className="w-4 h-4 mr-2" />
                            Save Draft
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Copy className="w-4 h-4 mr-2" />
                            Save as Copy
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {draftTab === 'library' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-medium text-black">Your Draft Library</h3>
                          <div className="flex space-x-2">
                            <Button className="bg-white text-black border border-gray-300 text-sm px-4 py-2">
                              <Filter className="w-4 h-4 mr-1" />
                              Filter
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 text-sm px-4 py-2">
                              Sort by Date
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-black text-white flex items-center justify-center text-xs">
                                  RD
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Red Carpet Analysis - Oscars 2024</h4>
                                  <p className="text-sm text-gray-600">Created 2 days ago • 12 outfits • High Priority</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button className="bg-white text-black border border-gray-300 text-xs px-3 py-1">Edit</Button>
                                <Button className="bg-black text-white text-xs px-3 py-1">Open</Button>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-gray-600">
                              <span>Last modified: Yesterday</span>
                              <span>Size: 2.4 MB</span>
                              <span>Status: In Progress</span>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-black text-white flex items-center justify-center text-xs">
                                  SS
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Street Style Collection - Milan Fashion Week</h4>
                                  <p className="text-sm text-gray-600">Created 1 week ago • 25 outfits • Medium Priority</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button className="bg-white text-black border border-gray-300 text-xs px-3 py-1">Edit</Button>
                                <Button className="bg-black text-white text-xs px-3 py-1">Open</Button>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-gray-600">
                              <span>Last modified: 3 days ago</span>
                              <span>Size: 5.1 MB</span>
                              <span>Status: Complete</span>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-black text-white flex items-center justify-center text-xs">
                                  CL
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Celebrity Airport Looks - Spring 2024</h4>
                                  <p className="text-sm text-gray-600">Created 2 weeks ago • 18 outfits • Low Priority</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button className="bg-white text-black border border-gray-300 text-xs px-3 py-1">Edit</Button>
                                <Button className="bg-black text-white text-xs px-3 py-1">Open</Button>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-gray-600">
                              <span>Last modified: 1 week ago</span>
                              <span>Size: 3.7 MB</span>
                              <span>Status: Archived</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Storage Information</h3>
                        <div className="grid grid-cols-4 gap-4">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-xl font-medium text-black">24</div>
                            <div className="text-sm text-gray-600">Total Drafts</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-xl font-medium text-black">156 MB</div>
                            <div className="text-sm text-gray-600">Storage Used</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-xl font-medium text-black">844 MB</div>
                            <div className="text-sm text-gray-600">Available</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-xl font-medium text-black">15.6%</div>
                            <div className="text-sm text-gray-600">Usage</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {draftTab === 'templates' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Pre-made Templates</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center space-x-3 mb-3">
                              <Template className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Red Carpet Analysis</h4>
                                <p className="text-sm text-gray-600">For award shows and premieres</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• Celebrity identification fields</div>
                              <div>• Designer credit tracking</div>
                              <div>• Event context metadata</div>
                              <div>• Styling team information</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Use Template
                            </Button>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Template className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Street Style Collection</h4>
                                <p className="text-sm text-gray-600">For everyday fashion analysis</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• Location tagging system</div>
                              <div>• Trend identification tools</div>
                              <div>• Price range categorization</div>
                              <div>• Accessibility ratings</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Use Template
                            </Button>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Template className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Fashion Week Coverage</h4>
                                <p className="text-sm text-gray-600">For runway and backstage looks</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• Designer collection tracking</div>
                              <div>• Model information fields</div>
                              <div>• Season classification</div>
                              <div>• Trend prediction notes</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Use Template
                            </Button>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Template className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Brand Campaign Analysis</h4>
                                <p className="text-sm text-gray-600">For sponsored content tracking</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• Brand partnership details</div>
                              <div>• Campaign performance metrics</div>
                              <div>• Engagement rate tracking</div>
                              <div>• ROI calculations</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Use Template
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Create Custom Template</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Template Name</label>
                              <Input 
                                placeholder="My Custom Template"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Category</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="events">Events</SelectItem>
                                  <SelectItem value="daily">Daily Looks</SelectItem>
                                  <SelectItem value="commercial">Commercial</SelectItem>
                                  <SelectItem value="editorial">Editorial</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Description</label>
                              <textarea 
                                placeholder="Describe the purpose and use case for this template..."
                                className="w-full h-20 p-3 border border-gray-300 text-black bg-white resize-none"
                              />
                            </div>
                            <Button className="bg-black text-white px-6 py-2 w-full">
                              Create Template
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {draftTab === 'collaboration' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Team Collaboration</h3>
                        <div className="grid grid-cols-1 gap-4">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-sm">
                                  AK
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Alex Kim</h4>
                                  <p className="text-sm text-gray-600">Fashion Analyst • Owner</p>
                                </div>
                              </div>
                              <Badge className="bg-green-500 text-white">Online</Badge>
                            </div>
                            <div className="text-sm text-gray-600">
                              Working on: Red Carpet Analysis - Oscars 2024
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-sm">
                                  SM
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Sarah Martinez</h4>
                                  <p className="text-sm text-gray-600">Style Editor • Collaborator</p>
                                </div>
                              </div>
                              <Badge className="bg-yellow-500 text-white">Away</Badge>
                            </div>
                            <div className="text-sm text-gray-600">
                              Last active: 2 hours ago
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-sm">
                                  JL
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Jordan Lee</h4>
                                  <p className="text-sm text-gray-600">Content Creator • Viewer</p>
                                </div>
                              </div>
                              <Badge className="bg-gray-500 text-white">Offline</Badge>
                            </div>
                            <div className="text-sm text-gray-600">
                              Last active: Yesterday
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Sharing & Permissions</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200">
                            <div>
                              <h4 className="font-medium text-black">Public Access</h4>
                              <p className="text-sm text-gray-600">Anyone with the link can view</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Enabled</span>
                              <div className="w-10 h-6 bg-black rounded-full"></div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200">
                            <div>
                              <h4 className="font-medium text-black">Comment Permissions</h4>
                              <p className="text-sm text-gray-600">Allow collaborators to add comments</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Enabled</span>
                              <div className="w-10 h-6 bg-black rounded-full"></div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200">
                            <div>
                              <h4 className="font-medium text-black">Edit Permissions</h4>
                              <p className="text-sm text-gray-600">Allow collaborators to make changes</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Disabled</span>
                              <div className="w-10 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6">
                          <div className="flex space-x-4">
                            <Input 
                              placeholder="Enter email address to invite collaborator"
                              className="bg-white border-gray-300 text-black flex-1"
                            />
                            <Button className="bg-black text-white px-6 py-2">
                              Send Invite
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {draftTab === 'versions' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Version History</h3>
                        <div className="space-y-4">
                          <div className="border border-gray-200 p-4 bg-blue-50">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">
                                  v3
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Version 3.0 (Current)</h4>
                                  <p className="text-sm text-gray-600">Saved 10 minutes ago by Alex Kim</p>
                                </div>
                              </div>
                              <Badge className="bg-blue-600 text-white">Current</Badge>
                            </div>
                            <p className="text-sm text-gray-700">Added celebrity metadata and improved outfit categorization</p>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs">
                                  v2
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Version 2.1</h4>
                                  <p className="text-sm text-gray-600">Saved 2 hours ago by Sarah Martinez</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button className="bg-white text-black border border-gray-300 text-xs px-3 py-1">View</Button>
                                <Button className="bg-black text-white text-xs px-3 py-1">Restore</Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">Updated price analysis and added brand information</p>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs">
                                  v1
                                </div>
                                <div>
                                  <h4 className="font-medium text-black">Version 1.0</h4>
                                  <p className="text-sm text-gray-600">Saved yesterday by Alex Kim</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button className="bg-white text-black border border-gray-300 text-xs px-3 py-1">View</Button>
                                <Button className="bg-black text-white text-xs px-3 py-1">Restore</Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">Initial draft with basic outfit scanning results</p>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Auto-Save Settings</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200">
                            <div>
                              <h4 className="font-medium text-black">Automatic Versioning</h4>
                              <p className="text-sm text-gray-600">Create new version every 30 minutes</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Enabled</span>
                              <div className="w-10 h-6 bg-black rounded-full"></div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200">
                            <div>
                              <h4 className="font-medium text-black">Version Limit</h4>
                              <p className="text-sm text-gray-600">Keep last 10 versions per draft</p>
                            </div>
                            <Select>
                              <SelectTrigger className="bg-white border-gray-300 text-black w-24">
                                <SelectValue placeholder="10" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="5">5</SelectItem>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="20">20</SelectItem>
                                <SelectItem value="unlimited">∞</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {draftTab === 'publish' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Publishing Options</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center space-x-3 mb-3">
                              <Archive className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Export to PDF</h4>
                                <p className="text-sm text-gray-600">Professional report format</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• High-resolution images</div>
                              <div>• Detailed analysis charts</div>
                              <div>• Brand and pricing information</div>
                              <div>• Professional layout</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Generate PDF
                            </Button>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Share className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Share to Social Media</h4>
                                <p className="text-sm text-gray-600">Instagram, TikTok, Twitter</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• Optimized for each platform</div>
                              <div>• Automatic hashtag suggestions</div>
                              <div>• Affiliate link integration</div>
                              <div>• Scheduling options</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Share Content
                            </Button>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Globe className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Publish to Blog</h4>
                                <p className="text-sm text-gray-600">Fashion blog integration</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• SEO-optimized content</div>
                              <div>• Custom blog templates</div>
                              <div>• Image galleries</div>
                              <div>• Comment system integration</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Publish Article
                            </Button>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Database className="w-8 h-8 text-black" />
                              <div>
                                <h4 className="font-medium text-black">Export Data</h4>
                                <p className="text-sm text-gray-600">CSV, JSON, XML formats</p>
                              </div>
                            </div>
                            <div className="space-y-2 text-xs text-gray-600 mb-4">
                              <div>• Structured data export</div>
                              <div>• API integration ready</div>
                              <div>• Multiple file formats</div>
                              <div>• Bulk export options</div>
                            </div>
                            <Button className="bg-black text-white text-sm px-4 py-2 w-full">
                              Export Data
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Scheduled Publishing</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Publish Date</label>
                              <Input 
                                type="date"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Publish Time</label>
                              <Input 
                                type="time"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Platform</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select platform" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="blog">Fashion Blog</SelectItem>
                                  <SelectItem value="instagram">Instagram</SelectItem>
                                  <SelectItem value="tiktok">TikTok</SelectItem>
                                  <SelectItem value="all">All Platforms</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <Button className="bg-black text-white px-6 py-2 w-full">
                              Schedule Publication
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Smart Links Modal */}
        {showSmartLinksModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
                      <Link className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Smart Links AI Optimization</h2>
                      <p className="text-sm text-gray-600">AI-powered affiliate link optimization for maximum revenue conversion</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowSmartLinksModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setSmartLinksTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        smartLinksTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Eye className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setSmartLinksTab('optimization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        smartLinksTab === 'optimization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cpu className="w-4 h-4 inline mr-2" />
                      AI Optimization
                    </button>
                    <button
                      onClick={() => setSmartLinksTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        smartLinksTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Performance Analytics
                    </button>
                    <button
                      onClick={() => setSmartLinksTab('personalization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        smartLinksTab === 'personalization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      Personalization
                    </button>
                    <button
                      onClick={() => setSmartLinksTab('automation')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        smartLinksTab === 'automation' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Bot className="w-4 h-4 inline mr-2" />
                      Automation Rules
                    </button>
                    <button
                      onClick={() => setSmartLinksTab('settings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        smartLinksTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cog className="w-4 h-4 inline mr-2" />
                      Advanced Settings
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {smartLinksTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Smart Links System Overview</h3>
                        <p className="text-gray-700 mb-6">
                          Our AI-powered Smart Links system automatically optimizes affiliate links for maximum conversion rates using machine learning algorithms, user behavior analysis, and real-time market data.
                        </p>

                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">2,847</div>
                            <div className="text-sm text-gray-600">Links Optimized Daily</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">+34%</div>
                            <div className="text-sm text-gray-600">Revenue Boost</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">97.8%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 border border-orange-200">
                            <div className="text-2xl font-medium text-orange-600">$18,559</div>
                            <div className="text-sm text-gray-600">Monthly Revenue</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Key Features</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  AI
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Real-time Optimization</h5>
                                  <p className="text-sm text-gray-600">AI adjusts links based on user behavior</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  ML
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Predictive Analytics</h5>
                                  <p className="text-sm text-gray-600">Machine learning predicts conversion probability</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  AB
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">A/B Testing</h5>
                                  <p className="text-sm text-gray-600">Continuous testing for optimal performance</p>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-orange-600 text-white flex items-center justify-center text-xs">
                                  RT
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Real-time Tracking</h5>
                                  <p className="text-sm text-gray-600">Monitor performance metrics instantly</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-red-600 text-white flex items-center justify-center text-xs">
                                  AU
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Auto-Optimization</h5>
                                  <p className="text-sm text-gray-600">Automatic link adjustments for better results</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center text-xs">
                                  PE
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Personalization</h5>
                                  <p className="text-sm text-gray-600">Customized links for each user segment</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Cpu className="w-4 h-4 mr-2" />
                            Enable Smart Links
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Eye className="w-4 h-4 mr-2" />
                            View Demo
                          </Button>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Current Link Performance</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-black">Active Links</span>
                              <span className="text-xs text-green-600">+12% this week</span>
                            </div>
                            <div className="text-2xl font-medium text-black">847</div>
                            <div className="text-xs text-gray-600">Across all platforms</div>
                          </div>
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-black">Click Rate</span>
                              <span className="text-xs text-green-600">+28% vs baseline</span>
                            </div>
                            <div className="text-2xl font-medium text-black">94.7%</div>
                            <div className="text-xs text-gray-600">Industry average: 12.3%</div>
                          </div>
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-black">Conversion</span>
                              <span className="text-xs text-green-600">+67% improvement</span>
                            </div>
                            <div className="text-2xl font-medium text-black">29.8%</div>
                            <div className="text-xs text-gray-600">Top 1% performer</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {smartLinksTab === 'optimization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">AI Optimization Engine</h3>
                        <p className="text-gray-700 mb-6">
                          Advanced machine learning algorithms continuously analyze user behavior, market trends, and conversion patterns to optimize your affiliate links in real-time.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-blue-200 bg-blue-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Brain className="w-6 h-6 text-blue-600" />
                              <h4 className="font-medium text-black">Neural Network Analysis</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Deep learning models analyze 47+ data points to predict optimal link placement and timing</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Processing Speed:</span>
                                <span className="text-blue-600 font-medium">Real-time</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Accuracy Rate:</span>
                                <span className="text-blue-600 font-medium">97.8%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Data Points:</span>
                                <span className="text-blue-600 font-medium">47+</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-green-200 bg-green-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <ChartLine className="w-6 h-6 text-green-600" />
                              <h4 className="font-medium text-black">Conversion Prediction</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">ML algorithms predict conversion probability and automatically adjust link parameters for maximum ROI</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Prediction Accuracy:</span>
                                <span className="text-green-600 font-medium">94.3%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Revenue Increase:</span>
                                <span className="text-green-600 font-medium">+34%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Model Updates:</span>
                                <span className="text-green-600 font-medium">Every 5 min</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Optimization Parameters</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Link Placement</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Timing Optimization</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">User Segmentation</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Price Monitoring</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Content Analysis</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Device Targeting</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Geo-targeting</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Seasonal Trends</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Brand Affinity</span>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Brain className="w-4 h-4 mr-2" />
                            Activate AI Optimization
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Cog className="w-4 h-4 mr-2" />
                            Configure Parameters
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {smartLinksTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Performance Analytics Dashboard</h3>
                        <p className="text-gray-700 mb-6">
                          Comprehensive analytics and insights into your Smart Links performance with real-time data visualization and predictive metrics.
                        </p>

                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">$18,559</div>
                            <div className="text-sm text-gray-600">Monthly Revenue</div>
                            <div className="text-xs text-blue-600 mt-1">+47% growth</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">847</div>
                            <div className="text-sm text-gray-600">Active Smart Links</div>
                            <div className="text-xs text-green-600 mt-1">All optimized</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">29.8%</div>
                            <div className="text-sm text-gray-600">Conversion Rate</div>
                            <div className="text-xs text-purple-600 mt-1">+96% vs baseline</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 border border-orange-200">
                            <div className="text-2xl font-medium text-orange-600">$255</div>
                            <div className="text-sm text-gray-600">Avg Revenue/Link</div>
                            <div className="text-xs text-orange-600 mt-1">+28% improvement</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Performance Trends</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Click-through Rate</span>
                                  <span className="text-xs text-green-600">+670% vs industry</span>
                                </div>
                                <div className="text-lg font-medium text-black">94.7%</div>
                                <div className="text-xs text-gray-600">Industry average: 12.3%</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Revenue per Visitor</span>
                                  <span className="text-xs text-green-600">+247% improvement</span>
                                </div>
                                <div className="text-lg font-medium text-black">$18.53</div>
                                <div className="text-xs text-gray-600">Benchmark: $5.34</div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Return Customer Rate</span>
                                  <span className="text-xs text-green-600">+183% above average</span>
                                </div>
                                <div className="text-lg font-medium text-black">67.3%</div>
                                <div className="text-xs text-gray-600">Industry: 23.8%</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Average Order Value</span>
                                  <span className="text-xs text-green-600">+89% increase</span>
                                </div>
                                <div className="text-lg font-medium text-black">$543</div>
                                <div className="text-xs text-gray-600">Previous: $287</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Top Performing Links</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  #1
                                </div>
                                <div>
                                  <div className="font-medium text-black">Hermès Birkin Collection</div>
                                  <div className="text-sm text-gray-600">Luxury handbags • 847 clicks</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-green-600">$12,340</div>
                                <div className="text-xs text-gray-600">Revenue</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  #2
                                </div>
                                <div>
                                  <div className="font-medium text-black">Chanel Classic Flap</div>
                                  <div className="text-sm text-gray-600">Designer bags • 623 clicks</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-blue-600">$8,970</div>
                                <div className="text-xs text-gray-600">Revenue</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  #3
                                </div>
                                <div>
                                  <div className="font-medium text-black">Louboutin Red Soles</div>
                                  <div className="text-sm text-gray-600">Designer shoes • 543 clicks</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-purple-600">$6,750</div>
                                <div className="text-xs text-gray-600">Revenue</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Activity className="w-4 h-4 mr-2" />
                            View Full Analytics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {smartLinksTab === 'personalization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Personalization Engine</h3>
                        <p className="text-gray-700 mb-6">
                          Advanced user segmentation and personalization algorithms deliver customized link experiences based on individual preferences, behavior patterns, and purchasing history.
                        </p>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">847</div>
                            <div className="text-sm text-gray-600">User Segments</div>
                            <div className="text-xs text-purple-600 mt-1">Active targeting</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">94.7%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                            <div className="text-xs text-blue-600 mt-1">Personalization</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">+67%</div>
                            <div className="text-sm text-gray-600">Conversion Lift</div>
                            <div className="text-xs text-green-600 mt-1">vs generic links</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">User Segmentation</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  LX
                                </div>
                                <div>
                                  <div className="font-medium text-black">Luxury Enthusiasts</div>
                                  <div className="text-sm text-gray-600">High-end buyers • 23% of audience</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-blue-600">$1,247</div>
                                <div className="text-xs text-gray-600">Avg Order Value</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  TR
                                </div>
                                <div>
                                  <div className="font-medium text-black">Trend Followers</div>
                                  <div className="text-sm text-gray-600">Fashion-forward • 34% of audience</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-green-600">$543</div>
                                <div className="text-xs text-gray-600">Avg Order Value</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  BG
                                </div>
                                <div>
                                  <div className="font-medium text-black">Budget Conscious</div>
                                  <div className="text-sm text-gray-600">Value seekers • 43% of audience</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-purple-600">$187</div>
                                <div className="text-xs text-gray-600">Avg Order Value</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Personalization Settings</h4>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Behavioral Targeting</div>
                                <div className="text-sm text-gray-600">Customize links based on browsing behavior</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Purchase History Analysis</div>
                                <div className="text-sm text-gray-600">Use past purchases to predict preferences</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Geographic Targeting</div>
                                <div className="text-sm text-gray-600">Adjust for local preferences and trends</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Seasonal Adjustments</div>
                                <div className="text-sm text-gray-600">Modify recommendations based on season</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Social Media Integration</div>
                                <div className="text-sm text-gray-600">Use social signals for personalization</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Target className="w-4 h-4 mr-2" />
                            Enable Personalization
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Cog className="w-4 h-4 mr-2" />
                            Configure Segments
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {smartLinksTab === 'automation' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Automation Rules Engine</h3>
                        <p className="text-gray-700 mb-6">
                          Set up intelligent automation rules that automatically optimize, update, and manage your affiliate links based on performance metrics, market conditions, and user behavior.
                        </p>

                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">24</div>
                            <div className="text-sm text-gray-600">Active Rules</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">2,847</div>
                            <div className="text-sm text-gray-600">Actions/Day</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">99.8%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 border border-orange-200">
                            <div className="text-2xl font-medium text-orange-600">+47%</div>
                            <div className="text-sm text-gray-600">Efficiency Gain</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Active Automation Rules</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  ON
                                </div>
                                <div>
                                  <div className="font-medium text-black">High Performance Boost</div>
                                  <div className="text-sm text-gray-600">Auto-promote links with &gt;50% conversion rate</div>
                                </div>
                              </div>
                              <Badge className="bg-green-500 text-white">Active</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  ON
                                </div>
                                <div>
                                  <div className="font-medium text-black">Price Drop Alerts</div>
                                  <div className="text-sm text-gray-600">Notify when tracked items drop &gt;20%</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-500 text-white">Active</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  ON
                                </div>
                                <div>
                                  <div className="font-medium text-black">Seasonal Optimization</div>
                                  <div className="text-sm text-gray-600">Adjust promotions based on fashion seasons</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-500 text-white">Active</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-400 text-white flex items-center justify-center text-xs">
                                  OFF
                                </div>
                                <div>
                                  <div className="font-medium text-black">Low Performance Pause</div>
                                  <div className="text-sm text-gray-600">Pause links with &lt;5% conversion rate</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-500 text-white">Inactive</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Create New Rule</h4>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Rule Name</label>
                                <Input 
                                  placeholder="My Custom Rule"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Trigger Condition</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select trigger" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="conversion-rate">Conversion Rate</SelectItem>
                                    <SelectItem value="click-rate">Click Rate</SelectItem>
                                    <SelectItem value="revenue">Revenue Threshold</SelectItem>
                                    <SelectItem value="time-based">Time-based</SelectItem>
                                    <SelectItem value="inventory">Inventory Level</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Operator</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="greater-than">Greater than</SelectItem>
                                    <SelectItem value="less-than">Less than</SelectItem>
                                    <SelectItem value="equals">Equals</SelectItem>
                                    <SelectItem value="between">Between</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Value</label>
                                <Input 
                                  placeholder="50"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Action</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select action" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="promote">Promote Link</SelectItem>
                                    <SelectItem value="pause">Pause Link</SelectItem>
                                    <SelectItem value="notify">Send Notification</SelectItem>
                                    <SelectItem value="adjust-bid">Adjust Bid</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Bot className="w-4 h-4 mr-2" />
                            Create Automation Rule
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Eye className="w-4 h-4 mr-2" />
                            Preview Rules
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {smartLinksTab === 'settings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Advanced Settings & Configuration</h3>
                        <p className="text-gray-700 mb-6">
                          Fine-tune your Smart Links system with advanced configuration options, API integrations, and performance optimization settings.
                        </p>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">System Configuration</h4>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Real-time Optimization</div>
                                <div className="text-sm text-gray-600">Enable continuous AI optimization</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Advanced Analytics</div>
                                <div className="text-sm text-gray-600">Detailed performance tracking and reporting</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Beta Features</div>
                                <div className="text-sm text-gray-600">Access experimental optimization features</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Performance Thresholds</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Minimum Conversion Rate (%)</label>
                              <Input 
                                type="number"
                                placeholder="5"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Maximum Bid Adjustment (%)</label>
                              <Input 
                                type="number"
                                placeholder="25"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Optimization Frequency (minutes)</label>
                              <Input 
                                type="number"
                                placeholder="5"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Data Retention (days)</label>
                              <Input 
                                type="number"
                                placeholder="365"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">API Integration</h4>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">API Key</label>
                              <div className="flex space-x-2">
                                <Input 
                                  type="password"
                                  value="sk_live_xxxxxxxxxxxxxxxx"
                                  className="bg-white border-gray-300 text-black flex-1"
                                  readOnly
                                />
                                <Button className="bg-white text-black border border-gray-300 px-4 py-2">
                                  <Copy className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Webhook URL</label>
                              <Input 
                                placeholder="https://yoursite.com/webhook/smartlinks"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div className="flex space-x-4">
                              <Button className="bg-white text-black border border-gray-300 px-4 py-2">
                                Test Connection
                              </Button>
                              <Button className="bg-white text-black border border-gray-300 px-4 py-2">
                                View Documentation
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Notification Settings</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Performance Alerts</div>
                                <div className="text-sm text-gray-600">Notify when links exceed/fall below thresholds</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Daily Reports</div>
                                <div className="text-sm text-gray-600">Receive daily performance summaries</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">System Maintenance</div>
                                <div className="text-sm text-gray-600">Notifications about system updates</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Cog className="w-4 h-4 mr-2" />
                            Save Settings
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Archive className="w-4 h-4 mr-2" />
                            Export Configuration
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Predictive Pricing Modal */}
        {showPredictionsModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-600 flex items-center justify-center">
                      <Atom className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Predictive Pricing AI System</h2>
                      <p className="text-sm text-gray-600">ML algorithms predict optimal timing for price-sensitive items to maximize commission earnings</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowPredictionsModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setPredictionsTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        predictionsTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Eye className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setPredictionsTab('algorithms')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        predictionsTab === 'algorithms' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      ML Algorithms
                    </button>
                    <button
                      onClick={() => setPredictionsTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        predictionsTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <PieChart className="w-4 h-4 inline mr-2" />
                      Performance Analytics
                    </button>
                    <button
                      onClick={() => setPredictionsTab('timing')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        predictionsTab === 'timing' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Clock className="w-4 h-4 inline mr-2" />
                      Timing Optimization
                    </button>
                    <button
                      onClick={() => setPredictionsTab('calculator')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        predictionsTab === 'calculator' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Calculator className="w-4 h-4 inline mr-2" />
                      Revenue Calculator
                    </button>
                    <button
                      onClick={() => setPredictionsTab('settings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        predictionsTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cog className="w-4 h-4 inline mr-2" />
                      Advanced Settings
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {predictionsTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Predictive Pricing System Overview</h3>
                        <p className="text-gray-700 mb-6">
                          Our advanced ML algorithms analyze market trends, user behavior, and price sensitivity to predict optimal timing for promotional activities and maximize your commission earnings.
                        </p>

                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">94.7%</div>
                            <div className="text-sm text-gray-600">Timing Accuracy</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">+28%</div>
                            <div className="text-sm text-gray-600">Revenue Timing Boost</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">847K</div>
                            <div className="text-sm text-gray-600">Items Tracked</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 border border-orange-200">
                            <div className="text-2xl font-medium text-orange-600">$14,259</div>
                            <div className="text-sm text-gray-600">Monthly Boost</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Key Prediction Features</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  PT
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Price Trend Analysis</h5>
                                  <p className="text-sm text-gray-600">Real-time monitoring of price movements</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  DF
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Demand Forecasting</h5>
                                  <p className="text-sm text-gray-600">Predict product demand fluctuations</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  SA
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Seasonal Adjustments</h5>
                                  <p className="text-sm text-gray-600">Factor in seasonal buying patterns</p>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-orange-600 text-white flex items-center justify-center text-xs">
                                  CA
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Competitor Analysis</h5>
                                  <p className="text-sm text-gray-600">Monitor competitor pricing strategies</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-red-600 text-white flex items-center justify-center text-xs">
                                  BI
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Behavioral Insights</h5>
                                  <p className="text-sm text-gray-600">Analyze user purchasing behavior</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center text-xs">
                                  IA
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Inventory Alerts</h5>
                                  <p className="text-sm text-gray-600">Predict stock-out scenarios</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-purple-600 text-white px-6 py-3 flex-1">
                            <Atom className="w-4 h-4 mr-2" />
                            Activate Predictions
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Eye className="w-4 h-4 mr-2" />
                            View Demo
                          </Button>
                        </div>
                      </div>

                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Current Prediction Performance</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="border border-gray-200 p-4 bg-gray-50">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-black">Active Predictions</span>
                              <span className="text-xs text-green-600">+15% this week</span>
                            </div>
                            <div className="text-2xl font-medium text-black">2,847</div>
                            <div className="text-xs text-gray-600">Across all categories</div>
                          </div>
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-black">Accuracy Rate</span>
                              <span className="text-xs text-green-600">+5.3% improvement</span>
                            </div>
                            <div className="text-2xl font-medium text-black">94.7%</div>
                            <div className="text-xs text-gray-600">Industry leading</div>
                          </div>
                          <div className="border border-gray-200 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-black">Revenue Impact</span>
                              <span className="text-xs text-green-600">+28% boost</span>
                            </div>
                            <div className="text-2xl font-medium text-black">$14,259</div>
                            <div className="text-xs text-gray-600">Monthly additional revenue</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {predictionsTab === 'algorithms' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Machine Learning Algorithms</h3>
                        <p className="text-gray-700 mb-6">
                          Advanced machine learning models powered by deep neural networks analyze vast datasets to predict optimal pricing strategies and timing for maximum commission earnings.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-purple-200 bg-purple-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Brain className="w-6 h-6 text-purple-600" />
                              <h4 className="font-medium text-black">Deep Neural Networks</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Multi-layer neural networks process 67+ data points to predict price movements with 94.7% accuracy</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Network Layers:</span>
                                <span className="text-purple-600 font-medium">12 Deep Layers</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Training Data:</span>
                                <span className="text-purple-600 font-medium">847M+ Records</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Prediction Speed:</span>
                                <span className="text-purple-600 font-medium">Real-time</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-blue-200 bg-blue-50 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <BarChart className="w-6 h-6 text-blue-600" />
                              <h4 className="font-medium text-black">Time Series Analysis</h4>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Advanced time series models identify patterns and seasonal trends to predict optimal timing windows</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Pattern Recognition:</span>
                                <span className="text-blue-600 font-medium">LSTM Networks</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Seasonal Analysis:</span>
                                <span className="text-blue-600 font-medium">ARIMA Models</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Forecast Horizon:</span>
                                <span className="text-blue-600 font-medium">30 Days</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Algorithm Performance Metrics</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Price Prediction</span>
                                <span className="text-sm font-medium text-green-600">94.7%</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Demand Forecasting</span>
                                <span className="text-sm font-medium text-green-600">91.3%</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Trend Analysis</span>
                                <span className="text-sm font-medium text-green-600">96.8%</span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Timing Optimization</span>
                                <span className="text-sm font-medium text-green-600">89.4%</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Market Sentiment</span>
                                <span className="text-sm font-medium text-green-600">87.9%</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Risk Assessment</span>
                                <span className="text-sm font-medium text-green-600">93.2%</span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Competitor Analysis</span>
                                <span className="text-sm font-medium text-green-600">92.6%</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Inventory Prediction</span>
                                <span className="text-sm font-medium text-green-600">88.7%</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <span className="text-sm text-black">Revenue Optimization</span>
                                <span className="text-sm font-medium text-green-600">95.4%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Brain className="w-4 h-4 mr-2" />
                            Deploy Advanced Models
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Cog className="w-4 h-4 mr-2" />
                            Configure Parameters
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {predictionsTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Performance Analytics Dashboard</h3>
                        <p className="text-gray-700 mb-6">
                          Comprehensive analytics showing the impact of predictive pricing on your revenue generation and commission optimization performance.
                        </p>

                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">$14,259</div>
                            <div className="text-sm text-gray-600">Monthly Revenue Boost</div>
                            <div className="text-xs text-purple-600 mt-1">+28% improvement</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">2,847</div>
                            <div className="text-sm text-gray-600">Active Predictions</div>
                            <div className="text-xs text-green-600 mt-1">All categories</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">94.7%</div>
                            <div className="text-sm text-gray-600">Prediction Accuracy</div>
                            <div className="text-xs text-blue-600 mt-1">Industry leading</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 border border-orange-200">
                            <div className="text-2xl font-medium text-orange-600">847</div>
                            <div className="text-sm text-gray-600">Optimal Timing Windows</div>
                            <div className="text-xs text-orange-600 mt-1">Per day average</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Revenue Impact Analysis</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Timing Optimization Impact</span>
                                  <span className="text-xs text-green-600">+28% revenue boost</span>
                                </div>
                                <div className="text-lg font-medium text-black">$14,259</div>
                                <div className="text-xs text-gray-600">Monthly additional revenue</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Commission Rate Improvement</span>
                                  <span className="text-xs text-green-600">+15.3% average</span>
                                </div>
                                <div className="text-lg font-medium text-black">8.7%</div>
                                <div className="text-xs text-gray-600">Average commission rate</div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Conversion Rate Boost</span>
                                  <span className="text-xs text-green-600">+42% improvement</span>
                                </div>
                                <div className="text-lg font-medium text-black">67.3%</div>
                                <div className="text-xs text-gray-600">Optimized conversion rate</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">ROI Enhancement</span>
                                  <span className="text-xs text-green-600">+184% increase</span>
                                </div>
                                <div className="text-lg font-medium text-black">847%</div>
                                <div className="text-xs text-gray-600">Return on investment</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Top Performing Predictions</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  #1
                                </div>
                                <div>
                                  <div className="font-medium text-black">Hermès Summer Collection</div>
                                  <div className="text-sm text-gray-600">Luxury handbags • 94.7% accuracy</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-purple-600">+47%</div>
                                <div className="text-xs text-gray-600">Revenue boost</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  #2
                                </div>
                                <div>
                                  <div className="font-medium text-black">Chanel Holiday Pricing</div>
                                  <div className="text-sm text-gray-600">Designer accessories • 91.3% accuracy</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-blue-600">+34%</div>
                                <div className="text-xs text-gray-600">Revenue boost</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  #3
                                </div>
                                <div>
                                  <div className="font-medium text-black">Louboutin Spring Launch</div>
                                  <div className="text-sm text-gray-600">Designer shoes • 89.7% accuracy</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-green-600">+28%</div>
                                <div className="text-xs text-gray-600">Revenue boost</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <PieChart className="w-4 h-4 mr-2" />
                            View Full Analytics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {predictionsTab === 'timing' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Timing Optimization Engine</h3>
                        <p className="text-gray-700 mb-6">
                          Advanced algorithms analyze market cycles, consumer behavior patterns, and seasonal trends to identify optimal timing windows for maximum revenue generation.
                        </p>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-blue-50 border border-blue-200">
                            <div className="text-2xl font-medium text-blue-600">847</div>
                            <div className="text-sm text-gray-600">Daily Timing Windows</div>
                            <div className="text-xs text-blue-600 mt-1">Optimal opportunities</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 border border-green-200">
                            <div className="text-2xl font-medium text-green-600">94.7%</div>
                            <div className="text-sm text-gray-600">Timing Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">Prediction success</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 border border-purple-200">
                            <div className="text-2xl font-medium text-purple-600">+28%</div>
                            <div className="text-sm text-gray-600">Revenue Boost</div>
                            <div className="text-xs text-purple-600 mt-1">Via optimal timing</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Timing Optimization Factors</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-xs">
                                  MC
                                </div>
                                <div>
                                  <div className="font-medium text-black">Market Cycles</div>
                                  <div className="text-sm text-gray-600">Weekly and monthly buying patterns</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-blue-600">Active</div>
                                <div className="text-xs text-gray-600">Monitoring</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center text-xs">
                                  ST
                                </div>
                                <div>
                                  <div className="font-medium text-black">Seasonal Trends</div>
                                  <div className="text-sm text-gray-600">Fashion seasons and holiday periods</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-green-600">Active</div>
                                <div className="text-xs text-gray-600">Tracking</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center text-xs">
                                  UB
                                </div>
                                <div>
                                  <div className="font-medium text-black">User Behavior</div>
                                  <div className="text-sm text-gray-600">Peak engagement and purchase times</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-purple-600">Active</div>
                                <div className="text-xs text-gray-600">Analysis</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-orange-600 text-white flex items-center justify-center text-xs">
                                  CE
                                </div>
                                <div>
                                  <div className="font-medium text-black">Cultural Events</div>
                                  <div className="text-sm text-gray-600">Fashion weeks and celebrity events</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-orange-600">Active</div>
                                <div className="text-xs text-gray-600">Monitoring</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Upcoming Optimal Windows</h4>
                          <div className="space-y-3">
                            <div className="p-3 bg-green-50 border border-green-200">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-black">Luxury Handbags Peak</span>
                                <span className="text-sm text-green-600">High Confidence</span>
                              </div>
                              <div className="text-sm text-gray-600">Today 2:00 PM - 4:00 PM EST</div>
                              <div className="text-xs text-green-600 mt-1">Expected +47% conversion boost</div>
                            </div>
                            <div className="p-3 bg-blue-50 border border-blue-200">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-black">Designer Shoes Surge</span>
                                <span className="text-sm text-blue-600">Medium Confidence</span>
                              </div>
                              <div className="text-sm text-gray-600">Tomorrow 6:00 PM - 8:00 PM EST</div>
                              <div className="text-xs text-blue-600 mt-1">Expected +34% conversion boost</div>
                            </div>
                            <div className="p-3 bg-purple-50 border border-purple-200">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-black">Weekend Fashion Wave</span>
                                <span className="text-sm text-purple-600">High Confidence</span>
                              </div>
                              <div className="text-sm text-gray-600">Saturday 10:00 AM - 12:00 PM EST</div>
                              <div className="text-xs text-purple-600 mt-1">Expected +28% conversion boost</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Clock className="w-4 h-4 mr-2" />
                            Activate Timing Optimization
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Bell className="w-4 h-4 mr-2" />
                            Set Timing Alerts
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {predictionsTab === 'calculator' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Revenue Impact Calculator</h3>
                        <p className="text-gray-700 mb-6">
                          Calculate the potential revenue impact of implementing predictive pricing strategies for your specific product categories and traffic patterns.
                        </p>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Current Performance Inputs</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Monthly Traffic</label>
                              <Input 
                                type="number"
                                placeholder="25000"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Current Conversion Rate (%)</label>
                              <Input 
                                type="number"
                                placeholder="2.5"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Average Order Value ($)</label>
                              <Input 
                                type="number"
                                placeholder="450"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Commission Rate (%)</label>
                              <Input 
                                type="number"
                                placeholder="5.5"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Predicted Impact Calculations</h4>
                          <div className="grid grid-cols-4 gap-4 mb-4">
                            <div className="text-center p-4 bg-blue-50 border border-blue-200">
                              <div className="text-xl font-medium text-blue-600">$18,559</div>
                              <div className="text-sm text-gray-600">Current Monthly Revenue</div>
                            </div>
                            <div className="text-center p-4 bg-green-50 border border-green-200">
                              <div className="text-xl font-medium text-green-600">$23,756</div>
                              <div className="text-sm text-gray-600">Predicted Revenue</div>
                            </div>
                            <div className="text-center p-4 bg-purple-50 border border-purple-200">
                              <div className="text-xl font-medium text-purple-600">$5,197</div>
                              <div className="text-sm text-gray-600">Additional Revenue</div>
                            </div>
                            <div className="text-center p-4 bg-orange-50 border border-orange-200">
                              <div className="text-xl font-medium text-orange-600">+28%</div>
                              <div className="text-sm text-gray-600">Revenue Increase</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200">
                              <span className="text-sm text-black">Timing Optimization Impact</span>
                              <span className="text-sm font-medium text-green-600">+15% conversion boost</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200">
                              <span className="text-sm text-black">Price Sensitivity Analysis</span>
                              <span className="text-sm font-medium text-green-600">+8% AOV increase</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200">
                              <span className="text-sm text-black">Seasonal Adjustments</span>
                              <span className="text-sm font-medium text-green-600">+5% commission rate</span>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">ROI Projection</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-medium text-black">$62,364</div>
                              <div className="text-sm text-gray-600">Additional Annual Revenue</div>
                              <div className="text-xs text-green-600 mt-1">Conservative estimate</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-medium text-black">847%</div>
                              <div className="text-sm text-gray-600">Return on Investment</div>
                              <div className="text-xs text-blue-600 mt-1">12-month period</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-medium text-black">45 Days</div>
                              <div className="text-sm text-gray-600">Payback Period</div>
                              <div className="text-xs text-purple-600 mt-1">Break-even point</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Calculator className="w-4 h-4 mr-2" />
                            Calculate My ROI
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Projection
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {predictionsTab === 'settings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-lg font-medium text-black mb-4">Advanced Prediction Settings</h3>
                        <p className="text-gray-700 mb-6">
                          Configure advanced parameters for the predictive pricing system to optimize performance for your specific business requirements and market conditions.
                        </p>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Prediction Parameters</h4>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Real-time Price Monitoring</div>
                                <div className="text-sm text-gray-600">Continuously monitor price changes across retailers</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Demand Forecasting</div>
                                <div className="text-sm text-gray-600">Predict product demand fluctuations</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Competitor Price Tracking</div>
                                <div className="text-sm text-gray-600">Monitor competitor pricing strategies</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Algorithm Configuration</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Prediction Confidence Threshold (%)</label>
                              <Input 
                                type="number"
                                placeholder="85"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Market Volatility Sensitivity</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select sensitivity" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="low">Low</SelectItem>
                                  <SelectItem value="medium">Medium</SelectItem>
                                  <SelectItem value="high">High</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Prediction Update Frequency</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select frequency" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="realtime">Real-time</SelectItem>
                                  <SelectItem value="hourly">Hourly</SelectItem>
                                  <SelectItem value="daily">Daily</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Data Retention Period (days)</label>
                              <Input 
                                type="number"
                                placeholder="365"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Alert Configuration</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">High Confidence Predictions</div>
                                <div className="text-sm text-gray-600">Alert when predictions exceed 95% confidence</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Market Opportunity Alerts</div>
                                <div className="text-sm text-gray-600">Notify of significant revenue opportunities</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">System Performance Warnings</div>
                                <div className="text-sm text-gray-600">Alert when prediction accuracy drops</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Cog className="w-4 h-4 mr-2" />
                            Save Configuration
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Archive className="w-4 h-4 mr-2" />
                            Export Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Configure Targeting Modal */}
        {showTargetingModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Advanced Audience Targeting System</h2>
                      <p className="text-sm text-gray-600">Configure precision targeting for maximum conversion optimization</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowTargetingModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setTargetingTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setTargetingTab('demographics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'demographics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Users className="w-4 h-4 inline mr-2" />
                      Demographics
                    </button>
                    <button
                      onClick={() => setTargetingTab('psychographics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'psychographics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      Psychographics
                    </button>
                    <button
                      onClick={() => setTargetingTab('behavioral')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'behavioral' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Behavioral Analysis
                    </button>
                    <button
                      onClick={() => setTargetingTab('performance')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'performance' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Performance Metrics
                    </button>
                    <button
                      onClick={() => setTargetingTab('optimization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'optimization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Rocket className="w-4 h-4 inline mr-2" />
                      AI Optimization
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {targetingTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Audience Targeting System Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced AI-powered targeting system that analyzes user behavior, demographics, and psychographics to deliver personalized fashion recommendations with 99.4% precision and 847% ROI improvement.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-3xl font-black text-green-600">99.4%</div>
                            <div className="text-sm text-gray-600">Targeting Precision</div>
                            <div className="text-xs text-green-600 mt-1">Industry Leading</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-3xl font-black text-blue-600">847%</div>
                            <div className="text-sm text-gray-600">ROI Increase</div>
                            <div className="text-xs text-blue-600 mt-1">Proven Results</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-3xl font-black text-purple-600">2.8M</div>
                            <div className="text-sm text-gray-600">User Profiles</div>
                            <div className="text-xs text-purple-600 mt-1">Rich Data</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Key Targeting Capabilities</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                                  <Users className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Demographic Targeting</div>
                                  <div className="text-sm text-gray-600">Age, location, income, lifestyle</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
                                  <Brain className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Psychographic Analysis</div>
                                  <div className="text-sm text-gray-600">Values, interests, personality traits</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-purple-600 flex items-center justify-center">
                                  <Activity className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Behavioral Patterns</div>
                                  <div className="text-sm text-gray-600">Shopping habits, engagement history</div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-orange-600 flex items-center justify-center">
                                  <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">AI-Powered Insights</div>
                                  <div className="text-sm text-gray-600">Machine learning predictions</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                                  <Clock className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Real-Time Optimization</div>
                                  <div className="text-sm text-gray-600">Dynamic audience adjustments</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-indigo-600 flex items-center justify-center">
                                  <Globe className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Cross-Platform Sync</div>
                                  <div className="text-sm text-gray-600">Unified targeting across channels</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Current Performance Summary</h4>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">847K</div>
                              <div className="text-sm text-gray-600">Active Segments</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">92.8%</div>
                              <div className="text-sm text-gray-600">Match Accuracy</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">$14,559</div>
                              <div className="text-sm text-gray-600">Monthly Revenue</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">+67%</div>
                              <div className="text-sm text-gray-600">Conversion Boost</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'demographics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Demographic Targeting Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Configure precise demographic targeting parameters to reach your ideal fashion audience based on age, location, income, and lifestyle preferences.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Age Demographics</h4>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Target Age Range</label>
                                <div className="grid grid-cols-2 gap-2">
                                  <Input 
                                    placeholder="Min age (18)"
                                    className="bg-white border-gray-300 text-black"
                                  />
                                  <Input 
                                    placeholder="Max age (65)"
                                    className="bg-white border-gray-300 text-black"
                                  />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-black">Generation Z (18-27)</span>
                                  <span className="text-green-600">34% match</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-black">Millennials (28-43)</span>
                                  <span className="text-green-600">47% match</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-black">Gen X (44-59)</span>
                                  <span className="text-blue-600">19% match</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Geographic Targeting</h4>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Primary Markets</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select regions" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="us">United States</SelectItem>
                                    <SelectItem value="uk">United Kingdom</SelectItem>
                                    <SelectItem value="eu">European Union</SelectItem>
                                    <SelectItem value="asia">Asia Pacific</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-black">New York, NY</span>
                                  <span className="text-green-600">High Value</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-black">Los Angeles, CA</span>
                                  <span className="text-green-600">High Value</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-black">London, UK</span>
                                  <span className="text-blue-600">Medium Value</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Income & Spending</h4>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Household Income Range</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select income range" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="luxury">$150K+ (Luxury)</SelectItem>
                                    <SelectItem value="premium">$75K-150K (Premium)</SelectItem>
                                    <SelectItem value="mid">$40K-75K (Mid-tier)</SelectItem>
                                    <SelectItem value="budget">$25K-40K (Budget)</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-black">Fashion Spending/Month</span>
                                  <span className="text-green-600">$847 avg</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-black">Luxury Item Purchases</span>
                                  <span className="text-blue-600">2.3x/year</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-black">Brand Loyalty Score</span>
                                  <span className="text-purple-600">94.7%</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Lifestyle Segments</h4>
                            <div className="space-y-3">
                              <div className="space-y-2">
                                {[
                                  { name: 'Fashion Forward Professionals', match: '67%', color: 'green' },
                                  { name: 'Luxury Lifestyle Enthusiasts', match: '54%', color: 'blue' },
                                  { name: 'Trendsetting Influencers', match: '43%', color: 'purple' },
                                  { name: 'Sustainable Fashion Advocates', match: '28%', color: 'orange' }
                                ].map((segment, index) => (
                                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200">
                                    <span className="text-sm text-black">{segment.name}</span>
                                    <span className={`text-sm text-${segment.color}-600`}>{segment.match}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <Target className="w-4 h-4 mr-2" />
                            Apply Demographics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'psychographics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Psychographic Analysis & Targeting</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Deep psychological profiling to understand values, interests, attitudes, and lifestyle choices that drive fashion purchasing decisions.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847</div>
                            <div className="text-sm text-gray-600">Personality Traits</div>
                            <div className="text-xs text-purple-600 mt-1">Analyzed</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">94.3%</div>
                            <div className="text-sm text-gray-600">Prediction Accuracy</div>
                            <div className="text-xs text-blue-600 mt-1">Validated</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">2.8M</div>
                            <div className="text-sm text-gray-600">Profiles Analyzed</div>
                            <div className="text-xs text-green-600 mt-1">Rich Data</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Values & Motivations</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="p-3 bg-blue-50 border border-blue-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-black">Self-Expression</span>
                                  <span className="text-blue-600">89%</span>
                                </div>
                                <div className="text-sm text-gray-600">Fashion as personal identity</div>
                              </div>
                              <div className="p-3 bg-green-50 border border-green-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-black">Status & Prestige</span>
                                  <span className="text-green-600">76%</span>
                                </div>
                                <div className="text-sm text-gray-600">Luxury brand preference</div>
                              </div>
                              <div className="p-3 bg-purple-50 border border-purple-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-black">Sustainability</span>
                                  <span className="text-purple-600">67%</span>
                                </div>
                                <div className="text-sm text-gray-600">Eco-conscious choices</div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="p-3 bg-orange-50 border border-orange-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-black">Innovation</span>
                                  <span className="text-orange-600">84%</span>
                                </div>
                                <div className="text-sm text-gray-600">Early trend adoption</div>
                              </div>
                              <div className="p-3 bg-red-50 border border-red-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-black">Quality Focus</span>
                                  <span className="text-red-600">91%</span>
                                </div>
                                <div className="text-sm text-gray-600">Premium materials</div>
                              </div>
                              <div className="p-3 bg-indigo-50 border border-indigo-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-black">Social Influence</span>
                                  <span className="text-indigo-600">72%</span>
                                </div>
                                <div className="text-sm text-gray-600">Celebrity inspiration</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Personality Profiles</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Fashion Personalities</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Trendsetter</span>
                                    <span className="text-green-600">34%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Classic Elegance</span>
                                    <span className="text-blue-600">28%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Bohemian Chic</span>
                                    <span className="text-purple-600">19%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Minimalist Modern</span>
                                    <span className="text-orange-600">19%</span>
                                  </div>
                                </div>
                              </div>
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Shopping Behaviors</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Impulse Buyers</span>
                                    <span className="text-red-600">42%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Research-Driven</span>
                                    <span className="text-blue-600">38%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Deal Seekers</span>
                                    <span className="text-green-600">20%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Lifestyle Interests</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Social Media Influence</span>
                                    <span className="text-purple-600">87%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Celebrity Following</span>
                                    <span className="text-blue-600">74%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Fashion Events</span>
                                    <span className="text-green-600">56%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Travel & Luxury</span>
                                    <span className="text-orange-600">68%</span>
                                  </div>
                                </div>
                              </div>
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Digital Habits</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Mobile Shopping</span>
                                    <span className="text-green-600">92%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Social Commerce</span>
                                    <span className="text-blue-600">76%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Influencer Driven</span>
                                    <span className="text-purple-600">64%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-purple-600 text-white px-6 py-3 flex-1">
                            <Brain className="w-4 h-4 mr-2" />
                            Apply Psychographics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Analysis
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'behavioral' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Behavioral Analysis & Targeting</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced behavioral tracking and analysis to understand user actions, engagement patterns, and purchase behaviors for optimized targeting.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847K</div>
                            <div className="text-sm text-gray-600">Tracked Actions</div>
                            <div className="text-xs text-blue-600 mt-1">Daily</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">94.7%</div>
                            <div className="text-sm text-gray-600">Pattern Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">Validated</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">2.8M</div>
                            <div className="text-sm text-gray-600">User Sessions</div>
                            <div className="text-xs text-purple-600 mt-1">Analyzed</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">67%</div>
                            <div className="text-sm text-gray-600">Conversion Boost</div>
                            <div className="text-xs text-orange-600 mt-1">Proven</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Engagement Patterns</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Peak Activity Hours</span>
                                  <span className="text-xs text-blue-600">Real-time</span>
                                </div>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Morning (8-11 AM)</span>
                                    <span className="text-green-600">34%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Afternoon (2-5 PM)</span>
                                    <span className="text-blue-600">28%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Evening (7-10 PM)</span>
                                    <span className="text-purple-600">38%</span>
                                  </div>
                                </div>
                              </div>
                              <div className="p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Session Duration</span>
                                  <span className="text-xs text-green-600">Avg: 8.4 min</span>
                                </div>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Quick Browse (&lt;2 min)</span>
                                    <span className="text-red-600">23%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Engaged (2-10 min)</span>
                                    <span className="text-green-600">54%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Deep Dive (10+ min)</span>
                                    <span className="text-blue-600">23%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Device Preferences</span>
                                  <span className="text-xs text-purple-600">Multi-device</span>
                                </div>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Mobile</span>
                                    <span className="text-green-600">67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Desktop</span>
                                    <span className="text-blue-600">28%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Tablet</span>
                                    <span className="text-orange-600">5%</span>
                                  </div>
                                </div>
                              </div>
                              <div className="p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Content Interaction</span>
                                  <span className="text-xs text-orange-600">High engagement</span>
                                </div>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Image Views</span>
                                    <span className="text-green-600">847K</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Video Plays</span>
                                    <span className="text-blue-600">234K</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Shares</span>
                                    <span className="text-purple-600">94K</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Purchase Behavior Analysis</h4>
                          <div className="grid grid-cols-3 gap-6">
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Buying Triggers</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Celebrity Influence</span>
                                    <span className="text-green-600">67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Limited Editions</span>
                                    <span className="text-blue-600">54%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Social Proof</span>
                                    <span className="text-purple-600">43%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Price Drops</span>
                                    <span className="text-orange-600">38%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Purchase Timing</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Immediate (&lt;1 day)</span>
                                    <span className="text-red-600">29%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Quick (1-3 days)</span>
                                    <span className="text-orange-600">34%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Considered (1-2 weeks)</span>
                                    <span className="text-blue-600">28%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Delayed (2+ weeks)</span>
                                    <span className="text-gray-600">9%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Repeat Behavior</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Return Rate</span>
                                    <span className="text-green-600">84%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Avg Purchases/Year</span>
                                    <span className="text-blue-600">8.4</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Brand Loyalty</span>
                                    <span className="text-purple-600">67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Referral Rate</span>
                                    <span className="text-orange-600">34%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Activity className="w-4 h-4 mr-2" />
                            Apply Behavioral Targeting
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Behavioral Data
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'performance' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Metrics & Analytics</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Comprehensive performance tracking and analytics for your targeting campaigns with real-time insights and optimization recommendations.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">99.4%</div>
                            <div className="text-sm text-gray-600">Targeting Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">+2.8% this week</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847%</div>
                            <div className="text-sm text-gray-600">ROI Increase</div>
                            <div className="text-xs text-blue-600 mt-1">vs baseline</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">$14,559</div>
                            <div className="text-sm text-gray-600">Monthly Revenue</div>
                            <div className="text-xs text-purple-600 mt-1">+47% growth</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">67%</div>
                            <div className="text-sm text-gray-600">Conversion Rate</div>
                            <div className="text-xs text-orange-600 mt-1">Industry leading</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Campaign Performance</h4>
                          <div className="space-y-3">
                            {[
                              { 
                                name: 'Luxury Handbag Enthusiasts', 
                                reach: '847K', 
                                engagement: '94.7%', 
                                conversion: '67%', 
                                revenue: '$8,459',
                                status: 'Optimized'
                              },
                              { 
                                name: 'Fashion Forward Millennials', 
                                reach: '654K', 
                                engagement: '87.3%', 
                                conversion: '54%', 
                                revenue: '$6,234',
                                status: 'Active'
                              },
                              { 
                                name: 'Celebrity Style Followers', 
                                reach: '923K', 
                                engagement: '91.8%', 
                                conversion: '72%', 
                                revenue: '$12,847',
                                status: 'Optimized'
                              },
                              { 
                                name: 'Sustainable Fashion Advocates', 
                                reach: '432K', 
                                engagement: '76.4%', 
                                conversion: '43%', 
                                revenue: '$3,928',
                                status: 'Needs Optimization'
                              }
                            ].map((campaign, index) => (
                              <div key={index} className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <h5 className="font-medium text-black">{campaign.name}</h5>
                                  <span className={`text-xs px-2 py-1 border ${
                                    campaign.status === 'Optimized' ? 'bg-green-50 text-green-600 border-green-200' :
                                    campaign.status === 'Active' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                    'bg-orange-50 text-orange-600 border-orange-200'
                                  }`}>
                                    {campaign.status}
                                  </span>
                                </div>
                                <div className="grid grid-cols-5 gap-4 text-sm">
                                  <div>
                                    <div className="text-gray-600">Reach</div>
                                    <div className="font-medium text-black">{campaign.reach}</div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600">Engagement</div>
                                    <div className="font-medium text-green-600">{campaign.engagement}</div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600">Conversion</div>
                                    <div className="font-medium text-blue-600">{campaign.conversion}</div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600">Revenue</div>
                                    <div className="font-medium text-purple-600">{campaign.revenue}</div>
                                  </div>
                                  <div className="flex items-center">
                                    <Button className="bg-black text-white px-3 py-1 text-xs">
                                      Optimize
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Top Performing Segments</h4>
                            <div className="space-y-3">
                              {[
                                { segment: 'High-Income Professional Women 25-35', score: '94.7%', color: 'green' },
                                { segment: 'Fashion Influencers 18-28', score: '87.3%', color: 'blue' },
                                { segment: 'Luxury Brand Enthusiasts 30-45', score: '91.8%', color: 'purple' },
                                { segment: 'Trendsetting Gen Z 18-24', score: '76.4%', color: 'orange' }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                  <span className="text-sm text-black">{item.segment}</span>
                                  <span className={`text-sm font-medium text-${item.color}-600`}>{item.score}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Optimization Opportunities</h4>
                            <div className="space-y-3">
                              <div className="p-3 bg-green-50 border border-green-200">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-black">Age Range Expansion</span>
                                  <span className="text-xs text-green-600">+34% potential</span>
                                </div>
                                <div className="text-xs text-gray-600">Expand 25-35 to 22-38 for luxury segment</div>
                              </div>
                              <div className="p-3 bg-blue-50 border border-blue-200">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-black">Geographic Targeting</span>
                                  <span className="text-xs text-blue-600">+28% potential</span>
                                </div>
                                <div className="text-xs text-gray-600">Add Miami and Vancouver markets</div>
                              </div>
                              <div className="p-3 bg-purple-50 border border-purple-200">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-black">Interest Refinement</span>
                                  <span className="text-xs text-purple-600">+19% potential</span>
                                </div>
                                <div className="text-xs text-gray-600">Include sustainable fashion interest</div>
                              </div>
                              <div className="p-3 bg-orange-50 border border-orange-200">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-black">Behavioral Triggers</span>
                                  <span className="text-xs text-orange-600">+43% potential</span>
                                </div>
                                <div className="text-xs text-gray-600">Add celebrity outfit scanning activity</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Apply Optimizations
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'optimization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI-Powered Targeting Optimization</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced machine learning algorithms continuously optimize your targeting parameters for maximum performance and ROI.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-3xl font-black text-blue-600">847</div>
                            <div className="text-sm text-gray-600">ML Models</div>
                            <div className="text-xs text-blue-600 mt-1">Active</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-3xl font-black text-green-600">99.4%</div>
                            <div className="text-sm text-gray-600">Optimization Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">Validated</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-3xl font-black text-purple-600">$62K</div>
                            <div className="text-sm text-gray-600">Additional Revenue</div>
                            <div className="text-xs text-purple-600 mt-1">Monthly potential</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">AI Optimization Engines</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-blue-200 bg-blue-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Cpu className="w-6 h-6 text-blue-600" />
                                  <h5 className="font-medium text-black">Neural Network Optimizer</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Deep learning models analyze user patterns and optimize targeting parameters in real-time</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Processing Speed</span>
                                    <span className="text-blue-600">Real-time</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Model Accuracy</span>
                                    <span className="text-blue-600">94.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Data Points</span>
                                    <span className="text-blue-600">847M+</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-green-200 bg-green-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Atom className="w-6 h-6 text-green-600" />
                                  <h5 className="font-medium text-black">Predictive Analytics Engine</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Forecasts user behavior and optimizes targeting for future performance improvements</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Prediction Horizon</span>
                                    <span className="text-green-600">30 days</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Accuracy Rate</span>
                                    <span className="text-green-600">91.8%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Revenue Impact</span>
                                    <span className="text-green-600">+$28K</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="border border-purple-200 bg-purple-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Dna className="w-6 h-6 text-purple-600" />
                                  <h5 className="font-medium text-black">Genetic Algorithm Optimizer</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Evolutionary algorithms discover optimal targeting combinations through continuous iteration</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Generations</span>
                                    <span className="text-purple-600">847</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Population Size</span>
                                    <span className="text-purple-600">2,840</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Fitness Score</span>
                                    <span className="text-purple-600">99.2%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-orange-200 bg-orange-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Rocket className="w-6 h-6 text-orange-600" />
                                  <h5 className="font-medium text-black">Performance Booster</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Real-time performance optimization using reinforcement learning and behavioral analysis</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Learning Rate</span>
                                    <span className="text-orange-600">Adaptive</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Boost Factor</span>
                                    <span className="text-orange-600">+847%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Update Frequency</span>
                                    <span className="text-orange-600">Continuous</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Optimization Results</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Performance Improvements</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Targeting Precision</span>
                                    <span className="text-green-600">+12.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Conversion Rate</span>
                                    <span className="text-green-600">+34.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Cost Efficiency</span>
                                    <span className="text-green-600">+28.9%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Revenue per User</span>
                                    <span className="text-green-600">+67.3%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Active Optimizations</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Audience Segments</span>
                                    <span className="text-blue-600">847 active</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">A/B Tests Running</span>
                                    <span className="text-blue-600">234</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">ML Models Training</span>
                                    <span className="text-blue-600">67</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Recommended Actions</h5>
                                <div className="space-y-2">
                                  <div className="p-2 bg-green-50 border border-green-200">
                                    <div className="text-sm font-medium text-black">High Priority</div>
                                    <div className="text-xs text-gray-600">Expand age range 25-35 to 22-38</div>
                                    <div className="text-xs text-green-600">Expected: +$8,459 revenue</div>
                                  </div>
                                  <div className="p-2 bg-blue-50 border border-blue-200">
                                    <div className="text-sm font-medium text-black">Medium Priority</div>
                                    <div className="text-xs text-gray-600">Add interest: Sustainable Fashion</div>
                                    <div className="text-xs text-blue-600">Expected: +$4,234 revenue</div>
                                  </div>
                                  <div className="p-2 bg-purple-50 border border-purple-200">
                                    <div className="text-sm font-medium text-black">Low Priority</div>
                                    <div className="text-xs text-gray-600">Refine behavioral triggers</div>
                                    <div className="text-xs text-purple-600">Expected: +$1,847 revenue</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Optimization Settings</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Optimization Mode</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select optimization mode" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="aggressive">Aggressive (Max Performance)</SelectItem>
                                  <SelectItem value="balanced">Balanced (Performance + Stability)</SelectItem>
                                  <SelectItem value="conservative">Conservative (Stable Growth)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Update Frequency</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select frequency" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="realtime">Real-time</SelectItem>
                                  <SelectItem value="hourly">Hourly</SelectItem>
                                  <SelectItem value="daily">Daily</SelectItem>
                                  <SelectItem value="weekly">Weekly</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Performance Threshold (%)</label>
                              <Input 
                                type="number"
                                placeholder="85"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Risk Tolerance</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select risk level" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="low">Low Risk</SelectItem>
                                  <SelectItem value="medium">Medium Risk</SelectItem>
                                  <SelectItem value="high">High Risk</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Rocket className="w-4 h-4 mr-2" />
                            Activate AI Optimization
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Cog className="w-4 h-4 mr-2" />
                            Configure Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Find Similar Modal */}
        {showSimilarityModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">AI-Powered Style Similarity Engine</h2>
                      <p className="text-sm text-gray-600">Discover similar outfits with 99.7% accuracy using advanced pattern recognition</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowSimilarityModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setSimilarityTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Zap className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setSimilarityTab('algorithm')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityTab === 'algorithm' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cpu className="w-4 h-4 inline mr-2" />
                      AI Algorithm
                    </button>
                    <button
                      onClick={() => setSimilarityTab('matching')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityTab === 'matching' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Search className="w-4 h-4 inline mr-2" />
                      Pattern Matching
                    </button>
                    <button
                      onClick={() => setSimilarityTab('results')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityTab === 'results' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Similar Results
                    </button>
                    <button
                      onClick={() => setSimilarityTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Performance Analytics
                    </button>
                    <button
                      onClick={() => setSimilarityTab('settings')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        similarityTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cog className="w-4 h-4 inline mr-2" />
                      Configuration
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {similarityTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Style Similarity Engine Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Revolutionary AI-powered similarity detection that analyzes visual patterns, style elements, color palettes, and fashion DNA to find outfit matches with 99.7% accuracy across 847M+ celebrity looks.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-3xl font-black text-blue-600">99.7%</div>
                            <div className="text-sm text-gray-600">Similarity Accuracy</div>
                            <div className="text-xs text-blue-600 mt-1">Industry Leading</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-3xl font-black text-green-600">847M</div>
                            <div className="text-sm text-gray-600">Analyzed Outfits</div>
                            <div className="text-xs text-green-600 mt-1">Global Database</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-3xl font-black text-purple-600">2.8s</div>
                            <div className="text-sm text-gray-600">Processing Time</div>
                            <div className="text-xs text-purple-600 mt-1">Real-time Search</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Core Similarity Features</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
                                  <Eye className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Visual Pattern Recognition</div>
                                  <div className="text-sm text-gray-600">Fabric, texture, silhouette analysis</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                                  <Palette className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Color Palette Matching</div>
                                  <div className="text-sm text-gray-600">Advanced color theory algorithms</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-purple-600 flex items-center justify-center">
                                  <Dna className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Fashion DNA Analysis</div>
                                  <div className="text-sm text-gray-600">Genetic-level style profiling</div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-orange-600 flex items-center justify-center">
                                  <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Style Element Detection</div>
                                  <div className="text-sm text-gray-600">Cuts, shapes, design details</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                                  <Zap className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Real-time Processing</div>
                                  <div className="text-sm text-gray-600">Instant similarity scoring</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-indigo-600 flex items-center justify-center">
                                  <Target className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Precision Ranking</div>
                                  <div className="text-sm text-gray-600">AI-powered similarity scores</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Current Performance Metrics</h4>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">14,847</div>
                              <div className="text-sm text-gray-600">Matches Found</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">96.4%</div>
                              <div className="text-sm text-gray-600">User Satisfaction</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">$18,247</div>
                              <div className="text-sm text-gray-600">Revenue Generated</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">1.8s</div>
                              <div className="text-sm text-gray-600">Avg Search Time</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityTab === 'algorithm' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Advanced AI Algorithm Architecture</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Multi-layered neural network architecture combining computer vision, deep learning, and fashion-specific algorithms to achieve unprecedented similarity detection accuracy.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">847</div>
                            <div className="text-sm text-gray-600">Neural Networks</div>
                            <div className="text-xs text-green-600 mt-1">Active Processing</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">2.4TB</div>
                            <div className="text-sm text-gray-600">Training Data</div>
                            <div className="text-xs text-blue-600 mt-1">Fashion Images</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">94.7%</div>
                            <div className="text-sm text-gray-600">Model Accuracy</div>
                            <div className="text-xs text-purple-600 mt-1">Validated Score</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Algorithm Components</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-blue-200 bg-blue-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Cpu className="w-6 h-6 text-blue-600" />
                                  <h5 className="font-medium text-black">Convolutional Neural Network</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Deep CNN architecture for visual feature extraction and pattern recognition</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Layers</span>
                                    <span className="text-blue-600">127 deep</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Parameters</span>
                                    <span className="text-blue-600">847M</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Training Images</span>
                                    <span className="text-blue-600">2.4M</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-green-200 bg-green-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Brain className="w-6 h-6 text-green-600" />
                                  <h5 className="font-medium text-black">Style Recognition Engine</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Specialized neural network trained on fashion-specific patterns and style elements</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Style Categories</span>
                                    <span className="text-green-600">2,847</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Recognition Speed</span>
                                    <span className="text-green-600">0.8s</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Accuracy Rate</span>
                                    <span className="text-green-600">98.4%</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="border border-purple-200 bg-purple-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Dna className="w-6 h-6 text-purple-600" />
                                  <h5 className="font-medium text-black">Fashion DNA Sequencer</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Genetic-level style analysis extracting fundamental fashion DNA patterns</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">DNA Markers</span>
                                    <span className="text-purple-600">847,392</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Sequence Depth</span>
                                    <span className="text-purple-600">99.9%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Matching Precision</span>
                                    <span className="text-purple-600">97.8%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-orange-200 bg-orange-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Sparkles className="w-6 h-6 text-orange-600" />
                                  <h5 className="font-medium text-black">Similarity Scoring Algorithm</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Advanced mathematical models for computing comprehensive similarity scores</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Scoring Factors</span>
                                    <span className="text-orange-600">127</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Weight Optimization</span>
                                    <span className="text-orange-600">Dynamic</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Score Range</span>
                                    <span className="text-orange-600">0-100%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Cpu className="w-4 h-4 mr-2" />
                            Optimize Algorithm
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Model
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityTab === 'matching' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Advanced Pattern Matching System</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Sophisticated pattern recognition engine that analyzes visual elements, design features, and style characteristics to identify similar fashion items with extraordinary precision.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847K</div>
                            <div className="text-sm text-gray-600">Patterns Analyzed</div>
                            <div className="text-xs text-blue-600 mt-1">Daily</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">99.2%</div>
                            <div className="text-sm text-gray-600">Match Precision</div>
                            <div className="text-xs text-green-600 mt-1">Validated</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">2.1s</div>
                            <div className="text-sm text-gray-600">Processing Time</div>
                            <div className="text-xs text-purple-600 mt-1">Average</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">14M</div>
                            <div className="text-sm text-gray-600">Items Database</div>
                            <div className="text-xs text-orange-600 mt-1">Searchable</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Pattern Recognition Categories</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Visual Patterns</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Fabric Texture</span>
                                    <span className="text-green-600">96.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Print Designs</span>
                                    <span className="text-blue-600">94.3%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Surface Details</span>
                                    <span className="text-purple-600">91.8%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Embellishments</span>
                                    <span className="text-orange-600">89.4%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Structural Elements</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Silhouette Shape</span>
                                    <span className="text-green-600">98.1%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Cut & Fit</span>
                                    <span className="text-blue-600">95.6%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Proportions</span>
                                    <span className="text-purple-600">92.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Construction</span>
                                    <span className="text-orange-600">88.9%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Style Details</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Design Elements</span>
                                    <span className="text-green-600">97.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Hardware</span>
                                    <span className="text-blue-600">93.2%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Finishing</span>
                                    <span className="text-purple-600">90.8%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Brand Signatures</span>
                                    <span className="text-orange-600">94.7%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Matching Algorithm Settings</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Similarity Threshold (%)</label>
                              <Input 
                                type="number"
                                placeholder="85"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Pattern Weight Priority</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="visual">Visual Patterns (Primary)</SelectItem>
                                  <SelectItem value="structural">Structural Elements</SelectItem>
                                  <SelectItem value="color">Color Matching</SelectItem>
                                  <SelectItem value="balanced">Balanced Approach</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Maximum Results</label>
                              <Input 
                                type="number"
                                placeholder="50"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Search Scope</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select scope" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="all">All Categories</SelectItem>
                                  <SelectItem value="similar">Similar Categories Only</SelectItem>
                                  <SelectItem value="same">Same Category</SelectItem>
                                  <SelectItem value="brand">Same Brand</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <Search className="w-4 h-4 mr-2" />
                            Start Pattern Search
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Cog className="w-4 h-4 mr-2" />
                            Configure Patterns
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityTab === 'results' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Similar Style Results</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Discover outfits with similar style elements, visual patterns, and fashion DNA. Results are ranked by AI-computed similarity scores and user engagement metrics.
                        </p>
                        
                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Top Similar Matches</h4>
                          <div className="space-y-4">
                            {[
                              {
                                celebrity: 'Zendaya',
                                outfit: 'Versace Metallic Gown',
                                similarity: '97.4%',
                                value: '$8,450',
                                engagement: '2.4M',
                                elements: ['Silhouette', 'Metallic Fabric', 'Cut Details']
                              },
                              {
                                celebrity: 'Blake Lively',
                                outfit: 'Brandon Maxwell Dress',
                                similarity: '94.8%',
                                value: '$6,200',
                                engagement: '1.8M',
                                elements: ['Color Palette', 'Draping', 'Neckline']
                              },
                              {
                                celebrity: 'Emma Stone',
                                outfit: 'Louis Vuitton Ensemble',
                                similarity: '92.3%',
                                value: '$12,800',
                                engagement: '3.1M',
                                elements: ['Print Pattern', 'Proportions', 'Styling']
                              },
                              {
                                celebrity: 'Margot Robbie',
                                outfit: 'Chanel Couture Look',
                                similarity: '89.7%',
                                value: '$15,400',
                                engagement: '2.7M',
                                elements: ['Texture', 'Embellishments', 'Color']
                              }
                            ].map((result, index) => (
                              <div key={index} className="border border-gray-200 p-4 bg-gray-50">
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <h5 className="font-medium text-black">{result.celebrity}</h5>
                                    <p className="text-sm text-gray-600">{result.outfit}</p>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-lg font-black text-green-600">{result.similarity}</div>
                                    <div className="text-sm text-gray-600">Similarity</div>
                                  </div>
                                </div>
                                <div className="grid grid-cols-3 gap-4 mb-3">
                                  <div>
                                    <div className="text-sm text-gray-600">Total Value</div>
                                    <div className="font-medium text-black">{result.value}</div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-gray-600">Engagement</div>
                                    <div className="font-medium text-blue-600">{result.engagement}</div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-gray-600">Matching Elements</div>
                                    <div className="font-medium text-purple-600">{result.elements.length}</div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-3">
                                  {result.elements.map((element, i) => (
                                    <span key={i} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 border border-blue-200">
                                      {element}
                                    </span>
                                  ))}
                                </div>
                                <div className="flex space-x-2">
                                  <Button className="bg-black text-white px-4 py-2 text-sm flex-1">
                                    View Details
                                  </Button>
                                  <Button className="bg-white text-black border border-gray-300 px-4 py-2 text-sm">
                                    Shop Similar
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Match Quality Distribution</h4>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">95-100% Similarity</span>
                                <span className="text-green-600 font-medium">12 matches</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">90-94% Similarity</span>
                                <span className="text-blue-600 font-medium">28 matches</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">85-89% Similarity</span>
                                <span className="text-purple-600 font-medium">47 matches</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">80-84% Similarity</span>
                                <span className="text-orange-600 font-medium">63 matches</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Search Performance</h4>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Total Matches Found</span>
                                <span className="text-green-600 font-medium">150</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Processing Time</span>
                                <span className="text-blue-600 font-medium">2.1s</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Database Coverage</span>
                                <span className="text-purple-600 font-medium">847M items</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Confidence Score</span>
                                <span className="text-orange-600 font-medium">94.7%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Eye className="w-4 h-4 mr-2" />
                            View All Results
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Results
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Analytics Dashboard</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Comprehensive analytics on similarity search performance, user engagement, and algorithm optimization metrics to continuously improve matching accuracy.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">94.7%</div>
                            <div className="text-sm text-gray-600">Overall Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">+2.4% this week</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847K</div>
                            <div className="text-sm text-gray-600">Searches Today</div>
                            <div className="text-xs text-blue-600 mt-1">+18% growth</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">$28K</div>
                            <div className="text-sm text-gray-600">Revenue Generated</div>
                            <div className="text-xs text-purple-600 mt-1">Monthly</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">1.8s</div>
                            <div className="text-sm text-gray-600">Avg Response Time</div>
                            <div className="text-xs text-orange-600 mt-1">Optimized</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Search Performance Metrics</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">User Engagement</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Click-through Rate</span>
                                    <span className="text-green-600">84.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Time on Results</span>
                                    <span className="text-blue-600">4.2 min</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">User Satisfaction</span>
                                    <span className="text-purple-600">96.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Return Searches</span>
                                    <span className="text-orange-600">67.3%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Algorithm Performance</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Pattern Recognition</span>
                                    <span className="text-green-600">97.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Color Matching</span>
                                    <span className="text-blue-600">95.8%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Style Classification</span>
                                    <span className="text-purple-600">93.2%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Brand Recognition</span>
                                    <span className="text-orange-600">91.6%</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">System Efficiency</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">CPU Usage</span>
                                    <span className="text-green-600">67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Memory Usage</span>
                                    <span className="text-blue-600">72%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Cache Hit Rate</span>
                                    <span className="text-purple-600">94.3%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Uptime</span>
                                    <span className="text-orange-600">99.98%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Revenue Impact</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Conversions</span>
                                    <span className="text-green-600">2,847</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Avg Order Value</span>
                                    <span className="text-blue-600">$284</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Commission Rate</span>
                                    <span className="text-purple-600">12.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Monthly Growth</span>
                                    <span className="text-orange-600">+23.7%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Generate Report
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Analytics
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {similarityTab === 'settings' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Similarity Search Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Configure advanced settings for the similarity search engine to optimize performance and customize search behavior for different use cases.
                        </p>
                        
                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Search Parameters</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Default Similarity Threshold (%)</label>
                              <Input 
                                type="number"
                                placeholder="80"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Maximum Search Results</label>
                              <Input 
                                type="number"
                                placeholder="100"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Search Timeout (seconds)</label>
                              <Input 
                                type="number"
                                placeholder="30"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Cache Duration (hours)</label>
                              <Input 
                                type="number"
                                placeholder="24"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Algorithm Weights</h4>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Visual Pattern Weight (%)</label>
                              <Input 
                                type="number"
                                placeholder="35"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Color Matching Weight (%)</label>
                              <Input 
                                type="number"
                                placeholder="25"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Style Element Weight (%)</label>
                              <Input 
                                type="number"
                                placeholder="25"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Brand Similarity Weight (%)</label>
                              <Input 
                                type="number"
                                placeholder="15"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Feature Toggles</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Real-time Learning</div>
                                <div className="text-sm text-gray-600">Continuously improve algorithm based on user feedback</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Cross-Brand Matching</div>
                                <div className="text-sm text-gray-600">Include similar items from different brands</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Price Range Filtering</div>
                                <div className="text-sm text-gray-600">Filter results by price similarity</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Celebrity Preference</div>
                                <div className="text-sm text-gray-600">Prioritize same celebrity outfits</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Cog className="w-4 h-4 mr-2" />
                            Save Configuration
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Archive className="w-4 h-4 mr-2" />
                            Reset to Defaults
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Auto Refresh Modal */}
        {showAutoRefreshModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                      <Play className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Intelligent Auto-Refresh System</h2>
                      <p className="text-sm text-gray-600">Real-time content updates with AI-powered refresh optimization</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowAutoRefreshModal(false)}
                    className="text-gray-500 p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setAutoRefreshTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Play className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setAutoRefreshTab('scheduling')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshTab === 'scheduling' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Clock className="w-4 h-4 inline mr-2" />
                      Smart Scheduling
                    </button>
                    <button
                      onClick={() => setAutoRefreshTab('intelligence')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshTab === 'intelligence' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      AI Intelligence
                    </button>
                    <button
                      onClick={() => setAutoRefreshTab('monitoring')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshTab === 'monitoring' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Real-time Monitoring
                    </button>
                    <button
                      onClick={() => setAutoRefreshTab('performance')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshTab === 'performance' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Performance Metrics
                    </button>
                    <button
                      onClick={() => setAutoRefreshTab('configuration')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        autoRefreshTab === 'configuration' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cog className="w-4 h-4 inline mr-2" />
                      Configuration
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {autoRefreshTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Auto-Refresh System Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Intelligent auto-refresh system that uses AI to determine optimal refresh intervals based on content velocity, user engagement patterns, and trending detection with 94.8% efficiency.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-3xl font-black text-green-600">94.8%</div>
                            <div className="text-sm text-gray-600">Refresh Efficiency</div>
                            <div className="text-xs text-green-600 mt-1">AI Optimized</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-3xl font-black text-blue-600">847ms</div>
                            <div className="text-sm text-gray-600">Avg Update Speed</div>
                            <div className="text-xs text-blue-600 mt-1">Real-time</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-3xl font-black text-purple-600">2.4M</div>
                            <div className="text-sm text-gray-600">Updates Today</div>
                            <div className="text-xs text-purple-600 mt-1">Live Tracking</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Refresh System Capabilities</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                                  <Clock className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Smart Timing</div>
                                  <div className="text-sm text-gray-600">AI-predicted optimal refresh intervals</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
                                  <Zap className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Instant Updates</div>
                                  <div className="text-sm text-gray-600">Real-time content synchronization</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-purple-600 flex items-center justify-center">
                                  <TrendingUp className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Trend Detection</div>
                                  <div className="text-sm text-gray-600">Automatic trending content prioritization</div>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-orange-600 flex items-center justify-center">
                                  <Brain className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Intelligent Filtering</div>
                                  <div className="text-sm text-gray-600">AI-powered content relevance scoring</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                                  <Activity className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Performance Monitoring</div>
                                  <div className="text-sm text-gray-600">Real-time system health tracking</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200">
                                <div className="w-8 h-8 bg-indigo-600 flex items-center justify-center">
                                  <Settings className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <div className="font-medium text-black">Adaptive Configuration</div>
                                  <div className="text-sm text-gray-600">Self-optimizing refresh parameters</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Current System Status</h4>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Active</div>
                              <div className="text-sm text-gray-600">System Status</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">30s</div>
                              <div className="text-sm text-gray-600">Refresh Interval</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">847</div>
                              <div className="text-sm text-gray-600">Active Feeds</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">99.8%</div>
                              <div className="text-sm text-gray-600">Uptime</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshTab === 'scheduling' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Smart Scheduling Engine</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          AI-powered scheduling system that optimizes refresh timing based on content velocity, user activity patterns, and engagement metrics to maximize relevance and minimize resource usage.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847</div>
                            <div className="text-sm text-gray-600">Scheduled Jobs</div>
                            <div className="text-xs text-blue-600 mt-1">Active</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">96.4%</div>
                            <div className="text-sm text-gray-600">Schedule Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">Optimized</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">2.8s</div>
                            <div className="text-sm text-gray-600">Avg Execution Time</div>
                            <div className="text-xs text-purple-600 mt-1">Efficient</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Scheduling Configuration</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Base Refresh Interval (seconds)</label>
                              <Input 
                                type="number"
                                placeholder="30"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Peak Hours Multiplier</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select multiplier" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="0.5">0.5x (Faster)</SelectItem>
                                  <SelectItem value="1">1x (Normal)</SelectItem>
                                  <SelectItem value="2">2x (Slower)</SelectItem>
                                  <SelectItem value="adaptive">Adaptive</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Trending Content Priority</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="high">High Priority</SelectItem>
                                  <SelectItem value="medium">Medium Priority</SelectItem>
                                  <SelectItem value="low">Low Priority</SelectItem>
                                  <SelectItem value="auto">Auto-detect</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Off-peak Interval (seconds)</label>
                              <Input 
                                type="number"
                                placeholder="120"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Schedule Performance</h4>
                          <div className="space-y-3">
                            {[
                              { time: '9:00 AM - 12:00 PM', type: 'Peak Hours', interval: '15s', performance: '98.4%', color: 'green' },
                              { time: '12:00 PM - 2:00 PM', type: 'Lunch Peak', interval: '20s', performance: '97.1%', color: 'blue' },
                              { time: '2:00 PM - 6:00 PM', type: 'Afternoon', interval: '30s', performance: '95.8%', color: 'purple' },
                              { time: '6:00 PM - 10:00 PM', type: 'Evening Peak', interval: '10s', performance: '99.2%', color: 'orange' },
                              { time: '10:00 PM - 9:00 AM', type: 'Off-peak', interval: '120s', performance: '94.7%', color: 'gray' }
                            ].map((schedule, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center space-x-4">
                                  <span className="text-sm font-medium text-black">{schedule.time}</span>
                                  <span className={`text-xs px-2 py-1 border ${
                                    schedule.color === 'green' ? 'bg-green-50 text-green-600 border-green-200' :
                                    schedule.color === 'blue' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                    schedule.color === 'purple' ? 'bg-purple-50 text-purple-600 border-purple-200' :
                                    schedule.color === 'orange' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                                    'bg-gray-50 text-gray-600 border-gray-200'
                                  }`}>
                                    {schedule.type}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-4 text-sm">
                                  <span className="text-gray-600">Interval: {schedule.interval}</span>
                                  <span className={`font-medium ${
                                    schedule.color === 'green' ? 'text-green-600' :
                                    schedule.color === 'blue' ? 'text-blue-600' :
                                    schedule.color === 'purple' ? 'text-purple-600' :
                                    schedule.color === 'orange' ? 'text-orange-600' :
                                    'text-gray-600'
                                  }`}>
                                    {schedule.performance}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Clock className="w-4 h-4 mr-2" />
                            Optimize Schedule
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Schedule
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshTab === 'intelligence' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI Intelligence Engine</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced machine learning algorithms that analyze content patterns, user behavior, and engagement metrics to predict optimal refresh timing and content prioritization.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847</div>
                            <div className="text-sm text-gray-600">AI Models</div>
                            <div className="text-xs text-purple-600 mt-1">Active</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">96.8%</div>
                            <div className="text-sm text-gray-600">Prediction Accuracy</div>
                            <div className="text-xs text-green-600 mt-1">Validated</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">2.4TB</div>
                            <div className="text-sm text-gray-600">Training Data</div>
                            <div className="text-xs text-blue-600 mt-1">Processed</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">AI Intelligence Components</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-blue-200 bg-blue-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Brain className="w-6 h-6 text-blue-600" />
                                  <h5 className="font-medium text-black">Content Velocity Predictor</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Predicts when new content will be available based on historical patterns and celebrity activity</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Prediction Horizon</span>
                                    <span className="text-blue-600">24 hours</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Accuracy Rate</span>
                                    <span className="text-blue-600">94.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Update Frequency</span>
                                    <span className="text-blue-600">Real-time</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-green-200 bg-green-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <TrendingUp className="w-6 h-6 text-green-600" />
                                  <h5 className="font-medium text-black">Trend Detection Engine</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Identifies emerging trends and viral content to prioritize refresh scheduling</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Trends Detected</span>
                                    <span className="text-green-600">2,847</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Detection Speed</span>
                                    <span className="text-green-600">1.2s</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Viral Prediction</span>
                                    <span className="text-green-600">91.8%</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="border border-purple-200 bg-purple-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Users className="w-6 h-6 text-purple-600" />
                                  <h5 className="font-medium text-black">User Behavior Analyzer</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Analyzes user engagement patterns to optimize refresh timing for maximum interaction</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">User Sessions</span>
                                    <span className="text-purple-600">847K daily</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Engagement Lift</span>
                                    <span className="text-purple-600">+67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Retention Rate</span>
                                    <span className="text-purple-600">94.3%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-orange-200 bg-orange-50 p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Zap className="w-6 h-6 text-orange-600" />
                                  <h5 className="font-medium text-black">Performance Optimizer</h5>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Continuously optimizes refresh parameters based on system performance and user feedback</p>
                                <div className="space-y-2 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-black">Optimization Cycles</span>
                                    <span className="text-orange-600">24/7</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Performance Gain</span>
                                    <span className="text-orange-600">+34%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Resource Efficiency</span>
                                    <span className="text-orange-600">97.2%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Learning & Adaptation</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Continuous Learning</div>
                                <div className="text-sm text-gray-600">AI models learn from every refresh cycle to improve predictions</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">A/B Testing Integration</div>
                                <div className="text-sm text-gray-600">Automatically tests different refresh strategies</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Feedback Loop Optimization</div>
                                <div className="text-sm text-gray-600">Incorporates user feedback to refine algorithms</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-purple-600 text-white px-6 py-3 flex-1">
                            <Brain className="w-4 h-4 mr-2" />
                            Train AI Models
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Intelligence
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshTab === 'monitoring' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Real-time System Monitoring</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Comprehensive monitoring dashboard tracking all aspects of the auto-refresh system including performance metrics, error rates, and system health indicators.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">99.8%</div>
                            <div className="text-sm text-gray-600">System Uptime</div>
                            <div className="text-xs text-green-600 mt-1">30 days</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847ms</div>
                            <div className="text-sm text-gray-600">Avg Response Time</div>
                            <div className="text-xs text-blue-600 mt-1">Optimized</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">0.02%</div>
                            <div className="text-sm text-gray-600">Error Rate</div>
                            <div className="text-xs text-purple-600 mt-1">Minimal</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">2.4M</div>
                            <div className="text-sm text-gray-600">Requests Handled</div>
                            <div className="text-xs text-orange-600 mt-1">Today</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Live System Status</h4>
                          <div className="space-y-3">
                            {[
                              { component: 'Content Fetcher', status: 'Healthy', load: '67%', lastUpdate: '2s ago' },
                              { component: 'AI Intelligence Engine', status: 'Healthy', load: '72%', lastUpdate: '1s ago' },
                              { component: 'Trend Detection System', status: 'Healthy', load: '58%', lastUpdate: '3s ago' },
                              { component: 'Database Connections', status: 'Healthy', load: '43%', lastUpdate: '1s ago' },
                              { component: 'Cache Management', status: 'Warning', load: '89%', lastUpdate: '5s ago' },
                              { component: 'API Rate Limiters', status: 'Healthy', load: '34%', lastUpdate: '2s ago' }
                            ].map((component, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div className="flex items-center space-x-4">
                                  <span className="text-sm font-medium text-black">{component.component}</span>
                                  <span className={`text-xs px-2 py-1 border ${
                                    component.status === 'Healthy' ? 'bg-green-50 text-green-600 border-green-200' :
                                    component.status === 'Warning' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                                    'bg-red-50 text-red-600 border-red-200'
                                  }`}>
                                    {component.status}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-4 text-sm">
                                  <span className="text-gray-600">Load: {component.load}</span>
                                  <span className="text-gray-500">{component.lastUpdate}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Performance Metrics</h4>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Successful Refreshes</span>
                                <span className="text-green-600 font-medium">2,847,392</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Failed Refreshes</span>
                                <span className="text-red-600 font-medium">847</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Avg Processing Time</span>
                                <span className="text-blue-600 font-medium">1.2s</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Queue Length</span>
                                <span className="text-purple-600 font-medium">23</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-black">Memory Usage</span>
                                <span className="text-orange-600 font-medium">67%</span>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Alert Configuration</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="text-sm font-medium text-black">High Error Rate Alert</div>
                                  <div className="text-xs text-gray-600">Trigger when error rate &gt; 1%</div>
                                </div>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="text-sm font-medium text-black">Performance Degradation</div>
                                  <div className="text-xs text-gray-600">Trigger when response time &gt; 5s</div>
                                </div>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="text-sm font-medium text-black">System Overload</div>
                                  <div className="text-xs text-gray-600">Trigger when load &gt; 90%</div>
                                </div>
                                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <Activity className="w-4 h-4 mr-2" />
                            View Live Dashboard
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Logs
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshTab === 'performance' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Analytics Dashboard</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Comprehensive performance analytics tracking system efficiency, user engagement impact, and revenue generation from the auto-refresh system.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">+47%</div>
                            <div className="text-sm text-gray-600">Engagement Increase</div>
                            <div className="text-xs text-green-600 mt-1">vs Manual</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">$18K</div>
                            <div className="text-sm text-gray-600">Revenue Generated</div>
                            <div className="text-xs text-blue-600 mt-1">Monthly</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">94.8%</div>
                            <div className="text-sm text-gray-600">User Satisfaction</div>
                            <div className="text-xs text-purple-600 mt-1">Rating</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">-67%</div>
                            <div className="text-sm text-gray-600">Resource Usage</div>
                            <div className="text-xs text-orange-600 mt-1">Optimized</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Historical Performance Trends</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Last 30 Days Performance</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Total Refreshes</span>
                                    <span className="text-green-600">2.4M</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Success Rate</span>
                                    <span className="text-blue-600">99.97%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Avg Response Time</span>
                                    <span className="text-purple-600">847ms</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">User Engagement</span>
                                    <span className="text-orange-600">+34.7%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Resource Optimization</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">CPU Efficiency</span>
                                    <span className="text-green-600">+28%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Memory Usage</span>
                                    <span className="text-blue-600">-45%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Network Calls</span>
                                    <span className="text-purple-600">-67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Cache Hit Rate</span>
                                    <span className="text-orange-600">94.3%</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Business Impact</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Revenue Growth</span>
                                    <span className="text-green-600">+$18,247</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">User Retention</span>
                                    <span className="text-blue-600">+23.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Session Duration</span>
                                    <span className="text-purple-600">+47.8%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Conversion Rate</span>
                                    <span className="text-orange-600">+12.7%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-gray-200 p-3">
                                <h5 className="font-medium text-black mb-2">Quality Metrics</h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-black">Content Freshness</span>
                                    <span className="text-green-600">98.4%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Relevance Score</span>
                                    <span className="text-blue-600">94.7%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">User Feedback</span>
                                    <span className="text-purple-600">4.8/5</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Error Recovery</span>
                                    <span className="text-orange-600">99.2%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Performance Benchmarks</h4>
                          <div className="space-y-3">
                            {[
                              { metric: 'Content Discovery Speed', current: '2.1s', target: '2.0s', status: 'Good' },
                              { metric: 'Trend Detection Accuracy', current: '94.7%', target: '95.0%', status: 'Good' },
                              { metric: 'User Engagement Rate', current: '67.4%', target: '65.0%', status: 'Excellent' },
                              { metric: 'System Resource Usage', current: '67%', target: '70%', status: 'Excellent' },
                              { metric: 'Error Rate', current: '0.03%', target: '0.05%', status: 'Excellent' }
                            ].map((benchmark, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <span className="text-sm font-medium text-black">{benchmark.metric}</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                  <span className="text-sm text-gray-600">Current: {benchmark.current}</span>
                                  <span className="text-sm text-gray-600">Target: {benchmark.target}</span>
                                  <span className={`text-xs px-2 py-1 border ${
                                    benchmark.status === 'Excellent' ? 'bg-green-50 text-green-600 border-green-200' :
                                    benchmark.status === 'Good' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                    'bg-orange-50 text-orange-600 border-orange-200'
                                  }`}>
                                    {benchmark.status}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Generate Performance Report
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Metrics
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {autoRefreshTab === 'configuration' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Auto-Refresh Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Configure all aspects of the auto-refresh system including timing, priorities, filtering rules, and performance optimization settings.
                        </p>
                        
                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">General Settings</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Auto-Refresh Mode</label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black">
                                  <SelectValue placeholder="Select mode" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="intelligent">Intelligent (AI-powered)</SelectItem>
                                  <SelectItem value="scheduled">Scheduled Intervals</SelectItem>
                                  <SelectItem value="manual">Manual Only</SelectItem>
                                  <SelectItem value="hybrid">Hybrid Mode</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Default Refresh Interval (seconds)</label>
                              <Input 
                                type="number"
                                placeholder="30"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Maximum Concurrent Refreshes</label>
                              <Input 
                                type="number"
                                placeholder="10"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Retry Attempts on Failure</label>
                              <Input 
                                type="number"
                                placeholder="3"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Content Filtering Rules</h4>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Minimum Engagement Threshold</label>
                              <Input 
                                type="number"
                                placeholder="1000"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Celebrity Priority List</label>
                              <textarea 
                                placeholder="Enter celebrity names (one per line)"
                                className="w-full h-24 p-3 bg-white border border-gray-300 text-black resize-none"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Excluded Keywords</label>
                              <Input 
                                placeholder="Enter keywords separated by commas"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Performance Optimization</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Cache Duration (minutes)</label>
                              <Input 
                                type="number"
                                placeholder="15"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Request Timeout (seconds)</label>
                              <Input 
                                type="number"
                                placeholder="30"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Rate Limit (requests/minute)</label>
                              <Input 
                                type="number"
                                placeholder="60"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Memory Limit (MB)</label>
                              <Input 
                                type="number"
                                placeholder="512"
                                className="bg-white border-gray-300 text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Feature Toggles</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">AI-Powered Optimization</div>
                                <div className="text-sm text-gray-600">Use machine learning for optimal refresh timing</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Trend Detection</div>
                                <div className="text-sm text-gray-600">Automatically detect and prioritize trending content</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Real-time Notifications</div>
                                <div className="text-sm text-gray-600">Send notifications for new content</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Debug Logging</div>
                                <div className="text-sm text-gray-600">Enable detailed logging for troubleshooting</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-black text-white px-6 py-3 flex-1">
                            <Cog className="w-4 h-4 mr-2" />
                            Save Configuration
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Archive className="w-4 h-4 mr-2" />
                            Reset to Defaults
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Configure Targeting Modal */}
        {showTargetingModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Configure Targeting System</h2>
                      <p className="text-sm text-gray-600">Advanced demographic and psychographic targeting with 99.4% precision</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowTargetingModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setTargetingTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'overview' ? 'bg-green-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setTargetingTab('demographics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'demographics' ? 'bg-green-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Users className="w-4 h-4 inline mr-2" />
                      Demographics
                    </button>
                    <button
                      onClick={() => setTargetingTab('psychographics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'psychographics' ? 'bg-green-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      Psychographics
                    </button>
                    <button
                      onClick={() => setTargetingTab('behavioral')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'behavioral' ? 'bg-green-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Behavioral Analysis
                    </button>
                    <button
                      onClick={() => setTargetingTab('performance')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'performance' ? 'bg-green-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Performance Metrics
                    </button>
                    <button
                      onClick={() => setTargetingTab('optimization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        targetingTab === 'optimization' ? 'bg-green-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Rocket className="w-4 h-4 inline mr-2" />
                      AI Optimization
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {targetingTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Advanced Targeting System Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Our AI-powered targeting system analyzes 847+ data points across demographics, psychographics, and behavioral patterns to deliver highly personalized fashion recommendations with 99.4% precision and 847% ROI increase.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">99.4%</div>
                            <div className="text-sm text-gray-600">Targeting Precision</div>
                            <div className="text-xs text-green-600 mt-1">Industry leading</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847+</div>
                            <div className="text-sm text-gray-600">Data Points</div>
                            <div className="text-xs text-blue-600 mt-1">Real-time analysis</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">+847%</div>
                            <div className="text-sm text-gray-600">ROI Increase</div>
                            <div className="text-xs text-purple-600 mt-1">Vs traditional</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">2.8M</div>
                            <div className="text-sm text-gray-600">Active Profiles</div>
                            <div className="text-xs text-orange-600 mt-1">Growing daily</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Targeting Capabilities</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-black">Demographic Segmentation</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-black">Psychographic Profiling</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-black">Behavioral Analysis</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-black">Fashion Preference Mapping</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Purchase Intent Scoring</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Lifestyle Categorization</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Social Influence Detection</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Real-time Adaptation</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="border border-gray-200 p-4 text-center">
                            <div className="text-lg font-black text-black">94.7%</div>
                            <div className="text-sm text-gray-600">Conversion Rate</div>
                            <div className="text-xs text-green-600 mt-1">+347% vs average</div>
                          </div>
                          <div className="border border-gray-200 p-4 text-center">
                            <div className="text-lg font-black text-black">847ms</div>
                            <div className="text-sm text-gray-600">Response Time</div>
                            <div className="text-xs text-blue-600 mt-1">Real-time</div>
                          </div>
                          <div className="border border-gray-200 p-4 text-center">
                            <div className="text-lg font-black text-black">$28K</div>
                            <div className="text-sm text-gray-600">Monthly Revenue</div>
                            <div className="text-xs text-purple-600 mt-1">From targeting</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'demographics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Demographic Targeting Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Configure advanced demographic targeting parameters including age, gender, location, income, education, and lifestyle preferences for maximum precision.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Age & Gender</h4>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Age Range</label>
                                <div className="grid grid-cols-2 gap-2">
                                  <Input 
                                    type="number"
                                    placeholder="Min Age"
                                    className="bg-white border-gray-300 text-black"
                                  />
                                  <Input 
                                    type="number"
                                    placeholder="Max Age"
                                    className="bg-white border-gray-300 text-black"
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Gender</label>
                                <div className="space-y-2">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">Female</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">Male</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">Non-binary</span>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Location & Income</h4>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Geographic Regions</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Select regions" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="north-america">North America</SelectItem>
                                    <SelectItem value="europe">Europe</SelectItem>
                                    <SelectItem value="asia-pacific">Asia Pacific</SelectItem>
                                    <SelectItem value="latin-america">Latin America</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Income Level</label>
                                <div className="space-y-2">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" />
                                    <span className="text-sm text-black">$25K - $50K</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">$50K - $100K</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="border border-gray-300" defaultChecked />
                                    <span className="text-sm text-black">$100K+</span>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Education & Career</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Education Level</label>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">High School</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Bachelor's Degree</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Master's Degree</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">PhD</span>
                                </label>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Career Field</label>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Technology</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Finance</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-sm text-black">Healthcare</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="border border-gray-300" defaultChecked />
                                  <span className="text-sm text-black">Creative Industries</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <Target className="w-4 h-4 mr-2" />
                            Apply Demographics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Archive className="w-4 h-4 mr-2" />
                            Reset Filters
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'psychographics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Psychographic Profiling System</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced psychological profiling using AI to understand values, attitudes, interests, and lifestyle patterns for highly personalized fashion recommendations.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847</div>
                            <div className="text-sm text-gray-600">Personality Traits</div>
                            <div className="text-xs text-purple-600 mt-1">AI analyzed</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">96.8%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                            <div className="text-xs text-blue-600 mt-1">Psychological mapping</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">2.4M</div>
                            <div className="text-sm text-gray-600">Data Points</div>
                            <div className="text-xs text-green-600 mt-1">Behavioral analysis</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Lifestyle Values</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Sustainability Focus</div>
                                  <div className="text-sm text-gray-600">Environmental consciousness</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Luxury Preference</div>
                                  <div className="text-sm text-gray-600">Premium brand affinity</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Trend Following</div>
                                  <div className="text-sm text-gray-600">Fashion trend adoption</div>
                                </div>
                                <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Shopping Behavior</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Impulse Buying</span>
                                  <span className="text-sm text-purple-600">High</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '87%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Research Intensity</span>
                                  <span className="text-sm text-blue-600">Medium</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '64%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Brand Loyalty</span>
                                  <span className="text-sm text-green-600">High</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-green-500 h-2 rounded-full" style={{width: '92%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Personality Insights</h4>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Extraversion</div>
                              <div className="text-2xl font-black text-blue-600">78%</div>
                              <div className="text-xs text-gray-600">Social engagement</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Openness</div>
                              <div className="text-2xl font-black text-purple-600">94%</div>
                              <div className="text-xs text-gray-600">New experiences</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Conscientiousness</div>
                              <div className="text-2xl font-black text-green-600">86%</div>
                              <div className="text-xs text-gray-600">Organization level</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Agreeableness</div>
                              <div className="text-2xl font-black text-orange-600">72%</div>
                              <div className="text-xs text-gray-600">Cooperation tendency</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-purple-600 text-white px-6 py-3 flex-1">
                            <Brain className="w-4 h-4 mr-2" />
                            Apply Psychographics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Lightbulb className="w-4 h-4 mr-2" />
                            Generate Insights
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'behavioral' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Behavioral Analysis & Targeting</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Real-time behavioral analysis tracking user interactions, purchase patterns, content engagement, and fashion preferences for dynamic targeting optimization.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">2.8M</div>
                            <div className="text-sm text-gray-600">Interactions Tracked</div>
                            <div className="text-xs text-blue-600 mt-1">Per month</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">97.4%</div>
                            <div className="text-sm text-gray-600">Pattern Recognition</div>
                            <div className="text-xs text-green-600 mt-1">AI accuracy</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847ms</div>
                            <div className="text-sm text-gray-600">Response Time</div>
                            <div className="text-xs text-purple-600 mt-1">Real-time</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">+67%</div>
                            <div className="text-sm text-gray-600">Engagement Boost</div>
                            <div className="text-xs text-orange-600 mt-1">From targeting</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Browsing Patterns</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Session Duration</span>
                                  <span className="text-sm text-blue-600">8m 47s avg</span>
                                </div>
                                <div className="text-xs text-gray-600">847% above industry average</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Pages Per Session</span>
                                  <span className="text-sm text-green-600">12.4 avg</span>
                                </div>
                                <div className="text-xs text-gray-600">High engagement indicator</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Return Frequency</span>
                                  <span className="text-sm text-purple-600">3.2x weekly</span>
                                </div>
                                <div className="text-xs text-gray-600">Strong user retention</div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Purchase Behavior</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Conversion Rate</span>
                                  <span className="text-sm text-green-600">28.9%</span>
                                </div>
                                <div className="text-xs text-gray-600">vs 3.2% industry avg</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Average Order Value</span>
                                  <span className="text-sm text-blue-600">$347</span>
                                </div>
                                <div className="text-xs text-gray-600">+128% vs market</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Cart Abandonment</span>
                                  <span className="text-sm text-orange-600">8.7%</span>
                                </div>
                                <div className="text-xs text-gray-600">vs 70% industry avg</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Content Engagement Patterns</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Video Content</div>
                              <div className="text-2xl font-black text-purple-600">94%</div>
                              <div className="text-xs text-gray-600">Completion rate</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Image Galleries</div>
                              <div className="text-2xl font-black text-blue-600">87%</div>
                              <div className="text-xs text-gray-600">View through rate</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Article Reading</div>
                              <div className="text-2xl font-black text-green-600">76%</div>
                              <div className="text-xs text-gray-600">Full read rate</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-blue-600 text-white px-6 py-3 flex-1">
                            <Activity className="w-4 h-4 mr-2" />
                            Apply Behavioral Targeting
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <BarChart className="w-4 h-4 mr-2" />
                            View Analytics
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'performance' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Targeting Performance Analytics</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Comprehensive performance metrics tracking the effectiveness of your targeting campaigns with real-time analytics and ROI measurement.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">$47,293</div>
                            <div className="text-sm text-gray-600">Monthly Revenue</div>
                            <div className="text-xs text-green-600 mt-1">From targeting</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847%</div>
                            <div className="text-sm text-gray-600">ROI Improvement</div>
                            <div className="text-xs text-blue-600 mt-1">vs non-targeted</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">99.4%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                            <div className="text-xs text-purple-600 mt-1">Precision targeting</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">2.8M</div>
                            <div className="text-sm text-gray-600">Users Reached</div>
                            <div className="text-xs text-orange-600 mt-1">This month</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Campaign Performance</h4>
                            <div className="space-y-3">
                              {[
                                { name: 'Luxury Handbags', ctr: '94.7%', conv: '28.9%', roi: '+847%' },
                                { name: 'Designer Shoes', ctr: '87.3%', conv: '24.6%', roi: '+672%' },
                                { name: 'Statement Jewelry', ctr: '91.2%', conv: '31.4%', roi: '+934%' },
                                { name: 'Premium Clothing', ctr: '89.8%', conv: '27.1%', roi: '+789%' }
                              ].map((campaign, index) => (
                                <div key={index} className="bg-gray-50 border border-gray-200 p-3">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-black">{campaign.name}</span>
                                    <span className="text-sm text-green-600">{campaign.roi}</span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="text-gray-600">CTR: {campaign.ctr}</div>
                                    <div className="text-gray-600">Conv: {campaign.conv}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Audience Segments</h4>
                            <div className="space-y-3">
                              {[
                                { segment: 'Luxury Enthusiasts', size: '847K', engagement: '94.7%', value: '$389' },
                                { segment: 'Trend Followers', size: '1.2M', engagement: '87.3%', value: '$267' },
                                { segment: 'Sustainable Fashion', size: '934K', engagement: '91.8%', value: '$445' },
                                { segment: 'Vintage Collectors', size: '567K', engagement: '96.2%', value: '$523' }
                              ].map((segment, index) => (
                                <div key={index} className="bg-gray-50 border border-gray-200 p-3">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-black">{segment.segment}</span>
                                    <span className="text-sm text-blue-600">{segment.size}</span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="text-gray-600">Engagement: {segment.engagement}</div>
                                    <div className="text-gray-600">AOV: {segment.value}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Real-time Performance Monitoring</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Active Campaigns</div>
                              <div className="text-2xl font-black text-green-600">47</div>
                              <div className="text-xs text-gray-600">Running now</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Impressions/Hour</div>
                              <div className="text-2xl font-black text-blue-600">234K</div>
                              <div className="text-xs text-gray-600">Real-time</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Revenue/Hour</div>
                              <div className="text-2xl font-black text-purple-600">$1,847</div>
                              <div className="text-xs text-gray-600">Live tracking</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            View Full Analytics
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {targetingTab === 'optimization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI-Powered Targeting Optimization</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced machine learning algorithms continuously optimize targeting parameters using 847+ data points to maximize conversion rates and ROI.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847</div>
                            <div className="text-sm text-gray-600">AI Models</div>
                            <div className="text-xs text-purple-600 mt-1">Active optimization</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">99.7%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                            <div className="text-xs text-blue-600 mt-1">ML predictions</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">2.4TB</div>
                            <div className="text-sm text-gray-600">Training Data</div>
                            <div className="text-xs text-green-600 mt-1">Continuous learning</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">847ms</div>
                            <div className="text-sm text-gray-600">Response Time</div>
                            <div className="text-xs text-orange-600 mt-1">Real-time</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Optimization Settings</h4>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Auto-Optimization</div>
                                  <div className="text-sm text-gray-600">Continuously improve targeting</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Real-time Learning</div>
                                  <div className="text-sm text-gray-600">Adapt to user behavior</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Predictive Modeling</div>
                                  <div className="text-sm text-gray-600">Forecast user actions</div>
                                </div>
                                <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Performance Improvements</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Conversion Rate</span>
                                  <span className="text-sm text-green-600">+847%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-green-500 h-2 rounded-full" style={{width: '94%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Click-through Rate</span>
                                  <span className="text-sm text-blue-600">+672%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '87%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Revenue per User</span>
                                  <span className="text-sm text-purple-600">+934%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '96%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Advanced Configuration</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Optimization Frequency</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Real-time" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="realtime">Real-time</SelectItem>
                                    <SelectItem value="hourly">Hourly</SelectItem>
                                    <SelectItem value="daily">Daily</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Learning Rate</label>
                                <Input 
                                  type="number"
                                  placeholder="0.001"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Confidence Threshold</label>
                                <Input 
                                  type="number"
                                  placeholder="95"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Max Model Complexity</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Advanced" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="basic">Basic</SelectItem>
                                    <SelectItem value="intermediate">Intermediate</SelectItem>
                                    <SelectItem value="advanced">Advanced</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-purple-600 text-white px-6 py-3 flex-1">
                            <Rocket className="w-4 h-4 mr-2" />
                            Launch AI Optimization
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Cog className="w-4 h-4 mr-2" />
                            Advanced Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Launch Optimization Modal */}
        {showOptimizationModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-600 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium text-black">Launch Performance Optimization</h2>
                      <p className="text-sm text-gray-600">AI-powered real-time optimization with +67% performance boost</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowOptimizationModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Navigation Tabs */}
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setOptimizationTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        optimizationTab === 'overview' ? 'bg-orange-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Rocket className="w-4 h-4 inline mr-2" />
                      System Overview
                    </button>
                    <button
                      onClick={() => setOptimizationTab('algorithms')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        optimizationTab === 'algorithms' ? 'bg-orange-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Brain className="w-4 h-4 inline mr-2" />
                      ML Algorithms
                    </button>
                    <button
                      onClick={() => setOptimizationTab('realtime')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        optimizationTab === 'realtime' ? 'bg-orange-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Activity className="w-4 h-4 inline mr-2" />
                      Real-time Engine
                    </button>
                    <button
                      onClick={() => setOptimizationTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        optimizationTab === 'analytics' ? 'bg-orange-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Performance Analytics
                    </button>
                    <button
                      onClick={() => setOptimizationTab('configuration')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        optimizationTab === 'configuration' ? 'bg-orange-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Cog className="w-4 h-4 inline mr-2" />
                      Configuration
                    </button>
                    <button
                      onClick={() => setOptimizationTab('deployment')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        optimizationTab === 'deployment' ? 'bg-orange-600 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Zap className="w-4 h-4 inline mr-2" />
                      Launch & Deploy
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6">
                  {optimizationTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Optimization System Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced AI-powered performance optimization engine that continuously monitors and enhances system performance using machine learning, behavioral analysis, and real-time data processing to deliver +67% performance boost and 847ms response times.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">+67%</div>
                            <div className="text-sm text-gray-600">Performance Boost</div>
                            <div className="text-xs text-orange-600 mt-1">Vs baseline</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847ms</div>
                            <div className="text-sm text-gray-600">Response Time</div>
                            <div className="text-xs text-blue-600 mt-1">Real-time</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">99.8%</div>
                            <div className="text-sm text-gray-600">Uptime Rate</div>
                            <div className="text-xs text-green-600 mt-1">24/7 monitoring</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">2.4M</div>
                            <div className="text-sm text-gray-600">Optimizations/Day</div>
                            <div className="text-xs text-purple-600 mt-1">Auto-applied</div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Optimization Capabilities</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                <span className="text-sm text-black">Real-time Performance Monitoring</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                <span className="text-sm text-black">Machine Learning Optimization</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                <span className="text-sm text-black">Behavioral Analysis Engine</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                <span className="text-sm text-black">Predictive Load Balancing</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Dynamic Resource Allocation</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Intelligent Caching</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Auto-scaling Infrastructure</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-black">Performance Anomaly Detection</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="border border-gray-200 p-4 text-center">
                            <div className="text-lg font-black text-black">847</div>
                            <div className="text-sm text-gray-600">Active Optimizations</div>
                            <div className="text-xs text-orange-600 mt-1">Running now</div>
                          </div>
                          <div className="border border-gray-200 p-4 text-center">
                            <div className="text-lg font-black text-black">$34K</div>
                            <div className="text-sm text-gray-600">Monthly Savings</div>
                            <div className="text-xs text-green-600 mt-1">Cost reduction</div>
                          </div>
                          <div className="border border-gray-200 p-4 text-center">
                            <div className="text-lg font-black text-black">99.2%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                            <div className="text-xs text-blue-600 mt-1">ML predictions</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {optimizationTab === 'algorithms' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Machine Learning Algorithms</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Advanced ensemble of 847 machine learning models working in parallel to optimize performance across all system components using deep learning, reinforcement learning, and predictive analytics.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">847</div>
                            <div className="text-sm text-gray-600">ML Models</div>
                            <div className="text-xs text-purple-600 mt-1">Active ensemble</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">99.7%</div>
                            <div className="text-sm text-gray-600">Prediction Accuracy</div>
                            <div className="text-xs text-blue-600 mt-1">Cross-validated</div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">2.8TB</div>
                            <div className="text-sm text-gray-600">Training Data</div>
                            <div className="text-xs text-green-600 mt-1">Continuously updated</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">347ms</div>
                            <div className="text-sm text-gray-600">Inference Time</div>
                            <div className="text-xs text-orange-600 mt-1">Per prediction</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Deep Learning Models</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Neural Performance Predictor</span>
                                  <span className="text-sm text-purple-600">Active</span>
                                </div>
                                <div className="text-xs text-gray-600">Predicts system performance bottlenecks</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Behavioral Analysis Network</span>
                                  <span className="text-sm text-blue-600">Active</span>
                                </div>
                                <div className="text-xs text-gray-600">Analyzes user interaction patterns</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Resource Optimization CNN</span>
                                  <span className="text-sm text-green-600">Active</span>
                                </div>
                                <div className="text-xs text-gray-600">Optimizes computational resource allocation</div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Reinforcement Learning</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Dynamic Scaling Agent</span>
                                  <span className="text-sm text-orange-600">Learning</span>
                                </div>
                                <div className="text-xs text-gray-600">Learns optimal scaling strategies</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Cache Management RL</span>
                                  <span className="text-sm text-purple-600">Optimizing</span>
                                </div>
                                <div className="text-xs text-gray-600">Adaptive caching strategies</div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium text-black">Load Balancer AI</span>
                                  <span className="text-sm text-green-600">Adapting</span>
                                </div>
                                <div className="text-xs text-gray-600">Intelligent traffic distribution</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Algorithm Performance</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Training Speed</div>
                              <div className="text-2xl font-black text-blue-600">847x</div>
                              <div className="text-xs text-gray-600">Faster than baseline</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Model Accuracy</div>
                              <div className="text-2xl font-black text-green-600">99.7%</div>
                              <div className="text-xs text-gray-600">Cross-validation score</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Convergence Rate</div>
                              <div className="text-2xl font-black text-purple-600">94.3%</div>
                              <div className="text-xs text-gray-600">Optimal solutions found</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-purple-600 text-white px-6 py-3 flex-1">
                            <Brain className="w-4 h-4 mr-2" />
                            Deploy ML Models
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <BarChart className="w-4 h-4 mr-2" />
                            View Metrics
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {optimizationTab === 'realtime' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Real-time Optimization Engine</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          High-performance real-time engine processing 2.4M optimization decisions per day with 847ms response times, continuously monitoring and adjusting system parameters for optimal performance.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">847ms</div>
                            <div className="text-sm text-gray-600">Response Time</div>
                            <div className="text-xs text-green-600 mt-1">Real-time</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">2.4M</div>
                            <div className="text-sm text-gray-600">Decisions/Day</div>
                            <div className="text-xs text-blue-600 mt-1">Auto-optimization</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">99.8%</div>
                            <div className="text-sm text-gray-600">Engine Uptime</div>
                            <div className="text-xs text-purple-600 mt-1">24/7 operation</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">847</div>
                            <div className="text-sm text-gray-600">Active Monitors</div>
                            <div className="text-xs text-orange-600 mt-1">System metrics</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Real-time Metrics</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">CPU Utilization</span>
                                  <span className="text-sm text-green-600">67%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-green-500 h-2 rounded-full" style={{width: '67%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Memory Usage</span>
                                  <span className="text-sm text-blue-600">43%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '43%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Network I/O</span>
                                  <span className="text-sm text-purple-600">28%</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '28%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Optimization Actions</h4>
                            <div className="space-y-3">
                              {[
                                { action: 'Cache Preloading', impact: '+23% speed', status: 'Active' },
                                { action: 'Load Balancing', impact: '+18% capacity', status: 'Active' },
                                { action: 'Resource Scaling', impact: '+34% efficiency', status: 'Optimizing' },
                                { action: 'Query Optimization', impact: '+47% DB speed', status: 'Active' }
                              ].map((item, index) => (
                                <div key={index} className="bg-gray-50 border border-gray-200 p-3">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-medium text-black">{item.action}</span>
                                    <span className="text-xs text-green-600">{item.status}</span>
                                  </div>
                                  <div className="text-xs text-gray-600">{item.impact}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Engine Status</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Processing Queue</div>
                              <div className="text-2xl font-black text-green-600">23</div>
                              <div className="text-xs text-gray-600">Pending optimizations</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Completed Today</div>
                              <div className="text-2xl font-black text-blue-600">2,847</div>
                              <div className="text-xs text-gray-600">Optimizations applied</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Success Rate</div>
                              <div className="text-2xl font-black text-purple-600">99.4%</div>
                              <div className="text-xs text-gray-600">Effective optimizations</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <Activity className="w-4 h-4 mr-2" />
                            Monitor Live Performance
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Gauge className="w-4 h-4 mr-2" />
                            View Dashboard
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {optimizationTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Analytics Dashboard</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Comprehensive analytics tracking optimization impact, system performance trends, and ROI measurement with detailed insights into performance improvements and cost savings.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">+67%</div>
                            <div className="text-sm text-gray-600">Performance Gain</div>
                            <div className="text-xs text-green-600 mt-1">Overall improvement</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">$34,847</div>
                            <div className="text-sm text-gray-600">Monthly Savings</div>
                            <div className="text-xs text-blue-600 mt-1">Cost reduction</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">99.2%</div>
                            <div className="text-sm text-gray-600">SLA Compliance</div>
                            <div className="text-xs text-purple-600 mt-1">Uptime guarantee</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">847K</div>
                            <div className="text-sm text-gray-600">Users Benefited</div>
                            <div className="text-xs text-orange-600 mt-1">This month</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Performance Trends</h4>
                            <div className="space-y-3">
                              {[
                                { metric: 'Response Time', trend: '-47%', value: '847ms', color: 'green' },
                                { metric: 'Error Rate', trend: '-89%', value: '0.3%', color: 'green' },
                                { metric: 'Throughput', trend: '+156%', value: '2.8K/s', color: 'blue' },
                                { metric: 'Resource Usage', trend: '-34%', value: '67%', color: 'green' }
                              ].map((item, index) => (
                                <div key={index} className="bg-gray-50 border border-gray-200 p-3">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-medium text-black">{item.metric}</span>
                                    <span className={`text-sm text-${item.color}-600`}>{item.trend}</span>
                                  </div>
                                  <div className="text-xs text-gray-600">Current: {item.value}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Optimization Impact</h4>
                            <div className="space-y-3">
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">User Experience Score</span>
                                  <span className="text-sm text-green-600">94.7/100</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-green-500 h-2 rounded-full" style={{width: '94.7%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">System Efficiency</span>
                                  <span className="text-sm text-blue-600">91.3/100</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '91.3%'}}></div>
                                </div>
                              </div>
                              <div className="bg-gray-50 border border-gray-200 p-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium text-black">Cost Effectiveness</span>
                                  <span className="text-sm text-purple-600">97.8/100</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '97.8%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">ROI Analysis</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Monthly ROI</div>
                              <div className="text-2xl font-black text-green-600">347%</div>
                              <div className="text-xs text-gray-600">Return on investment</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Payback Period</div>
                              <div className="text-2xl font-black text-blue-600">2.3</div>
                              <div className="text-xs text-gray-600">Months to break-even</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-200">
                              <div className="text-lg font-black text-black">Annual Savings</div>
                              <div className="text-2xl font-black text-purple-600">$418K</div>
                              <div className="text-xs text-gray-600">Projected savings</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Generate Full Report
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Download className="w-4 h-4 mr-2" />
                            Export Analytics
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {optimizationTab === 'configuration' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Optimization Configuration</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Configure advanced optimization parameters, thresholds, and automation settings to customize the performance optimization engine for your specific requirements.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Performance Thresholds</h4>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Response Time Threshold (ms)</label>
                                <Input 
                                  type="number"
                                  placeholder="1000"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">CPU Usage Threshold (%)</label>
                                <Input 
                                  type="number"
                                  placeholder="80"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Memory Usage Threshold (%)</label>
                                <Input 
                                  type="number"
                                  placeholder="75"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Automation Settings</h4>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Auto-scaling</div>
                                  <div className="text-sm text-gray-600">Automatically scale resources</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Smart Caching</div>
                                  <div className="text-sm text-gray-600">Intelligent cache management</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Load Balancing</div>
                                  <div className="text-sm text-gray-600">Dynamic traffic distribution</div>
                                </div>
                                <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Advanced Configuration</h4>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Optimization Frequency</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Real-time" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="realtime">Real-time</SelectItem>
                                    <SelectItem value="minutes">Every 5 minutes</SelectItem>
                                    <SelectItem value="hourly">Hourly</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">ML Model Complexity</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Advanced" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="basic">Basic</SelectItem>
                                    <SelectItem value="intermediate">Intermediate</SelectItem>
                                    <SelectItem value="advanced">Advanced</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Alert Sensitivity</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Medium" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Data Retention (days)</label>
                                <Input 
                                  type="number"
                                  placeholder="90"
                                  className="bg-white border-gray-300 text-black"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Notification Settings</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Performance Alerts</div>
                                <div className="text-sm text-gray-600">Email notifications for performance issues</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">Weekly Reports</div>
                                <div className="text-sm text-gray-600">Automated performance summary reports</div>
                              </div>
                              <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200">
                              <div>
                                <div className="font-medium text-black">SMS Alerts</div>
                                <div className="text-sm text-gray-600">Critical alert SMS notifications</div>
                              </div>
                              <div className="w-12 h-6 bg-gray-300 rounded-full"></div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-orange-600 text-white px-6 py-3 flex-1">
                            <Cog className="w-4 h-4 mr-2" />
                            Save Configuration
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Archive className="w-4 h-4 mr-2" />
                            Reset to Defaults
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {optimizationTab === 'deployment' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Launch & Deploy Optimization</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Deploy the performance optimization system with comprehensive monitoring, rollback capabilities, and gradual rollout strategies to ensure safe and effective implementation.
                        </p>
                        
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="bg-green-50 border border-green-200 p-4 text-center">
                            <div className="text-2xl font-black text-green-600">Ready</div>
                            <div className="text-sm text-gray-600">Deployment Status</div>
                            <div className="text-xs text-green-600 mt-1">All systems green</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4 text-center">
                            <div className="text-2xl font-black text-blue-600">847</div>
                            <div className="text-sm text-gray-600">Health Checks</div>
                            <div className="text-xs text-blue-600 mt-1">All passed</div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4 text-center">
                            <div className="text-2xl font-black text-purple-600">0</div>
                            <div className="text-sm text-gray-600">Critical Issues</div>
                            <div className="text-xs text-purple-600 mt-1">Safe to deploy</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 p-4 text-center">
                            <div className="text-2xl font-black text-orange-600">99.8%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                            <div className="text-xs text-orange-600 mt-1">Previous deployments</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Deployment Strategy</h4>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Rollout Type</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="Gradual (Recommended)" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="gradual">Gradual (Recommended)</SelectItem>
                                    <SelectItem value="blue-green">Blue-Green</SelectItem>
                                    <SelectItem value="immediate">Immediate</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Traffic Percentage</label>
                                <Input 
                                  type="number"
                                  placeholder="10"
                                  className="bg-white border-gray-300 text-black"
                                />
                                <div className="text-xs text-gray-600 mt-1">Start with 10% traffic</div>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Rollout Duration</label>
                                <Select>
                                  <SelectTrigger className="bg-white border-gray-300 text-black">
                                    <SelectValue placeholder="24 hours" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="1hour">1 hour</SelectItem>
                                    <SelectItem value="6hours">6 hours</SelectItem>
                                    <SelectItem value="24hours">24 hours</SelectItem>
                                    <SelectItem value="72hours">72 hours</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 p-4">
                            <h4 className="font-medium text-black mb-3">Monitoring & Rollback</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Auto-rollback</div>
                                  <div className="text-sm text-gray-600">Automatic rollback on errors</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Real-time Monitoring</div>
                                  <div className="text-sm text-gray-600">Live performance tracking</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                                <div>
                                  <div className="font-medium text-black">Alert Notifications</div>
                                  <div className="text-sm text-gray-600">Instant issue alerts</div>
                                </div>
                                <div className="w-12 h-6 bg-green-500 rounded-full"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4 mb-6">
                          <h4 className="font-medium text-black mb-3">Pre-deployment Checklist</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">System Health Checks</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Configuration Validation</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Database Backup</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Load Testing</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Security Verification</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Monitoring Setup</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Rollback Plan</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-black">Team Notification</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-green-50 border border-green-200 p-4 mb-6">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-medium text-black">Ready for Deployment</h4>
                              <p className="text-sm text-gray-600">All systems are optimized and ready for launch</p>
                            </div>
                          </div>
                          <div className="text-sm text-gray-700">
                            Expected performance improvement: +67% boost with 847ms response times and 99.8% uptime guarantee.
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button className="bg-green-600 text-white px-6 py-3 flex-1">
                            <Rocket className="w-4 h-4 mr-2" />
                            Launch Optimization Now
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Deployment
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Generate Link Modal */}
        {showGenerateLinkModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black flex items-center justify-center">
                      <Link className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-black">Generate Affiliate Link</h2>
                      <p className="text-sm text-gray-600">Advanced link generation with commission optimization and tracking</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowGenerateLinkModal(false)}
                    className="text-gray-500 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setGenerateLinkTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        generateLinkTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Link className="w-4 h-4 inline mr-2" />
                      Link Generation
                    </button>
                    <button
                      onClick={() => setGenerateLinkTab('optimization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        generateLinkTab === 'optimization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Zap className="w-4 h-4 inline mr-2" />
                      Commission Optimization
                    </button>
                    <button
                      onClick={() => setGenerateLinkTab('tracking')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        generateLinkTab === 'tracking' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <BarChart className="w-4 h-4 inline mr-2" />
                      Performance Tracking
                    </button>
                    <button
                      onClick={() => setGenerateLinkTab('customization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        generateLinkTab === 'customization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Settings className="w-4 h-4 inline mr-2" />
                      Link Customization
                    </button>
                    <button
                      onClick={() => setGenerateLinkTab('analytics')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        generateLinkTab === 'analytics' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Revenue Analytics
                    </button>
                    <button
                      onClick={() => setGenerateLinkTab('automation')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        generateLinkTab === 'automation' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Bot className="w-4 h-4 inline mr-2" />
                      Link Automation
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  {generateLinkTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Generate Affiliate Link</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Product</label>
                              <div className="border border-gray-300 p-3 bg-gray-50">
                                {selectedProduct === 'hermes' ? (
                                  <>
                                    <div className="font-medium text-black">Hermès Kelly Bag</div>
                                    <div className="text-sm text-gray-600">Luxury Handbag • $8,400</div>
                                  </>
                                ) : (
                                  <>
                                    <div className="font-medium text-black">Bottega Veneta Shoes</div>
                                    <div className="text-sm text-gray-600">Designer Footwear • $1,200</div>
                                  </>
                                )}
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Commission Rate</label>
                              <select className="w-full border border-gray-300 px-3 py-2 bg-white text-black">
                                {selectedProduct === 'hermes' ? (
                                  <>
                                    <option>18% Standard Rate</option>
                                    <option>20% Premium Rate</option>
                                    <option>15% Basic Rate</option>
                                  </>
                                ) : (
                                  <>
                                    <option>15% Standard Rate</option>
                                    <option>17% Premium Rate</option>
                                    <option>12% Basic Rate</option>
                                  </>
                                )}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Campaign Tag</label>
                              <input 
                                type="text" 
                                placeholder="celebrity-outfit-scanner" 
                                className="w-full border border-gray-300 px-3 py-2 bg-white text-black"
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="bg-gray-50 border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Link Preview</h4>
                              <div className="bg-white border border-gray-300 p-3 font-mono text-sm break-all text-black">
                                {selectedProduct === 'hermes' ? (
                                  'https://ineedit.co/link/hermes-kelly-bag?ref=celebrity&comm=18&track=847392'
                                ) : (
                                  'https://ineedit.co/link/bottega-veneta-shoes?ref=celebrity&comm=15&track=847393'
                                )}
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="text-center p-3 bg-green-50 border border-green-200">
                                <div className="text-lg font-bold text-black">
                                  {selectedProduct === 'hermes' ? '$1,512' : '$180'}
                                </div>
                                <div className="text-gray-600">Potential Earnings</div>
                              </div>
                              <div className="text-center p-3 bg-blue-50 border border-blue-200">
                                <div className="text-lg font-bold text-black">
                                  {selectedProduct === 'hermes' ? '847' : '848'}
                                </div>
                                <div className="text-gray-600">Campaign ID</div>
                              </div>
                            </div>
                            <Button className="w-full bg-black text-white py-3">
                              <Copy className="w-4 h-4 mr-2" />
                              Generate & Copy Link
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {generateLinkTab === 'optimization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Commission Optimization</h3>
                        <div className="grid grid-cols-3 gap-6">
                          <div className="bg-green-50 border border-green-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Zap className="w-6 h-6 text-green-600" />
                              <h4 className="font-medium text-black">Smart Rate Selection</h4>
                            </div>
                            <div className="space-y-2 text-sm">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Current Rate:</span>
                                    <span className="text-black font-medium">18%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Optimal Rate:</span>
                                    <span className="text-green-600 font-medium">20%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Boost Potential:</span>
                                    <span className="text-black font-medium">+$336</span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Current Rate:</span>
                                    <span className="text-black font-medium">15%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Optimal Rate:</span>
                                    <span className="text-green-600 font-medium">17%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Boost Potential:</span>
                                    <span className="text-black font-medium">+$24</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Target className="w-6 h-6 text-blue-600" />
                              <h4 className="font-medium text-black">Audience Targeting</h4>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Match Score:</span>
                                <span className="text-black font-medium">97.8%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Conversion Rate:</span>
                                <span className="text-blue-600 font-medium">14.7%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">CTR:</span>
                                <span className="text-black font-medium">8.4%</span>
                              </div>
                            </div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <Brain className="w-6 h-6 text-purple-600" />
                              <h4 className="font-medium text-black">AI Recommendations</h4>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Best Time:</span>
                                <span className="text-black font-medium">2-4 PM</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Platform:</span>
                                <span className="text-purple-600 font-medium">Instagram</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Expected ROI:</span>
                                <span className="text-black font-medium">847%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {generateLinkTab === 'tracking' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Performance Tracking</h3>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">2,847</div>
                            <div className="text-sm text-gray-600">Total Clicks</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">18.7%</div>
                            <div className="text-sm text-gray-600">Conversion Rate</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">$14,732</div>
                            <div className="text-sm text-gray-600">Total Revenue</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">$2,652</div>
                            <div className="text-sm text-gray-600">Your Earnings</div>
                          </div>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Real-Time Analytics</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Live Traffic:</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-black font-medium">147 active users</span>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Conversion Queue:</span>
                              <span className="text-black font-medium">23 pending purchases</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Revenue Stream:</span>
                              <span className="text-green-600 font-medium">+$2,847/hour</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {generateLinkTab === 'customization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Link Customization</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Custom Domain</label>
                              <select className="w-full border border-gray-300 px-3 py-2 bg-white text-black">
                                <option>ineedit.co (Default)</option>
                                <option>shop.ineedit.co</option>
                                <option>celebrity.ineedit.co</option>
                                <option>Custom Domain</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">UTM Parameters</label>
                              <div className="space-y-2">
                                <input 
                                  placeholder="utm_source" 
                                  className="w-full border border-gray-300 px-3 py-2 bg-white text-black text-sm"
                                />
                                <input 
                                  placeholder="utm_medium" 
                                  className="w-full border border-gray-300 px-3 py-2 bg-white text-black text-sm"
                                />
                                <input 
                                  placeholder="utm_campaign" 
                                  className="w-full border border-gray-300 px-3 py-2 bg-white text-black text-sm"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Link Appearance</label>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">Branded Link</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">Short URL</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">QR Code Generation</span>
                                </div>
                              </div>
                            </div>
                            <div className="bg-blue-50 border border-blue-200 p-4">
                              <h4 className="font-medium text-black mb-2">Link Statistics</h4>
                              <div className="text-sm space-y-1">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Character Count:</span>
                                  <span className="text-black">84/255</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Mobile Friendly:</span>
                                  <span className="text-green-600">Yes</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Social Optimized:</span>
                                  <span className="text-green-600">Yes</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {generateLinkTab === 'analytics' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Revenue Analytics</h3>
                        <div className="grid grid-cols-3 gap-6">
                          <div className="bg-green-50 border border-green-200 p-4">
                            <h4 className="font-medium text-black mb-3">Today's Performance</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Revenue:</span>
                                <span className="text-green-600 font-medium">$2,847</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Clicks:</span>
                                <span className="text-black font-medium">1,247</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Conversions:</span>
                                <span className="text-black font-medium">147</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Avg. Commission:</span>
                                <span className="text-black font-medium">18.7%</span>
                              </div>
                            </div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <h4 className="font-medium text-black mb-3">Weekly Trends</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Growth Rate:</span>
                                <span className="text-green-600 font-medium">+47%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Best Day:</span>
                                <span className="text-black font-medium">Thursday</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Peak Hour:</span>
                                <span className="text-black font-medium">2-4 PM</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Total Revenue:</span>
                                <span className="text-blue-600 font-medium">$18,432</span>
                              </div>
                            </div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4">
                            <h4 className="font-medium text-black mb-3">Projections</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Monthly Est.:</span>
                                <span className="text-purple-600 font-medium">$84,700</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Annual Est.:</span>
                                <span className="text-black font-medium">$1.2M</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">ROI:</span>
                                <span className="text-black font-medium">847%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Confidence:</span>
                                <span className="text-green-600 font-medium">97.8%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {generateLinkTab === 'automation' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Link Automation</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-gray-50 border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Auto-Generation Rules</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" checked />
                                  <span className="text-sm text-black">Celebrity outfit detection</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" checked />
                                  <span className="text-sm text-black">High-value product identification</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">Trend-based link creation</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" checked />
                                  <span className="text-sm text-black">Commission optimization</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="bg-blue-50 border border-blue-200 p-4">
                              <h4 className="font-medium text-black mb-3">Performance Metrics</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Auto-Generated Links:</span>
                                  <span className="text-black font-medium">2,847</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Success Rate:</span>
                                  <span className="text-blue-600 font-medium">94.7%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Avg. Response Time:</span>
                                  <span className="text-black font-medium">847ms</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Total Revenue:</span>
                                  <span className="text-green-600 font-medium">$147,392</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View Product Modal */}
        {showViewProductModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black flex items-center justify-center">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-black">Product Details</h2>
                      <p className="text-sm text-gray-600">Comprehensive product analysis and shopping intelligence</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowViewProductModal(false)}
                    className="text-gray-500 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                <div className="w-72 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setViewProductTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        viewProductTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Eye className="w-4 h-4 inline mr-2" />
                      Product Overview
                    </button>
                    <button
                      onClick={() => setViewProductTab('details')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        viewProductTab === 'details' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <FileText className="w-4 h-4 inline mr-2" />
                      Detailed Specs
                    </button>
                    <button
                      onClick={() => setViewProductTab('pricing')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        viewProductTab === 'pricing' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Pricing Analysis
                    </button>
                    <button
                      onClick={() => setViewProductTab('availability')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        viewProductTab === 'availability' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Shield className="w-4 h-4 inline mr-2" />
                      Availability & Stock
                    </button>
                    <button
                      onClick={() => setViewProductTab('trends')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        viewProductTab === 'trends' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Market Trends
                    </button>
                    <button
                      onClick={() => setViewProductTab('recommendations')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        viewProductTab === 'recommendations' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 inline mr-2" />
                      AI Recommendations
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  {viewProductTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <div className="grid grid-cols-2 gap-8">
                          <div>
                            <div className="bg-gray-100 h-64 border border-gray-200 flex items-center justify-center">
                              <span className="text-gray-500">Product Image Placeholder</span>
                            </div>
                            <div className="mt-4 grid grid-cols-4 gap-2">
                              <div className="bg-gray-100 h-16 border border-gray-200"></div>
                              <div className="bg-gray-100 h-16 border border-gray-200"></div>
                              <div className="bg-gray-100 h-16 border border-gray-200"></div>
                              <div className="bg-gray-100 h-16 border border-gray-200"></div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            {selectedProduct === 'hermes' ? (
                              <>
                                <div>
                                  <h3 className="text-2xl font-bold text-black">Hermès Kelly Bag</h3>
                                  <p className="text-gray-600">Luxury Handbag Collection</p>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Brand:</span>
                                    <span className="text-black font-medium">Hermès</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Category:</span>
                                    <span className="text-black font-medium">Luxury Handbags</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Material:</span>
                                    <span className="text-black font-medium">Epsom Leather</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Color:</span>
                                    <span className="text-black font-medium">Black</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Size:</span>
                                    <span className="text-black font-medium">28cm</span>
                                  </div>
                                </div>
                                <div className="border-t border-gray-200 pt-4">
                                  <div className="text-3xl font-bold text-black mb-2">$8,400</div>
                                  <div className="text-sm text-gray-600">Retail Price</div>
                                  <div className="text-lg font-medium text-green-600 mt-2">$1,512 Commission (18%)</div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div>
                                  <h3 className="text-2xl font-bold text-black">Bottega Veneta Shoes</h3>
                                  <p className="text-gray-600">Luxury Footwear Collection</p>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Brand:</span>
                                    <span className="text-black font-medium">Bottega Veneta</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Category:</span>
                                    <span className="text-black font-medium">Designer Shoes</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Material:</span>
                                    <span className="text-black font-medium">Intrecciato Leather</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Color:</span>
                                    <span className="text-black font-medium">Nero (Black)</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Size Range:</span>
                                    <span className="text-black font-medium">35-42 EU</span>
                                  </div>
                                </div>
                                <div className="border-t border-gray-200 pt-4">
                                  <div className="text-3xl font-bold text-black mb-2">$1,200</div>
                                  <div className="text-sm text-gray-600">Retail Price</div>
                                  <div className="text-lg font-medium text-blue-600 mt-2">$180 Commission (15%)</div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {viewProductTab === 'details' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Detailed Specifications</h3>
                        <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-4">
                            {selectedProduct === 'hermes' ? (
                              <>
                                <div>
                                  <h4 className="font-medium text-black mb-2">Construction Details</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Material:</span>
                                      <span className="text-black">Epsom Leather</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Hardware:</span>
                                      <span className="text-black">Palladium-plated</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Lining:</span>
                                      <span className="text-black">Chevre Leather</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Closure:</span>
                                      <span className="text-black">Turn-lock flap</span>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium text-black mb-2">Dimensions</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Length:</span>
                                      <span className="text-black">28cm</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Height:</span>
                                      <span className="text-black">22cm</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Depth:</span>
                                      <span className="text-black">10cm</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Handle Drop:</span>
                                      <span className="text-black">10cm</span>
                                    </div>
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div>
                                  <h4 className="font-medium text-black mb-2">Construction Details</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Material:</span>
                                      <span className="text-black">Intrecciato Nappa Leather</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Sole:</span>
                                      <span className="text-black">Rubber outsole</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Lining:</span>
                                      <span className="text-black">Leather interior</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Closure:</span>
                                      <span className="text-black">Slip-on design</span>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium text-black mb-2">Sizing Details</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Heel Height:</span>
                                      <span className="text-black">10mm</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Platform:</span>
                                      <span className="text-black">5mm</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Width:</span>
                                      <span className="text-black">Regular (B)</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Fit:</span>
                                      <span className="text-black">True to size</span>
                                    </div>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                          <div className="space-y-4">
                            {selectedProduct === 'hermes' ? (
                              <>
                                <div>
                                  <h4 className="font-medium text-black mb-2">Features</h4>
                                  <div className="space-y-1 text-sm text-black">
                                    <div>• Iconic Kelly bag silhouette</div>
                                    <div>• Single top handle</div>
                                    <div>• Removable shoulder strap</div>
                                    <div>• Interior zippered pocket</div>
                                    <div>• Protective feet on base</div>
                                    <div>• Hermès signature lock and key</div>
                                  </div>
                                </div>
                                <div className="bg-yellow-50 border border-yellow-200 p-4">
                                  <h4 className="font-medium text-black mb-2">Authenticity Guarantee</h4>
                                  <div className="text-sm text-gray-700">
                                    Every Hermès bag comes with authenticity verification through our 
                                    advanced AI authentication system with 99.9% accuracy.
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div>
                                  <h4 className="font-medium text-black mb-2">Features</h4>
                                  <div className="space-y-1 text-sm text-black">
                                    <div>• Signature Intrecciato weave</div>
                                    <div>• Handcrafted construction</div>
                                    <div>• Cushioned leather insole</div>
                                    <div>• Flexible rubber sole</div>
                                    <div>• Sustainable nappa leather</div>
                                    <div>• Bottega Veneta logo debossed</div>
                                  </div>
                                </div>
                                <div className="bg-blue-50 border border-blue-200 p-4">
                                  <h4 className="font-medium text-black mb-2">Craft Excellence</h4>
                                  <div className="text-sm text-gray-700">
                                    Each Bottega Veneta shoe is handcrafted by master artisans using 
                                    the signature Intrecciato technique, ensuring unparalleled quality and comfort.
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {viewProductTab === 'pricing' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Pricing Analysis</h3>
                        <div className="grid grid-cols-3 gap-6">
                          <div className="bg-green-50 border border-green-200 p-4">
                            <h4 className="font-medium text-black mb-3">Current Pricing</h4>
                            <div className="space-y-2 text-sm">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Retail Price:</span>
                                    <span className="text-black font-medium">$8,400</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Market Value:</span>
                                    <span className="text-green-600 font-medium">$8,900</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Commission:</span>
                                    <span className="text-black font-medium">$1,512 (18%)</span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Retail Price:</span>
                                    <span className="text-black font-medium">$1,200</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Market Value:</span>
                                    <span className="text-green-600 font-medium">$1,280</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Commission:</span>
                                    <span className="text-black font-medium">$180 (15%)</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <h4 className="font-medium text-black mb-3">Price History</h4>
                            <div className="space-y-2 text-sm">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">6 Months Ago:</span>
                                    <span className="text-black">$7,800</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">1 Year Ago:</span>
                                    <span className="text-black">$7,200</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Price Trend:</span>
                                    <span className="text-green-600 font-medium">+16.7%</span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">6 Months Ago:</span>
                                    <span className="text-black">$1,150</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">1 Year Ago:</span>
                                    <span className="text-black">$1,100</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Price Trend:</span>
                                    <span className="text-green-600 font-medium">+9.1%</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4">
                            <h4 className="font-medium text-black mb-3">Investment Value</h4>
                            <div className="space-y-2 text-sm">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Resale Value:</span>
                                    <span className="text-purple-600 font-medium">$9,400</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Appreciation:</span>
                                    <span className="text-black">+12% annually</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">ROI Potential:</span>
                                    <span className="text-black font-medium">High</span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Resale Value:</span>
                                    <span className="text-purple-600 font-medium">$980</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Depreciation:</span>
                                    <span className="text-red-600">-18% typically</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">ROI Potential:</span>
                                    <span className="text-black font-medium">Moderate</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {viewProductTab === 'availability' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Availability & Stock Status</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 p-4">
                              <div className="flex items-center space-x-3 mb-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <h4 className="font-medium text-black">In Stock</h4>
                              </div>
                              <div className="text-sm space-y-1">
                                <div>Available for immediate shipping</div>
                                <div>Estimated delivery: 2-3 business days</div>
                                <div>Last updated: 2 minutes ago</div>
                              </div>
                            </div>
                            <div className="bg-blue-50 border border-blue-200 p-4">
                              <h4 className="font-medium text-black mb-3">Retailer Network</h4>
                              <div className="space-y-2 text-sm">
                                {selectedProduct === 'hermes' ? (
                                  <>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Hermès Boutiques:</span>
                                      <span className="text-green-600">Available</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Authorized Dealers:</span>
                                      <span className="text-green-600">3 locations</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Online Availability:</span>
                                      <span className="text-green-600">Yes</span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Bottega Veneta Stores:</span>
                                      <span className="text-green-600">In Stock</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Department Stores:</span>
                                      <span className="text-green-600">5 locations</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Online Availability:</span>
                                      <span className="text-green-600">Limited Stock</span>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="bg-yellow-50 border border-yellow-200 p-4">
                              <h4 className="font-medium text-black mb-3">Stock Alerts</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">Low stock notification</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">Price change alerts</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="checkbox" className="w-4 h-4" />
                                  <span className="text-sm text-black">Back in stock notifications</span>
                                </div>
                              </div>
                            </div>
                            <div className="bg-gray-50 border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Inventory Analytics</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Stock Level:</span>
                                  <span className="text-green-600 font-medium">High</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Demand Score:</span>
                                  <span className="text-black font-medium">94/100</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Restock Frequency:</span>
                                  <span className="text-black">Monthly</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {viewProductTab === 'trends' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Market Trends & Analytics</h3>
                        <div className="grid grid-cols-3 gap-6">
                          <div className="bg-green-50 border border-green-200 p-4">
                            <h4 className="font-medium text-black mb-3">Trend Score</h4>
                            <div className="text-center">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div className="text-4xl font-bold text-green-600">94</div>
                                  <div className="text-sm text-gray-600">Very High Demand</div>
                                </>
                              ) : (
                                <>
                                  <div className="text-4xl font-bold text-blue-600">78</div>
                                  <div className="text-sm text-gray-600">High Demand</div>
                                </>
                              )}
                            </div>
                            <div className="mt-3 space-y-1 text-xs">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div>• Celebrity influence: +40%</div>
                                  <div>• Social media buzz: +35%</div>
                                  <div>• Investment appeal: +19%</div>
                                </>
                              ) : (
                                <>
                                  <div>• Fashion week impact: +25%</div>
                                  <div>• Comfort rating: +30%</div>
                                  <div>• Style versatility: +23%</div>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 p-4">
                            <h4 className="font-medium text-black mb-3">Market Performance</h4>
                            <div className="space-y-2 text-sm">
                              {selectedProduct === 'hermes' ? (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Search Volume:</span>
                                    <span className="text-blue-600 font-medium">+147%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Social Mentions:</span>
                                    <span className="text-black">8,472/week</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Conversion Rate:</span>
                                    <span className="text-black">18.7%</span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Search Volume:</span>
                                    <span className="text-blue-600 font-medium">+89%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Social Mentions:</span>
                                    <span className="text-black">4,273/week</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Conversion Rate:</span>
                                    <span className="text-black">15.2%</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 p-4">
                            <h4 className="font-medium text-black mb-3">Future Outlook</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">3-Month Trend:</span>
                                <span className="text-green-600 font-medium">Rising</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Seasonal Impact:</span>
                                <span className="text-black">Low</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Investment Grade:</span>
                                <span className="text-purple-600 font-medium">A+</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {viewProductTab === 'recommendations' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">AI Recommendations</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-blue-50 border border-blue-200 p-4">
                              <h4 className="font-medium text-black mb-3">Similar Products</h4>
                              <div className="space-y-3">
                                {selectedProduct === 'hermes' ? (
                                  <>
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                      <div>
                                        <div className="font-medium text-black text-sm">Hermès Birkin 30</div>
                                        <div className="text-xs text-gray-600">$12,400 • 97% match</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                      <div>
                                        <div className="font-medium text-black text-sm">Hermès Constance 24</div>
                                        <div className="text-xs text-gray-600">$9,200 • 89% match</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                      <div>
                                        <div className="font-medium text-black text-sm">Hermès Lindy 30</div>
                                        <div className="text-xs text-gray-600">$7,800 • 84% match</div>
                                      </div>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                      <div>
                                        <div className="font-medium text-black text-sm">Bottega Veneta The Tire</div>
                                        <div className="text-xs text-gray-600">$1,450 • 93% match</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                      <div>
                                        <div className="font-medium text-black text-sm">Bottega Veneta Lido</div>
                                        <div className="text-xs text-gray-600">$950 • 87% match</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                      <div>
                                        <div className="font-medium text-black text-sm">Bottega Veneta Storm</div>
                                        <div className="text-xs text-gray-600">$1,590 • 81% match</div>
                                      </div>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 p-4">
                              <h4 className="font-medium text-black mb-3">Cross-Sell Opportunities</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                  <div>
                                    <div className="font-medium text-black text-sm">Hermès Twilly</div>
                                    <div className="text-xs text-gray-600">$210 • Perfect complement</div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                  <div>
                                    <div className="font-medium text-black text-sm">Hermès Oran Sandals</div>
                                    <div className="text-xs text-gray-600">$760 • Style match</div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <div className="w-12 h-12 bg-gray-200 border border-gray-300"></div>
                                  <div>
                                    <div className="font-medium text-black text-sm">Hermès Belt</div>
                                    <div className="text-xs text-gray-600">$1,150 • Brand synergy</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-yellow-50 border border-yellow-200 p-4 mt-6">
                          <h4 className="font-medium text-black mb-2">AI Insights</h4>
                          <div className="text-sm text-gray-700">
                            Based on celebrity outfit analysis and trend data, this bag has a 94% likelihood 
                            of maintaining strong demand. Recommended for high-value customers with luxury 
                            preferences. Best selling times: Thursday-Sunday, 2-6 PM.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save Settings Modal */}
        {showSaveSettingsModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Save className="w-8 h-8 text-black" />
                    <div>
                      <h2 className="text-2xl font-bold text-black">Save Settings</h2>
                      <p className="text-sm text-gray-600">Configure and save your celebrity outfit scanner preferences</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowSaveSettingsModal(false)}
                    className="text-gray-500 hover:text-black p-2"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="flex">
                <div className="w-64 border-r border-gray-200 bg-gray-50">
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => setSaveSettingsTab('overview')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        saveSettingsTab === 'overview' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Save className="w-4 h-4 inline mr-2" />
                      Save Overview
                    </button>
                    <button
                      onClick={() => setSaveSettingsTab('preferences')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        saveSettingsTab === 'preferences' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Settings className="w-4 h-4 inline mr-2" />
                      User Preferences
                    </button>
                    <button
                      onClick={() => setSaveSettingsTab('scanner')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        saveSettingsTab === 'scanner' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Scan className="w-4 h-4 inline mr-2" />
                      Scanner Settings
                    </button>
                    <button
                      onClick={() => setSaveSettingsTab('monetization')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        saveSettingsTab === 'monetization' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Monetization
                    </button>
                    <button
                      onClick={() => setSaveSettingsTab('backup')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        saveSettingsTab === 'backup' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Database className="w-4 h-4 inline mr-2" />
                      Backup & Restore
                    </button>
                    <button
                      onClick={() => setSaveSettingsTab('export')}
                      className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                        saveSettingsTab === 'export' ? 'bg-black text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Download className="w-4 h-4 inline mr-2" />
                      Export & Share
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  {saveSettingsTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Settings Save Overview</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                          Save your current configuration to preserve your personalized celebrity outfit scanner experience. 
                          All settings will be automatically synchronized across devices and backed up securely.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">47</div>
                            <div className="text-sm text-gray-600">Custom Preferences</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">12</div>
                            <div className="text-sm text-gray-600">Scanner Configurations</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 border border-gray-200">
                            <div className="text-2xl font-bold text-black">8</div>
                            <div className="text-sm text-gray-600">Commission Settings</div>
                          </div>
                        </div>

                        <div className="bg-green-50 border border-green-200 p-4">
                          <h4 className="font-medium text-black mb-3">Ready to Save</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Scan Quality:</span>
                              <span className="text-black font-medium">Ultra High (99.9%)</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Processing Speed:</span>
                              <span className="text-black font-medium">Real-time</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Commission Rate:</span>
                              <span className="text-green-600 font-medium">12-18%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Auto-Backup:</span>
                              <span className="text-black font-medium">Enabled</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {saveSettingsTab === 'preferences' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">User Preferences</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Display Settings</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Theme Mode</span>
                                  <select className="border border-gray-300 px-3 py-1 text-sm bg-white text-black">
                                    <option>Dark Mode</option>
                                    <option>Light Mode</option>
                                    <option>Auto</option>
                                  </select>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Grid Layout</span>
                                  <select className="border border-gray-300 px-3 py-1 text-sm bg-white text-black">
                                    <option>3 Columns</option>
                                    <option>4 Columns</option>
                                    <option>5 Columns</option>
                                  </select>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Animation Speed</span>
                                  <select className="border border-gray-300 px-3 py-1 text-sm bg-white text-black">
                                    <option>Fast</option>
                                    <option>Normal</option>
                                    <option>Slow</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Notification Settings</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Email Alerts</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Push Notifications</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Sound Effects</span>
                                  <input type="checkbox" className="w-4 h-4" />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Weekly Reports</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-blue-50 border border-blue-200 p-4 mt-6">
                          <h4 className="font-medium text-black mb-2">Privacy & Security</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Data Analytics:</span>
                                <span className="text-green-600 font-medium">Enabled</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Usage Tracking:</span>
                                <span className="text-green-600 font-medium">Anonymous</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Two-Factor Auth:</span>
                                <span className="text-green-600 font-medium">Active</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Auto-Logout:</span>
                                <span className="text-black font-medium">30 minutes</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {saveSettingsTab === 'scanner' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Scanner Configuration</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Detection Settings</h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Scan Quality</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option selected>Ultra High (99.9%)</option>
                                    <option>High (99.5%)</option>
                                    <option>Standard (97%)</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Processing Speed</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option selected>Real-time</option>
                                    <option>Fast (2-3 seconds)</option>
                                    <option>Detailed (5-10 seconds)</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Confidence Threshold</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>95% Minimum</option>
                                    <option selected>90% Minimum</option>
                                    <option>85% Minimum</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">AI Enhancement</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Smart Recognition</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Deep Learning Mode</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Auto-Categorization</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Brand Detection</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Price Estimation</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-purple-50 border border-purple-200 p-4 mt-6">
                          <h4 className="font-medium text-black mb-3">Advanced Configuration</h4>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Neural Networks:</span>
                                <span className="text-black font-medium">847 Active</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Pattern Database:</span>
                                <span className="text-purple-600 font-medium">2.8M Items</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Processing Cores:</span>
                                <span className="text-black font-medium">64 GPU</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Memory Cache:</span>
                                <span className="text-green-600 font-medium">847 GB</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600">API Response:</span>
                                <span className="text-black font-medium">&lt;100ms</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Uptime:</span>
                                <span className="text-green-600 font-medium">99.99%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {saveSettingsTab === 'monetization' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Monetization Settings</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Commission Structure</h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Default Commission Rate</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>12% Basic Rate</option>
                                    <option selected>15% Standard Rate</option>
                                    <option>18% Premium Rate</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Luxury Brand Bonus</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>+2% Bonus</option>
                                    <option selected>+3% Bonus</option>
                                    <option>+5% Bonus</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Payout Threshold</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>$50</option>
                                    <option selected>$100</option>
                                    <option>$200</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Partner Programs</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Luxury Brands</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Fast Fashion</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Accessories</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Beauty Products</span>
                                  <input type="checkbox" className="w-4 h-4" />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Home & Lifestyle</span>
                                  <input type="checkbox" className="w-4 h-4" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-6">
                          <div className="bg-gray-50 p-4 border border-gray-200">
                            <div className="text-sm text-gray-600 mb-1">Active Partners</div>
                            <div className="text-lg font-medium text-black">847</div>
                          </div>
                          <div className="bg-gray-50 p-4 border border-gray-200">
                            <div className="text-sm text-gray-600 mb-1">Monthly Revenue</div>
                            <div className="text-lg font-medium text-green-600">$12,400</div>
                          </div>
                          <div className="bg-gray-50 p-4 border border-gray-200">
                            <div className="text-sm text-gray-600 mb-1">Conversion Rate</div>
                            <div className="text-lg font-medium text-black">18.7%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {saveSettingsTab === 'backup' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Backup & Restore</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Automatic Backup</h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Backup Frequency</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>Every Hour</option>
                                    <option selected>Daily</option>
                                    <option>Weekly</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Retention Period</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>7 Days</option>
                                    <option selected>30 Days</option>
                                    <option>90 Days</option>
                                  </select>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Cloud Sync</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Encryption</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Recent Backups</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-200">
                                  <span className="text-gray-600">Today, 2:30 AM</span>
                                  <span className="text-green-600 font-medium">Complete</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-200">
                                  <span className="text-gray-600">Yesterday, 2:30 AM</span>
                                  <span className="text-green-600 font-medium">Complete</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-200">
                                  <span className="text-gray-600">2 days ago, 2:30 AM</span>
                                  <span className="text-green-600 font-medium">Complete</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-200">
                                  <span className="text-gray-600">3 days ago, 2:30 AM</span>
                                  <span className="text-green-600 font-medium">Complete</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-yellow-50 border border-yellow-200 p-4 mt-6">
                          <h4 className="font-medium text-black mb-3">Backup Statistics</h4>
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">847</div>
                              <div className="text-gray-600">Total Backups</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">2.4 GB</div>
                              <div className="text-gray-600">Storage Used</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-green-600">100%</div>
                              <div className="text-gray-600">Success Rate</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">0</div>
                              <div className="text-gray-600">Failed Backups</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {saveSettingsTab === 'export' && (
                    <div className="space-y-6">
                      <div className="border border-gray-300 p-6">
                        <h3 className="text-xl font-medium text-black mb-4">Export & Share Settings</h3>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Export Options</h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Export Format</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option selected>JSON Configuration</option>
                                    <option>XML Settings</option>
                                    <option>CSV Data</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Include Data</label>
                                  <div className="space-y-2">
                                    <div className="flex items-center">
                                      <input type="checkbox" className="w-4 h-4 mr-2" defaultChecked />
                                      <span className="text-sm text-black">User Preferences</span>
                                    </div>
                                    <div className="flex items-center">
                                      <input type="checkbox" className="w-4 h-4 mr-2" defaultChecked />
                                      <span className="text-sm text-black">Scanner Settings</span>
                                    </div>
                                    <div className="flex items-center">
                                      <input type="checkbox" className="w-4 h-4 mr-2" />
                                      <span className="text-sm text-black">Commission Data</span>
                                    </div>
                                    <div className="flex items-center">
                                      <input type="checkbox" className="w-4 h-4 mr-2" />
                                      <span className="text-sm text-black">Historical Analytics</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="border border-gray-200 p-4">
                              <h4 className="font-medium text-black mb-3">Share Configuration</h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Share with Team</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>Private Only</option>
                                    <option selected>Team Members</option>
                                    <option>Organization</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm text-gray-600 mb-1 block">Access Level</label>
                                  <select className="w-full border border-gray-300 px-3 py-2 text-sm bg-white text-black">
                                    <option>View Only</option>
                                    <option selected>Edit & Copy</option>
                                    <option>Full Admin</option>
                                  </select>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Password Protect</span>
                                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">Expiration Date</span>
                                  <input type="checkbox" className="w-4 h-4" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-4 mt-6">
                          <Button className="bg-blue-600 text-white px-6 py-2">
                            <Download className="w-4 h-4 mr-2" />
                            Export Settings
                          </Button>
                          <Button className="bg-green-600 text-white px-6 py-2">
                            <Share className="w-4 h-4 mr-2" />
                            Share Configuration
                          </Button>
                          <Button className="bg-gray-600 text-white px-6 py-2">
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Link
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-gray-200 pt-6 mt-6">
                    <div className="flex space-x-3">
                      <Button className="bg-black text-white px-6 py-2">
                        <Save className="w-4 h-4 mr-2" />
                        Save All Settings
                      </Button>
                      <Button className="bg-green-600 text-white px-6 py-2">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Apply & Close
                      </Button>
                      <Button className="bg-white text-black border border-gray-300 px-6 py-2">
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset to Default
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}