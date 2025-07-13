import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { 
  Trophy, 
  Ticket, 
  Clock, 
  Users, 
  Star, 
  CheckCircle,
  Shield,
  Lock,
  Eye,
  Heart,
  Share2,
  MessageCircle,
  Sparkles,
  Zap,
  Crown,
  Gift,
  Timer,
  Award,
  TrendingUp,
  Verified,
  Hash,
  Video,
  Globe,
  Instagram,
  Youtube,
  Search,
  Filter,
  Bell,
  Bookmark,
  Flame,
  Lightning,
  Target,
  Calendar,
  MapPin,
  DollarSign,
  Percent,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Settings,
  BarChart3,
  Coins,
  Wallet,
  CreditCard,
  Gem,
  Mic,
  Camera,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Activity,
  TrendingUp as Trending
} from "lucide-react";
import { FaTiktok, FaDiscord, FaTwitch, FaSnapchat } from "react-icons/fa";

interface RaffleItem {
  id: number;
  celebrityName: string;
  celebrityImage: string;
  celebrityFollowers: string;
  isVerified: boolean;
  itemName: string;
  itemDescription: string;
  itemImages: string[];
  retailValue: string;
  totalEntries: number;
  maxEntries: number;
  endTime: Date;
  entryMethods: {
    follow: { platform: string; points: number; handle: string }[];
    share: { points: number; required: boolean }[];
    comment: { points: number; minWords: number }[];
    purchase: { points: number; minAmount: string }[];
    premium: { points: number; tier: string }[];
  };
  winners: number;
  drawMethod: string;
  blockchain: {
    transactionHash: string;
    blockNumber: number;
    timestamp: Date;
  };
  userEntries?: number;
  status: 'active' | 'ended' | 'drawing' | 'upcoming';
}

export default function CelebrityRaffles() {
  const [selectedTab, setSelectedTab] = useState("active");
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [selectedRaffle, setSelectedRaffle] = useState<RaffleItem | null>(null);
  const [myTickets, setMyTickets] = useState(125);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("ending-soon");
  const [filterCategory, setFilterCategory] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [notifications, setNotifications] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [liveViewerCount, setLiveViewerCount] = useState(12847);
  const [showLiveStream, setShowLiveStream] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [entryHistory, setEntryHistory] = useState<any[]>([]);
  const [winProbability, setWinProbability] = useState<Record<number, number>>({});
  const { toast } = useToast();

  // Real-time updates simulation
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLiveViewerCount(prev => prev + Math.floor(Math.random() * 20 - 10));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Calculate win probability for each raffle
  useEffect(() => {
    const probabilities: Record<number, number> = {};
    activeRaffles.forEach(raffle => {
      if (raffle.userEntries) {
        probabilities[raffle.id] = (raffle.userEntries / raffle.totalEntries) * 100;
      }
    });
    setWinProbability(probabilities);
  }, []);

  // Advanced filtering and sorting functions
  const getFilteredRaffles = (raffles: RaffleItem[]) => {
    let filtered = raffles;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(raffle => 
        raffle.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        raffle.celebrityName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filterCategory !== "all") {
      filtered = filtered.filter(raffle => {
        if (filterCategory === "fashion") return raffle.itemName.includes("Dress") || raffle.itemName.includes("Bag");
        if (filterCategory === "accessories") return raffle.itemName.includes("Ring") || raffle.itemName.includes("Watch");
        if (filterCategory === "streetwear") return raffle.itemName.includes("Hoodie") || raffle.itemName.includes("Sneakers");
        return true;
      });
    }

    // Price filter
    if (priceFilter !== "all") {
      filtered = filtered.filter(raffle => {
        const value = parseInt(raffle.retailValue.replace(/[$,]/g, ""));
        if (priceFilter === "under-1k") return value < 1000;
        if (priceFilter === "1k-10k") return value >= 1000 && value < 10000;
        if (priceFilter === "10k-50k") return value >= 10000 && value < 50000;
        if (priceFilter === "over-50k") return value >= 50000;
        return true;
      });
    }

    // Platform filter
    if (selectedPlatform !== "all") {
      filtered = filtered.filter(raffle => 
        raffle.entryMethods.follow.some(method => method.platform === selectedPlatform)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === "ending-soon") return a.endTime.getTime() - b.endTime.getTime();
      if (sortBy === "highest-value") return parseInt(b.retailValue.replace(/[$,]/g, "")) - parseInt(a.retailValue.replace(/[$,]/g, ""));
      if (sortBy === "most-entries") return b.totalEntries - a.totalEntries;
      if (sortBy === "least-entries") return a.totalEntries - b.totalEntries;
      if (sortBy === "newest") return b.id - a.id;
      return 0;
    });

    return filtered;
  };

  const toggleFavorite = (raffleId: number) => {
    setFavorites(prev => 
      prev.includes(raffleId) 
        ? prev.filter(id => id !== raffleId)
        : [...prev, raffleId]
    );
    toast({
      title: favorites.includes(raffleId) ? "Removed from favorites" : "Added to favorites",
      description: "Your favorites list has been updated."
    });
  };

  const activeRaffles: RaffleItem[] = [
    {
      id: 1,
      celebrityName: "Bella Hadid",
      celebrityImage: "👩",
      celebrityFollowers: "61.2M",
      isVerified: true,
      itemName: "Vintage Versace Dress - Met Gala 2022",
      itemDescription: "The iconic black Versace dress worn at the 2022 Met Gala, authenticated and signed",
      itemImages: ["👗"],
      retailValue: "$45,000",
      totalEntries: 892341,
      maxEntries: 1000000,
      endTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
      entryMethods: {
        follow: [
          { platform: "instagram", points: 10, handle: "@bellahadid" },
          { platform: "tiktok", points: 15, handle: "@babybella777" }
        ],
        share: [{ points: 20, required: true }],
        comment: [{ points: 25, minWords: 10 }],
        purchase: [{ points: 100, minAmount: "$50" }],
        premium: [{ points: 50, tier: "VIP" }]
      },
      winners: 1,
      drawMethod: "Blockchain Verified Random",
      blockchain: {
        transactionHash: "0x7d3f...8a9c",
        blockNumber: 18293847,
        timestamp: new Date()
      },
      userEntries: 45,
      status: 'active'
    },
    {
      id: 2,
      celebrityName: "A$AP Rocky",
      celebrityImage: "🧑",
      celebrityFollowers: "18.7M",
      isVerified: true,
      itemName: "Custom AWGE x Needles Track Suit",
      itemDescription: "One-of-a-kind collaboration piece from personal collection",
      itemImages: ["🧥"],
      retailValue: "$12,000",
      totalEntries: 456782,
      maxEntries: 500000,
      endTime: new Date(Date.now() + 72 * 60 * 60 * 1000),
      entryMethods: {
        follow: [
          { platform: "instagram", points: 10, handle: "@asaprocky" },
          { platform: "youtube", points: 20, handle: "@ASAPROCKY" }
        ],
        share: [{ points: 15, required: false }],
        comment: [{ points: 20, minWords: 5 }],
        purchase: [{ points: 75, minAmount: "$25" }],
        premium: [{ points: 40, tier: "Pro" }]
      },
      winners: 2,
      drawMethod: "Smart Contract Lottery",
      blockchain: {
        transactionHash: "0x9f2a...3b7e",
        blockNumber: 18293901,
        timestamp: new Date()
      },
      userEntries: 20,
      status: 'active'
    },
    {
      id: 3,
      celebrityName: "Zendaya",
      celebrityImage: "👩",
      celebrityFollowers: "184M",
      isVerified: true,
      itemName: "Euphoria Set Wardrobe Collection",
      itemDescription: "5 iconic outfits from Euphoria Season 2, with certificate of authenticity",
      itemImages: ["✨", "👚", "👖"],
      retailValue: "$25,000",
      totalEntries: 1234567,
      maxEntries: 2000000,
      endTime: new Date(Date.now() + 96 * 60 * 60 * 1000),
      entryMethods: {
        follow: [
          { platform: "instagram", points: 5, handle: "@zendaya" },
          { platform: "tiktok", points: 10, handle: "@zendaya" }
        ],
        share: [{ points: 15, required: true }],
        comment: [{ points: 20, minWords: 15 }],
        purchase: [{ points: 150, minAmount: "$100" }],
        premium: [{ points: 75, tier: "Elite" }]
      },
      winners: 5,
      drawMethod: "Verifiable Random Function",
      blockchain: {
        transactionHash: "0x4e8c...2d1f",
        blockNumber: 18294012,
        timestamp: new Date()
      },
      userEntries: 85,
      status: 'active'
    }
  ];

  const pastRaffles = [
    {
      id: 4,
      celebrityName: "Rihanna",
      celebrityImage: "👩",
      celebrityFollowers: "152M",
      isVerified: true,
      itemName: "Fenty x Savage Limited Edition Set",
      itemDescription: "Complete unreleased collection personally curated by Rihanna",
      itemImages: ["💎"],
      retailValue: "$35,000",
      totalEntries: 3456789,
      maxEntries: 3456789,
      endTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      winners: 3,
      drawMethod: "Chainlink VRF",
      status: 'ended' as const,
      winnerDetails: {
        names: ["@fashionlover23", "@styleguru99", "@trendsetter_x"],
        verificationHash: "0xa3f2...9b8e",
        drawVideo: "https://youtube.com/watch?v=..."
      }
    }
  ];

  const getTimeRemaining = (endTime: Date) => {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const handleEnterRaffle = (raffle: RaffleItem) => {
    setSelectedRaffle(raffle);
  };

  const completeEntry = (method: string, points: number) => {
    toast({
      title: "Entry Method Completed!",
      description: `You earned ${points} entries for ${method}`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-black via-purple-900 to-black text-white py-24">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown className="h-12 w-12 text-yellow-500 animate-pulse" />
            <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Celebrity Fashion Raffles
            </h1>
            <Sparkles className="h-12 w-12 text-pink-500 animate-bounce" />
          </div>
          
          <p className="text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            Win authentic fashion pieces from your favorite celebrities through our transparent, 
            blockchain-verified raffle system. Every draw is live-streamed for complete fairness.
          </p>

          <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">LIVE DRAWS</span>
            </div>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              100% Verified Authentic
            </Badge>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="text-sm">{liveViewerCount.toLocaleString()} watching live</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <span className="text-sm">Real-time updates</span>
            </div>
          </div>

          {/* Advanced Search & Filter Bar */}
          <div className="max-w-6xl mx-auto mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search celebrities, items, or brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white/90 border-white/30 text-black placeholder:text-gray-500"
                  />
                </div>

                {/* Quick Filters */}
                <div className="flex gap-2 flex-wrap">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-44 bg-white/90 border-white/30 text-black">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ending-soon">Ending Soon</SelectItem>
                      <SelectItem value="highest-value">Highest Value</SelectItem>
                      <SelectItem value="most-entries">Most Entries</SelectItem>
                      <SelectItem value="least-entries">Best Odds</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-44 bg-white/90 border-white/30 text-black">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                      <SelectItem value="streetwear">Streetwear</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={priceFilter} onValueChange={setPriceFilter}>
                    <SelectTrigger className="w-44 bg-white/90 border-white/30 text-black">
                      <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="under-1k">Under $1K</SelectItem>
                      <SelectItem value="1k-10k">$1K - $10K</SelectItem>
                      <SelectItem value="10k-50k">$10K - $50K</SelectItem>
                      <SelectItem value="over-50k">Over $50K</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="bg-white/90 border-white/30 text-black hover:bg-white"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced
                  </Button>
                </div>
              </div>

              {/* Advanced Filters Panel */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label className="text-white text-sm font-medium mb-2 block">Platform</Label>
                      <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                        <SelectTrigger className="bg-white/90 border-white/30 text-black">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Platforms</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                          <SelectItem value="tiktok">TikTok</SelectItem>
                          <SelectItem value="youtube">YouTube</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNotifications(!notifications)}
                        className="bg-white/90 border-white/30 text-black hover:bg-white"
                      >
                        <Bell className={`h-4 w-4 mr-2 ${notifications ? 'text-blue-500' : ''}`} />
                        {notifications ? 'Notifications On' : 'Notifications Off'}
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setAutoRefresh(!autoRefresh)}
                        className="bg-white/90 border-white/30 text-black hover:bg-white"
                      >
                        <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
                        Auto Refresh
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Live Stream Button */}
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => setShowLiveStream(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg"
            >
              <Camera className="h-5 w-5 mr-2" />
              Watch Live Draw
            </Button>
            <Badge className="bg-green-600 text-white px-4 py-2 text-sm">
                <Shield className="h-4 w-4 mr-2" />
                Blockchain Verified
              </Badge>
              <Badge className="bg-blue-600 text-white px-4 py-2 text-sm">
                <Eye className="h-4 w-4 mr-2" />
                100% Transparent
              </Badge>
              <Badge className="bg-purple-600 text-white px-4 py-2 text-sm">
                <Verified className="h-4 w-4 mr-2" />
                Celebrity Authenticated
              </Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
            <Card className="bg-white border-gray-200">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                <div className="text-3xl font-bold text-black">$2.8M</div>
                <p className="text-sm text-gray-600">Total Value Raffled</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <div className="text-3xl font-bold text-black">487K</div>
                <p className="text-sm text-gray-600">Happy Winners</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <div className="text-3xl font-bold text-black">234</div>
                <p className="text-sm text-gray-600">Celebrity Partners</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200">
              <CardContent className="p-6 text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <div className="text-3xl font-bold text-black">100%</div>
                <p className="text-sm text-gray-600">Verified Authentic</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={() => setShowHowItWorks(true)}
              variant="outline" 
              className="border-black text-black hover:bg-black hover:text-white"
            >
              <Eye className="h-4 w-4 mr-2" />
              How It Works
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* My Tickets Banner */}
        <Card className="mb-8 bg-black text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Ticket className="h-8 w-8" />
                <div>
                  <p className="text-sm opacity-90">Your Available Entries</p>
                  <p className="text-3xl font-bold">{myTickets.toLocaleString()}</p>
                </div>
              </div>
              <Button variant="secondary" className="bg-white text-black hover:bg-gray-100">
                <Zap className="h-4 w-4 mr-2" />
                Get More Entries
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-8">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="active">Active Raffles</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="ended">Past Winners</TabsTrigger>
            <TabsTrigger value="my-entries">My Entries</TabsTrigger>
          </TabsList>

          {/* Active Raffles */}
          <TabsContent value="active">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold">
                  {getFilteredRaffles(activeRaffles).length} Active Raffles
                </h2>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <BarChart3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <Activity className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">
                  Total Value: ${getFilteredRaffles(activeRaffles).reduce((sum, r) => sum + parseInt(r.retailValue.replace(/[$,]/g, "")), 0).toLocaleString()}
                </span>
              </div>
            </div>

            <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {getFilteredRaffles(activeRaffles).map((raffle) => (
                <Card key={raffle.id} className="hover:shadow-xl transition-all duration-300 relative group overflow-hidden">
                  {/* Trending/Hot Badge */}
                  {raffle.totalEntries > 500000 && (
                    <div className="absolute top-2 left-2 z-10">
                      <Badge className="bg-red-500 text-white animate-pulse">
                        <Flame className="h-3 w-3 mr-1" />
                        HOT
                      </Badge>
                    </div>
                  )}
                  
                  {/* Favorite Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(raffle.id)}
                    className="absolute top-2 right-2 z-10 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(raffle.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                  </Button>

                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl relative">
                          {raffle.celebrityImage}
                          {raffle.isVerified && (
                            <CheckCircle className="h-4 w-4 text-blue-600 absolute -top-1 -right-1" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold">{raffle.celebrityName}</h3>
                            <Badge variant="outline" className="text-xs">
                              <Users className="h-3 w-3 mr-1" />
                              {raffle.celebrityFollowers}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className="bg-green-100 text-green-700 text-xs">LIVE</Badge>
                            <div className="flex items-center text-xs text-gray-500">
                              <Activity className="h-3 w-3 mr-1" />
                              {Math.floor(Math.random() * 1000) + 500} watching
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex justify-center text-6xl mb-4">{raffle.itemImages[0]}</div>
                      <h4 className="font-bold text-lg mb-2">{raffle.itemName}</h4>
                      <p className="text-sm text-gray-600 mb-4">{raffle.itemDescription}</p>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Retail Value</span>
                        <span className="font-bold text-lg">{raffle.retailValue}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Time Remaining</span>
                        <span className="font-medium flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {getTimeRemaining(raffle.endTime)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-500">Entries</span>
                          <span>{raffle.totalEntries.toLocaleString()} / {raffle.maxEntries.toLocaleString()}</span>
                        </div>
                        <Progress value={(raffle.totalEntries / raffle.maxEntries) * 100} className="h-2" />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline" className="text-xs">
                        <Trophy className="h-3 w-3 mr-1" />
                        {raffle.winners} Winner{raffle.winners > 1 ? 's' : ''}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        {raffle.drawMethod}
                      </Badge>
                    </div>

                    {raffle.userEntries && (
                      <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg mb-4">
                        <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                          Your Entries: {raffle.userEntries}
                        </p>
                      </div>
                    )}

                    <Button 
                      className="w-full bg-black hover:bg-gray-800"
                      onClick={() => handleEnterRaffle(raffle)}
                    >
                      Enter Raffle
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Upcoming Raffles */}
          <TabsContent value="upcoming">
            <div className="text-center py-12">
              <Timer className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Upcoming Raffles</h3>
              <p className="text-gray-500 mb-4">Get ready for these exclusive drops</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <Card className="p-4">
                  <div className="text-3xl mb-2">👗</div>
                  <p className="font-medium">Taylor Swift</p>
                  <p className="text-sm text-gray-500">Eras Tour Outfits</p>
                  <p className="text-xs text-purple-600 mt-2">Starts in 3 days</p>
                </Card>
                <Card className="p-4">
                  <div className="text-3xl mb-2">👟</div>
                  <p className="font-medium">Travis Scott</p>
                  <p className="text-sm text-gray-500">Cactus Jack Collection</p>
                  <p className="text-xs text-purple-600 mt-2">Starts in 5 days</p>
                </Card>
                <Card className="p-4">
                  <div className="text-3xl mb-2">👜</div>
                  <p className="font-medium">Kylie Jenner</p>
                  <p className="text-sm text-gray-500">Birkin Bag Collection</p>
                  <p className="text-xs text-purple-600 mt-2">Starts in 1 week</p>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Past Winners */}
          <TabsContent value="ended">
            <div className="space-y-6">
              {pastRaffles.map((raffle) => (
                <Card key={raffle.id} className="overflow-hidden">
                  <CardHeader className="bg-gray-100 dark:bg-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{raffle.celebrityImage}</div>
                        <div>
                          <h3 className="font-bold text-lg">{raffle.itemName}</h3>
                          <p className="text-sm text-gray-500">by {raffle.celebrityName}</p>
                        </div>
                      </div>
                      <Badge className="bg-gray-500">ENDED</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-yellow-500" />
                          Winners
                        </h4>
                        <div className="space-y-2">
                          {raffle.winnerDetails?.names.map((winner, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <Badge className="bg-yellow-100 text-yellow-700">{idx + 1}</Badge>
                              <span className="font-medium">{winner}</span>
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Shield className="h-5 w-5 text-green-500" />
                          Verification
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4 text-gray-400" />
                            <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {raffle.winnerDetails?.verificationHash}
                            </code>
                          </div>
                          <div className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-gray-400" />
                            <a href="#" className="text-blue-600 hover:underline">
                              Watch Live Draw Recording
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-green-700 dark:text-green-300">
                        ✓ Winners verified and items shipped • Total entries: {raffle.totalEntries.toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Entries */}
          <TabsContent value="my-entries">
            <Card>
              <CardHeader>
                <CardTitle>Your Active Entries</CardTitle>
                <CardDescription>Track all your raffle participations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeRaffles.filter(r => r.userEntries).map((raffle) => (
                    <div key={raffle.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">{raffle.itemImages[0]}</div>
                        <div>
                          <h4 className="font-medium">{raffle.itemName}</h4>
                          <p className="text-sm text-gray-500">by {raffle.celebrityName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{raffle.userEntries} entries</p>
                        <p className="text-sm text-gray-500">
                          {((raffle.userEntries! / raffle.totalEntries) * 100).toFixed(2)}% chance
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Entry Modal */}
      {selectedRaffle && (
        <Dialog open={!!selectedRaffle} onOpenChange={() => setSelectedRaffle(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Enter Raffle: {selectedRaffle.itemName}</DialogTitle>
              <DialogDescription>
                Complete actions to earn entries. More entries = higher chance to win!
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* Entry Methods */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Earn Entries</h3>
                
                {/* Follow Actions */}
                {selectedRaffle.entryMethods.follow.map((method, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {method.platform === 'instagram' && <Instagram className="h-5 w-5" />}
                        {method.platform === 'tiktok' && <FaTiktok className="h-5 w-5" />}
                        {method.platform === 'youtube' && <Youtube className="h-5 w-5" />}
                        <div>
                          <p className="font-medium">Follow on {method.platform}</p>
                          <p className="text-sm text-gray-500">{method.handle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-purple-100 text-purple-700">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          onClick={() => completeEntry(`Follow on ${method.platform}`, method.points)}
                        >
                          Complete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Share Actions */}
                {selectedRaffle.entryMethods.share.map((method, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Share2 className="h-5 w-5" />
                        <div>
                          <p className="font-medium">Share this raffle</p>
                          <p className="text-sm text-gray-500">
                            {method.required ? 'Required' : 'Optional'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-700">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          onClick={() => completeEntry('Share', method.points)}
                        >
                          Share
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Comment Actions */}
                {selectedRaffle.entryMethods.comment.map((method, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MessageCircle className="h-5 w-5" />
                        <div>
                          <p className="font-medium">Leave a comment</p>
                          <p className="text-sm text-gray-500">
                            Minimum {method.minWords} words
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-700">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          onClick={() => completeEntry('Comment', method.points)}
                        >
                          Comment
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Purchase Actions */}
                {selectedRaffle.entryMethods.purchase.map((method, idx) => (
                  <Card key={idx} className="p-4 border-purple-200 bg-purple-50 dark:bg-purple-900/20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-purple-600" />
                        <div>
                          <p className="font-medium">Make a purchase</p>
                          <p className="text-sm text-gray-500">
                            Minimum {method.minAmount} on PERSONA
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-purple-600 text-white">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700"
                          onClick={() => completeEntry('Purchase', method.points)}
                        >
                          Shop Now
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Transparency Info */}
              <Card className="bg-gray-50 dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Transparency & Fairness
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Winner selection via {selectedRaffle.drawMethod}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Live streamed drawing with celebrity present</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Blockchain verification: {selectedRaffle.blockchain.transactionHash}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Authenticated by PERSONA verification team</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* How It Works Modal */}
      <Dialog open={showHowItWorks} onOpenChange={setShowHowItWorks}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>How Celebrity Fashion Raffles Work</DialogTitle>
            <DialogDescription>
              The most transparent and fair raffle system in fashion
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div>
              <h3 className="font-semibold mb-4">For Participants</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">1</span>
                  </div>
                  <div>
                    <p className="font-medium">Browse Active Raffles</p>
                    <p className="text-sm text-gray-600">
                      Explore authentic fashion items from verified celebrities
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">2</span>
                  </div>
                  <div>
                    <p className="font-medium">Earn Entry Tickets</p>
                    <p className="text-sm text-gray-600">
                      Complete actions like following, sharing, or purchasing to earn entries
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">3</span>
                  </div>
                  <div>
                    <p className="font-medium">Watch Live Drawing</p>
                    <p className="text-sm text-gray-600">
                      Celebrity hosts live stream the winner selection process
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">4</span>
                  </div>
                  <div>
                    <p className="font-medium">Blockchain Verification</p>
                    <p className="text-sm text-gray-600">
                      Every draw is recorded on blockchain for permanent transparency
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-4">Our Transparency Promise</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <Lock className="h-6 w-6 text-green-600 mb-2" />
                  <h4 className="font-medium mb-1">Provably Fair</h4>
                  <p className="text-sm text-gray-600">
                    Using Chainlink VRF for verifiable randomness
                  </p>
                </Card>
                <Card className="p-4">
                  <Eye className="h-6 w-6 text-blue-600 mb-2" />
                  <h4 className="font-medium mb-1">Public Drawing</h4>
                  <p className="text-sm text-gray-600">
                    Every winner selection is live streamed
                  </p>
                </Card>
                <Card className="p-4">
                  <Shield className="h-6 w-6 text-purple-600 mb-2" />
                  <h4 className="font-medium mb-1">Authentication</h4>
                  <p className="text-sm text-gray-600">
                    Items verified by celebrity & authentication service
                  </p>
                </Card>
                <Card className="p-4">
                  <Hash className="h-6 w-6 text-orange-600 mb-2" />
                  <h4 className="font-medium mb-1">On-Chain Records</h4>
                  <p className="text-sm text-gray-600">
                    Permanent blockchain record of every raffle
                  </p>
                </Card>
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <p className="text-sm text-purple-700 dark:text-purple-300">
                <strong>Note:</strong> PERSONA takes 0% commission on raffles. 100% of proceeds go to the celebrity's chosen charity or directly to them.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}