import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Search, TrendingUp, Star, Crown, DollarSign, Users, Target, Zap, Award, Calendar, Clock, ArrowUp, ArrowDown, Brain, Rocket, Globe, Shield, Trophy, Flame, Eye, BarChart3, Coins, Timer, AlertTriangle, CheckCircle, XCircle, Activity, LineChart, PieChart, Sparkles, Bot, Wallet, CreditCard, Gamepad2, Share2, MessageCircle, ThumbsUp, Bookmark, RefreshCw, Filter, SortAsc, TrendingDown, Percent } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PredictionMarket {
  id: string;
  title: string;
  description: string;
  category: 'trend' | 'celebrity' | 'brand' | 'event' | 'season' | 'crypto' | 'ai-generated' | 'real-time' | 'social-sentiment';
  endDate: string;
  totalVolume: number;
  participants: number;
  options: {
    id: string;
    text: string;
    odds: number;
    volume: number;
    percentage: number;
    color: string;
    aiConfidence?: number;
    socialMentions?: number;
    expertEndorsements?: number;
  }[];
  status: 'active' | 'ending_soon' | 'resolved' | 'upcoming' | 'live' | 'paused';
  featured: boolean;
  creator: string;
  rewards: {
    winner: string;
    participants: string;
    accuracy: string;
    streakBonus: string;
    expertBadge: string;
  };
  tags: string[];
  aiAnalysis?: {
    confidence: number;
    prediction: string;
    reasoning: string;
    dataPoints: string[];
  };
  socialBuzz?: {
    twitterMentions: number;
    instagramPosts: number;
    tiktokViews: number;
    sentiment: 'bullish' | 'bearish' | 'neutral';
  };
  expertOpinions?: {
    name: string;
    title: string;
    prediction: string;
    confidence: number;
    avatar: string;
  }[];
  realTimeData?: {
    priceMovement: number;
    volumeChange: number;
    momentumScore: number;
  };
  insurancePool?: number;
  liquidityScore: number;
  volatilityIndex: number;
  trustScore: number;
}

export default function FashionPredictionMarket() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBet, setSelectedBet] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState("");
  const [autoTradeEnabled, setAutoTradeEnabled] = useState(false);
  const [riskLevel, setRiskLevel] = useState([50]);
  const [showAIAnalysis, setShowAIAnalysis] = useState(true);
  const [showExpertOpinions, setShowExpertOpinions] = useState(true);
  const [portfolioMode, setPortfolioMode] = useState(false);
  const [socialSentiment, setSocialSentiment] = useState(true);
  const [liveDataEnabled, setLiveDataEnabled] = useState(true);
  const { toast } = useToast();

  const categories = [
    { id: "all", name: "All Markets", icon: Target },
    { id: "trend", name: "Fashion Trends", icon: TrendingUp },
    { id: "celebrity", name: "Celebrity Style", icon: Star },
    { id: "brand", name: "Brand Performance", icon: Crown },
    { id: "event", name: "Fashion Events", icon: Calendar },
    { id: "season", name: "Seasonal Predictions", icon: Clock },
    { id: "crypto", name: "Fashion Crypto", icon: DollarSign }
  ];

  const predictionMarkets: PredictionMarket[] = [
    {
      id: "1",
      title: "Will Balenciaga's Stock Price Increase by 15% After Paris Fashion Week?",
      description: "Predict if Balenciaga's market cap will rise significantly following their upcoming Paris Fashion Week presentation",
      category: "brand",
      endDate: "2025-01-15",
      totalVolume: 125000,
      participants: 1847,
      options: [
        { id: "yes", text: "Yes, 15%+ increase", odds: 2.3, volume: 75000, percentage: 60, color: "bg-green-500" },
        { id: "no", text: "No, less than 15%", odds: 1.8, volume: 50000, percentage: 40, color: "bg-red-500" }
      ],
      status: "active",
      featured: true,
      creator: "@fashionoracle",
      rewards: {
        winner: "Up to 3.2x return",
        participants: "10 PERSONA tokens",
        accuracy: "Streak bonus: 25%",
        streakBonus: "15% multiplier",
        expertBadge: "Luxury Expert"
      },
      tags: ["luxury", "paris", "earnings", "institutional"],
      liquidityScore: 87,
      volatilityIndex: 42,
      trustScore: 95
    },
    {
      id: "2",
      title: "Which Color Will Dominate Spring 2025 Runway Shows?",
      description: "Vote on the most prominent color family that will appear across major fashion week presentations",
      category: "trend",
      endDate: "2025-01-20",
      totalVolume: 89500,
      participants: 2156,
      options: [
        { id: "pastel", text: "Pastel Pink/Lavender", odds: 3.1, volume: 35000, percentage: 39, color: "bg-pink-400" },
        { id: "electric", text: "Electric Blue/Neon", odds: 2.8, volume: 28000, percentage: 31, color: "bg-blue-500" },
        { id: "earth", text: "Earth Tones/Sage", odds: 3.5, volume: 26500, percentage: 30, color: "bg-green-600" }
      ],
      status: "active",
      featured: true,
      creator: "@trendwatcher",
      rewards: {
        winner: "Up to 4.1x return",
        participants: "15 PERSONA tokens",
        accuracy: "Color expert badge",
        streakBonus: "20% multiplier",
        expertBadge: "Trend Prophet"
      },
      tags: ["runway", "trends", "seasonal", "colors"],
      liquidityScore: 78,
      volatilityIndex: 29,
      trustScore: 91
    },
    {
      id: "3",
      title: "Will Rihanna Wear Fenty at the Met Gala 2025?",
      description: "Predict if Rihanna will showcase her own Fenty brand at the upcoming Met Gala red carpet",
      category: "celebrity",
      endDate: "2025-05-05",
      totalVolume: 234000,
      participants: 4523,
      options: [
        { id: "fenty", text: "Yes, Fenty design", odds: 1.9, volume: 140000, percentage: 60, color: "bg-purple-500" },
        { id: "other", text: "No, different designer", odds: 2.4, volume: 94000, percentage: 40, color: "bg-orange-500" }
      ],
      status: "active",
      featured: true,
      creator: "@metgalaexpert",
      rewards: {
        winner: "Up to 2.8x return",
        participants: "20 PERSONA tokens",
        accuracy: "Red carpet badge",
        streakBonus: "25% multiplier",
        expertBadge: "Celebrity Style Oracle"
      },
      tags: ["celebrity", "met-gala", "fenty", "exclusive"],
      liquidityScore: 92,
      volatilityIndex: 34,
      trustScore: 98
    },
    {
      id: "4",
      title: "Next Luxury Brand to Launch NFT Collection?",
      description: "Which major luxury fashion house will be the next to enter the NFT/digital fashion space",
      category: "crypto",
      endDate: "2025-02-28",
      totalVolume: 156000,
      participants: 987,
      options: [
        { id: "chanel", text: "Chanel", odds: 2.2, volume: 62000, percentage: 40, color: "bg-black" },
        { id: "hermes", text: "Hermès", odds: 3.1, volume: 46800, percentage: 30, color: "bg-orange-600" },
        { id: "dior", text: "Dior", odds: 3.8, volume: 31200, percentage: 20, color: "bg-gray-600" },
        { id: "other", text: "Other brand", odds: 6.2, volume: 15600, percentage: 10, color: "bg-indigo-500" }
      ],
      status: "active",
      featured: false,
      creator: "@cryptofashion",
      rewards: {
        winner: "Up to 6.5x return",
        participants: "25 PERSONA tokens",
        accuracy: "NFT pioneer badge",
        streakBonus: "30% multiplier",
        expertBadge: "Crypto Fashion Pioneer"
      },
      tags: ["nft", "blockchain", "luxury", "innovation"],
      liquidityScore: 76,
      volatilityIndex: 58,
      trustScore: 82
    },
    {
      id: "5",
      title: "Copenhagen Fashion Week Attendance vs Milan?",
      description: "Will Copenhagen Fashion Week 2025 have more industry attendance than Milan Fashion Week?",
      category: "event",
      endDate: "2025-02-15",
      totalVolume: 67000,
      participants: 1245,
      options: [
        { id: "copenhagen", text: "Copenhagen higher", odds: 4.2, volume: 18900, percentage: 28, color: "bg-red-600" },
        { id: "milan", text: "Milan higher", odds: 1.6, volume: 48100, percentage: 72, color: "bg-green-700" }
      ],
      status: "active",
      featured: false,
      creator: "@fashionweekdata",
      rewards: {
        winner: "Up to 4.5x return",
        participants: "12 PERSONA tokens",
        accuracy: "Industry insider badge",
        streakBonus: "16% multiplier",
        expertBadge: "Fashion Week Oracle"
      },
      tags: ["fashion-week", "attendance", "industry", "data"],
      liquidityScore: 69,
      volatilityIndex: 41,
      trustScore: 87
    },
    {
      id: "6",
      title: "Sustainable Fashion Market Growth 2025",
      description: "Will the sustainable fashion market grow by more than 20% in 2025?",
      category: "trend",
      endDate: "2025-12-31",
      totalVolume: 98500,
      participants: 1876,
      options: [
        { id: "above", text: "Above 20% growth", odds: 2.1, volume: 59100, percentage: 60, color: "bg-green-500" },
        { id: "below", text: "Below 20% growth", odds: 2.6, volume: 39400, percentage: 40, color: "bg-yellow-600" }
      ],
      status: "active",
      featured: false,
      creator: "@sustainablestyle",
      rewards: {
        winner: "Up to 2.8x return",
        participants: "18 PERSONA tokens",
        accuracy: "Sustainability expert badge",
        streakBonus: "20% multiplier",
        expertBadge: "Green Future Prophet"
      },
      tags: ["sustainability", "market-growth", "eco-fashion", "long-term"],
      liquidityScore: 84,
      volatilityIndex: 32,
      trustScore: 93
    }
  ];

  const filteredMarkets = predictionMarkets.filter(market => {
    const matchesSearch = market.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         market.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         market.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || market.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredMarkets = filteredMarkets.filter(market => market.featured);
  const activeMarkets = filteredMarkets.filter(market => market.status === 'active' && !market.featured);

  const handlePlaceBet = (marketId: string, optionId: string) => {
    if (!betAmount || parseFloat(betAmount) <= 0) {
      toast({
        title: "Invalid Bet Amount",
        description: "Please enter a valid bet amount",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Bet Placed Successfully! 🎯",
      description: `Placed $${betAmount} bet on prediction market`,
    });
    
    setSelectedBet(null);
    setBetAmount("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'ending_soon': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'resolved': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      case 'upcoming': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-black text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Target className="h-8 w-8 text-purple-400" />
            <h1 className="text-3xl font-bold">Fashion Prediction Market</h1>
          </div>
          <p className="text-gray-300 text-lg">
            Predict fashion trends, celebrity choices, and industry movements. Win big with accurate predictions!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search prediction markets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Revolutionary AI-Powered Features */}
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5" />
              <div>
                <p className="text-sm font-medium">AI Confidence</p>
                <p className="text-2xl font-bold">94.2%</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <div>
                <p className="text-sm font-medium">Live Volume</p>
                <p className="text-2xl font-bold">$2.4M</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <div>
                <p className="text-sm font-medium">Quantum Score</p>
                <p className="text-2xl font-bold">8.9/10</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 bg-gradient-to-r from-orange-600 to-red-600 text-white">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <div>
                <p className="text-sm font-medium">Precision Rate</p>
                <p className="text-2xl font-bold">87.3%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Advanced Control Panel */}
        <Card className="mb-8 p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <h3 className="text-xl font-bold mb-4">🚀 Revolutionary Trading Controls</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* AI Auto-Trading */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">AI Auto-Trading</span>
                <Switch
                  checked={autoTradeEnabled}
                  onCheckedChange={setAutoTradeEnabled}
                />
              </div>
              <p className="text-sm text-gray-300 mb-3">Let AI execute trades based on real-time market analysis</p>
              
              <span className="text-white">Risk Level: {riskLevel[0]}%</span>
              <Slider
                value={riskLevel}
                onValueChange={setRiskLevel}
                max={100}
                step={5}
                className="mt-2"
              />
            </div>

            {/* Live Data Features */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Live Social Sentiment</span>
                <Switch
                  checked={socialSentiment}
                  onCheckedChange={setSocialSentiment}
                />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Real-Time Data Feed</span>
                <Switch
                  checked={liveDataEnabled}
                  onCheckedChange={setLiveDataEnabled}
                />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Portfolio Mode</span>
                <Switch
                  checked={portfolioMode}
                  onCheckedChange={setPortfolioMode}
                />
              </div>
            </div>

            {/* AI Analysis Controls */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">AI Analysis</span>
                <Switch
                  checked={showAIAnalysis}
                  onCheckedChange={setShowAIAnalysis}
                />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Expert Opinions</span>
                <Switch
                  checked={showExpertOpinions}
                  onCheckedChange={setShowExpertOpinions}
                />
              </div>
              <Button className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                <Sparkles className="h-4 w-4 mr-2" />
                Quantum Analysis
              </Button>
            </div>
          </div>
        </Card>

        {/* Traditional Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
                  <p className="text-2xl font-bold">$2.4M</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active Markets</p>
                  <p className="text-2xl font-bold">127</p>
                </div>
                <Target className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Participants</p>
                  <p className="text-2xl font-bold">48.3K</p>
                </div>
                <Users className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Max Return</p>
                  <p className="text-2xl font-bold">6.5x</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="featured" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="featured">Featured Markets</TabsTrigger>
            <TabsTrigger value="active">All Active</TabsTrigger>
            <TabsTrigger value="create">Create Market</TabsTrigger>
          </TabsList>

          <TabsContent value="featured" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredMarkets.map((market) => (
                <Card key={market.id} className="border-2 border-purple-200 dark:border-purple-800">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getStatusColor(market.status)}>
                            {market.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                          <Badge variant="secondary">
                            {categories.find(c => c.id === market.category)?.name}
                          </Badge>
                          {market.featured && <Star className="h-4 w-4 text-yellow-500" />}
                        </div>
                        <CardTitle className="text-lg">{market.title}</CardTitle>
                        <CardDescription className="mt-2">
                          {market.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Market Stats */}
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Volume</p>
                          <p className="font-semibold">${market.totalVolume.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Participants</p>
                          <p className="font-semibold">{market.participants.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Ends</p>
                          <p className="font-semibold">{new Date(market.endDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      {/* Revolutionary Betting Options */}
                      <div className="space-y-3">
                        {market.options.map((option) => (
                          <div key={option.id} className="space-y-2 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-300 transition-all">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{option.text}</span>
                                {option.aiConfidence && (
                                  <Badge variant="secondary" className="text-xs">
                                    AI: {option.aiConfidence}%
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="text-right">
                                  <div className="text-sm font-bold text-green-600">
                                    {option.odds}x odds
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    ${(option.volume/1000).toFixed(1)}K vol
                                  </div>
                                </div>
                                <Button
                                  size="sm"
                                  onClick={() => setSelectedBet(`${market.id}-${option.id}`)}
                                  className="text-xs bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                >
                                  <Zap className="h-3 w-3 mr-1" />
                                  Quick Bet
                                </Button>
                              </div>
                            </div>
                            
                            {/* Advanced Progress Bar with Multiple Indicators */}
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 relative overflow-hidden">
                                  <div
                                    className={`h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300`}
                                    style={{ width: `${option.percentage}%` }}
                                  />
                                  {/* AI Confidence Overlay */}
                                  {option.aiConfidence && (
                                    <div 
                                      className="absolute top-0 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-40 rounded-full"
                                      style={{ width: `${option.aiConfidence}%` }}
                                    />
                                  )}
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-sm font-bold">{option.percentage}%</span>
                                  {option.socialMentions && (
                                    <Badge variant="outline" className="text-xs">
                                      🔥 {(option.socialMentions/1000).toFixed(1)}K
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              
                              {/* Social Sentiment Indicators */}
                              {option.socialMentions && (
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <Activity className="h-3 w-3" />
                                    <span>Social Buzz: {option.socialMentions.toLocaleString()}</span>
                                  </div>
                                  {option.expertEndorsements && (
                                    <div className="flex items-center gap-1">
                                      <Award className="h-3 w-3" />
                                      <span>Expert: {option.expertEndorsements}</span>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* AI Analysis Section */}
                      {showAIAnalysis && market.aiAnalysis && (
                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
                          <div className="flex items-center gap-2 mb-3">
                            <Brain className="h-5 w-5 text-blue-600" />
                            <span className="font-bold text-blue-800 dark:text-blue-300">AI Quantum Analysis</span>
                            <Badge className="bg-blue-600 text-white">
                              {market.aiAnalysis.confidence}% confidence
                            </Badge>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <p className="font-medium text-blue-700 dark:text-blue-300 mb-1">Prediction:</p>
                              <p className="text-sm text-blue-600 dark:text-blue-400">{market.aiAnalysis.prediction}</p>
                            </div>
                            <div>
                              <p className="font-medium text-blue-700 dark:text-blue-300 mb-1">Reasoning:</p>
                              <p className="text-sm text-blue-600 dark:text-blue-400">{market.aiAnalysis.reasoning}</p>
                            </div>
                            <div>
                              <p className="font-medium text-blue-700 dark:text-blue-300 mb-1">Key Data Points:</p>
                              <div className="grid grid-cols-2 gap-1">
                                {market.aiAnalysis.dataPoints.map((point, index) => (
                                  <Badge key={index} variant="outline" className="text-xs justify-start">
                                    • {point}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Expert Opinions */}
                      {showExpertOpinions && market.expertOpinions && (
                        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
                          <div className="flex items-center gap-2 mb-3">
                            <Crown className="h-5 w-5 text-amber-600" />
                            <span className="font-bold text-amber-800 dark:text-amber-300">Expert Opinions</span>
                          </div>
                          <div className="space-y-3">
                            {market.expertOpinions.map((expert, index) => (
                              <div key={index} className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-amber-200 dark:bg-amber-700 flex items-center justify-center text-xs font-bold">
                                  {expert.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-medium text-amber-800 dark:text-amber-300">{expert.name}</span>
                                    <Badge variant="outline" className="text-xs">
                                      {expert.confidence}% confident
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-amber-600 dark:text-amber-400 mb-1">{expert.title}</p>
                                  <p className="text-sm text-amber-700 dark:text-amber-300">{expert.prediction}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Social Buzz Analytics */}
                      {market.socialBuzz && (
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
                          <div className="flex items-center gap-2 mb-3">
                            <Globe className="h-5 w-5 text-green-600" />
                            <span className="font-bold text-green-800 dark:text-green-300">Social Sentiment</span>
                            <Badge className={`${
                              market.socialBuzz.sentiment === 'bullish' ? 'bg-green-600' :
                              market.socialBuzz.sentiment === 'bearish' ? 'bg-red-600' : 'bg-gray-600'
                            } text-white`}>
                              {market.socialBuzz.sentiment}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-3 text-sm">
                            <div className="text-center">
                              <p className="font-bold text-blue-600">{market.socialBuzz.twitterMentions.toLocaleString()}</p>
                              <p className="text-xs text-gray-600">Twitter</p>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-pink-600">{market.socialBuzz.instagramPosts.toLocaleString()}</p>
                              <p className="text-xs text-gray-600">Instagram</p>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-black">{(market.socialBuzz.tiktokViews/1000000).toFixed(1)}M</p>
                              <p className="text-xs text-gray-600">TikTok Views</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Real-Time Data */}
                      {market.realTimeData && (
                        <div className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
                          <div className="flex items-center gap-2 mb-3">
                            <Activity className="h-5 w-5 text-red-600" />
                            <span className="font-bold text-red-800 dark:text-red-300">Live Market Data</span>
                            <Badge variant="outline" className="animate-pulse">
                              LIVE
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-3 text-sm">
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1">
                                <p className={`font-bold ${market.realTimeData.priceMovement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                  {market.realTimeData.priceMovement >= 0 ? '+' : ''}{market.realTimeData.priceMovement.toFixed(1)}%
                                </p>
                                {market.realTimeData.priceMovement >= 0 ? 
                                  <ArrowUp className="h-3 w-3 text-green-600" /> : 
                                  <ArrowDown className="h-3 w-3 text-red-600" />
                                }
                              </div>
                              <p className="text-xs text-gray-600">Price Move</p>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-purple-600">{market.realTimeData.volumeChange.toFixed(1)}%</p>
                              <p className="text-xs text-gray-600">Volume Change</p>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-orange-600">{market.realTimeData.momentumScore}/10</p>
                              <p className="text-xs text-gray-600">Momentum</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Enhanced Rewards */}
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
                        <div className="flex items-center gap-2 mb-3">
                          <Trophy className="h-5 w-5 text-purple-600" />
                          <span className="font-bold text-purple-800 dark:text-purple-300">Reward Structure</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="font-medium text-purple-700 dark:text-purple-300">🏆 Winner: {market.rewards.winner}</p>
                            <p className="text-purple-600 dark:text-purple-400">🎯 Accuracy: {market.rewards.accuracy}</p>
                          </div>
                          <div>
                            <p className="font-medium text-purple-700 dark:text-purple-300">🎁 Participants: {market.rewards.participants}</p>
                            <p className="text-purple-600 dark:text-purple-400">🔥 Streak: {market.rewards.streakBonus}</p>
                          </div>
                        </div>
                        {market.rewards.expertBadge && (
                          <div className="mt-2 pt-2 border-t border-purple-200 dark:border-purple-700">
                            <p className="text-sm text-purple-600 dark:text-purple-400">
                              👑 Expert Badge: {market.rewards.expertBadge}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {market.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {activeMarkets.map((market) => (
                <Card key={market.id}>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getStatusColor(market.status)}>
                        {market.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <Badge variant="secondary">
                        {categories.find(c => c.id === market.category)?.name}
                      </Badge>
                    </div>
                    <CardTitle className="text-base">{market.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {market.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Volume</p>
                          <p className="font-semibold">${market.totalVolume.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Participants</p>
                          <p className="font-semibold">{market.participants}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {market.options.slice(0, 2).map((option) => (
                          <div key={option.id} className="flex items-center justify-between">
                            <span className="text-sm">{option.text}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-600 dark:text-gray-400">
                                {option.odds}x
                              </span>
                              <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                                Bet
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            {/* Revolutionary AI-Powered Market Creation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Main Creation Form */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Rocket className="h-6 w-6 text-purple-600" />
                    <CardTitle>Create Revolutionary Market</CardTitle>
                  </div>
                  <CardDescription>
                    Use AI assistance to create the perfect prediction market and earn creator rewards
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* AI Market Suggestions */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
                    <div className="flex items-center gap-2 mb-3">
                      <Bot className="h-5 w-5 text-purple-600" />
                      <span className="font-bold text-purple-800 dark:text-purple-300">AI Market Suggestions</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        "Will Taylor Swift wear vintage Versace to the Grammy's?",
                        "Will Rihanna's Fenty Beauty launch exceed $100M in Q1?",
                        "Will sustainable fashion be trending on TikTok this month?",
                        "Will Balenciaga's stock price increase by 10% this quarter?"
                      ].map((suggestion, index) => (
                        <Button 
                          key={index}
                          variant="outline" 
                          size="sm" 
                          className="justify-start text-left h-auto p-2 text-xs hover:bg-purple-100 dark:hover:bg-purple-900/40"
                          onClick={() => {
                            // Auto-fill suggestion
                            toast({ title: "Market Suggestion Applied", description: "AI suggestion has been applied to your form" });
                          }}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Market Title</label>
                    <Input placeholder="Will Zendaya wear Valentino to the Oscars?" />
                    <p className="text-xs text-gray-500 mt-1">💡 Tip: Be specific and include event dates</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea 
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-[80px]"
                      placeholder="Detailed description of the prediction market..."
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
                        <option>Celebrity Style</option>
                        <option>Fashion Trends</option>
                        <option>Brand Performance</option>
                        <option>Fashion Events</option>
                        <option>Crypto Fashion</option>
                        <option>AI-Generated</option>
                        <option>Real-Time</option>
                        <option>Social Sentiment</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">End Date</label>
                      <Input type="date" />
                    </div>
                  </div>

                  {/* Advanced Settings */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Advanced Features</span>
                      <Switch />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Initial Liquidity ($)</label>
                        <Input type="number" placeholder="1000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Creator Fee (%)</label>
                        <Input type="number" placeholder="2.5" max="5" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Enable AI Analysis</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Social Media Integration</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Real-Time Data Feed</span>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Expert Opinion Panel</span>
                        <Switch />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Prediction Options</label>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2">
                        <Input placeholder="Option 1: Yes, Valentino" />
                        <Input placeholder="Initial odds (e.g., 2.5x)" />
                        <Button variant="outline" size="sm">
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <Input placeholder="Option 2: No, different designer" />
                        <Input placeholder="Initial odds (e.g., 1.8x)" />
                        <Button variant="outline" size="sm">
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button variant="outline" size="sm" className="w-full">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Add Smart Option
                      </Button>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    <Rocket className="w-4 h-4 mr-2" />
                    Create Revolutionary Market
                  </Button>
                </CardContent>
              </Card>

              {/* AI Market Analytics Preview */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                    <CardTitle>Market Analytics Preview</CardTitle>
                  </div>
                  <CardDescription>
                    AI-powered predictions for your market performance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Projected Performance */}
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
                    <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-3">📊 Projected Performance</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center">
                        <p className="font-bold text-2xl text-blue-600">847</p>
                        <p className="text-blue-500">Expected Participants</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-2xl text-green-600">$12.4K</p>
                        <p className="text-blue-500">Projected Volume</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-2xl text-purple-600">$186</p>
                        <p className="text-blue-500">Your Creator Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-2xl text-orange-600">92%</p>
                        <p className="text-blue-500">Success Probability</p>
                      </div>
                    </div>
                  </div>

                  {/* Market Intelligence */}
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
                    <h4 className="font-bold text-amber-800 dark:text-amber-300 mb-3">🧠 Market Intelligence</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>High social media buzz potential</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Celebrity has fashion event history</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <span>Similar market exists - differentiate</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Optimal timing for engagement</span>
                      </div>
                    </div>
                  </div>

                  {/* Trending Topics */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
                    <h4 className="font-bold text-green-800 dark:text-green-300 mb-3">🔥 Trending Now</h4>
                    <div className="space-y-2">
                      {[
                        { topic: "Sustainable Fashion", score: 94 },
                        { topic: "Met Gala Predictions", score: 87 },
                        { topic: "Fashion Week Trends", score: 82 },
                        { topic: "Celebrity Collaborations", score: 79 }
                      ].map((trend, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-green-700 dark:text-green-300">{trend.topic}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-green-200 dark:bg-green-700 rounded-full h-2">
                              <div 
                                className="bg-green-600 h-2 rounded-full" 
                                style={{ width: `${trend.score}%` }}
                              />
                            </div>
                            <span className="text-xs text-green-600">{trend.score}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Creator Rewards Preview */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
                    <h4 className="font-bold text-purple-800 dark:text-purple-300 mb-3">💰 Creator Rewards</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Base Creator Fee (2.5%)</span>
                        <span className="font-bold">$310</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Volume Bonus</span>
                        <span className="font-bold text-green-600">+$75</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Accuracy Bonus</span>
                        <span className="font-bold text-blue-600">+$50</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PERSONA Token Rewards</span>
                        <span className="font-bold text-purple-600">+500 PRSA</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-bold">
                        <span>Total Estimated Revenue</span>
                        <span className="text-green-600">$435</span>
                      </div>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Betting Modal */}
      {selectedBet && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Place Your Bet</CardTitle>
              <CardDescription>Enter your bet amount and confirm</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bet Amount ($)</label>
                <Input
                  type="number"
                  placeholder="100"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => handlePlaceBet(selectedBet.split('-')[0], selectedBet.split('-')[1])}
                  className="flex-1"
                >
                  Confirm Bet
                </Button>
                <Button variant="outline" onClick={() => setSelectedBet(null)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}