import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, TrendingUp, Star, Crown, DollarSign, Users, Target, Zap, Award, Calendar, 
  Clock, ArrowUp, ArrowDown, Brain, Rocket, Globe, Shield, Trophy, Flame, Eye, 
  BarChart3, Coins, Timer, AlertTriangle, CheckCircle, XCircle, Activity, LineChart, 
  PieChart, Sparkles, Bot, Wallet, CreditCard, Gamepad2, Share2, MessageCircle, 
  ThumbsUp, Bookmark, RefreshCw, Filter, SortAsc, TrendingDown, Percent, Play, 
  Pause, Volume2, VolumeX, Maximize, Monitor, Smartphone, Radio, Cast, Hash,
  Gift, Gem, Lock, Unlock, Bell, Settings, MoreHorizontal, ChevronDown, ChevronUp,
  Plus, Minus, X, Check, Home, Library, Headphones, SkipBack, SkipForward,
  Shuffle, Repeat, Menu, Disc, Lightbulb, Flag, PhoneCall, Mail, ExternalLink,
  Wifi, Bluetooth, Battery, Signal, VolumeOff, AlarmClock, CalendarDays, History,
  Archive, Layers, Grid, List, Copy, Link, Save, Edit, Trash2, Upload, Download,
  Info, HelpCircle, Crosshair, Navigation, MapPin, Compass, Database, Server,
  Cloud, CloudRain, Sun, Moon, Sunrise, Sunset, Wind, Thermometer, Droplets,
  Snowflake, Umbrella, Gauge, Radar, Satellite, Telescope, Microscope, Atom,
  Dna, Fingerprint, Scan, QrCode, Barcode, CameraOff, MicOff, VideoOff,
  WifiOff, BluetoothOff, AirplayOff, CastOff, PowerOff, Power, Cpu, Memory,
  HardDrive, Usb, Ethernet, Mouse, Keyboard, Printer, Scanner, Webcam, Gamepad,
  Joystick, Controller, Headset, Speaker, Microphone, Radio as RadioIcon,
  Tv, Monitor as MonitorIcon, Tablet, Watch, Smartphone as SmartphoneIcon
} from "lucide-react";
import { FaTiktok, FaDiscord, FaTwitch, FaSnapchat, FaInstagram, FaYoutube, FaTwitter, FaFacebook, FaReddit, FaPinterest, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

// Enhanced interfaces for sophisticated prediction market platform
interface EnhancedPredictionMarket {
  id: string;
  title: string;
  description: string;
  extendedDescription: string;
  category: 'trend' | 'celebrity' | 'brand' | 'event' | 'season' | 'crypto' | 'ai-generated' | 'real-time' | 'social-sentiment' | 'sustainability' | 'luxury' | 'streetwear';
  subcategory: string;
  endDate: string;
  startDate: string;
  totalVolume: number;
  participants: number;
  uniqueParticipants: number;
  dailyVolume: number;
  weeklyVolume: number;
  options: {
    id: string;
    text: string;
    extendedText: string;
    odds: number;
    impliedProbability: number;
    volume: number;
    percentage: number;
    color: string;
    aiConfidence?: number;
    socialMentions?: number;
    expertEndorsements?: number;
    influencerSupport?: number;
    mediaArticles?: number;
    historicalAccuracy?: number;
    momentumScore?: number;
    volatilityRisk?: number;
    liquidityDepth?: number;
    smartMoneyPosition?: number;
    retailPosition?: number;
  }[];
  status: 'active' | 'ending_soon' | 'resolved' | 'upcoming' | 'live' | 'paused' | 'drawing' | 'disputed';
  featured: boolean;
  trending: boolean;
  creator: string;
  creatorAvatar: string;
  creatorRep: number;
  creatorBadge: string;
  rewards: {
    winner: string;
    participants: string;
    accuracy: string;
    streakBonus: string;
    expertBadge: string;
    tierBonus: string;
    socialBonus: string;
    earlyAdopterBonus: string;
  };
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'expert' | 'legendary';
  riskLevel: 'low' | 'medium' | 'high' | 'extreme';
  timeframe: 'short' | 'medium' | 'long' | 'ultra-long';
  verification: {
    method: string;
    source: string;
    reliability: number;
    independentVerifiers: string[];
    blockchain: boolean;
  };
  aiAnalysis?: {
    confidence: number;
    prediction: string;
    reasoning: string;
    dataPoints: string[];
    modelAccuracy: number;
    lastUpdated: Date;
    predictionStrength: 'weak' | 'moderate' | 'strong' | 'very-strong';
    factorsConsidered: string[];
    riskFactors: string[];
    opportunityFactors: string[];
  };
  socialBuzz?: {
    twitterMentions: number;
    instagramPosts: number;
    tiktokViews: number;
    redditDiscussions: number;
    youtubeVideos: number;
    sentiment: 'bullish' | 'bearish' | 'neutral' | 'volatile';
    sentimentScore: number;
    influencerEngagement: number;
    viralityScore: number;
    hashtagTrending: string[];
    topInfluencers: string[];
  };
  expertOpinions?: {
    name: string;
    title: string;
    company: string;
    prediction: string;
    confidence: number;
    reasoning: string;
    avatar: string;
    reputation: number;
    trackRecord: number;
    specialization: string[];
    verified: boolean;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  }[];
  realTimeData?: {
    priceMovement: number;
    volumeChange: number;
    momentumScore: number;
    volatilityIndex: number;
    liquidityRatio: number;
    orderBookDepth: number;
    marketCap: number;
    circulatingSupply: number;
    lastTrade: Date;
    averageTradeSize: number;
    bigPlayerActivity: number;
    retailActivity: number;
  };
  marketMakers?: {
    name: string;
    reputation: number;
    liquidityProvided: number;
    spread: number;
    reliability: number;
  }[];
  insurancePool?: number;
  liquidityScore: number;
  volatilityIndex: number;
  trustScore: number;
  transparencyScore: number;
  fairnessRating: number;
  communityRating: number;
  historicalData?: {
    similarPredictions: string[];
    accuracyRate: number;
    averageReturn: number;
    bestPerformers: string[];
    worstPerformers: string[];
  };
  multimedia?: {
    images: string[];
    videos: string[];
    livestreams: string[];
    podcasts: string[];
    articles: string[];
    infographics: string[];
  };
  collaborations?: {
    brands: string[];
    influencers: string[];
    experts: string[];
    institutions: string[];
    mediaPartners: string[];
  };
  gameification?: {
    achievements: string[];
    leaderboards: string[];
    challenges: string[];
    tournaments: string[];
    seasonalEvents: string[];
  };
  smartContracts?: {
    address: string;
    network: string;
    verified: boolean;
    audited: boolean;
    auditor: string;
    escrow: boolean;
    automation: boolean;
  };
  regulations?: {
    compliant: boolean;
    jurisdiction: string[];
    licenses: string[];
    restrictions: string[];
    warnings: string[];
  };
}

interface MarketAnalytics {
  totalMarketCap: number;
  dailyVolume: number;
  activeUsers: number;
  totalPredictions: number;
  accuracyRate: number;
  avgReturnRate: number;
  topPerformers: string[];
  trendingCategories: string[];
  marketSentiment: 'bullish' | 'bearish' | 'neutral';
  volatilityIndex: number;
  liquidityScore: number;
  newUserGrowth: number;
  retentionRate: number;
}

interface UserPortfolio {
  totalValue: number;
  unrealizedPnL: number;
  realizedPnL: number;
  totalReturn: number;
  winRate: number;
  averageHoldTime: number;
  bestPrediction: string;
  worstPrediction: string;
  activeBets: number;
  totalBets: number;
  rank: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  badges: string[];
  achievements: string[];
  streakCount: number;
  maxStreak: number;
  referralCode: string;
  referralEarnings: number;
  socialFollowers: number;
  reputation: number;
}

interface LiveEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  startTime: Date;
  endTime: Date;
  participants: number;
  streamUrl: string;
  status: 'upcoming' | 'live' | 'ended';
  featured: boolean;
  prizes: string[];
  sponsors: string[];
  hosts: string[];
}

export default function FashionPredictionMarket() {
  const { toast } = useToast();

  // Enhanced state management
  const [activeTab, setActiveTab] = useState("trending");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedRisk, setSelectedRisk] = useState<string>("all");
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>("all");
  const [sortBy, setSortBy] = useState("volume");
  const [viewMode, setViewMode] = useState<"cards" | "list" | "grid">("cards");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBet, setSelectedBet] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState("");
  const [autoTradeEnabled, setAutoTradeEnabled] = useState(false);
  const [riskLevel, setRiskLevel] = useState([50]);
  const [showAIAnalysis, setShowAIAnalysis] = useState(true);
  const [showExpertOpinions, setShowExpertOpinions] = useState(true);
  const [showSocialSentiment, setShowSocialSentiment] = useState(true);
  const [portfolioMode, setPortfolioMode] = useState(false);
  const [liveDataEnabled, setLiveDataEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showMarketModal, setShowMarketModal] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState<EnhancedPredictionMarket | null>(null);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [favoriteMarkets, setFavoriteMarkets] = useState<string[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [realTimeStats, setRealTimeStats] = useState<MarketAnalytics>({
    totalMarketCap: 12847392,
    dailyVolume: 2847293,
    activeUsers: 45829,
    totalPredictions: 189473,
    accuracyRate: 73.8,
    avgReturnRate: 127.4,
    topPerformers: ["@fashionoracle", "@trendwatcher", "@cryptofashion"],
    trendingCategories: ["celebrity", "luxury", "crypto"],
    marketSentiment: "bullish",
    volatilityIndex: 42.3,
    liquidityScore: 87.6,
    newUserGrowth: 23.7,
    retentionRate: 78.4
  });
  const [userPortfolio, setUserPortfolio] = useState<UserPortfolio>({
    totalValue: 15847,
    unrealizedPnL: 2847,
    realizedPnL: 1294,
    totalReturn: 34.7,
    winRate: 68.3,
    averageHoldTime: 72,
    bestPrediction: "Balenciaga Stock Surge",
    worstPrediction: "Copenhagen vs Milan",
    activeBets: 12,
    totalBets: 89,
    rank: 247,
    tier: "gold",
    badges: ["Early Adopter", "Trend Spotter", "Risk Taker", "Social Butterfly"],
    achievements: ["First Win", "10 Win Streak", "High Roller", "Crystal Ball"],
    streakCount: 7,
    maxStreak: 15,
    referralCode: "FASHION2024",
    referralEarnings: 847,
    socialFollowers: 2847,
    reputation: 87
  });
  const [liveEvents, setLiveEvents] = useState<LiveEvent[]>([
    {
      id: "live-1",
      title: "Fashion Week Predictions Championship",
      description: "Real-time predictions during Milan Fashion Week with live expert commentary",
      category: "event",
      startTime: new Date(Date.now() + 30 * 60 * 1000),
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      participants: 12847,
      streamUrl: "https://live.example.com/fashion-championship",
      status: "upcoming",
      featured: true,
      prizes: ["$10,000 Grand Prize", "Expert Badges", "Premium Membership"],
      sponsors: ["Vogue", "Harper's Bazaar", "Elle"],
      hosts: ["Fashion Oracle", "Trend Master"]
    }
  ]);

  // Real-time updates simulation
  useEffect(() => {
    if (liveDataEnabled) {
      const interval = setInterval(() => {
        setRealTimeStats(prev => ({
          totalMarketCap: prev.totalMarketCap + Math.floor(Math.random() * 10000 - 5000),
          dailyVolume: prev.dailyVolume + Math.floor(Math.random() * 50000),
          activeUsers: prev.activeUsers + Math.floor(Math.random() * 100 - 50),
          totalPredictions: prev.totalPredictions + Math.floor(Math.random() * 20),
          accuracyRate: Math.max(60, Math.min(90, prev.accuracyRate + (Math.random() - 0.5) * 0.5)),
          avgReturnRate: Math.max(80, Math.min(200, prev.avgReturnRate + (Math.random() - 0.5) * 2)),
          topPerformers: prev.topPerformers,
          trendingCategories: prev.trendingCategories,
          marketSentiment: prev.marketSentiment,
          volatilityIndex: Math.max(20, Math.min(80, prev.volatilityIndex + (Math.random() - 0.5) * 2)),
          liquidityScore: Math.max(70, Math.min(100, prev.liquidityScore + (Math.random() - 0.5) * 0.5)),
          newUserGrowth: Math.max(10, Math.min(50, prev.newUserGrowth + (Math.random() - 0.5) * 1)),
          retentionRate: Math.max(60, Math.min(90, prev.retentionRate + (Math.random() - 0.5) * 0.3))
        }));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [liveDataEnabled]);

  // Enhanced sample data
  const enhancedPredictionMarkets: EnhancedPredictionMarket[] = [
    {
      id: "1",
      title: "Will Balenciaga's Stock Soar 25% After Demna's Revolutionary AI Collection?",
      description: "Predict if Balenciaga's market cap will surge following their groundbreaking AI-generated fashion collection debut",
      extendedDescription: "Demna Gvasalia has partnered with leading AI companies to create the world's first fully AI-designed luxury collection. This unprecedented move could revolutionize fashion design and significantly impact Balenciaga's stock performance. Historical data shows similar innovation announcements have led to 15-40% stock increases in the luxury sector.",
      category: "brand",
      subcategory: "luxury-innovation",
      endDate: "2025-02-15",
      startDate: "2024-12-20",
      totalVolume: 1847392,
      participants: 8473,
      uniqueParticipants: 8473,
      dailyVolume: 284739,
      weeklyVolume: 847293,
      options: [
        { 
          id: "yes", 
          text: "Yes, 25%+ surge", 
          extendedText: "Balenciaga stock will increase by 25% or more within 30 days of collection announcement",
          odds: 2.8, 
          impliedProbability: 35.7,
          volume: 1108435, 
          percentage: 60, 
          color: "bg-green-500",
          aiConfidence: 78,
          socialMentions: 47382,
          expertEndorsements: 23,
          influencerSupport: 89,
          mediaArticles: 156,
          historicalAccuracy: 82,
          momentumScore: 87,
          volatilityRisk: 45,
          liquidityDepth: 92,
          smartMoneyPosition: 67,
          retailPosition: 58
        },
        { 
          id: "no", 
          text: "No, less than 25%", 
          extendedText: "Balenciaga stock will increase by less than 25% or remain stable/decline",
          odds: 1.6, 
          impliedProbability: 62.5,
          volume: 738957, 
          percentage: 40, 
          color: "bg-red-500",
          aiConfidence: 68,
          socialMentions: 29847,
          expertEndorsements: 15,
          influencerSupport: 34,
          mediaArticles: 89,
          historicalAccuracy: 75,
          momentumScore: 34,
          volatilityRisk: 32,
          liquidityDepth: 78,
          smartMoneyPosition: 43,
          retailPosition: 52
        }
      ],
      status: "active",
      featured: true,
      trending: true,
      creator: "@fashionoracle",
      creatorAvatar: "🔮",
      creatorRep: 9847,
      creatorBadge: "Diamond Prophet",
      rewards: {
        winner: "Up to 3.2x return + NFT",
        participants: "15 PERSONA tokens",
        accuracy: "AI Innovation badge",
        streakBonus: "25% multiplier",
        expertBadge: "Luxury Tech Expert",
        tierBonus: "VIP status upgrade",
        socialBonus: "Influencer collab",
        earlyAdopterBonus: "Exclusive merch"
      },
      tags: ["luxury", "AI", "innovation", "Balenciaga", "tech-fashion", "breakthrough"],
      difficulty: "expert",
      riskLevel: "high",
      timeframe: "medium",
      verification: {
        method: "Stock exchange API + Financial reports",
        source: "NYSE, Financial Times, Kering Group",
        reliability: 98,
        independentVerifiers: ["Bloomberg", "Reuters", "Financial Times"],
        blockchain: true
      },
      aiAnalysis: {
        confidence: 78,
        prediction: "Moderate bullish outlook with high volatility expected",
        reasoning: "AI fashion represents a paradigm shift. Historical luxury innovation launches show strong correlation with stock performance. However, market saturation and economic headwinds present risks.",
        dataPoints: ["Historical luxury innovation launches", "AI adoption in fashion", "Balenciaga brand sentiment", "Market volatility indices"],
        modelAccuracy: 84,
        lastUpdated: new Date(),
        predictionStrength: "strong",
        factorsConsidered: ["Brand reputation recovery", "AI market excitement", "Luxury market trends", "Social media buzz"],
        riskFactors: ["Economic uncertainty", "AI skepticism", "Brand controversy history", "Market oversaturation"],
        opportunityFactors: ["First-mover advantage", "Tech partnership value", "Media attention", "Innovation premium"]
      },
      socialBuzz: {
        twitterMentions: 47382,
        instagramPosts: 28947,
        tiktokViews: 2847392,
        redditDiscussions: 8473,
        youtubeVideos: 247,
        sentiment: "bullish",
        sentimentScore: 7.8,
        influencerEngagement: 89,
        viralityScore: 92,
        hashtagTrending: ["#BalenciagaAI", "#FutureOfFashion", "#TechLuxury"],
        topInfluencers: ["@techfashionista", "@luxuryinsider", "@aiexpert"]
      },
      expertOpinions: [
        {
          name: "Anna Wintour",
          title: "Editor-in-Chief",
          company: "Vogue",
          prediction: "Revolutionary move will set new industry standards",
          confidence: 85,
          reasoning: "AI integration in luxury fashion represents the next evolution of design. Demna's vision combined with cutting-edge technology could redefine creative processes.",
          avatar: "👑",
          reputation: 98,
          trackRecord: 92,
          specialization: ["luxury-fashion", "innovation", "brand-strategy"],
          verified: true,
          tier: "diamond"
        },
        {
          name: "Luca Solca",
          title: "Senior Analyst",
          company: "Bernstein",
          prediction: "25-30% stock increase likely within 6 months",
          confidence: 78,
          reasoning: "Innovation premiums in luxury goods typically range 20-35%. Balenciaga's AI collection could capture significant market attention and drive sales.",
          avatar: "📊",
          reputation: 87,
          trackRecord: 83,
          specialization: ["luxury-markets", "financial-analysis", "brand-valuation"],
          verified: true,
          tier: "platinum"
        }
      ],
      realTimeData: {
        priceMovement: 12.4,
        volumeChange: 234.7,
        momentumScore: 87,
        volatilityIndex: 45,
        liquidityRatio: 92,
        orderBookDepth: 1847392,
        marketCap: 847392847,
        circulatingSupply: 2847392,
        lastTrade: new Date(),
        averageTradeSize: 2847,
        bigPlayerActivity: 67,
        retailActivity: 58
      },
      liquidityScore: 92,
      volatilityIndex: 45,
      trustScore: 96,
      transparencyScore: 94,
      fairnessRating: 91,
      communityRating: 88,
      historicalData: {
        similarPredictions: ["Louis Vuitton NFT Launch", "Gucci Metaverse Entry", "Prada Tech Collaboration"],
        accuracyRate: 82,
        averageReturn: 156.7,
        bestPerformers: ["@luxurytrader", "@fashiontech", "@innovationking"],
        worstPerformers: ["@traditionalist", "@skeptic2024", "@boringbets"]
      },
      smartContracts: {
        address: "0x123...abc",
        network: "Ethereum",
        verified: true,
        audited: true,
        auditor: "OpenZeppelin",
        escrow: true,
        automation: true
      }
    },
    {
      id: "2",
      title: "Which Revolutionary Color Will Dominate Spring 2025: AI-Predicted vs Human Intuition?",
      description: "AI models vs fashion experts predict the most prominent color trend across major fashion weeks",
      extendedDescription: "Our advanced AI has analyzed millions of runway images, social media posts, and cultural data to predict Spring 2025's dominant color. Fashion experts have made their predictions based on traditional trend forecasting. This unique AI vs Human challenge offers unprecedented insight into the future of trend prediction.",
      category: "trend",
      subcategory: "seasonal-colors",
      endDate: "2025-03-20",
      startDate: "2025-01-01",
      totalVolume: 1294738,
      participants: 15847,
      uniqueParticipants: 15847,
      dailyVolume: 184729,
      weeklyVolume: 574829,
      options: [
        { 
          id: "ai-electric", 
          text: "AI Pick: Electric Coral", 
          extendedText: "AI-predicted Electric Coral based on social sentiment analysis and cultural trend mapping",
          odds: 3.2, 
          impliedProbability: 31.3,
          volume: 402313, 
          percentage: 31, 
          color: "bg-orange-500",
          aiConfidence: 94,
          socialMentions: 38472,
          expertEndorsements: 12,
          influencerSupport: 76,
          mediaArticles: 89,
          historicalAccuracy: 88,
          momentumScore: 92,
          volatilityRisk: 34,
          liquidityDepth: 87,
          smartMoneyPosition: 78,
          retailPosition: 62
        },
        { 
          id: "expert-sage", 
          text: "Expert Pick: Sage Green", 
          extendedText: "Fashion expert consensus on Sage Green based on sustainability trends and natural aesthetics",
          odds: 2.8, 
          impliedProbability: 35.7,
          volume: 462604, 
          percentage: 36, 
          color: "bg-green-600",
          aiConfidence: 72,
          socialMentions: 42847,
          expertEndorsements: 28,
          influencerSupport: 84,
          mediaArticles: 156,
          historicalAccuracy: 79,
          momentumScore: 81,
          volatilityRisk: 28,
          liquidityDepth: 91,
          smartMoneyPosition: 69,
          retailPosition: 73
        },
        { 
          id: "wildcard-purple", 
          text: "Wildcard: Digital Purple", 
          extendedText: "Neither AI nor experts predicted this - pure market sentiment and influencer-driven trend",
          odds: 4.1, 
          impliedProbability: 24.4,
          volume: 315527, 
          percentage: 24, 
          color: "bg-purple-500",
          aiConfidence: 45,
          socialMentions: 28947,
          expertEndorsements: 8,
          influencerSupport: 91,
          mediaArticles: 67,
          historicalAccuracy: 65,
          momentumScore: 89,
          volatilityRisk: 52,
          liquidityDepth: 73,
          smartMoneyPosition: 34,
          retailPosition: 87
        },
        { 
          id: "other", 
          text: "Something Else Entirely", 
          extendedText: "A completely unexpected color trend emerges that no one predicted",
          odds: 6.8, 
          impliedProbability: 14.7,
          volume: 114294, 
          percentage: 9, 
          color: "bg-gray-600",
          aiConfidence: 23,
          socialMentions: 8472,
          expertEndorsements: 3,
          influencerSupport: 34,
          mediaArticles: 23,
          historicalAccuracy: 42,
          momentumScore: 23,
          volatilityRisk: 78,
          liquidityDepth: 45,
          smartMoneyPosition: 12,
          retailPosition: 18
        }
      ],
      status: "active",
      featured: true,
      trending: true,
      creator: "@colorwizard",
      creatorAvatar: "🎨",
      creatorRep: 8472,
      creatorBadge: "Color Prophet",
      rewards: {
        winner: "Up to 7.2x return + Color Lab Tour",
        participants: "20 PERSONA tokens",
        accuracy: "Trend Forecaster badge",
        streakBonus: "30% multiplier",
        expertBadge: "Color Oracle",
        tierBonus: "Pantone partnership",
        socialBonus: "Designer studio visit",
        earlyAdopterBonus: "Custom color palette"
      },
      tags: ["colors", "trends", "AI-vs-human", "pantone", "seasonal", "prediction-battle"],
      difficulty: "intermediate",
      riskLevel: "medium",
      timeframe: "long",
      verification: {
        method: "Fashion week analysis + Color institute data",
        source: "Pantone, Fashion Weeks, Color Marketing Group",
        reliability: 92,
        independentVerifiers: ["Pantone Institute", "Fashion Week databases", "Color analysts"],
        blockchain: true
      },
      aiAnalysis: {
        confidence: 94,
        prediction: "Electric Coral shows strongest algorithmic signals",
        reasoning: "Social media sentiment analysis shows 340% increase in coral-related posts. Cultural data indicates 'digital warmth' trend emergence. Historical Spring cycles favor energetic warm tones post-economic uncertainty.",
        dataPoints: ["Social media color analysis", "Runway pre-season samples", "Cultural mood indicators", "Economic sentiment correlation"],
        modelAccuracy: 91,
        lastUpdated: new Date(),
        predictionStrength: "very-strong",
        factorsConsidered: ["Digital culture influence", "Sustainability aesthetics", "Economic optimism", "Social media virality"],
        riskFactors: ["Expert consensus bias", "Unexpected global events", "Brand color contracts", "Cultural shifts"],
        opportunityFactors: ["AI accuracy validation", "First-of-kind prediction", "High media attention", "Color industry partnerships"]
      },
      socialBuzz: {
        twitterMentions: 89473,
        instagramPosts: 47382,
        tiktokViews: 5847392,
        redditDiscussions: 12847,
        youtubeVideos: 384,
        sentiment: "volatile",
        sentimentScore: 8.2,
        influencerEngagement: 91,
        viralityScore: 95,
        hashtagTrending: ["#AIvsExperts", "#ColorPrediction2025", "#SpringTrends"],
        topInfluencers: ["@colorqueen", "@trendcrystal", "@fashionai"]
      },
      liquidityScore: 87,
      volatilityIndex: 38,
      trustScore: 94,
      transparencyScore: 96,
      fairnessRating: 93,
      communityRating: 92
    },
    {
      id: "3",
      title: "Rihanna's Met Gala 2025 Outfit: Fenty vs Designer Collaboration Showdown?",
      description: "Will Rihanna wear pure Fenty or surprise everyone with an unexpected designer collaboration?",
      extendedDescription: "The fashion world's most anticipated moment meets prediction gaming. Rihanna has consistently surprised at the Met Gala, from her Pope costume to her pregnancy reveal. This year's theme 'Technology and Tomorrow' creates infinite possibilities. Industry insiders suggest multiple secret fittings are happening across different ateliers.",
      category: "celebrity",
      subcategory: "red-carpet",
      endDate: "2025-05-05",
      startDate: "2025-01-15",
      totalVolume: 2847392,
      participants: 23847,
      uniqueParticipants: 23847,
      dailyVolume: 384729,
      weeklyVolume: 1284739,
      options: [
        { 
          id: "fenty", 
          text: "Pure Fenty Magic", 
          extendedText: "Rihanna will wear a custom Fenty creation, showcasing her brand's evolution into haute couture",
          odds: 2.1, 
          impliedProbability: 47.6,
          volume: 1353936, 
          percentage: 48, 
          color: "bg-purple-600",
          aiConfidence: 67,
          socialMentions: 89473,
          expertEndorsements: 34,
          influencerSupport: 92,
          mediaArticles: 284,
          historicalAccuracy: 73,
          momentumScore: 86,
          volatilityRisk: 41,
          liquidityDepth: 95,
          smartMoneyPosition: 71,
          retailPosition: 82
        },
        { 
          id: "collab", 
          text: "Designer Collaboration", 
          extendedText: "Surprise collaboration with an established haute couture house (Dior, Valentino, or Schiaparelli)",
          odds: 2.8, 
          impliedProbability: 35.7,
          volume: 1016871, 
          percentage: 36, 
          color: "bg-gold-500",
          aiConfidence: 74,
          socialMentions: 67382,
          expertEndorsements: 28,
          influencerSupport: 78,
          mediaArticles: 198,
          historicalAccuracy: 81,
          momentumScore: 79,
          volatilityRisk: 35,
          liquidityDepth: 88,
          smartMoneyPosition: 83,
          retailPosition: 64
        },
        { 
          id: "tech", 
          text: "Tech Fashion Revolution", 
          extendedText: "LED/holographic/interactive outfit leveraging technology theme (possibly with tech company partnership)",
          odds: 4.3, 
          impliedProbability: 23.3,
          volume: 663032, 
          percentage: 23, 
          color: "bg-cyan-500",
          aiConfidence: 52,
          socialMentions: 34782,
          expertEndorsements: 15,
          influencerSupport: 88,
          mediaArticles: 156,
          historicalAccuracy: 58,
          momentumScore: 91,
          volatilityRisk: 67,
          liquidityDepth: 72,
          smartMoneyPosition: 45,
          retailPosition: 89
        },
        { 
          id: "vintage", 
          text: "Vintage Remix Surprise", 
          extendedText: "Reimagined iconic vintage piece with modern tech elements (Galliano, early Gaultier, or archival Dior)",
          odds: 7.2, 
          impliedProbability: 13.9,
          volume: 113553, 
          percentage: 4, 
          color: "bg-amber-600",
          aiConfidence: 31,
          socialMentions: 12847,
          expertEndorsements: 8,
          influencerSupport: 45,
          mediaArticles: 67,
          historicalAccuracy: 44,
          momentumScore: 34,
          volatilityRisk: 82,
          liquidityDepth: 34,
          smartMoneyPosition: 23,
          retailPosition: 31
        }
      ],
      status: "active",
      featured: true,
      trending: true,
      creator: "@metgalaexpert",
      creatorAvatar: "👗",
      creatorRep: 12847,
      creatorBadge: "Red Carpet Oracle",
      rewards: {
        winner: "Up to 8.5x return + Met Gala invite*",
        participants: "30 PERSONA tokens",
        accuracy: "Celebrity Style badge",
        streakBonus: "40% multiplier",
        expertBadge: "Met Gala Prophet",
        tierBonus: "VIP fashion week access",
        socialBonus: "Rihanna follow + mention",
        earlyAdopterBonus: "Custom Fenty piece"
      },
      tags: ["rihanna", "met-gala", "celebrity", "red-carpet", "exclusive", "high-stakes"],
      difficulty: "legendary",
      riskLevel: "extreme",
      timeframe: "long",
      verification: {
        method: "Live Met Gala coverage + official photos",
        source: "Met Museum, Vogue, official photographers",
        reliability: 100,
        independentVerifiers: ["Met Museum", "Vogue", "Associated Press"],
        blockchain: true
      },
      aiAnalysis: {
        confidence: 67,
        prediction: "Slight edge to Fenty solo, but collaboration risk is high",
        reasoning: "Historical pattern shows Rihanna alternates between brand promotion and fashion surprise. 2023 was brand-focused, suggesting 2025 might lean collaborative. However, Fenty's evolution into luxury space creates compelling brand narrative.",
        dataPoints: ["Historical Met Gala choices", "Brand development timeline", "Recent collaboration patterns", "Social media activity analysis"],
        modelAccuracy: 73,
        lastUpdated: new Date(),
        predictionStrength: "moderate",
        factorsConsidered: ["Brand promotion value", "Personal style evolution", "Theme interpretation", "Fashion industry relationships"],
        riskFactors: ["Unpredictable celebrity nature", "Last-minute changes", "Secret collaborations", "Pregnancy/life changes"],
        opportunityFactors: ["High media coverage", "Brand value impact", "Fashion history significance", "Cultural moment capture"]
      },
      socialBuzz: {
        twitterMentions: 189473,
        instagramPosts: 89472,
        tiktokViews: 12847392,
        redditDiscussions: 34782,
        youtubeVideos: 847,
        sentiment: "bullish",
        sentimentScore: 9.1,
        influencerEngagement: 96,
        viralityScore: 98,
        hashtagTrending: ["#RihannaMetGala2025", "#FentyFashion", "#MetGalaPredictions"],
        topInfluencers: ["@styleguru", "@fashioninsider", "@metgalaqueen"]
      },
      liquidityScore: 95,
      volatilityIndex: 52,
      trustScore: 98,
      transparencyScore: 97,
      fairnessRating: 96,
      communityRating: 94
    }
  ];

  // Enhanced categories
  const categories = [
    { id: "all", name: "All Markets", icon: Target, count: enhancedPredictionMarkets.length, color: "#6B7280" },
    { id: "trend", name: "Fashion Trends", icon: TrendingUp, count: 1, color: "#10B981" },
    { id: "celebrity", name: "Celebrity Style", icon: Star, count: 1, color: "#F59E0B" },
    { id: "brand", name: "Brand Performance", icon: Crown, count: 1, color: "#8B5CF6" },
    { id: "event", name: "Fashion Events", icon: Calendar, count: 0, color: "#EF4444" },
    { id: "season", name: "Seasonal Predictions", icon: Clock, count: 0, color: "#06B6D4" },
    { id: "crypto", name: "Fashion Crypto", icon: DollarSign, count: 0, color: "#84CC16" },
    { id: "luxury", name: "Luxury Market", icon: Gem, count: 0, color: "#EC4899" },
    { id: "streetwear", name: "Streetwear", icon: Zap, count: 0, color: "#F97316" },
    { id: "sustainability", name: "Sustainable Fashion", icon: Globe, count: 0, color: "#059669" }
  ];

  // Difficulty levels
  const difficultyLevels = [
    { id: "all", name: "All Levels", color: "#6B7280" },
    { id: "beginner", name: "Beginner", color: "#10B981" },
    { id: "intermediate", name: "Intermediate", color: "#F59E0B" },
    { id: "expert", name: "Expert", color: "#EF4444" },
    { id: "legendary", name: "Legendary", color: "#8B5CF6" }
  ];

  // Risk levels
  const riskLevels = [
    { id: "all", name: "All Risk Levels", color: "#6B7280" },
    { id: "low", name: "Low Risk", color: "#10B981" },
    { id: "medium", name: "Medium Risk", color: "#F59E0B" },
    { id: "high", name: "High Risk", color: "#EF4444" },
    { id: "extreme", name: "Extreme Risk", color: "#8B5CF6" }
  ];

  // Enhanced functions
  const handlePlaceBet = (marketId: string, optionId: string) => {
    if (!betAmount || parseFloat(betAmount) <= 0) {
      toast({
        title: "Invalid Bet Amount",
        description: "Please enter a valid bet amount",
        variant: "destructive",
      });
      return;
    }

    const market = enhancedPredictionMarkets.find(m => m.id === marketId);
    const option = market?.options.find(o => o.id === optionId);
    
    toast({
      title: "Bet Placed Successfully! 🎯",
      description: `Placed $${betAmount} on "${option?.text}" with ${option?.odds}x potential return`,
    });
    
    setSelectedBet(null);
    setSelectedOption(null);
    setBetAmount("");
  };

  const toggleFavorite = (marketId: string) => {
    setFavoriteMarkets(prev => 
      prev.includes(marketId) 
        ? prev.filter(id => id !== marketId)
        : [...prev, marketId]
    );
  };

  const toggleWatchlist = (marketId: string) => {
    setWatchlist(prev => 
      prev.includes(marketId) 
        ? prev.filter(id => id !== marketId)
        : [...prev, marketId]
    );
  };

  const shareMarket = (market: EnhancedPredictionMarket) => {
    navigator.clipboard.writeText(`${window.location.origin}/prediction/${market.id}`);
    toast({
      title: "Link copied!",
      description: "Market link copied to clipboard"
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'ending_soon': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'resolved': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      case 'upcoming': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'live': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    const level = difficultyLevels.find(d => d.id === difficulty);
    return level?.color || '#6B7280';
  };

  const getRiskColor = (risk: string) => {
    const level = riskLevels.find(r => r.id === risk);
    return level?.color || '#6B7280';
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish': return 'text-green-500';
      case 'bearish': return 'text-red-500';
      case 'neutral': return 'text-gray-500';
      case 'volatile': return 'text-purple-500';
      default: return 'text-gray-500';
    }
  };

  // Enhanced Market Card Component
  const EnhancedMarketCard = ({ market, index }: { market: EnhancedPredictionMarket; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const isFavorited = favoriteMarkets.includes(market.id);
    const isWatched = watchlist.includes(market.id);

    const timeRemaining = new Date(market.endDate).getTime() - Date.now();
    const daysRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60 * 24));

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-500 transform ${
          isHovered ? 'scale-105 shadow-2xl border-purple-500' : 'hover:shadow-lg border-gray-200'
        } bg-gradient-to-br from-white to-gray-50 border-2`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          setSelectedMarket(market);
          setShowMarketModal(true);
        }}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-black via-purple-900 to-pink-900 text-white p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge 
                  className="text-white text-xs"
                  style={{ backgroundColor: getDifficultyColor(market.difficulty) }}
                >
                  {market.difficulty.toUpperCase()}
                </Badge>
                <Badge 
                  className="text-white text-xs"
                  style={{ backgroundColor: getRiskColor(market.riskLevel) }}
                >
                  {market.riskLevel.toUpperCase()} RISK
                </Badge>
                {market.featured && (
                  <Badge className="bg-yellow-500 text-black text-xs">
                    <Star className="w-2 h-2 mr-1" />
                    FEATURED
                  </Badge>
                )}
                {market.trending && (
                  <Badge className="bg-red-500 text-white text-xs">
                    <Flame className="w-2 h-2 mr-1" />
                    TRENDING
                  </Badge>
                )}
              </div>
              <h3 className="font-bold text-lg line-clamp-2 mb-2">{market.title}</h3>
              <p className="text-sm text-gray-300 line-clamp-2">{market.description}</p>
            </div>
            
            <div className="flex items-center space-x-2 ml-4">
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(market.id);
                }}
                className="text-white hover:text-red-400"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-red-400' : ''}`} />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWatchlist(market.id);
                }}
                className="text-white hover:text-blue-400"
              >
                <Bookmark className={`w-4 h-4 ${isWatched ? 'fill-current text-blue-400' : ''}`} />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  shareMarket(market);
                }}
                className="text-white hover:text-green-400"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Creator and verification */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-lg">{market.creatorAvatar}</div>
              <div>
                <div className="text-xs font-medium">{market.creator}</div>
                <div className="text-xs text-gray-300">{market.creatorBadge}</div>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <Badge className="bg-green-600 text-white">
                <Shield className="w-2 h-2 mr-1" />
                {market.trustScore}% Trust
              </Badge>
              <Badge className="bg-blue-600 text-white">
                <CheckCircle className="w-2 h-2 mr-1" />
                Verified
              </Badge>
            </div>
          </div>
        </div>

        {/* Market details */}
        <div className="p-4">
          {/* Volume and participants */}
          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div>
              <div className="text-lg font-bold text-green-600">${(market.totalVolume / 1000).toFixed(0)}K</div>
              <div className="text-xs text-gray-500">Total Volume</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-600">{market.participants.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Participants</div>
            </div>
            <div>
              <div className="text-lg font-bold text-purple-600">{daysRemaining}d</div>
              <div className="text-xs text-gray-500">Remaining</div>
            </div>
          </div>

          {/* Options preview */}
          <div className="space-y-2 mb-4">
            {market.options.slice(0, 2).map((option, idx) => (
              <div key={option.id} className="flex items-center justify-between bg-gray-100 rounded-lg p-3">
                <div className="flex-1">
                  <div className="font-medium text-sm text-black line-clamp-1">{option.text}</div>
                  <div className="text-xs text-gray-600">{option.impliedProbability.toFixed(1)}% probability</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-green-600">{option.odds.toFixed(1)}x</div>
                  <div className="text-xs text-gray-500">${(option.volume / 1000).toFixed(0)}K</div>
                </div>
              </div>
            ))}
            {market.options.length > 2 && (
              <div className="text-center text-sm text-gray-500">
                +{market.options.length - 2} more options
              </div>
            )}
          </div>

          {/* AI Analysis preview */}
          {market.aiAnalysis && showAIAnalysis && (
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Brain className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">AI Analysis</span>
                </div>
                <Badge className="bg-purple-600 text-white text-xs">
                  {market.aiAnalysis.confidence}% Confidence
                </Badge>
              </div>
              <p className="text-sm text-purple-700 line-clamp-2">{market.aiAnalysis.reasoning}</p>
            </div>
          )}

          {/* Social buzz */}
          {market.socialBuzz && showSocialSentiment && (
            <div className="grid grid-cols-4 gap-2 text-center text-xs mb-4">
              <div>
                <FaTwitter className="w-3 h-3 mx-auto mb-1 text-blue-500" />
                <div className="font-bold">{(market.socialBuzz.twitterMentions / 1000).toFixed(0)}K</div>
              </div>
              <div>
                <FaInstagram className="w-3 h-3 mx-auto mb-1 text-pink-500" />
                <div className="font-bold">{(market.socialBuzz.instagramPosts / 1000).toFixed(0)}K</div>
              </div>
              <div>
                <FaTiktok className="w-3 h-3 mx-auto mb-1 text-black" />
                <div className="font-bold">{(market.socialBuzz.tiktokViews / 1000000).toFixed(1)}M</div>
              </div>
              <div>
                <Activity className="w-3 h-3 mx-auto mb-1 text-green-500" />
                <div className={`font-bold ${getSentimentColor(market.socialBuzz.sentiment)}`}>
                  {market.socialBuzz.sentiment.toUpperCase()}
                </div>
              </div>
            </div>
          )}

          {/* Scores */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs bg-gray-50 rounded-lg p-2">
            <div>
              <div className="font-bold text-black">{market.liquidityScore}</div>
              <div className="text-gray-500">Liquidity</div>
            </div>
            <div>
              <div className="font-bold text-black">{market.volatilityIndex}</div>
              <div className="text-gray-500">Volatility</div>
            </div>
            <div>
              <div className="font-bold text-black">{market.communityRating}</div>
              <div className="text-gray-500">Community</div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="border-t bg-gray-50 p-4">
          <div className="flex space-x-2">
            <Button 
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMarket(market);
                setSelectedBet(market.id);
              }}
            >
              <Target className="w-4 h-4 mr-2" />
              Place Bet
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMarket(market);
                setShowMarketModal(true);
              }}
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowDetails(!showDetails);
              }}
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Hover overlay with bonus info */}
        {isHovered && market.rewards && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 transition-opacity duration-300">
            <div className="w-full">
              <Badge className="bg-yellow-500 text-black font-bold mb-2">
                <Trophy className="w-3 h-3 mr-1" />
                REWARDS ACTIVE
              </Badge>
              <p className="text-white text-sm">{market.rewards.winner}</p>
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Target className="h-16 w-16 text-purple-500 animate-pulse" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                Fashion Prediction Market
              </h1>
              <Brain className="h-16 w-16 text-pink-500 animate-bounce" />
            </div>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Predict fashion trends, celebrity choices, and industry movements with AI-powered insights. 
              Win big with accurate predictions in the world's most sophisticated fashion betting platform.
            </p>

            {/* Real-time stats */}
            <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-400 mb-8">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-400">${(realTimeStats.totalMarketCap / 1000000).toFixed(1)}M</div>
                    <div className="text-xs text-gray-300">Market Cap</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400">${(realTimeStats.dailyVolume / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-300">Daily Volume</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400">{realTimeStats.activeUsers.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Active Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-400">{realTimeStats.totalPredictions.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Total Predictions</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-400">{realTimeStats.accuracyRate.toFixed(1)}%</div>
                    <div className="text-xs text-gray-300">Accuracy Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-400">{realTimeStats.avgReturnRate.toFixed(0)}%</div>
                    <div className="text-xs text-gray-300">Avg Return</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-400">{realTimeStats.volatilityIndex.toFixed(0)}</div>
                    <div className="text-xs text-gray-300">Volatility</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cyan-400">{realTimeStats.liquidityScore.toFixed(0)}</div>
                    <div className="text-xs text-gray-300">Liquidity</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Live events ticker */}
            {liveEvents.length > 0 && (
              <Card className="bg-gradient-to-r from-red-900/50 to-orange-900/50 border-2 border-red-400 mb-8">
                <CardContent className="p-4">
                  <div className="flex items-center justify-center space-x-6">
                    <div className="flex items-center text-red-400">
                      <Radio className="w-5 h-5 mr-2 animate-pulse" />
                      <span className="font-bold">LIVE EVENT</span>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-white">{liveEvents[0].title}</div>
                      <div className="text-sm text-gray-300">{liveEvents[0].participants.toLocaleString()} participants</div>
                    </div>
                    <Button 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => window.open(liveEvents[0].streamUrl, '_blank')}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Join Live
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* User portfolio summary */}
            <Card className="bg-gray-800/50 border-2 border-green-400 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">💎</div>
                    <div className="text-left">
                      <div className="font-bold text-white">Portfolio Overview</div>
                      <div className="text-sm text-gray-300">{userPortfolio.tier.charAt(0).toUpperCase() + userPortfolio.tier.slice(1)} Tier • Rank #{userPortfolio.rank}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-green-400">${userPortfolio.totalValue.toLocaleString()}</div>
                      <div className="text-xs text-gray-300">Portfolio</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-400">{userPortfolio.winRate.toFixed(1)}%</div>
                      <div className="text-xs text-gray-300">Win Rate</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-yellow-400">{userPortfolio.totalReturn.toFixed(1)}%</div>
                      <div className="text-xs text-gray-300">Total Return</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-400">{userPortfolio.streakCount}</div>
                      <div className="text-xs text-gray-300">Current Streak</div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-green-400 text-green-400"
                    onClick={() => setShowPortfolioModal(true)}
                  >
                    <Wallet className="w-4 h-4 mr-2" />
                    Portfolio
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-5xl grid-cols-6 bg-gray-800 border-2 border-purple-400">
                <TabsTrigger value="trending" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Flame className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="featured" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Star className="h-4 w-4 mr-2" />
                  Featured
                </TabsTrigger>
                <TabsTrigger value="live" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live
                </TabsTrigger>
                <TabsTrigger value="ai-picks" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Brain className="h-4 w-4 mr-2" />
                  AI Picks
                </TabsTrigger>
                <TabsTrigger value="favorites" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Heart className="h-4 w-4 mr-2" />
                  Favorites
                </TabsTrigger>
                <TabsTrigger value="my-bets" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Target className="h-4 w-4 mr-2" />
                  My Bets
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-purple-400 text-white bg-gray-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-purple-400">
                    <SelectItem value="cards">Cards</SelectItem>
                    <SelectItem value="grid">Grid</SelectItem>
                    <SelectItem value="list">List</SelectItem>
                  </SelectContent>
                </Select>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-purple-400 text-purple-400"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4" />
                </Button>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-blue-400 text-blue-400"
                  onClick={() => setShowLeaderboardModal(true)}
                >
                  <Trophy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Enhanced Filters */}
            {showFilters && (
              <Card className="border-2 border-purple-400 bg-gray-800/50">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Search */}
                    <div className="lg:col-span-2">
                      <Label className="text-white mb-2 block">Search Markets</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search predictions, celebrities, trends..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <Label className="text-white mb-2 block">Category</Label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {categories.map(category => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name} ({category.count})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Sort */}
                    <div>
                      <Label className="text-white mb-2 block">Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="volume">Highest Volume</SelectItem>
                          <SelectItem value="participants">Most Participants</SelectItem>
                          <SelectItem value="ending">Ending Soon</SelectItem>
                          <SelectItem value="newest">Newest</SelectItem>
                          <SelectItem value="odds">Best Odds</SelectItem>
                          <SelectItem value="ai-confidence">AI Confidence</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Difficulty */}
                    <div>
                      <Label className="text-white mb-2 block">Difficulty</Label>
                      <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {difficultyLevels.map(level => (
                            <SelectItem key={level.id} value={level.id}>
                              <span style={{ color: level.color }}>{level.name}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Risk Level */}
                    <div>
                      <Label className="text-white mb-2 block">Risk Level</Label>
                      <Select value={selectedRisk} onValueChange={setSelectedRisk}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {riskLevels.map(level => (
                            <SelectItem key={level.id} value={level.id}>
                              <span style={{ color: level.color }}>{level.name}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Timeframe */}
                    <div>
                      <Label className="text-white mb-2 block">Timeframe</Label>
                      <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="all">All Timeframes</SelectItem>
                          <SelectItem value="short">Short Term (< 1 month)</SelectItem>
                          <SelectItem value="medium">Medium Term (1-6 months)</SelectItem>
                          <SelectItem value="long">Long Term (6+ months)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quick toggles */}
                    <div className="lg:col-span-4 space-y-3">
                      <Label className="text-white block">Advanced Options</Label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showAIAnalysis} 
                            onCheckedChange={setShowAIAnalysis}
                            className="data-[state=checked]:bg-purple-600"
                          />
                          <Label className="text-sm text-white">AI Analysis</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showExpertOpinions} 
                            onCheckedChange={setShowExpertOpinions}
                            className="data-[state=checked]:bg-blue-600"
                          />
                          <Label className="text-sm text-white">Expert Opinions</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showSocialSentiment} 
                            onCheckedChange={setShowSocialSentiment}
                            className="data-[state=checked]:bg-green-600"
                          />
                          <Label className="text-sm text-white">Social Sentiment</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={liveDataEnabled} 
                            onCheckedChange={setLiveDataEnabled}
                            className="data-[state=checked]:bg-red-600"
                          />
                          <Label className="text-sm text-white">Live Data</Label>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Main Content */}
            <TabsContent value="trending" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
              }`}>
                {enhancedPredictionMarkets.map((market, index) => (
                  <EnhancedMarketCard key={market.id} market={market} index={index} />
                ))}
              </div>
            </TabsContent>

            {/* Other tab contents would be similar */}
            <TabsContent value="featured" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
              }`}>
                {enhancedPredictionMarkets.filter(m => m.featured).map((market, index) => (
                  <EnhancedMarketCard key={market.id} market={market} index={index} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Enhanced Market Detail Modal */}
          <Dialog open={showMarketModal} onOpenChange={setShowMarketModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-gray-900 text-white border-purple-400">
              {selectedMarket && (
                <div className="space-y-6 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl">{selectedMarket.creatorAvatar}</div>
                        <div>
                          <h2 className="text-2xl font-bold">{selectedMarket.title}</h2>
                          <p className="text-gray-300">{selectedMarket.extendedDescription}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-400">${(selectedMarket.totalVolume / 1000).toFixed(0)}K</div>
                      <div className="text-sm text-gray-400">Total Volume</div>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold">Prediction Options</h3>
                      {selectedMarket.options.map((option) => (
                        <Card key={option.id} className="bg-gray-800 border-gray-700">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex-1">
                                <div className="font-medium">{option.text}</div>
                                <div className="text-sm text-gray-400">{option.extendedText}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-bold text-green-400">{option.odds.toFixed(1)}x</div>
                                <div className="text-sm text-gray-400">{option.impliedProbability.toFixed(1)}%</div>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              <div className="text-center">
                                <div className="font-bold">${(option.volume / 1000).toFixed(0)}K</div>
                                <div className="text-gray-400">Volume</div>
                              </div>
                              <div className="text-center">
                                <div className="font-bold">{option.aiConfidence}%</div>
                                <div className="text-gray-400">AI Score</div>
                              </div>
                              <div className="text-center">
                                <div className="font-bold">{option.momentumScore}</div>
                                <div className="text-gray-400">Momentum</div>
                              </div>
                            </div>
                            <Button 
                              className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600"
                              onClick={() => {
                                setSelectedBet(selectedMarket.id);
                                setSelectedOption(option.id);
                              }}
                            >
                              Bet on This Option
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Analysis */}
                    <div className="space-y-4">
                      {/* AI Analysis */}
                      {selectedMarket.aiAnalysis && (
                        <Card className="bg-purple-900/30 border-purple-500">
                          <CardContent className="p-4">
                            <h4 className="text-lg font-bold mb-3 flex items-center">
                              <Brain className="w-5 h-5 mr-2" />
                              AI Analysis ({selectedMarket.aiAnalysis.confidence}% Confidence)
                            </h4>
                            <p className="text-sm mb-3">{selectedMarket.aiAnalysis.reasoning}</p>
                            <div className="space-y-2">
                              <div className="text-xs">
                                <strong>Key Factors:</strong> {selectedMarket.aiAnalysis.factorsConsidered.join(', ')}
                              </div>
                              <div className="text-xs">
                                <strong>Risk Factors:</strong> {selectedMarket.aiAnalysis.riskFactors.join(', ')}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Expert Opinions */}
                      {selectedMarket.expertOpinions && selectedMarket.expertOpinions.length > 0 && (
                        <Card className="bg-blue-900/30 border-blue-500">
                          <CardContent className="p-4">
                            <h4 className="text-lg font-bold mb-3">Expert Opinions</h4>
                            <div className="space-y-3">
                              {selectedMarket.expertOpinions.map((expert, idx) => (
                                <div key={idx} className="bg-gray-800 rounded-lg p-3">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                      <div className="text-2xl">{expert.avatar}</div>
                                      <div>
                                        <div className="font-medium">{expert.name}</div>
                                        <div className="text-xs text-gray-400">{expert.title}, {expert.company}</div>
                                      </div>
                                    </div>
                                    <Badge className="bg-green-600 text-white">
                                      {expert.confidence}% Confidence
                                    </Badge>
                                  </div>
                                  <p className="text-sm">{expert.reasoning}</p>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Social Buzz */}
                      {selectedMarket.socialBuzz && (
                        <Card className="bg-green-900/30 border-green-500">
                          <CardContent className="p-4">
                            <h4 className="text-lg font-bold mb-3">Social Sentiment</h4>
                            <div className="grid grid-cols-2 gap-3 text-center">
                              <div>
                                <div className="text-xl font-bold">{(selectedMarket.socialBuzz.twitterMentions / 1000).toFixed(0)}K</div>
                                <div className="text-xs text-gray-400">Twitter Mentions</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold">{selectedMarket.socialBuzz.sentimentScore.toFixed(1)}</div>
                                <div className="text-xs text-gray-400">Sentiment Score</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold">{selectedMarket.socialBuzz.viralityScore}</div>
                                <div className="text-xs text-gray-400">Virality Score</div>
                              </div>
                              <div>
                                <div className={`text-xl font-bold ${getSentimentColor(selectedMarket.socialBuzz.sentiment)}`}>
                                  {selectedMarket.socialBuzz.sentiment.toUpperCase()}
                                </div>
                                <div className="text-xs text-gray-400">Overall Sentiment</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}