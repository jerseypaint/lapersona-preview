import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, DollarSign, Users, Calendar, Star, Brain, Zap, Target, Trophy, Flame, ArrowUp, ArrowDown, Activity, BarChart3, PieChart, LineChart, Timer, Crown, Sparkles, Banknote, Coins, Wallet, Award, Medal, Shield, Bolt } from 'lucide-react';

// Enhanced fashion trend predictions with comprehensive data
const mockPredictions = [
  {
    id: 1,
    title: "Y2K Cyber-Goth Fusion Will Dominate Fall 2025 Runways",
    category: "Aesthetic Trends",
    description: "Matrix-inspired leather, holographic materials, and gothic platform boots merge with Y2K elements across luxury and streetwear brands",
    currentOdds: { yes: 1.85, no: 2.05 },
    totalPool: 485000,
    myPosition: 12000,
    confidence: 94,
    timeLeft: "42 days",
    volume24h: 28400,
    participants: 2450,
    creator: "CyberFashionOracle",
    status: "active",
    tags: ["Y2K", "Cyberpunk", "Gothic", "Fall2025", "Luxury"],
    aiPrediction: "Strongly Bullish",
    expertRating: 4.8,
    socialMentions: 45600,
    brandAdoption: 89,
    trendStrength: 96,
    marketCap: "1.2M",
    volatility: "High",
    influencerEndorsements: ["@bellahadid", "@dualipa", "@zendaya"],
    brandPartners: ["Balenciaga", "Rick Owens", "Chrome Hearts"],
    difficulty: "Expert"
  },
  {
    id: 2,
    title: "Sustainable Lab-Grown Materials Will Replace 60% of Leather",
    category: "Technology & Materials",
    description: "Biofabricated leather alternatives from mushroom mycelium and lab-grown materials will achieve luxury-grade quality and mainstream adoption",
    currentOdds: { yes: 2.4, no: 1.6 },
    totalPool: 725000,
    myPosition: 0,
    confidence: 97,
    timeLeft: "155 days",
    volume24h: 34900,
    participants: 3200,
    creator: "BioFashionTech",
    status: "active",
    tags: ["Sustainability", "Innovation", "Materials", "Luxury", "Tech"],
    aiPrediction: "Bullish",
    expertRating: 4.9,
    socialMentions: 67400,
    brandAdoption: 78,
    trendStrength: 98,
    marketCap: "2.1M",
    volatility: "Medium",
    influencerEndorsements: ["@emmaroberts", "@vancityreynolds", "@natportman"],
    brandPartners: ["Stella McCartney", "Kering", "LVMH"],
    difficulty: "Advanced"
  },
  {
    id: 3,
    title: "AI-Generated Print Patterns Will Capture 25% of Fast Fashion",
    category: "Technology & Design",
    description: "Machine learning algorithms will design trending patterns faster than human designers, revolutionizing fast fashion production cycles",
    currentOdds: { yes: 1.7, no: 2.3 },
    totalPool: 320000,
    myPosition: 8500,
    confidence: 82,
    timeLeft: "89 days",
    volume24h: 19600,
    participants: 1800,
    creator: "AIFashionFuturist",
    status: "active",
    tags: ["AI", "FastFashion", "Patterns", "Automation", "Design"],
    aiPrediction: "Bullish",
    expertRating: 4.1,
    socialMentions: 28900,
    brandAdoption: 45,
    trendStrength: 78,
    marketCap: "890K",
    volatility: "High",
    influencerEndorsements: ["@jamescharles", "@nikkietutorials"],
    brandPartners: ["Zara", "H&M", "Shein"],
    difficulty: "Intermediate"
  },
  {
    id: 4,
    title: "Maximalist Jewelry Will Overthrow Minimalism by Summer 2025",
    category: "Accessories & Jewelry",
    description: "Statement chains, layered necklaces, and bold gemstone pieces will replace delicate minimalist jewelry as the dominant trend",
    currentOdds: { yes: 1.95, no: 1.85 },
    totalPool: 195000,
    myPosition: 5500,
    confidence: 76,
    timeLeft: "127 days",
    volume24h: 14200,
    participants: 1350,
    creator: "JewelryTrendMaster",
    status: "active",
    tags: ["Maximalist", "Jewelry", "Accessories", "Summer2025"],
    aiPrediction: "Neutral",
    expertRating: 3.8,
    socialMentions: 18700,
    brandAdoption: 52,
    trendStrength: 71,
    marketCap: "650K",
    volatility: "Medium",
    influencerEndorsements: ["@kimkardashian", "@badgalriri"],
    brandPartners: ["Bottega Veneta", "Jacquemus", "Mejuri"],
    difficulty: "Beginner"
  },
  {
    id: 5,
    title: "Virtual Fashion NFTs Will Generate $2B+ Revenue in 2025",
    category: "Digital Fashion",
    description: "Digital-only clothing for metaverse platforms and social media will create a massive new revenue stream for fashion brands",
    currentOdds: { yes: 2.1, no: 1.8 },
    totalPool: 890000,
    myPosition: 15000,
    confidence: 88,
    timeLeft: "67 days",
    volume24h: 42300,
    participants: 4100,
    creator: "MetaverseFashion_Pro",
    status: "active",
    tags: ["NFT", "Digital", "Metaverse", "Virtual", "Revenue"],
    aiPrediction: "Strongly Bullish",
    expertRating: 4.6,
    socialMentions: 78900,
    brandAdoption: 71,
    trendStrength: 93,
    marketCap: "2.8M",
    volatility: "Very High",
    influencerEndorsements: ["@justinbieber", "@chancetherapper", "@grimes"],
    brandPartners: ["Gucci", "Louis Vuitton", "Prada"],
    difficulty: "Expert"
  },
  {
    id: 6,
    title: "Gender-Fluid Formal Wear Will Dominate Red Carpet Events",
    category: "Social Trends",
    description: "Non-binary and gender-fluid formal wear will be worn by 40%+ of celebrities at major award shows and premieres",
    currentOdds: { yes: 1.6, no: 2.4 },
    totalPool: 275000,
    myPosition: 3200,
    confidence: 85,
    timeLeft: "198 days",
    volume24h: 11800,
    participants: 1650,
    creator: "InclusiveFashion_Expert",
    status: "active",
    tags: ["GenderFluid", "Formal", "RedCarpet", "Inclusive", "Celebrity"],
    aiPrediction: "Bullish",
    expertRating: 4.3,
    socialMentions: 32100,
    brandAdoption: 38,
    trendStrength: 82,
    marketCap: "920K",
    volatility: "Medium",
    influencerEndorsements: ["@harrystyles", "@janellemonae", "@ezramiller"],
    brandPartners: ["Palomo Spain", "Christopher John Rogers", "Thom Browne"],
    difficulty: "Intermediate"
  },
  {
    id: 7,
    title: "Cottagecore Aesthetic Will Experience 80% Decline by Q3 2025",
    category: "Aesthetic Trends",
    description: "The pastoral, romantic cottagecore trend will dramatically lose popularity as cyber and urban aesthetics take precedence",
    currentOdds: { yes: 1.45, no: 2.75 },
    totalPool: 156000,
    myPosition: 0,
    confidence: 79,
    timeLeft: "156 days",
    volume24h: 7900,
    participants: 980,
    creator: "TrendDeclineAnalyst",
    status: "active",
    tags: ["Cottagecore", "Decline", "Aesthetic", "TrendShift"],
    aiPrediction: "Bearish",
    expertRating: 3.6,
    socialMentions: 12400,
    brandAdoption: 23,
    trendStrength: 34,
    marketCap: "420K",
    volatility: "Low",
    influencerEndorsements: [],
    brandPartners: ["Free People", "Anthropologie"],
    difficulty: "Beginner"
  },
  {
    id: 8,
    title: "Luxury Sneaker Market Will Exceed $15B Globally",
    category: "Market Dynamics",
    description: "High-end collaboration sneakers and luxury athletic wear will dominate the premium footwear market with unprecedented growth",
    currentOdds: { yes: 1.9, no: 1.9 },
    totalPool: 540000,
    myPosition: 18000,
    confidence: 91,
    timeLeft: "234 days",
    volume24h: 31200,
    participants: 2890,
    creator: "SneakerMarket_Guru",
    status: "active",
    tags: ["Luxury", "Sneakers", "Market", "Collaboration", "Athletic"],
    aiPrediction: "Neutral",
    expertRating: 4.5,
    socialMentions: 89600,
    brandAdoption: 94,
    trendStrength: 96,
    marketCap: "1.8M",
    volatility: "Medium",
    influencerEndorsements: ["@travisscott", "@kanyewest", "@justintimberlake"],
    brandPartners: ["Nike", "Adidas", "Louis Vuitton", "Dior"],
    difficulty: "Advanced"
  }
];

const mockLeaderboard = [
  { 
    rank: 1, 
    username: "CyberFashionOracle", 
    profit: 487500, 
    accuracy: 94, 
    trades: 487, 
    badge: "legendary", 
    winStreak: 23,
    specialty: "Aesthetic Trends",
    totalVolume: "2.4M",
    riskLevel: "High",
    avgBetSize: 5200,
    followers: 12400
  },
  { 
    rank: 2, 
    username: "QuantFashionAI", 
    profit: 398900, 
    accuracy: 91, 
    trades: 324, 
    badge: "elite", 
    winStreak: 18,
    specialty: "Market Dynamics",
    totalVolume: "1.8M",
    riskLevel: "Medium",
    avgBetSize: 4800,
    followers: 9800
  },
  { 
    rank: 3, 
    username: "MetaverseMaven", 
    profit: 345600, 
    accuracy: 88, 
    trades: 278, 
    badge: "elite", 
    winStreak: 12,
    specialty: "Digital Fashion",
    totalVolume: "1.5M",
    riskLevel: "Very High",
    avgBetSize: 6200,
    followers: 8900
  },
  { 
    rank: 4, 
    username: "SustainabilityGuru", 
    profit: 287200, 
    accuracy: 86, 
    trades: 356, 
    badge: "pro", 
    winStreak: 15,
    specialty: "Sustainability",
    totalVolume: "1.2M",
    riskLevel: "Low",
    avgBetSize: 3400,
    followers: 11200
  },
  { 
    rank: 5, 
    username: "LuxuryTrendHunter", 
    profit: 234800, 
    accuracy: 83, 
    trades: 445, 
    badge: "pro", 
    winStreak: 8,
    specialty: "Luxury Markets",
    totalVolume: "980K",
    riskLevel: "Medium",
    avgBetSize: 4100,
    followers: 7600
  },
  { 
    rank: 6, 
    username: "StreetStyleAnalyst", 
    profit: 198500, 
    accuracy: 81, 
    trades: 389, 
    badge: "advanced", 
    winStreak: 11,
    specialty: "Streetwear",
    totalVolume: "820K",
    riskLevel: "High",
    avgBetSize: 3800,
    followers: 6800
  },
  { 
    rank: 7, 
    username: "InfluencerInsights", 
    profit: 176400, 
    accuracy: 79, 
    trades: 298, 
    badge: "advanced", 
    winStreak: 5,
    specialty: "Influencer Trends",
    totalVolume: "740K",
    riskLevel: "Medium",
    avgBetSize: 4600,
    followers: 5900
  },
  { 
    rank: 8, 
    username: "RunwayPredictor", 
    profit: 154300, 
    accuracy: 77, 
    trades: 412, 
    badge: "advanced", 
    winStreak: 7,
    specialty: "Runway Trends",
    totalVolume: "680K",
    riskLevel: "Low",
    avgBetSize: 3200,
    followers: 8400
  }
];

const mockPortfolio = [
  { 
    prediction: "Y2K Cyber-Goth Fusion Will Dominate Fall 2025 Runways", 
    position: "Long", 
    value: 12000, 
    pnl: 3400, 
    status: "winning",
    odds: { entry: 1.95, current: 1.85 },
    timeHeld: "12 days",
    riskLevel: "High",
    category: "Aesthetic Trends"
  },
  { 
    prediction: "Virtual Fashion NFTs Will Generate $2B+ Revenue in 2025", 
    position: "Long", 
    value: 15000, 
    pnl: 2800, 
    status: "winning",
    odds: { entry: 2.3, current: 2.1 },
    timeHeld: "18 days",
    riskLevel: "Very High",
    category: "Digital Fashion"
  },
  { 
    prediction: "AI-Generated Print Patterns Will Capture 25% of Fast Fashion", 
    position: "Long", 
    value: 8500, 
    pnl: 1200, 
    status: "winning",
    odds: { entry: 1.8, current: 1.7 },
    timeHeld: "8 days",
    riskLevel: "High",
    category: "Technology & Design"
  },
  { 
    prediction: "Cottagecore Aesthetic Will Experience 80% Decline by Q3 2025", 
    position: "Long", 
    value: 5500, 
    pnl: 850, 
    status: "winning",
    odds: { entry: 1.6, current: 1.45 },
    timeHeld: "25 days",
    riskLevel: "Low",
    category: "Aesthetic Trends"
  },
  { 
    prediction: "Luxury Sneaker Market Will Exceed $15B Globally", 
    position: "Long", 
    value: 18000, 
    pnl: -1200, 
    status: "losing",
    odds: { entry: 1.8, current: 1.9 },
    timeHeld: "32 days",
    riskLevel: "Medium",
    category: "Market Dynamics"
  },
  { 
    prediction: "Maximalist Jewelry Will Overthrow Minimalism by Summer 2025", 
    position: "Long", 
    value: 7800, 
    pnl: 450, 
    status: "winning",
    odds: { entry: 2.0, current: 1.95 },
    timeHeld: "15 days",
    riskLevel: "Medium",
    category: "Accessories & Jewelry"
  }
];

export default function FashionPredictionMarket() {
  const [selectedPrediction, setSelectedPrediction] = useState<any>(null);
  const [betAmount, setBetAmount] = useState('');
  const [betSide, setBetSide] = useState('yes');
  const [filter, setFilter] = useState('all');
  const [quickFilter, setQuickFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('market');
  const [userId] = useState('user_' + Math.random().toString(36).substr(2, 9));
  const [userBalance, setUserBalance] = useState(10000);

  // Fetch real predictions from API
  const { data: predictionsData, isLoading: predictionsLoading } = useQuery({
    queryKey: ['/api/prediction-market/predictions'],
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  // Fetch leaderboard from API
  const { data: leaderboardData } = useQuery({
    queryKey: ['/api/prediction-market/leaderboard'],
    refetchInterval: 60000 // Refresh every minute
  });

  // Fetch user positions
  const { data: positionsData } = useQuery({
    queryKey: [`/api/prediction-market/positions/${userId}`],
    refetchInterval: 30000
  });

  // Place bet mutation
  const placeBetMutation = useMutation({
    mutationFn: async ({ predictionId, position, amount }: any) => {
      return apiRequest('/api/prediction-market/bet', {
        method: 'POST',
        body: JSON.stringify({
          userId,
          predictionId,
          position,
          amount: parseFloat(amount)
        })
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/prediction-market/predictions'] });
      queryClient.invalidateQueries({ queryKey: [`/api/prediction-market/positions/${userId}`] });
      setSelectedPrediction(null);
      setBetAmount('');
      if (data.position) {
        setUserBalance(prev => prev - data.position.amount);
      }
    },
    onError: (error: any) => {
      alert(error.message || 'Failed to place bet');
    }
  });

  // Use real predictions if available, otherwise use mock data
  const predictions = predictionsData?.predictions || mockPredictions;
  const leaderboard = leaderboardData?.leaderboard || mockLeaderboard;
  const portfolio = positionsData?.positions || mockPortfolio;
  
  // Create prediction form state
  const [createForm, setCreateForm] = useState({
    title: '',
    category: '',
    description: '',
    endDate: '',
    initialPool: ''
  });
  const [isCreating, setIsCreating] = useState(false);
  const [createSuccess, setCreateSuccess] = useState(false);

  // Filter predictions based on selected filters
  const filteredPredictions = mockPredictions.filter(prediction => {
    // Category filter
    if (filter !== 'all') {
      const categoryMap = {
        'aesthetic': 'Aesthetic Trends',
        'market': 'Market Dynamics',
        'social': 'Social Trends',
        'technology': 'Technology & Design',
        'materials': 'Technology & Materials',
        'digital': 'Digital Fashion',
        'accessories': 'Accessories & Jewelry'
      };
      if (prediction.category !== categoryMap[filter]) return false;
    }
    
    // Quick filter
    if (quickFilter === 'hot') {
      return prediction.volume24h > 15000; // High volume indicates "hot"
    }
    if (quickFilter === 'ending-soon') {
      const days = parseInt(prediction.timeLeft.split(' ')[0]);
      return days <= 60; // Ending within 60 days
    }
    if (quickFilter === 'high-volume') {
      return prediction.totalPool > 200000; // High total pool
    }
    
    return true;
  });

  // Handle form input changes
  const handleCreateFormChange = (field: string, value: string) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle form submission
  const handleCreatePrediction = async () => {
    // Validate form
    if (!createForm.title || !createForm.category || !createForm.description || !createForm.endDate || !createForm.initialPool) {
      alert('Please fill in all fields to create a prediction market.');
      return;
    }

    if (parseFloat(createForm.initialPool) < 100) {
      alert('Initial pool must be at least $100 USDC.');
      return;
    }

    const endDate = new Date(createForm.endDate);
    const now = new Date();
    if (endDate <= now) {
      alert('End date must be in the future.');
      return;
    }

    setIsCreating(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create new prediction object
      const newPrediction = {
        id: Date.now(),
        title: createForm.title,
        category: createForm.category,
        description: createForm.description,
        currentOdds: { yes: 2.0, no: 1.8 },
        totalPool: parseFloat(createForm.initialPool),
        myPosition: parseFloat(createForm.initialPool),
        confidence: 50,
        timeLeft: Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) + ' days',
        volume24h: 0,
        participants: 1,
        creator: 'You',
        status: 'active',
        tags: ['New', 'Custom'],
        aiPrediction: 'Pending',
        expertRating: 0,
        socialMentions: 0,
        brandAdoption: 0
      };

      // Add to predictions (in a real app, this would be an API call)
      mockPredictions.unshift(newPrediction);
      
      setCreateSuccess(true);
      
      // Reset form
      setCreateForm({
        title: '',
        category: '',
        description: '',
        endDate: '',
        initialPool: ''
      });
      
      // Show success and switch to market tab
      setTimeout(() => {
        setCreateSuccess(false);
        setActiveTab('market');
      }, 3000);
      
    } catch (error) {
      alert('Failed to create prediction market. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-black border border-black p-3 rounded-xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-black">
                Fashion Prediction Market
              </h1>
              <p className="text-gray-600 text-lg">Real-money betting on fashion trends with AI-powered insights</p>
            </div>
          </div>

          {/* Market Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-white border-black shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Total Volume</p>
                    <p className="text-xl font-bold text-black">$2.4M</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-black shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Active Traders</p>
                    <p className="text-xl font-bold text-black">8,450</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-black shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">24h Volume</p>
                    <p className="text-xl font-bold text-black">$189K</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-black shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Top Accuracy</p>
                    <p className="text-xl font-bold text-black">89%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white border border-black p-1 rounded-xl grid grid-cols-6 w-full">
            <TabsTrigger value="market" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <BarChart3 className="w-4 h-4 mr-2" />
              Market
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Wallet className="w-4 h-4 mr-2" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Crown className="w-4 h-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <LineChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Brain className="w-4 h-4 mr-2" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger value="create" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Sparkles className="w-4 h-4 mr-2" />
              Create
            </TabsTrigger>
          </TabsList>

          {/* Market Tab */}
          <TabsContent value="market" className="space-y-6">
            {/* Filters */}
            <div className="flex gap-4 mb-6">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-48 bg-white border-black text-black">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent className="bg-white border-black text-black">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="aesthetic">Aesthetic Trends</SelectItem>
                  <SelectItem value="market">Market Dynamics</SelectItem>
                  <SelectItem value="social">Social Trends</SelectItem>
                  <SelectItem value="technology">Technology & Design</SelectItem>
                  <SelectItem value="materials">Technology & Materials</SelectItem>
                  <SelectItem value="digital">Digital Fashion</SelectItem>
                  <SelectItem value="accessories">Accessories & Jewelry</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={`border-black text-black ${quickFilter === 'hot' ? 'bg-black text-white' : ''}`}
                  onClick={() => setQuickFilter(quickFilter === 'hot' ? 'all' : 'hot')}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Hot
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={`border-black text-black ${quickFilter === 'ending-soon' ? 'bg-black text-white' : ''}`}
                  onClick={() => setQuickFilter(quickFilter === 'ending-soon' ? 'all' : 'ending-soon')}
                >
                  <Timer className="w-4 h-4 mr-2" />
                  Ending Soon
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={`border-black text-black ${quickFilter === 'high-volume' ? 'bg-black text-white' : ''}`}
                  onClick={() => setQuickFilter(quickFilter === 'high-volume' ? 'all' : 'high-volume')}
                >
                  <Bolt className="w-4 h-4 mr-2" />
                  High Volume
                </Button>
              </div>
            </div>

            {/* Prediction Cards */}
            <div className="grid gap-6">
              {filteredPredictions.length === 0 ? (
                <Card className="bg-white border-black shadow-sm">
                  <CardContent className="p-6 text-center">
                    <p className="text-gray-600 text-lg">No predictions match your current filters</p>
                    <Button 
                      variant="outline" 
                      className="mt-4 border-black text-black"
                      onClick={() => {
                        setFilter('all');
                        setQuickFilter('all');
                      }}
                    >
                      Clear Filters
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                filteredPredictions.map((prediction) => (
                <Card key={prediction.id} className="bg-white border-black shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-black">{prediction.title}</h3>
                          <Badge variant="secondary" className="bg-black text-white">
                            {prediction.category}
                          </Badge>
                          <Badge variant="outline" className={`${
                            prediction.aiPrediction === 'Bullish' ? 'border-green-500 text-green-600' :
                            prediction.aiPrediction === 'Bearish' ? 'border-red-500 text-red-600' :
                            'border-yellow-500 text-yellow-600'
                          }`}>
                            AI: {prediction.aiPrediction}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-4">{prediction.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-black" />
                              <span className="text-sm text-gray-600">Market Cap: {prediction.marketCap}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-black" />
                              <span className="text-sm text-gray-600">{prediction.participants} traders</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-black" />
                              <span className="text-sm text-gray-600">{prediction.timeLeft} left</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Star className="w-4 h-4 text-black" />
                              <span className="text-sm text-gray-600">{prediction.expertRating}/5 expert rating</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className={`text-xs ${
                                prediction.volatility === 'Very High' ? 'border-red-500 text-red-600' :
                                prediction.volatility === 'High' ? 'border-orange-500 text-orange-600' :
                                prediction.volatility === 'Medium' ? 'border-yellow-500 text-yellow-600' :
                                'border-green-500 text-green-600'
                              }`}>
                                {prediction.volatility} Risk
                              </Badge>
                              <Badge variant="outline" className={`text-xs ${
                                prediction.difficulty === 'Expert' ? 'border-purple-500 text-purple-600' :
                                prediction.difficulty === 'Advanced' ? 'border-blue-500 text-blue-600' :
                                'border-gray-500 text-gray-600'
                              }`}>
                                {prediction.difficulty}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <Activity className="w-4 h-4 text-black" />
                              <span className="text-sm text-gray-600">Trend Strength: {prediction.trendStrength}%</span>
                            </div>
                          </div>
                        </div>

                        {/* Influencer Endorsements */}
                        {prediction.influencerEndorsements.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs text-gray-500 mb-2">Influencer Endorsements:</p>
                            <div className="flex gap-2">
                              {prediction.influencerEndorsements.map((influencer, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs border-pink-500 text-pink-600">
                                  {influencer}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Brand Partners */}
                        {prediction.brandPartners.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs text-gray-500 mb-2">Brand Partners:</p>
                            <div className="flex gap-2 flex-wrap">
                              {prediction.brandPartners.map((brand, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs border-blue-500 text-blue-600">
                                  {brand}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-2 mb-4">
                          {prediction.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs border-black text-black">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="mb-4">
                          <div className="flex gap-4">
                            <div className="text-center">
                              <p className="text-sm text-gray-600">YES</p>
                              <p className="text-2xl font-bold text-green-600">{prediction.currentOdds.yes}x</p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-gray-600">NO</p>
                              <p className="text-2xl font-bold text-red-600">{prediction.currentOdds.no}x</p>
                            </div>
                          </div>
                        </div>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              className="bg-black text-white hover:bg-gray-800"
                              onClick={() => setSelectedPrediction(prediction)}
                            >
                              Place Bet
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-white border-black max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-xl text-black">{prediction.title}</DialogTitle>
                            </DialogHeader>
                            
                            <div className="space-y-6">
                              {/* Betting Interface */}
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                  <label className="text-sm font-medium text-black">Position</label>
                                  <Select value={betSide} onValueChange={setBetSide}>
                                    <SelectTrigger className="bg-white border-black text-black">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white border-black text-black">
                                      <SelectItem value="yes">
                                        <div className="flex items-center gap-2">
                                          <ArrowUp className="w-4 h-4 text-green-400" />
                                          YES ({prediction.currentOdds.yes}x)
                                        </div>
                                      </SelectItem>
                                      <SelectItem value="no">
                                        <div className="flex items-center gap-2">
                                          <ArrowDown className="w-4 h-4 text-red-400" />
                                          NO ({prediction.currentOdds.no}x)
                                        </div>
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                
                                <div className="space-y-3">
                                  <label className="text-sm font-medium text-black">Bet Amount ($)</label>
                                  <Input
                                    type="number"
                                    placeholder="100"
                                    value={betAmount}
                                    onChange={(e) => setBetAmount(e.target.value)}
                                    className="bg-white border-black text-black placeholder-gray-500"
                                  />
                                </div>
                              </div>

                              {/* Potential Returns */}
                              {betAmount && (
                                <div className="bg-white border border-black p-4 rounded-lg">
                                  <div className="flex justify-between items-center">
                                    <span className="text-black">Potential Return:</span>
                                    <span className="text-xl font-bold text-green-600">
                                      ${(parseFloat(betAmount) * (betSide === 'yes' ? prediction.currentOdds.yes : prediction.currentOdds.no)).toFixed(2)}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Profit:</span>
                                    <span>
                                      ${((parseFloat(betAmount) * (betSide === 'yes' ? prediction.currentOdds.yes : prediction.currentOdds.no)) - parseFloat(betAmount)).toFixed(2)}
                                    </span>
                                  </div>
                                </div>
                              )}

                              {/* Market Insights */}
                              <div className="grid grid-cols-3 gap-4">
                                <div className="bg-white border border-black p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-600">AI Confidence</div>
                                  <div className="text-lg font-bold text-black">{prediction.confidence}%</div>
                                </div>
                                <div className="bg-white border border-black p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-600">Social Buzz</div>
                                  <div className="text-lg font-bold text-black">{prediction.socialMentions.toLocaleString()}</div>
                                </div>
                                <div className="bg-white border border-black p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-600">Brand Adoption</div>
                                  <div className="text-lg font-bold text-black">{prediction.brandAdoption}%</div>
                                </div>
                              </div>

                              <Button 
                                className="w-full bg-black text-white hover:bg-gray-800"
                                disabled={!betAmount}
                              >
                                Confirm Bet - ${betAmount}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Progress Bar for Confidence */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Market Confidence</span>
                        <span>{prediction.confidence}%</span>
                      </div>
                      <Progress value={prediction.confidence} className="h-2" />
                    </div>

                    {/* Quick Stats */}
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>24h Volume: ${prediction.volume24h.toLocaleString()}</span>
                      <span>Created by: {prediction.creator}</span>
                      {prediction.myPosition > 0 && (
                        <span className="text-black font-medium">Your position: ${prediction.myPosition.toLocaleString()}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Portfolio Value</p>
                      <p className="text-2xl font-bold text-black">$34,750</p>
                      <p className="text-sm text-green-600">+12.5% (24h)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Total P&L</p>
                      <p className="text-2xl font-bold text-green-600">+$4,450</p>
                      <p className="text-sm text-gray-600">All time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Target className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Win Rate</p>
                      <p className="text-2xl font-bold text-black">73%</p>
                      <p className="text-sm text-gray-600">45 trades</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Coins className="w-5 h-5 text-black" />
                  Active Positions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPortfolio.map((position, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-black mb-2">{position.prediction}</h4>
                          <div className="flex items-center gap-4 mb-2">
                            <Badge variant={position.position === 'Long' ? 'default' : 'destructive'} className={position.position === 'Long' ? 'bg-black text-white' : 'bg-red-600 text-white'}>
                              {position.position}
                            </Badge>
                            <Badge variant="outline" className="text-xs border-gray-500 text-gray-600">
                              {position.category}
                            </Badge>
                            <Badge variant="outline" className={`text-xs ${
                              position.riskLevel === 'Very High' ? 'border-red-500 text-red-600' :
                              position.riskLevel === 'High' ? 'border-orange-500 text-orange-600' :
                              position.riskLevel === 'Medium' ? 'border-yellow-500 text-yellow-600' :
                              'border-green-500 text-green-600'
                            }`}>
                              {position.riskLevel} Risk
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                            <div>Entry Odds: {position.odds.entry}x</div>
                            <div>Current Odds: {position.odds.current}x</div>
                            <div>Position Size: ${position.value.toLocaleString()}</div>
                            <div>Time Held: {position.timeHeld}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-xl font-bold ${position.status === 'winning' ? 'text-green-600' : 'text-red-600'}`}>
                            {position.pnl > 0 ? '+' : ''}${position.pnl.toLocaleString()}
                          </div>
                          <div className={`text-sm font-medium ${position.status === 'winning' ? 'text-green-600' : 'text-red-600'}`}>
                            {((position.pnl / position.value) * 100).toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            Status: {position.status}
                          </div>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-gray-200">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${position.status === 'winning' ? 'bg-green-500' : 'bg-red-500'}`}
                            style={{ width: `${Math.min(Math.abs((position.pnl / position.value) * 100), 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Trophy className="w-5 h-5 text-black" />
                  Top Traders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLeaderboard.map((trader) => (
                    <div key={trader.rank} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                            trader.rank === 1 ? 'bg-yellow-500 text-black' :
                            trader.rank === 2 ? 'bg-gray-400 text-black' :
                            trader.rank === 3 ? 'bg-orange-500 text-black' :
                            'bg-gray-600 text-white'
                          }`}>
                            {trader.rank}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-semibold text-black text-lg">{trader.username}</span>
                              <Badge variant="outline" className={`${
                                trader.badge === 'legendary' ? 'border-purple-500 text-purple-600 bg-purple-50' :
                                trader.badge === 'elite' ? 'border-yellow-500 text-yellow-600 bg-yellow-50' :
                                trader.badge === 'pro' ? 'border-blue-500 text-blue-600 bg-blue-50' :
                                'border-gray-500 text-gray-600'
                              }`}>
                                {trader.badge.toUpperCase()}
                              </Badge>
                              {trader.winStreak > 10 && (
                                <Badge variant="outline" className="border-red-500 text-red-600 bg-red-50">
                                  🔥 {trader.winStreak} streak
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                              Specialty: {trader.specialty} | {trader.followers.toLocaleString()} followers
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                              <div>Total Volume: {trader.totalVolume}</div>
                              <div>Avg Bet: ${trader.avgBetSize.toLocaleString()}</div>
                              <div>{trader.trades} trades • {trader.accuracy}% accuracy</div>
                              <div className="flex items-center gap-1">
                                Risk Level: 
                                <Badge variant="outline" className={`text-xs ml-1 ${
                                  trader.riskLevel === 'Very High' ? 'border-red-500 text-red-600' :
                                  trader.riskLevel === 'High' ? 'border-orange-500 text-orange-600' :
                                  trader.riskLevel === 'Medium' ? 'border-yellow-500 text-yellow-600' :
                                  'border-green-500 text-green-600'
                                }`}>
                                  {trader.riskLevel}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">
                            +${trader.profit.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600">Total Profit</div>
                          <div className="mt-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-black h-2 rounded-full"
                                style={{ width: `${trader.accuracy}%` }}
                              />
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {trader.accuracy}% accuracy
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <LineChart className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Total Volume (24h)</p>
                      <p className="text-2xl font-bold text-black">$2.4M</p>
                      <p className="text-sm text-green-600">+18.2%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Users className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Active Traders</p>
                      <p className="text-2xl font-bold text-black">12,847</p>
                      <p className="text-sm text-green-600">+5.7%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Avg. Accuracy</p>
                      <p className="text-2xl font-bold text-black">68.4%</p>
                      <p className="text-sm text-red-600">-2.1%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Total Markets</p>
                      <p className="text-2xl font-bold text-black">247</p>
                      <p className="text-sm text-green-600">+12</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Volume Chart */}
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <BarChart3 className="w-5 h-5 text-black" />
                    Trading Volume (7 Days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-between gap-2 p-4">
                    {[1.8, 2.1, 1.9, 2.3, 2.7, 2.4, 2.8].map((value, index) => (
                      <div key={index} className="flex flex-col items-center gap-2">
                        <div 
                          className="bg-black rounded-t w-8 transition-all duration-300 hover:bg-gray-700"
                          style={{ height: `${(value / 3) * 100}%` }}
                        />
                        <span className="text-xs text-gray-600">
                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                        </span>
                        <span className="text-xs font-medium text-black">${value}M</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Market Performance */}
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <PieChart className="w-5 h-5 text-black" />
                    Market Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { category: 'Aesthetic Trends', percentage: 35, volume: '$840K', color: 'bg-black' },
                      { category: 'Market Dynamics', percentage: 28, volume: '$672K', color: 'bg-gray-600' },
                      { category: 'Social Trends', percentage: 22, volume: '$528K', color: 'bg-gray-400' },
                      { category: 'Technology', percentage: 15, volume: '$360K', color: 'bg-gray-300' }
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-black">{item.category}</span>
                          <span className="text-sm text-gray-600">{item.volume}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div 
                            className={`${item.color} h-2 rounded-full transition-all duration-300`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>{item.percentage}%</span>
                          <span>of total volume</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Performing Markets */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Star className="w-5 h-5 text-black" />
                  Top Performing Markets (24h)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { 
                      title: 'Y2K Fashion Revival Will Peak in Q2 2024',
                      category: 'Aesthetic Trends',
                      volume: '$124K',
                      change: '+34.2%',
                      accuracy: '89%',
                      participants: 1247
                    },
                    {
                      title: 'Sustainable Luxury Market Growth',
                      category: 'Market Dynamics', 
                      volume: '$98K',
                      change: '+28.7%',
                      accuracy: '76%',
                      participants: 892
                    },
                    {
                      title: 'TikTok Influence on Gen Z Fashion',
                      category: 'Social Trends',
                      volume: '$87K', 
                      change: '+25.1%',
                      accuracy: '72%',
                      participants: 1156
                    },
                    {
                      title: 'AI-Generated Fashion Designs Adoption',
                      category: 'Technology',
                      volume: '$76K',
                      change: '+22.8%', 
                      accuracy: '68%',
                      participants: 743
                    }
                  ].map((market, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex-1">
                        <h4 className="font-semibold text-black mb-1">{market.title}</h4>
                        <div className="flex items-center gap-4">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-700">
                            {market.category}
                          </Badge>
                          <span className="text-sm text-gray-600">{market.participants} traders</span>
                          <span className="text-sm text-gray-600">Accuracy: {market.accuracy}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-black">{market.volume}</div>
                        <div className="text-sm text-green-600">{market.change}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Market Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Calendar className="w-5 h-5 text-black" />
                    Market Activity Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { time: '2 hours ago', event: 'Major bet placed on Y2K revival', amount: '$15K', type: 'bet' },
                    { time: '4 hours ago', event: 'New market created: "Luxury Resale Growth"', amount: '$5K', type: 'creation' },
                    { time: '6 hours ago', event: 'Market resolved: "Fast Fashion Decline"', amount: '$89K', type: 'resolution' },
                    { time: '8 hours ago', event: 'AI prediction updated for sustainable trends', amount: '+12%', type: 'ai' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.type === 'bet' ? 'bg-green-500' :
                        activity.type === 'creation' ? 'bg-blue-500' :
                        activity.type === 'resolution' ? 'bg-purple-500' :
                        'bg-orange-500'
                      }`} />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-black">{activity.event}</div>
                        <div className="text-xs text-gray-600">{activity.time}</div>
                      </div>
                      <div className="text-sm font-bold text-black">{activity.amount}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <TrendingUp className="w-5 h-5 text-black" />
                    Prediction Accuracy Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { category: 'Aesthetic Trends', accuracy: 74, trend: '+3.2%', color: 'bg-green-500' },
                      { category: 'Market Dynamics', accuracy: 68, trend: '-1.8%', color: 'bg-yellow-500' },
                      { category: 'Social Trends', accuracy: 71, trend: '+5.1%', color: 'bg-green-500' },
                      { category: 'Technology', accuracy: 62, trend: '-4.3%', color: 'bg-red-500' }
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-black">{item.category}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-black">{item.accuracy}%</span>
                            <span className={`text-xs ${item.trend.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
                              {item.trend}
                            </span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div 
                            className={`${item.color} h-2 rounded-full transition-all duration-300`}
                            style={{ width: `${item.accuracy}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="ai-insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Card className="bg-white border-black shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Brain className="w-5 h-5 text-black" />
                    AI Market Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-2 text-black">🔮 Cyber-Goth Fusion Surge</h4>
                    <p className="text-sm text-gray-600 mb-2">
                      AI detects 94% probability of Y2K Cyber-Goth aesthetic dominating Fall 2025 based on:
                    </p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Social sentiment: +340% mentions (3M+ posts)</li>
                      <li>• Celebrity endorsements: Bella Hadid, Dua Lipa, Zendaya</li>
                      <li>• Brand adoption: Balenciaga, Rick Owens leading</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-2 text-black">💎 Lab-Grown Materials Revolution</h4>
                    <p className="text-sm text-gray-600 mb-2">
                      97% confidence in sustainable materials breakthrough:
                    </p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• LVMH investing $2B in bio-fabrication</li>
                      <li>• Consumer demand up 78% for eco-luxury</li>
                      <li>• Production costs dropping 45% annually</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-2 text-black">🚨 Cottagecore Decline Alert</h4>
                    <p className="text-sm text-gray-600">
                      79% probability of 80% decline detected through trend analysis, Pinterest searches down 60%, influencer engagement dropping.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Zap className="w-5 h-5 text-black" />
                    Smart AI Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <Shield className="w-5 h-5 text-red-600" />
                    <div className="text-sm">
                      <div className="font-semibold text-black">🔥 High Volatility</div>
                      <div className="text-gray-600">Virtual Fashion NFTs showing 89% price swings</div>
                      <div className="text-xs text-red-600">Risk Level: Very High</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <Bolt className="w-5 h-5 text-green-600" />
                    <div className="text-sm">
                      <div className="font-semibold text-black">💰 Arbitrage Opportunity</div>
                      <div className="text-gray-600">25% profit potential in sustainable luxury</div>
                      <div className="text-xs text-green-600">Confidence: 89%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <Activity className="w-5 h-5 text-blue-600" />
                    <div className="text-sm">
                      <div className="font-semibold text-black">📈 Momentum Shift</div>
                      <div className="text-gray-600">AI patterns show MaxJewelry trend acceleration</div>
                      <div className="text-xs text-blue-600">Entry window: 48 hours</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <Target className="w-5 h-5 text-purple-600" />
                    <div className="text-sm">
                      <div className="font-semibold text-black">🎯 Strategic Entry</div>
                      <div className="text-gray-600">Luxury sneaker market undervalued by 18%</div>
                      <div className="text-xs text-purple-600">Target: $15B market cap</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Prediction Engine */}
            <Card className="bg-white border-black shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Sparkles className="w-5 h-5 text-black" />
                  AI Fashion Trend Engine
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-2xl font-bold text-black">2.4M+</div>
                    <div className="text-sm text-gray-600">Social Mentions Analyzed</div>
                    <div className="text-xs text-gray-500">Last 24h</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-2xl font-bold text-black">847</div>
                    <div className="text-sm text-gray-600">Celebrity Outfits Scanned</div>
                    <div className="text-xs text-gray-500">Real-time tracking</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-2xl font-bold text-black">94.2%</div>
                    <div className="text-sm text-gray-600">Prediction Accuracy</div>
                    <div className="text-xs text-gray-500">30-day average</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-black mb-3">🤖 Real-Time AI Predictions</h4>
                  {[
                    {
                      trend: "Holographic Materials Breakthrough",
                      probability: 91,
                      timeline: "Q2 2025",
                      impact: "Revolutionary",
                      factors: ["Tech advancement", "Celebrity adoption", "Brand investment"]
                    },
                    {
                      trend: "Gender-Fluid Formal Wear Mainstreaming", 
                      probability: 85,
                      timeline: "6 months",
                      impact: "High",
                      factors: ["Social acceptance", "Red carpet adoption", "Designer focus"]
                    },
                    {
                      trend: "AI-Generated Print Patterns Dominance",
                      probability: 82,
                      timeline: "3 months", 
                      impact: "Disruptive",
                      factors: ["Cost efficiency", "Speed advantage", "Quality improvement"]
                    }
                  ].map((prediction, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h5 className="font-semibold text-black">{prediction.trend}</h5>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span>Timeline: {prediction.timeline}</span>
                            <span>Impact: {prediction.impact}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-black">{prediction.probability}%</div>
                          <div className="text-xs text-gray-600">Confidence</div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className="bg-black h-2 rounded-full"
                          style={{ width: `${prediction.probability}%` }}
                        />
                      </div>
                      <div className="flex gap-2">
                        {prediction.factors.map((factor, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs border-gray-400 text-gray-600">
                            {factor}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Create Prediction Tab */}
          <TabsContent value="create" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Sparkles className="w-5 h-5 text-black" />
                  Create New Prediction Market
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Prediction Title</label>
                      <Input 
                        placeholder="Enter prediction title..." 
                        className="bg-white border-gray-300 text-black"
                        value={createForm.title}
                        onChange={(e) => handleCreateFormChange('title', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Category</label>
                      <Select value={createForm.category} onValueChange={(value) => handleCreateFormChange('category', value)}>
                        <SelectTrigger className="bg-white border-gray-300 text-black">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-300">
                          <SelectItem value="Aesthetic Trends">Aesthetic Trends</SelectItem>
                          <SelectItem value="Market Dynamics">Market Dynamics</SelectItem>
                          <SelectItem value="Social Trends">Social Trends</SelectItem>
                          <SelectItem value="Technology">Technology</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">End Date</label>
                      <Input 
                        type="date" 
                        className="bg-white border-gray-300 text-black"
                        value={createForm.endDate}
                        onChange={(e) => handleCreateFormChange('endDate', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Description</label>
                      <textarea 
                        className="w-full h-32 p-3 bg-white border border-gray-300 rounded-lg resize-none text-black placeholder-gray-500"
                        placeholder="Describe your prediction in detail..."
                        value={createForm.description}
                        onChange={(e) => handleCreateFormChange('description', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Initial Pool (USDC)</label>
                      <Input 
                        placeholder="1000" 
                        className="bg-white border-gray-300 text-black"
                        type="number"
                        min="100"
                        value={createForm.initialPool}
                        onChange={(e) => handleCreateFormChange('initialPool', e.target.value)}
                      />
                      <p className="text-xs text-gray-600 mt-1">Minimum: $100 USDC</p>
                    </div>
                  </div>
                </div>
                
                {createSuccess ? (
                  <div className="w-full p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                    <div className="text-green-600 font-semibold mb-2">Prediction Market Created Successfully!</div>
                    <div className="text-sm text-gray-600">Your market "{createForm.title || 'Untitled'}" is now live. Redirecting to market view...</div>
                  </div>
                ) : (
                  <Button 
                    className="w-full bg-black hover:bg-gray-800 text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
                    onClick={handleCreatePrediction}
                    disabled={isCreating || !createForm.title || !createForm.category || !createForm.description || !createForm.endDate || !createForm.initialPool}
                  >
                    {isCreating ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Creating Market...
                      </div>
                    ) : (
                      'Create Prediction Market'
                    )}
                  </Button>
                )}
                
                {/* Form Validation Summary */}
                <div className="text-xs text-gray-600 space-y-1">
                  <div className="font-medium">Requirements:</div>
                  <div className={`flex items-center gap-2 ${createForm.title ? 'text-green-600' : 'text-gray-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${createForm.title ? 'bg-green-500' : 'bg-gray-300'}`} />
                    Prediction title
                  </div>
                  <div className={`flex items-center gap-2 ${createForm.category ? 'text-green-600' : 'text-gray-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${createForm.category ? 'bg-green-500' : 'bg-gray-300'}`} />
                    Category selection
                  </div>
                  <div className={`flex items-center gap-2 ${createForm.description ? 'text-green-600' : 'text-gray-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${createForm.description ? 'bg-green-500' : 'bg-gray-300'}`} />
                    Detailed description
                  </div>
                  <div className={`flex items-center gap-2 ${createForm.endDate ? 'text-green-600' : 'text-gray-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${createForm.endDate ? 'bg-green-500' : 'bg-gray-300'}`} />
                    Future end date
                  </div>
                  <div className={`flex items-center gap-2 ${createForm.initialPool && parseFloat(createForm.initialPool) >= 100 ? 'text-green-600' : 'text-gray-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${createForm.initialPool && parseFloat(createForm.initialPool) >= 100 ? 'bg-green-500' : 'bg-gray-300'}`} />
                    Initial pool (min $100)
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}