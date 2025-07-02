import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, TrendingUp, Star, Crown, DollarSign, Users, Target, Zap, Award, Calendar, Clock, ArrowUp, ArrowDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PredictionMarket {
  id: string;
  title: string;
  description: string;
  category: 'trend' | 'celebrity' | 'brand' | 'event' | 'season' | 'crypto';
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
  }[];
  status: 'active' | 'ending_soon' | 'resolved' | 'upcoming';
  featured: boolean;
  creator: string;
  rewards: {
    winner: string;
    participants: string;
    accuracy: string;
  };
  tags: string[];
}

export default function FashionPredictionMarket() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBet, setSelectedBet] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState("");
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
        accuracy: "Streak bonus: 25%"
      },
      tags: ["luxury", "paris", "earnings", "institutional"]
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
        accuracy: "Color expert badge"
      },
      tags: ["runway", "trends", "seasonal", "colors"]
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
        accuracy: "Red carpet badge"
      },
      tags: ["celebrity", "met-gala", "fenty", "exclusive"]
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
        accuracy: "NFT pioneer badge"
      },
      tags: ["nft", "blockchain", "luxury", "innovation"]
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
        accuracy: "Industry insider badge"
      },
      tags: ["fashion-week", "attendance", "industry", "data"]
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
        accuracy: "Sustainability expert badge"
      },
      tags: ["sustainability", "market-growth", "eco-fashion", "long-term"]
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

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
                  <p className="text-2xl font-bold">$1.2M</p>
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
                  <p className="text-2xl font-bold">47</p>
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
                  <p className="text-2xl font-bold">12.8K</p>
                </div>
                <Users className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Return</p>
                  <p className="text-2xl font-bold">2.8x</p>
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

                      {/* Betting Options */}
                      <div className="space-y-3">
                        {market.options.map((option) => (
                          <div key={option.id} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{option.text}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {option.odds}x odds
                                </span>
                                <Button
                                  size="sm"
                                  onClick={() => setSelectedBet(`${market.id}-${option.id}`)}
                                  className="text-xs"
                                >
                                  Bet
                                </Button>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${option.color}`}
                                  style={{ width: `${option.percentage}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium">{option.percentage}%</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Rewards */}
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="h-4 w-4 text-purple-600" />
                          <span className="font-medium text-purple-800 dark:text-purple-300">Rewards</span>
                        </div>
                        <div className="text-sm space-y-1 text-purple-700 dark:text-purple-300">
                          <p>• Winner: {market.rewards.winner}</p>
                          <p>• Participation: {market.rewards.participants}</p>
                          <p>• Accuracy Bonus: {market.rewards.accuracy}</p>
                        </div>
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
            <Card>
              <CardHeader>
                <CardTitle>Create New Prediction Market</CardTitle>
                <CardDescription>
                  Create your own fashion prediction market and earn creator rewards
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Market Title</label>
                  <Input placeholder="Will Zendaya wear Valentino to the Oscars?" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <Input placeholder="Detailed description of the prediction market..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                      <option>Celebrity Style</option>
                      <option>Fashion Trends</option>
                      <option>Brand Performance</option>
                      <option>Fashion Events</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">End Date</label>
                    <Input type="date" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Prediction Options</label>
                  <div className="space-y-2">
                    <Input placeholder="Option 1: Yes, Valentino" />
                    <Input placeholder="Option 2: No, different designer" />
                    <Button variant="outline" size="sm">Add Option</Button>
                  </div>
                </div>
                <Button className="w-full">
                  <Zap className="w-4 h-4 mr-2" />
                  Create Prediction Market
                </Button>
              </CardContent>
            </Card>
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