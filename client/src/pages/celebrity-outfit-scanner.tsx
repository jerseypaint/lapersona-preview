import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Heart, MessageCircle, Share, Search, ShoppingBag, Eye, TrendingUp, Sparkles, Zap, Scan, Cpu, Stars, Wand2, Target, Clock, DollarSign, Tag, Users, Camera, MapPin, Calendar, Star, BarChart3, ArrowUpRight, ExternalLink, Info, Filter, Layers, Play, Pause, RotateCw, Download, Bookmark, Globe, Mic, Video, Image, Palette, Settings, RefreshCw, Binary, Radar, Fingerprint, Brain, Maximize, Minimize, Volume2, VolumeX, Monitor, Smartphone, Tablet, Gamepad2, Shuffle, SkipBack, SkipForward, FastForward, Rewind, Repeat, Lock, Unlock, Shield, Activity, Zap as Lightning, Wifi, WifiOff, Bluetooth, Battery, Sun, Moon, CloudRain, Wind, Thermometer, Compass } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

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
  const [selectedCelebrity, setSelectedCelebrity] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [scanningEffect, setScanningEffect] = useState(false);
  const [selectedOutfit, setSelectedOutfit] = useState<IdentifiedOutfit | null>(null);
  const [activeTab, setActiveTab] = useState('outfits');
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

  useEffect(() => {
    const interval = setInterval(() => {
      setScanningEffect(true);
      setTimeout(() => setScanningEffect(false), 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const { data: outfits, isLoading } = useQuery({
    queryKey: ['/api/celebrity-outfits/scan', searchQuery, selectedCelebrity, selectedBrand, selectedPlatform],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery && searchQuery !== 'all') params.append('celebrity', searchQuery);
      if (selectedCelebrity && selectedCelebrity !== 'all') params.append('celebrity', selectedCelebrity);
      if (selectedBrand && selectedBrand !== 'all') params.append('brand', selectedBrand);
      if (selectedPlatform && selectedPlatform !== 'all') params.append('platform', selectedPlatform);
      
      const response = await fetch(`/api/celebrity-outfits/search?${params}`);
      return response.json();
    }
  });

  const { data: trending } = useQuery({
    queryKey: ['/api/celebrity-outfits/trending'],
    queryFn: async () => {
      const response = await fetch('/api/celebrity-outfits/trending');
      return response.json();
    }
  });

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Ultra-Advanced Holographic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-black via-black to-white/8"></div>
      
      {/* Dynamic Particle System */}
      <div className="absolute inset-0">
        {Array(40).fill(0).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/60 rounded-full shadow-lg shadow-white/20"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%'
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 200],
              y: [0, (Math.random() - 0.5) * 200],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      {/* Advanced Orbital Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-white/15 via-white/8 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.6, 1],
            opacity: [0.4, 0.9, 0.4],
            rotate: [0, 360],
            x: [0, 120, 0],
            y: [0, -80, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.8],
            opacity: [0.5, 1, 0.5],
            rotate: [360, 0],
            x: [0, -100, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-white/12 via-white/6 to-transparent rounded-full blur-2xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.8, 0.3],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Additional floating elements */}
        <motion.div 
          className="absolute top-1/4 right-1/3 w-32 h-32 bg-gradient-to-br from-white/25 to-transparent rounded-full blur-xl"
          animate={{
            y: [0, -40, 0],
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.4, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-1/5 w-24 h-24 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-lg"
          animate={{
            x: [0, 50, 0],
            opacity: [0.4, 1, 0.4],
            scale: [1, 1.8, 1]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      
      {/* Quantum Matrix Grid */}
      <motion.div 
        className="absolute inset-0 opacity-25"
        animate={scanningEffect ? { 
          opacity: [0.25, 0.7, 0.25],
          scale: [1, 1.03, 1]
        } : {}}
        transition={{ duration: 2.5 }}
      >
        <div className="grid grid-cols-32 grid-rows-24 h-full w-full">
          {Array(768).fill(0).map((_, i) => (
            <motion.div 
              key={i} 
              className="border-white/20 border-[0.3px] relative overflow-hidden"
              animate={{
                opacity: [0.15, 0.4, 0.15],
                borderColor: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.6)', 'rgba(255,255,255,0.2)']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: (i % 32) * 0.05,
                ease: "easeInOut"
              }}
            >
              {Math.random() > 0.97 && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 rounded-full"
                  animate={{
                    scale: [0, 1.2, 0],
                    opacity: [0, 1, 0],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: Math.random() * 6
                  }}
                />
              )}
              {Math.random() > 0.98 && (
                <motion.div
                  className="absolute inset-0 bg-white/30"
                  animate={{
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 0.1,
                    repeat: Infinity,
                    delay: Math.random() * 8
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      {/* Advanced Scanning Beams */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent w-6 opacity-80 shadow-2xl shadow-white/20"
        animate={{
          x: [-300, window.innerWidth + 300]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent h-4 opacity-60"
        animate={{
          y: [-200, window.innerHeight + 200]
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "linear",
          delay: 2
        }}
      />
      
      {/* Holographic Interference Pattern */}
      <div className="absolute inset-0 opacity-8 mix-blend-screen">
        <motion.div 
          className="w-full h-full bg-gradient-to-r from-white via-transparent via-transparent to-white"
          animate={{
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Geometric Accent Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scaleX: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scaleX: [1.2, 0.8, 1.2]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Ultra-Premium Holographic Header */}
        <motion.div 
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Holographic Title Container */}
          <div className="relative">
            {/* Background glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10 blur-3xl rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <div className="flex items-center justify-center mb-8 relative z-10">
              {/* Rotating Scanner Icon */}
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
                className="mr-6 relative"
              >
                <Scan className="w-16 h-16 text-white drop-shadow-lg shadow-white/50" />
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-full blur-lg"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
              
              {/* Enhanced Title with Holographic Effect */}
              <motion.h1 
                className="text-7xl font-bold bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent font-mono tracking-[0.3em] relative"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(255,255,255,0.5)',
                    '0 0 40px rgba(255,255,255,0.8)',
                    '0 0 20px rgba(255,255,255,0.5)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                CELEBRITY SCANNER
                {/* Holographic overlay lines */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent h-[2px] top-1/2"
                  animate={{
                    x: [-100, 800],
                    opacity: [0, 1, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </motion.h1>
              
              {/* Pulsing Sparkles */}
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" }
                }}
                className="ml-6 relative"
              >
                <Sparkles className="w-16 h-16 text-white drop-shadow-lg shadow-white/50" />
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-full blur-lg"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
              </motion.div>
            </div>
          </div>
          
          {/* Enhanced Subtitle with Typewriter Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="mb-8"
          >
            <motion.p 
              className="text-white text-2xl font-light tracking-[0.2em] font-sans relative"
              animate={{
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              QUANTUM AI-POWERED FASHION INTELLIGENCE MATRIX
            </motion.p>
            <motion.div
              className="h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mt-4 mx-auto w-3/4"
              animate={{
                scaleX: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
          
          {/* Advanced Status Badges */}
          <motion.div 
            className="flex items-center justify-center space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              className="relative group"
            >
              <Badge className="bg-gradient-to-r from-white/20 via-white/10 to-white/20 text-white border-white/50 px-8 py-4 text-lg font-bold tracking-wide backdrop-blur-xl shadow-2xl shadow-white/20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="mr-3"
                >
                  <Cpu className="w-6 h-6" />
                </motion.div>
                NEURAL MATRIX ACTIVE
              </Badge>
              <motion.div
                className="absolute inset-0 bg-white/10 rounded-full blur-lg -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              className="relative group"
            >
              <Badge className="bg-gradient-to-r from-black/90 via-black/70 to-black/90 text-white border-white/40 px-8 py-4 text-lg font-bold tracking-wide backdrop-blur-xl shadow-2xl shadow-white/10">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 4, repeat: Infinity, ease: "linear" }
                  }}
                  className="mr-3"
                >
                  <Zap className="w-6 h-6" />
                </motion.div>
                QUANTUM PROCESSING
              </Badge>
              <motion.div
                className="absolute inset-0 bg-white/10 rounded-full blur-lg -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              className="relative group"
            >
              <Badge className="bg-gradient-to-r from-white/15 via-white/25 to-white/15 text-black border-white/60 px-8 py-4 text-lg font-bold tracking-wide backdrop-blur-xl shadow-2xl shadow-white/30">
                <motion.div
                  animate={{ 
                    y: [0, -4, 0],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="mr-3"
                >
                  <Target className="w-6 h-6" />
                </motion.div>
                REAL-TIME SCANNING
              </Badge>
              <motion.div
                className="absolute inset-0 bg-white/20 rounded-full blur-lg -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.7, 0.4]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
            </motion.div>
          </motion.div>
          
          {/* Advanced Control Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="flex items-center justify-center space-x-4 mt-8"
          >
            <motion.button
              onClick={() => setIsRealTimeMode(!isRealTimeMode)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
                isRealTimeMode 
                ? 'bg-green-500/20 text-green-400 border-green-400/50' 
                : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              <motion.div
                animate={isRealTimeMode ? { rotate: 360 } : {}}
                transition={{ duration: 2, repeat: isRealTimeMode ? Infinity : 0, ease: "linear" }}
              >
                <RefreshCw className="w-4 h-4" />
              </motion.div>
              LIVE MODE
            </motion.button>
            
            <motion.button
              onClick={() => setAiAnalysisMode(!aiAnalysisMode)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
                aiAnalysisMode 
                ? 'bg-purple-500/20 text-purple-400 border-purple-400/50' 
                : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              <motion.div
                animate={aiAnalysisMode ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1.5, repeat: aiAnalysisMode ? Infinity : 0, ease: "easeInOut" }}
              >
                <Brain className="w-4 h-4" />
              </motion.div>
              AI ANALYSIS
            </motion.button>
            
            <motion.button
              onClick={() => setView3D(!view3D)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
                view3D 
                ? 'bg-blue-500/20 text-blue-400 border-blue-400/50' 
                : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              <motion.div
                animate={view3D ? { rotateY: [0, 180, 360] } : {}}
                transition={{ duration: 3, repeat: view3D ? Infinity : 0, ease: "linear" }}
              >
                <Layers className="w-4 h-4" />
              </motion.div>
              3D VIEW
            </motion.button>
            
            <motion.button
              onClick={() => setVoiceSearch(!voiceSearch)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm backdrop-blur-xl shadow-xl transition-all duration-300 ${
                voiceSearch 
                ? 'bg-red-500/20 text-red-400 border-red-400/50' 
                : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              <motion.div
                animate={voiceSearch ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.8, repeat: voiceSearch ? Infinity : 0, ease: "easeInOut" }}
              >
                <Mic className="w-4 h-4" />
              </motion.div>
              VOICE
            </motion.button>
          </motion.div>
          
          {/* Advanced System Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="flex items-center justify-center space-x-3 mt-6"
          >
            <motion.button
              onClick={() => setIsFullscreen(!isFullscreen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
                isFullscreen ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400/50' : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </motion.button>
            
            <motion.button
              onClick={() => setSoundEnabled(!soundEnabled)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
                soundEnabled ? 'bg-orange-500/20 text-orange-400 border-orange-400/50' : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </motion.button>
            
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
            
            <motion.button
              onClick={() => setPredictiveMode(!predictiveMode)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
                predictiveMode ? 'bg-purple-500/20 text-purple-400 border-purple-400/50' : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              <motion.div
                animate={predictiveMode ? { rotate: [0, 360] } : {}}
                transition={{ duration: 2, repeat: predictiveMode ? Infinity : 0, ease: "linear" }}
              >
                <Activity className="w-5 h-5" />
              </motion.div>
            </motion.button>
            
            <motion.button
              onClick={() => setAutoRefresh(!autoRefresh)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-full backdrop-blur-xl shadow-xl transition-all duration-300 ${
                autoRefresh ? 'bg-green-500/20 text-green-400 border-green-400/50' : 'bg-black/60 text-white border-white/30'
              } border`}
            >
              <motion.div
                animate={autoRefresh ? { rotate: [0, 360] } : {}}
                transition={{ duration: 1.5, repeat: autoRefresh ? Infinity : 0, ease: "linear" }}
              >
                <Repeat className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </motion.div>
          
          {/* Environmental Context Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="mt-8 p-6 bg-gradient-to-r from-black/80 via-black/90 to-black/80 rounded-xl border border-white/20 backdrop-blur-xl"
          >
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
          </motion.div>
        </motion.div>

        {/* Elite Search Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          whileHover={{ scale: 1.01, y: -3 }}
        >
          <Card className="mb-8 bg-gradient-to-r from-black/90 via-black/95 to-black/90 border-white/30 backdrop-blur-xl shadow-2xl shadow-white/10 relative overflow-hidden">
            {/* Advanced holographic scan line */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-4"
              animate={{
                x: [-50, 500],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Pulsing border effect */}
            <motion.div
              className="absolute inset-0 border-2 border-white/20 rounded-lg"
              animate={{
                borderColor: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.5)', 'rgba(255,255,255,0.2)']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-4 text-white font-mono tracking-wider text-xl">
                <motion.div
                  animate={{ 
                    rotate: [0, 15, 0, -15, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 4, repeat: Infinity },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="relative"
                >
                  <Wand2 className="h-8 w-8 text-white drop-shadow-lg shadow-white/50" />
                  <motion.div
                    className="absolute inset-0 bg-white/20 rounded-full blur-md"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
                
                QUANTUM SEARCH MATRIX
                
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    opacity: { duration: 1.5, repeat: Infinity },
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                  }}
                  className="relative"
                >
                  <Stars className="h-6 w-6 text-white drop-shadow-lg" />
                  <motion.div
                    className="absolute inset-0 bg-white/20 rounded-full blur-sm"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.4, 0.7, 0.4]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
                
                {/* Status indicator */}
                <motion.div
                  className="ml-auto flex items-center gap-2"
                  animate={{
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.div
                    className="w-2 h-2 bg-green-400 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="text-green-400 text-sm font-mono">ONLINE</span>
                </motion.div>
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/15 via-white/8 to-white/15 rounded-lg blur-sm"
                    animate={{ 
                      opacity: [0.4, 0.8, 0.4],
                      scale: [1, 1.02, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute inset-0 border border-white/40 rounded-lg"
                    animate={{
                      borderColor: ['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.8)', 'rgba(255,255,255,0.4)']
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <Input
                    placeholder="⚡ Neural Search Protocol..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="relative bg-black/80 border-white/50 text-white placeholder:text-white/70 focus:border-white focus:ring-white/50 font-mono text-lg py-6 shadow-2xl shadow-white/10"
                  />
                  {/* Input glow effect */}
                  <motion.div
                    className="absolute -inset-2 bg-white/5 rounded-lg blur-md -z-10 group-hover:bg-white/10"
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/12 via-black/30 to-white/12 rounded-lg blur-sm"
                    animate={{ 
                      opacity: [0.4, 0.8, 0.4],
                      rotate: [0, 1, 0]
                    }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  />
                  <motion.div
                    className="absolute inset-0 border border-white/40 rounded-lg"
                    animate={{
                      borderColor: ['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.7)', 'rgba(255,255,255,0.4)']
                    }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  />
                  <Select value={selectedCelebrity} onValueChange={setSelectedCelebrity}>
                    <SelectTrigger className="relative bg-black/80 border-white/50 text-white focus:border-white font-mono text-lg py-6 shadow-2xl shadow-white/10">
                      <SelectValue placeholder="🎭 Target Celebrity Matrix" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/98 border-white/30 backdrop-blur-xl shadow-2xl shadow-white/20">
                      <SelectItem value="all" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🌟 All Celebrities</SelectItem>
                      <SelectItem value="rihanna" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">💎 Rihanna</SelectItem>
                      <SelectItem value="kimkardashian" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">👑 Kim Kardashian</SelectItem>
                      <SelectItem value="selenagomez" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">✨ Selena Gomez</SelectItem>
                      <SelectItem value="zendaya" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🌙 Zendaya</SelectItem>
                      <SelectItem value="beyonce" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">👸 Beyoncé</SelectItem>
                      <SelectItem value="cristiano" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">⚽ Cristiano Ronaldo</SelectItem>
                    </SelectContent>
                  </Select>
                  <motion.div
                    className="absolute -inset-2 bg-white/5 rounded-lg blur-md -z-10 group-hover:bg-white/10"
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-black/50 via-white/10 to-black/50 rounded-lg blur-sm"
                    animate={{ 
                      opacity: [0.4, 0.8, 0.4],
                      x: [0, 2, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  />
                  <motion.div
                    className="absolute inset-0 border border-white/40 rounded-lg"
                    animate={{
                      borderColor: ['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.6)', 'rgba(255,255,255,0.4)']
                    }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  />
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger className="relative bg-black/80 border-white/50 text-white focus:border-white font-mono text-lg py-6 shadow-2xl shadow-white/10">
                      <SelectValue placeholder="💎 Designer Brand Matrix" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/98 border-white/30 backdrop-blur-xl shadow-2xl shadow-white/20">
                      <SelectItem value="all" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🏆 All Luxury Brands</SelectItem>
                      <SelectItem value="hermes" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🐎 Hermès</SelectItem>
                      <SelectItem value="chanel" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">💋 Chanel</SelectItem>
                      <SelectItem value="gucci" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🐍 Gucci</SelectItem>
                      <SelectItem value="louis-vuitton" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">👜 Louis Vuitton</SelectItem>
                      <SelectItem value="bottega-veneta" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🔗 Bottega Veneta</SelectItem>
                    </SelectContent>
                  </Select>
                  <motion.div
                    className="absolute -inset-2 bg-white/5 rounded-lg blur-md -z-10 group-hover:bg-white/10"
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/8 via-black/40 to-white/8 rounded-lg blur-sm"
                    animate={{ 
                      opacity: [0.4, 0.8, 0.4],
                      y: [0, 1, 0]
                    }}
                    transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }}
                  />
                  <motion.div
                    className="absolute inset-0 border border-white/40 rounded-lg"
                    animate={{
                      borderColor: ['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.5)', 'rgba(255,255,255,0.4)']
                    }}
                    transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }}
                  />
                  <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                    <SelectTrigger className="relative bg-black/80 border-white/50 text-white focus:border-white font-mono text-lg py-6 shadow-2xl shadow-white/10">
                      <SelectValue placeholder="📱 Social Network Hub" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/98 border-white/30 backdrop-blur-xl shadow-2xl shadow-white/20">
                      <SelectItem value="all" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🌐 All Platforms</SelectItem>
                      <SelectItem value="instagram" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">📸 Instagram</SelectItem>
                      <SelectItem value="tiktok" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🎵 TikTok</SelectItem>
                      <SelectItem value="twitter" className="text-white focus:bg-white/15 font-mono text-lg py-3 hover:shadow-lg">🐦 Twitter</SelectItem>
                    </SelectContent>
                  </Select>
                  <motion.div
                    className="absolute -inset-2 bg-white/5 rounded-lg blur-md -z-10 group-hover:bg-white/10"
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </div>
              
              {/* Advanced Filter & Sort Panel */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-8 p-6 bg-gradient-to-r from-black/60 via-black/80 to-black/60 rounded-lg border border-white/20 backdrop-blur-lg"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white font-mono text-lg flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    ADVANCED FILTERS
                  </h3>
                  <div className="flex items-center gap-4">
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-black/60 border-white/30 text-white font-mono w-48">
                        <SelectValue placeholder="Sort By" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/95 border-white/20 backdrop-blur-lg">
                        <SelectItem value="trending" className="text-white focus:bg-white/10 font-mono">🔥 Trending</SelectItem>
                        <SelectItem value="newest" className="text-white focus:bg-white/10 font-mono">⏰ Newest</SelectItem>
                        <SelectItem value="expensive" className="text-white focus:bg-white/10 font-mono">💰 Most Expensive</SelectItem>
                        <SelectItem value="viral" className="text-white focus:bg-white/10 font-mono">📈 Most Viral</SelectItem>
                        <SelectItem value="influence" className="text-white focus:bg-white/10 font-mono">👑 High Influence</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg font-mono text-sm border border-white/30 hover:bg-white/20 transition-all duration-300"
                    >
                      <Download className="w-4 h-4" />
                      EXPORT
                    </motion.button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                  {[
                    { label: 'Luxury', icon: '💎', active: filterMode === 'luxury' },
                    { label: 'Streetwear', icon: '🔥', active: filterMode === 'streetwear' },
                    { label: 'Evening', icon: '🌙', active: filterMode === 'evening' },
                    { label: 'Casual', icon: '👕', active: filterMode === 'casual' },
                    { label: 'Red Carpet', icon: '🎭', active: filterMode === 'redcarpet' },
                    { label: 'Sport', icon: '⚡', active: filterMode === 'sport' },
                    { label: 'Vintage', icon: '🕰️', active: filterMode === 'vintage' },
                    { label: 'Avant-garde', icon: '🎨', active: filterMode === 'avantgarde' }
                  ].map((filter, index) => (
                    <motion.button
                      key={filter.label}
                      onClick={() => setFilterMode(filter.active ? 'all' : filter.label.toLowerCase())}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg font-mono text-sm transition-all duration-300 ${
                        filter.active
                        ? 'bg-white/20 text-white border-white/50 shadow-lg shadow-white/20'
                        : 'bg-black/40 text-white/70 border-white/20 hover:bg-white/10'
                      } border backdrop-blur-lg`}
                    >
                      <span className="text-2xl">{filter.icon}</span>
                      <span className="text-xs">{filter.label.toUpperCase()}</span>
                      {filter.active && (
                        <motion.div
                          className="w-2 h-2 bg-green-400 rounded-full"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.7, 1, 0.7]
                          }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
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
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="bg-gradient-to-br from-black/60 to-black/80 border-white/20 backdrop-blur-lg">
                        <div className="h-64 bg-gradient-to-br from-white/10 to-black/40 rounded-t-lg animate-pulse"></div>
                        <CardContent className="p-6">
                          <div className="h-4 bg-gradient-to-r from-white/20 to-black/30 rounded mb-3 animate-pulse"></div>
                          <div className="h-3 bg-gradient-to-r from-black/40 to-white/20 rounded animate-pulse"></div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {outfits?.map((outfit: IdentifiedOutfit, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onHoverStart={() => setHoveredItem(index)}
                      onHoverEnd={() => setHoveredItem(null)}
                      className="group"
                    >
                      <Card className="bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg hover:border-white/40 transition-all duration-300 overflow-hidden">
                        <div className="relative overflow-hidden">
                          <motion.img
                            src={`https://picsum.photos/400/300?random=${index}`}
                            alt={`${outfit.celebrityName} outfit`}
                            className="w-full h-64 object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute top-4 left-4 flex gap-2">
                            <Badge className="bg-gradient-to-r from-white/90 to-white/70 text-black font-bold tracking-wide backdrop-blur-lg">
                              {outfit.platform.toUpperCase()}
                            </Badge>
                            <Badge className="bg-gradient-to-r from-black/90 to-black/70 text-white border-white/30 font-mono tracking-wide backdrop-blur-lg">
                              ${outfit.totalValue.toLocaleString()}
                            </Badge>
                          </div>
                        </div>
                        
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Avatar className="h-12 w-12 border-2 border-white/30">
                              <AvatarImage src={`https://picsum.photos/100/100?random=${outfit.celebrityId}`} />
                              <AvatarFallback className="bg-gradient-to-br from-white/20 to-black/60 text-white font-bold">
                                {outfit.celebrityName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-bold text-white font-sans tracking-wide">{outfit.celebrityName}</h3>
                              <p className="text-sm text-white/80 font-mono">{formatDate(outfit.timestamp)}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 mb-4 text-sm text-white">
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              <span className="font-mono">{formatNumber(outfit.engagement.likes)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              <span className="font-mono">{formatNumber(outfit.engagement.comments)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Share className="h-4 w-4" />
                              <span className="font-mono">{formatNumber(outfit.engagement.shares)}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button className="w-full bg-gradient-to-r from-white to-white hover:from-white/90 hover:to-white text-black font-bold tracking-wide transition-all duration-300">
                                  <Eye className="h-4 w-4 mr-2" />
                                  DETAILED ANALYSIS
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-6xl bg-gradient-to-br from-black/95 to-black/90 border-white/20 text-white">
                                <DialogHeader>
                                  <DialogTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                    <Sparkles className="h-6 w-6" />
                                    {outfit.celebrityName} • Complete Style Analysis
                                  </DialogTitle>
                                </DialogHeader>
                                
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                                  {/* Main Image and Quick Stats */}
                                  <div className="space-y-4">
                                    <div className="relative">
                                      <img
                                        src={`https://picsum.photos/500/600?random=${index}`}
                                        alt={`${outfit.celebrityName} outfit`}
                                        className="w-full h-96 object-cover rounded-lg"
                                      />
                                      <div className="absolute top-4 right-4 space-y-2">
                                        <Badge className="bg-gradient-to-r from-white/90 to-white/70 text-black font-bold">
                                          {outfit.platform.toUpperCase()}
                                        </Badge>
                                        <Badge className="bg-gradient-to-r from-black/90 to-black/70 text-white border-white/30">
                                          ${outfit.totalValue.toLocaleString()}
                                        </Badge>
                                      </div>
                                    </div>
                                    
                                    {/* Engagement Metrics */}
                                    <Card className="bg-black/60 border-white/20">
                                      <CardHeader>
                                        <CardTitle className="text-white flex items-center gap-2">
                                          <BarChart3 className="h-5 w-5" />
                                          Social Impact
                                        </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                        <div className="grid grid-cols-3 gap-4 text-sm">
                                          <div className="text-center">
                                            <div className="flex items-center justify-center gap-1 text-white">
                                              <Heart className="h-4 w-4" />
                                              <span className="font-mono">{formatNumber(outfit.engagement.likes)}</span>
                                            </div>
                                            <p className="text-white/60">Likes</p>
                                          </div>
                                          <div className="text-center">
                                            <div className="flex items-center justify-center gap-1 text-white">
                                              <MessageCircle className="h-4 w-4" />
                                              <span className="font-mono">{formatNumber(outfit.engagement.comments)}</span>
                                            </div>
                                            <p className="text-white/60">Comments</p>
                                          </div>
                                          <div className="text-center">
                                            <div className="flex items-center justify-center gap-1 text-white">
                                              <Share className="h-4 w-4" />
                                              <span className="font-mono">{formatNumber(outfit.engagement.shares)}</span>
                                            </div>
                                            <p className="text-white/60">Shares</p>
                                          </div>
                                        </div>
                                        
                                        {/* Viral Score */}
                                        <div className="space-y-2">
                                          <div className="flex justify-between items-center">
                                            <span className="text-white/80">Viral Score</span>
                                            <span className="text-white font-mono">87%</span>
                                          </div>
                                          <Progress value={87} className="h-2" />
                                        </div>
                                        
                                        {/* Trend Influence */}
                                        <div className="space-y-2">
                                          <div className="flex justify-between items-center">
                                            <span className="text-white/80">Trend Influence</span>
                                            <span className="text-white font-mono">94%</span>
                                          </div>
                                          <Progress value={94} className="h-2" />
                                        </div>
                                      </CardContent>
                                    </Card>
                                  </div>
                                  
                                  {/* Detailed Breakdown */}
                                  <div className="space-y-4">
                                    {/* Outfit Context */}
                                    <Card className="bg-black/60 border-white/20">
                                      <CardHeader>
                                        <CardTitle className="text-white flex items-center gap-2">
                                          <Info className="h-5 w-5" />
                                          Context & Details
                                        </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-3">
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                          <div>
                                            <p className="text-white/60 flex items-center gap-1">
                                              <Calendar className="h-3 w-3" />
                                              Date
                                            </p>
                                            <p className="text-white font-mono">{formatDate(outfit.timestamp)}</p>
                                          </div>
                                          <div>
                                            <p className="text-white/60 flex items-center gap-1">
                                              <MapPin className="h-3 w-3" />
                                              Location
                                            </p>
                                            <p className="text-white">Beverly Hills, CA</p>
                                          </div>
                                          <div>
                                            <p className="text-white/60 flex items-center gap-1">
                                              <Star className="h-3 w-3" />
                                              Event
                                            </p>
                                            <p className="text-white">Red Carpet Premiere</p>
                                          </div>
                                          <div>
                                            <p className="text-white/60 flex items-center gap-1">
                                              <Camera className="h-3 w-3" />
                                              Photographer
                                            </p>
                                            <p className="text-white">Mario Testino</p>
                                          </div>
                                        </div>
                                        
                                        <Separator className="bg-white/20" />
                                        
                                        <div>
                                          <p className="text-white/60 mb-2">Style Categories</p>
                                          <div className="flex flex-wrap gap-2">
                                            {['Elegant', 'Minimalist', 'Luxury', 'Evening Wear'].map((style) => (
                                              <Badge key={style} variant="outline" className="border-white/30 text-white bg-black/40">
                                                {style}
                                              </Badge>
                                            ))}
                                          </div>
                                        </div>
                                      </CardContent>
                                    </Card>
                                    
                                    {/* Individual Items */}
                                    <Card className="bg-black/60 border-white/20">
                                      <CardHeader>
                                        <CardTitle className="text-white flex items-center gap-2">
                                          <Tag className="h-5 w-5" />
                                          Item Breakdown ({outfit.items.length} pieces)
                                        </CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                        {outfit.items.map((item, itemIndex) => (
                                          <div key={itemIndex} className="p-4 bg-black/40 rounded-lg border border-white/10">
                                            <div className="flex justify-between items-start mb-3">
                                              <div>
                                                <h4 className="text-white font-semibold">{item.brand}</h4>
                                                <p className="text-white/80 text-sm">{item.description}</p>
                                              </div>
                                              <div className="text-right">
                                                <p className="text-white font-mono">${item.purchaseLinks[0]?.price || 'N/A'}</p>
                                                <div className="flex items-center gap-1 mt-1">
                                                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                                  <span className="text-xs text-white/60">In Stock</span>
                                                </div>
                                              </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-4 text-xs text-white/60 mb-3">
                                              <div>
                                                <span>Type: </span>
                                                <span className="text-white">{item.type}</span>
                                              </div>
                                              <div>
                                                <span>Confidence: </span>
                                                <span className="text-white">{Math.round(item.confidence * 100)}%</span>
                                              </div>
                                            </div>
                                            
                                            <div className="flex gap-2">
                                              {item.purchaseLinks.slice(0, 3).map((link, linkIndex) => (
                                                <Button key={linkIndex} size="sm" variant="outline" className="bg-black/60 border-white/30 text-white hover:bg-white/10 font-mono text-xs">
                                                  <ExternalLink className="h-3 w-3 mr-1" />
                                                  {link.retailer}
                                                </Button>
                                              ))}
                                            </div>
                                          </div>
                                        ))}
                                      </CardContent>
                                    </Card>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            
                            <div className="grid grid-cols-2 gap-2">
                              {outfit.items[0]?.purchaseLinks.slice(0, 2).map((link, linkIndex) => (
                                <Button key={linkIndex} size="sm" variant="outline" className="bg-black/60 border-white/30 text-white hover:bg-white/10 font-mono text-xs tracking-wide">
                                  <ShoppingBag className="h-3 w-3 mr-1" />
                                  {link.retailer}
                                </Button>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="trending" className="space-y-6">
              {trending && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <Card className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-black/60 via-gray-900/70 to-black/60 border-white/20 backdrop-blur-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <TrendingUp className="h-5 w-5" />
                        VIRAL CELEBRITY ITEMS
                      </CardTitle>
                      <CardDescription className="text-gray-300 font-sans">
                        Most popular items worn by celebrities with 100K+ followers
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trending.trending?.slice(0, 10).map((item: any, index: number) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center justify-between p-4 bg-gradient-to-r from-white/5 to-gray-400/10 rounded-lg border border-white/10 backdrop-blur-lg"
                          >
                            <div className="flex-1">
                              <h4 className="font-semibold text-white font-sans">{item.item.brand}</h4>
                              <p className="text-sm text-gray-300 font-mono">{item.item.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="outline" className="bg-white/10 border-white/30 text-white font-mono text-xs">
                                  {item.item.type}
                                </Badge>
                                <span className="text-xs text-gray-400 font-mono">
                                  Worn by {item.wornBy.length} celebrities
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-white font-mono">#{index + 1}</div>
                              <div className="text-sm text-gray-400 font-mono">
                                {formatNumber(item.popularity)} engagement
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {/* Celebrity Influence Rankings */}
                <Card className="lg:col-span-2 bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <Users className="h-5 w-5" />
                      CELEBRITY INFLUENCE MATRIX
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: 'Rihanna', influence: 98, posts: 247, avgValue: 12500, growth: '+23%' },
                        { name: 'Kim Kardashian', influence: 95, posts: 189, avgValue: 8900, growth: '+18%' },
                        { name: 'Zendaya', influence: 92, posts: 156, avgValue: 7200, growth: '+31%' },
                        { name: 'Beyoncé', influence: 89, posts: 134, avgValue: 15600, growth: '+12%' },
                        { name: 'Selena Gomez', influence: 87, posts: 298, avgValue: 4300, growth: '+25%' }
                      ].map((celeb, index) => (
                        <div key={index} className="p-4 bg-black/40 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="text-white font-mono text-lg">#{index + 1}</div>
                              <Avatar className="h-10 w-10 border-2 border-white/30">
                                <AvatarImage src={`https://picsum.photos/100/100?random=${celeb.name}`} />
                                <AvatarFallback className="bg-gradient-to-br from-white/20 to-black/60 text-white font-bold">
                                  {celeb.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="text-white font-semibold">{celeb.name}</h4>
                                <p className="text-white/60 text-sm">{celeb.posts} fashion posts tracked</p>
                              </div>
                            </div>
                            <Badge className={`font-mono ${celeb.growth.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                              {celeb.growth}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-white/60">Influence Score</p>
                              <div className="flex items-center gap-2">
                                <Progress value={celeb.influence} className="flex-1 h-2" />
                                <span className="text-white font-mono">{celeb.influence}%</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-white/60">Avg Outfit Value</p>
                              <p className="text-white font-mono">${celeb.avgValue.toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Platform Performance */}
                <Card className="bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <BarChart3 className="h-5 w-5" />
                      PLATFORM ANALYTICS
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { platform: 'Instagram', posts: 1247, engagement: 2.3, revenue: 89000 },
                      { platform: 'TikTok', posts: 892, engagement: 4.7, revenue: 54000 },
                      { platform: 'Twitter', posts: 543, engagement: 1.2, revenue: 23000 }
                    ].map((platform, index) => (
                      <div key={index} className="p-3 bg-black/40 rounded-lg border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-semibold">{platform.platform}</h4>
                          <Badge className="bg-white/10 text-white font-mono">
                            {platform.posts} posts
                          </Badge>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-white/60">Engagement Rate</span>
                            <span className="text-white font-mono">{platform.engagement}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/60">Revenue Impact</span>
                            <span className="text-white font-mono">${platform.revenue.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Seasonal Trends */}
                <Card className="lg:col-span-3 bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <Clock className="h-5 w-5" />
                      SEASONAL TREND ANALYSIS
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {[
                        { season: 'Spring 2024', trend: 'Pastel Minimalism', growth: '+45%', items: 189 },
                        { season: 'Summer 2024', trend: 'Sustainable Luxury', growth: '+67%', items: 234 },
                        { season: 'Fall 2024', trend: 'Tech-Wear Fusion', growth: '+23%', items: 156 },
                        { season: 'Winter 2024', trend: 'Neo-Gothic Glam', growth: '+89%', items: 298 }
                      ].map((trend, index) => (
                        <div key={index} className="p-4 bg-black/40 rounded-lg border border-white/10">
                          <h4 className="text-white font-semibold mb-2">{trend.season}</h4>
                          <p className="text-white/80 text-sm mb-3">{trend.trend}</p>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-white/60">Growth</span>
                              <Badge className="bg-green-500/20 text-green-400 font-mono">
                                {trend.growth}
                              </Badge>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/60">Items Tracked</span>
                              <span className="text-white font-mono">{trend.items}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="brands" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {/* Top Performing Brands */}
                <Card className="lg:col-span-2 bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <Tag className="h-5 w-5" />
                      BRAND PERFORMANCE MATRIX
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { brand: 'Hermès', tier: 'Ultra-Luxury', frequency: 234, avgPrice: 8900, influence: 96, collaborations: 12 },
                        { brand: 'Chanel', tier: 'Luxury', frequency: 189, avgPrice: 6200, influence: 94, collaborations: 18 },
                        { brand: 'Gucci', tier: 'Luxury', frequency: 298, avgPrice: 3400, influence: 89, collaborations: 24 },
                        { brand: 'Bottega Veneta', tier: 'Luxury', frequency: 156, avgPrice: 4500, influence: 87, collaborations: 8 },
                        { brand: 'Louis Vuitton', tier: 'Luxury', frequency: 267, avgPrice: 5100, influence: 92, collaborations: 16 }
                      ].map((brand, index) => (
                        <div key={index} className="p-4 bg-black/40 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="text-white font-mono text-lg">#{index + 1}</div>
                              <div>
                                <h4 className="text-white font-semibold">{brand.brand}</h4>
                                <Badge variant="outline" className="border-white/30 text-white bg-black/40 text-xs">
                                  {brand.tier}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-white font-mono">{brand.frequency} appearances</p>
                              <p className="text-white/60 text-sm">${brand.avgPrice.toLocaleString()} avg</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-white/60">Celebrity Influence</p>
                              <div className="flex items-center gap-2">
                                <Progress value={brand.influence} className="flex-1 h-2" />
                                <span className="text-white font-mono">{brand.influence}%</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-white/60">Active Collaborations</p>
                              <p className="text-white font-mono">{brand.collaborations} partnerships</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Brand Categories */}
                <Card className="bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <DollarSign className="h-5 w-5" />
                      CATEGORY INSIGHTS
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { category: 'Handbags', count: 456, revenue: 234000, growth: '+34%' },
                      { category: 'Footwear', count: 298, revenue: 189000, growth: '+28%' },
                      { category: 'Jewelry', count: 234, revenue: 345000, growth: '+67%' },
                      { category: 'Outerwear', count: 189, revenue: 156000, growth: '+23%' },
                      { category: 'Dresses', count: 345, revenue: 198000, growth: '+45%' }
                    ].map((cat, index) => (
                      <div key={index} className="p-3 bg-black/40 rounded-lg border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-semibold">{cat.category}</h4>
                          <Badge className={`font-mono ${cat.growth.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {cat.growth}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-white/60">Items Tracked</span>
                            <span className="text-white font-mono">{cat.count}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/60">Revenue Impact</span>
                            <span className="text-white font-mono">${cat.revenue.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Price Range Analysis */}
                <Card className="lg:col-span-3 bg-gradient-to-br from-black/80 via-black/90 to-black/80 border-white/20 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <Target className="h-5 w-5" />
                      PRICE RANGE DISTRIBUTION
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {[
                        { range: '$100 - $500', percentage: 23, items: 892, engagement: 2.3 },
                        { range: '$500 - $2K', percentage: 34, items: 1247, engagement: 3.8 },
                        { range: '$2K - $10K', percentage: 28, items: 734, engagement: 5.2 },
                        { range: '$10K+', percentage: 15, items: 298, engagement: 8.7 }
                      ].map((range, index) => (
                        <div key={index} className="p-4 bg-black/40 rounded-lg border border-white/10">
                          <h4 className="text-white font-semibold mb-2">{range.range}</h4>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-white/60 text-sm">Market Share</span>
                                <span className="text-white font-mono text-sm">{range.percentage}%</span>
                              </div>
                              <Progress value={range.percentage} className="h-2" />
                            </div>
                            <div className="space-y-1 text-xs">
                              <div className="flex justify-between">
                                <span className="text-white/60">Items</span>
                                <span className="text-white font-mono">{range.items}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/60">Engagement</span>
                                <span className="text-white font-mono">{range.engagement}%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="ai-builder" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {/* AI Outfit Builder */}
                <Card className="bg-gradient-to-br from-purple-900/20 via-black/90 to-purple-900/20 border-purple-400/30 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      >
                        <Brain className="h-6 w-6 text-purple-400" />
                      </motion.div>
                      AI OUTFIT COMPOSER
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-white/80 text-sm font-mono">OCCASION</label>
                        <Select>
                          <SelectTrigger className="bg-black/60 border-purple-400/30 text-white">
                            <SelectValue placeholder="Select Event" />
                          </SelectTrigger>
                          <SelectContent className="bg-black/95 border-purple-400/20">
                            <SelectItem value="gala" className="text-white">🎭 Gala Event</SelectItem>
                            <SelectItem value="casual" className="text-white">👕 Casual Day</SelectItem>
                            <SelectItem value="business" className="text-white">💼 Business</SelectItem>
                            <SelectItem value="party" className="text-white">🎉 Party</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-white/80 text-sm font-mono">BUDGET</label>
                        <Select>
                          <SelectTrigger className="bg-black/60 border-purple-400/30 text-white">
                            <SelectValue placeholder="Price Range" />
                          </SelectTrigger>
                          <SelectContent className="bg-black/95 border-purple-400/20">
                            <SelectItem value="luxury" className="text-white">💎 Luxury ($10K+)</SelectItem>
                            <SelectItem value="premium" className="text-white">👑 Premium ($2K-10K)</SelectItem>
                            <SelectItem value="mid" className="text-white">🌟 Mid-Range ($500-2K)</SelectItem>
                            <SelectItem value="accessible" className="text-white">✨ Accessible ($100-500)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-mono rounded-lg shadow-xl hover:shadow-purple-500/25 transition-all duration-300"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        GENERATE AI OUTFIT
                      </div>
                    </motion.button>
                    
                    <div className="mt-6 p-4 bg-black/40 rounded-lg border border-purple-400/20">
                      <h4 className="text-purple-400 font-mono mb-3">AI SUGGESTIONS</h4>
                      <div className="space-y-3">
                        {[
                          { item: "Hermès Silk Blazer", confidence: 95, price: "$8,900" },
                          { item: "Saint Laurent Leather Pants", confidence: 89, price: "$3,200" },
                          { item: "Bottega Veneta Mini Bag", confidence: 92, price: "$2,400" }
                        ].map((suggestion, i) => (
                          <div key={i} className="flex items-center justify-between text-sm">
                            <span className="text-white">{suggestion.item}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-400 font-mono">{suggestion.confidence}%</span>
                              <span className="text-white/60">{suggestion.price}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Style DNA Analyzer */}
                <Card className="bg-gradient-to-br from-blue-900/20 via-black/90 to-blue-900/20 border-blue-400/30 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Fingerprint className="h-6 w-6 text-blue-400" />
                      </motion.div>
                      STYLE DNA SCANNER
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <motion.div
                        className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500/20 to-blue-700/20 rounded-full border-2 border-blue-400/50 flex items-center justify-center mb-4"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      >
                        <Camera className="w-8 h-8 text-blue-400" />
                      </motion.div>
                      <p className="text-white/80 text-sm font-mono">Upload photo for AI style analysis</p>
                      <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                        <Video className="w-4 h-4 mr-2" />
                        SCAN STYLE
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: "Classic", score: 78 },
                        { label: "Avant-garde", score: 45 },
                        { label: "Minimalist", score: 89 },
                        { label: "Bohemian", score: 23 }
                      ].map((style, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-white/80">{style.label}</span>
                            <span className="text-blue-400 font-mono">{style.score}%</span>
                          </div>
                          <Progress value={style.score} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="live-feed" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* Real-time Celebrity Feed */}
                <Card className="bg-gradient-to-br from-green-900/20 via-black/90 to-green-900/20 border-green-400/30 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Radar className="h-6 w-6 text-green-400" />
                      </motion.div>
                      LIVE CELEBRITY FEED
                      <Badge className="bg-green-500/20 text-green-400 border-green-400/50 ml-auto">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                        LIVE
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { celebrity: "Zendaya", time: "2 min ago", action: "Posted new outfit", platform: "Instagram", engagement: "2.1M" },
                        { celebrity: "Rihanna", time: "8 min ago", action: "Street style spotted", platform: "Paparazzi", engagement: "890K" },
                        { celebrity: "Kim K", time: "15 min ago", action: "Red carpet appearance", platform: "Getty", engagement: "3.2M" },
                        { celebrity: "Bella Hadid", time: "23 min ago", action: "Fashion week look", platform: "Vogue", engagement: "1.5M" }
                      ].map((update, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center justify-between p-4 bg-black/40 rounded-lg border border-green-400/20"
                        >
                          <div className="flex items-center gap-4">
                            <Avatar className="h-12 w-12 border-2 border-green-400/30">
                              <AvatarImage src={`https://picsum.photos/100/100?random=${i + 50}`} />
                              <AvatarFallback className="bg-green-400/20 text-green-400">
                                {update.celebrity.slice(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="text-white font-semibold">{update.celebrity}</h4>
                              <p className="text-white/70 text-sm">{update.action}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="border-green-400/30 text-green-400 text-xs">
                                  {update.platform}
                                </Badge>
                                <span className="text-white/50 text-xs">{update.time}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-green-400 font-mono">{update.engagement}</p>
                            <p className="text-white/50 text-xs">interactions</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-green-400 font-mono text-sm">Live monitoring 47 celebrities</span>
                      </div>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure Alerts
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Sharing & Export Tools */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-to-br from-orange-900/20 via-black/90 to-orange-900/20 border-orange-400/30 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <Globe className="h-5 w-5 text-orange-400" />
                        SOCIAL SHARING
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { platform: "Instagram", icon: "📸", color: "bg-pink-600" },
                          { platform: "TikTok", icon: "🎵", color: "bg-black" },
                          { platform: "Twitter", icon: "🐦", color: "bg-blue-600" },
                          { platform: "Pinterest", icon: "📌", color: "bg-red-600" }
                        ].map((social, i) => (
                          <motion.button
                            key={i}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center gap-2 p-3 ${social.color} text-white rounded-lg font-mono text-sm`}
                          >
                            <span>{social.icon}</span>
                            {social.platform}
                          </motion.button>
                        ))}
                      </div>
                      <Separator className="bg-orange-400/20" />
                      <div className="space-y-2">
                        <Button className="w-full bg-orange-600 hover:bg-orange-700">
                          <Bookmark className="w-4 h-4 mr-2" />
                          Save to Wishlist
                        </Button>
                        <Button variant="outline" className="w-full border-orange-400/30 text-orange-400">
                          <Download className="w-4 h-4 mr-2" />
                          Export Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-cyan-900/20 via-black/90 to-cyan-900/20 border-cyan-400/30 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <Palette className="h-5 w-5 text-cyan-400" />
                        COLOR PALETTE EXTRACT
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-5 gap-2">
                        {['#1a1a1a', '#8B4513', '#DAA520', '#F5F5DC', '#FFFFFF'].map((color, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ scale: 1.1 }}
                            className="h-12 rounded-lg cursor-pointer shadow-lg"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <div className="text-center">
                        <p className="text-cyan-400 text-sm font-mono mb-2">Dominant Colors</p>
                        <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700">
                          <Binary className="w-4 h-4 mr-2" />
                          Analyze Image
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="ar-studio" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* AR Try-On Studio */}
                <Card className="bg-gradient-to-br from-pink-900/20 via-black/90 to-pink-900/20 border-pink-400/30 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <motion.div
                        animate={{ rotateY: [0, 180, 360] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      >
                        <Gamepad2 className="h-6 w-6 text-pink-400" />
                      </motion.div>
                      AUGMENTED REALITY STUDIO
                      <Badge className="bg-pink-500/20 text-pink-400 border-pink-400/50 ml-auto">
                        <div className="w-2 h-2 bg-pink-400 rounded-full mr-2 animate-pulse" />
                        BETA
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="text-center">
                          <motion.div
                            className="w-48 h-64 mx-auto bg-gradient-to-br from-pink-500/20 to-pink-700/20 rounded-lg border-2 border-pink-400/50 flex items-center justify-center mb-4 relative overflow-hidden"
                            animate={{ 
                              borderColor: ['rgba(244,114,182,0.5)', 'rgba(244,114,182,0.8)', 'rgba(244,114,182,0.5)']
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Camera className="w-12 h-12 text-pink-400" />
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-400/20 to-transparent w-8"
                              animate={{
                                x: [-50, 250]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear"
                              }}
                            />
                          </motion.div>
                          <p className="text-white/80 text-sm font-mono mb-4">AR Virtual Try-On Camera</p>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                              <Camera className="w-4 h-4 mr-2" />
                              Start AR
                            </Button>
                            <Button variant="outline" className="border-pink-400/30 text-pink-400">
                              <Video className="w-4 h-4 mr-2" />
                              Record
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="text-pink-400 font-mono">AR FEATURES</h4>
                          {[
                            { feature: "Real-time Face Tracking", status: "Active" },
                            { feature: "3D Object Placement", status: "Ready" },
                            { feature: "Lighting Simulation", status: "Calibrated" },
                            { feature: "Motion Detection", status: "Online" }
                          ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-pink-400/20">
                              <span className="text-white text-sm">{item.feature}</span>
                              <Badge className="bg-green-500/20 text-green-400 border-green-400/50 text-xs">
                                {item.status}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="text-pink-400 font-mono">OUTFIT SELECTION</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { item: "Chanel Jacket", price: "$8,900", type: "jacket" },
                            { item: "Hermès Scarf", price: "$650", type: "accessory" },
                            { item: "Gucci Sunglasses", price: "$450", type: "eyewear" },
                            { item: "LV Handbag", price: "$3,200", type: "bag" }
                          ].map((outfit, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-3 bg-black/40 rounded-lg border border-pink-400/20 cursor-pointer hover:border-pink-400/50 transition-all duration-300"
                            >
                              <div className="w-full h-20 bg-gradient-to-br from-pink-500/10 to-pink-700/10 rounded mb-2 flex items-center justify-center">
                                <span className="text-2xl">
                                  {outfit.type === 'jacket' ? '🧥' : 
                                   outfit.type === 'accessory' ? '🧣' :
                                   outfit.type === 'eyewear' ? '🕶️' : '👜'}
                                </span>
                              </div>
                              <p className="text-white text-xs font-mono">{outfit.item}</p>
                              <p className="text-pink-400 text-xs">{outfit.price}</p>
                            </motion.div>
                          ))}
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="text-pink-400 font-mono">AR CONTROLS</h4>
                          <div className="grid grid-cols-3 gap-2">
                            <Button size="sm" className="bg-pink-600/20 border-pink-400/30 text-pink-400">
                              <RotateCw className="w-4 h-4" />
                            </Button>
                            <Button size="sm" className="bg-pink-600/20 border-pink-400/30 text-pink-400">
                              <Maximize className="w-4 h-4" />
                            </Button>
                            <Button size="sm" className="bg-pink-600/20 border-pink-400/30 text-pink-400">
                              <Shuffle className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AR Environment Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-to-br from-purple-900/20 via-black/90 to-purple-900/20 border-purple-400/30 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <Sun className="h-5 w-5 text-purple-400" />
                        LIGHTING STUDIO
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          { light: "Studio Lighting", intensity: 85 },
                          { light: "Natural Daylight", intensity: 72 },
                          { light: "Evening Ambiance", intensity: 45 },
                          { light: "Runway Spotlights", intensity: 95 }
                        ].map((lighting, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-white/80">{lighting.light}</span>
                              <span className="text-purple-400 font-mono">{lighting.intensity}%</span>
                            </div>
                            <Progress value={lighting.intensity} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-blue-900/20 via-black/90 to-blue-900/20 border-blue-400/30 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <Monitor className="h-5 w-5 text-blue-400" />
                        AR CALIBRATION
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-white/80 text-sm font-mono">RESOLUTION</label>
                          <Select>
                            <SelectTrigger className="bg-black/60 border-blue-400/30 text-white">
                              <SelectValue placeholder="4K Ultra" />
                            </SelectTrigger>
                            <SelectContent className="bg-black/95 border-blue-400/20">
                              <SelectItem value="4k" className="text-white">4K Ultra HD</SelectItem>
                              <SelectItem value="1080p" className="text-white">1080p Full HD</SelectItem>
                              <SelectItem value="720p" className="text-white">720p HD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-white/80 text-sm font-mono">FRAMERATE</label>
                          <Select>
                            <SelectTrigger className="bg-black/60 border-blue-400/30 text-white">
                              <SelectValue placeholder="60 FPS" />
                            </SelectTrigger>
                            <SelectContent className="bg-black/95 border-blue-400/20">
                              <SelectItem value="60fps" className="text-white">60 FPS</SelectItem>
                              <SelectItem value="30fps" className="text-white">30 FPS</SelectItem>
                              <SelectItem value="24fps" className="text-white">24 FPS</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        <Settings className="w-4 h-4 mr-2" />
                        Calibrate Sensors
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="neural" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* Neural Network Visualization */}
                <Card className="bg-gradient-to-br from-yellow-900/20 via-black/90 to-yellow-900/20 border-yellow-400/30 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360]
                        }}
                        transition={{ 
                          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                          rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                        }}
                      >
                        <Lightning className="h-6 w-6 text-yellow-400" />
                      </motion.div>
                      NEURAL FASHION NETWORK
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-400/50 ml-auto">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse" />
                        ACTIVE
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-yellow-400 font-mono">NETWORK LAYERS</h4>
                        <div className="space-y-3">
                          {[
                            { layer: "Input Layer", nodes: 2048, activation: 100 },
                            { layer: "Feature Extraction", nodes: 1024, activation: 87 },
                            { layer: "Pattern Recognition", nodes: 512, activation: 93 },
                            { layer: "Style Classification", nodes: 256, activation: 78 },
                            { layer: "Trend Prediction", nodes: 128, activation: 82 },
                            { layer: "Output Layer", nodes: 64, activation: 95 }
                          ].map((layer, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="p-4 bg-black/40 rounded-lg border border-yellow-400/20"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-white font-mono text-sm">{layer.layer}</span>
                                <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">
                                  {layer.nodes} nodes
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <Progress value={layer.activation} className="flex-1 h-2" />
                                <span className="text-yellow-400 font-mono text-xs">{layer.activation}%</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="text-yellow-400 font-mono">PROCESSING METRICS</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { metric: "Processing Speed", value: "2.3ms", status: "optimal" },
                            { metric: "Accuracy Rate", value: "97.8%", status: "excellent" },
                            { metric: "Memory Usage", value: "1.2GB", status: "normal" },
                            { metric: "GPU Utilization", value: "84%", status: "high" },
                            { metric: "Network Latency", value: "12ms", status: "low" },
                            { metric: "Confidence Score", value: "95.6%", status: "high" }
                          ].map((metric, i) => (
                            <div key={i} className="p-3 bg-black/40 rounded-lg border border-yellow-400/20">
                              <p className="text-white/80 text-xs font-mono">{metric.metric}</p>
                              <p className="text-yellow-400 font-mono text-lg">{metric.value}</p>
                              <Badge className={`text-xs ${
                                metric.status === 'excellent' ? 'bg-green-500/20 text-green-400' :
                                metric.status === 'optimal' ? 'bg-blue-500/20 text-blue-400' :
                                metric.status === 'high' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-white/20 text-white'
                              }`}>
                                {metric.status}
                              </Badge>
                            </div>
                          ))}
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="text-yellow-400 font-mono">LEARNING PROGRESS</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-white/80">Training Epochs</span>
                              <span className="text-yellow-400 font-mono">847/1000</span>
                            </div>
                            <Progress value={84.7} className="h-2" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-white/80">Model Refinement</span>
                              <span className="text-yellow-400 font-mono">92.3%</span>
                            </div>
                            <Progress value={92.3} className="h-2" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <Button className="bg-yellow-600 hover:bg-yellow-700">
                        <Play className="w-4 h-4 mr-2" />
                        Start Training
                      </Button>
                      <Button variant="outline" className="border-yellow-400/30 text-yellow-400">
                        <Pause className="w-4 h-4 mr-2" />
                        Pause Process
                      </Button>
                      <Button variant="outline" className="border-yellow-400/30 text-yellow-400">
                        <Download className="w-4 h-4 mr-2" />
                        Export Model
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Predictive Analytics Dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-to-br from-indigo-900/20 via-black/90 to-indigo-900/20 border-indigo-400/30 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <BarChart3 className="h-5 w-5 text-indigo-400" />
                        TREND PREDICTIONS
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { trend: "Y2K Revival", probability: 89, timeline: "2-3 months" },
                        { trend: "Sustainable Materials", probability: 94, timeline: "1-2 months" },
                        { trend: "Neon Accessories", probability: 67, timeline: "4-6 months" },
                        { trend: "Oversized Blazers", probability: 82, timeline: "1 month" }
                      ].map((prediction, i) => (
                        <div key={i} className="p-3 bg-black/40 rounded-lg border border-indigo-400/20">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-white text-sm">{prediction.trend}</span>
                            <Badge className="bg-indigo-500/20 text-indigo-400 text-xs">
                              {prediction.timeline}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={prediction.probability} className="flex-1 h-2" />
                            <span className="text-indigo-400 font-mono text-xs">{prediction.probability}%</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-emerald-900/20 via-black/90 to-emerald-900/20 border-emerald-400/30 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <Shield className="h-5 w-5 text-emerald-400" />
                        MODEL SECURITY
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          { security: "Data Encryption", status: "AES-256", active: true },
                          { security: "Access Control", status: "Multi-Factor", active: true },
                          { security: "Model Integrity", status: "Verified", active: true },
                          { security: "Privacy Shield", status: "GDPR Compliant", active: true }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-emerald-400/20">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${item.active ? 'bg-emerald-400' : 'bg-red-400'} animate-pulse`} />
                              <span className="text-white text-sm">{item.security}</span>
                            </div>
                            <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
                              {item.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      
                      <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                        <Lock className="w-4 h-4 mr-2" />
                        Security Audit
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}