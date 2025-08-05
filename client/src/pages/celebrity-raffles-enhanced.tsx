import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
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
  Hash,
  Video,
  Instagram,
  Youtube,
  Search,
  Filter,
  Bell,
  Bookmark,
  Flame,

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
  Send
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

export default function CelebrityRafflesEnhanced() {
  const [selectedTab, setSelectedTab] = useState("active");
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [selectedRaffle, setSelectedRaffle] = useState<RaffleItem | null>(null);
  const [myTickets, setMyTickets] = useState(2847);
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
  const [celebrityFilter, setCelebrityFilter] = useState<string>("all");
  const [minEntries, setMinEntries] = useState<string>("");
  const [maxEntries, setMaxEntries] = useState<string>("");
  const [winnerCountFilter, setWinnerCountFilter] = useState<string>("all");
  const [drawMethodFilter, setDrawMethodFilter] = useState<string>("all");
  const [timeRemainingFilter, setTimeRemainingFilter] = useState<string>("all");
  const [verificationFilter, setVerificationFilter] = useState<string>("all");
  const [trendingOnly, setTrendingOnly] = useState(false);
  const [myEntriesOnly, setMyEntriesOnly] = useState(false);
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

  const activeRaffles: RaffleItem[] = [
    {
      id: 1,
      celebrityName: "Bella Hadid",
      celebrityImage: "👩",
      celebrityFollowers: "61.2M",
      isVerified: true,
      itemName: "Custom Versace Gown from Met Gala 2024",
      itemDescription: "The actual gown worn to Met Gala 2024, with handwritten note",
      itemImages: ["https://images.unsplash.com/photo-1566479179817-c75d2e8b8b7c?w=500&h=600&fit=crop&crop=center"],
      retailValue: "$45,000",
      totalEntries: 234891,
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
      itemImages: ["https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=500&h=600&fit=crop&crop=center"],
      retailValue: "$12,000",
      totalEntries: 756782,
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
      itemImages: ["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&h=600&fit=crop&crop=center"],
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
        if (filterCategory === "fashion") return raffle.itemName.includes("Dress") || raffle.itemName.includes("Gown");
        if (filterCategory === "accessories") return raffle.itemName.includes("Ring") || raffle.itemName.includes("Watch");
        if (filterCategory === "streetwear") return raffle.itemName.includes("Hoodie") || raffle.itemName.includes("Track Suit");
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

    // Advanced Filters
    
    // Celebrity filter
    if (celebrityFilter !== "all") {
      filtered = filtered.filter(raffle => {
        const name = raffle.celebrityName.toLowerCase().replace(/\s+/g, '-').replace(/\$/g, '');
        return name.includes(celebrityFilter.replace(/-/g, ''));
      });
    }

    // Entry range filters
    if (minEntries) {
      const min = parseInt(minEntries);
      if (!isNaN(min)) {
        filtered = filtered.filter(raffle => raffle.totalEntries >= min);
      }
    }
    if (maxEntries) {
      const max = parseInt(maxEntries);
      if (!isNaN(max)) {
        filtered = filtered.filter(raffle => raffle.totalEntries <= max);
      }
    }

    // Winner count filter
    if (winnerCountFilter !== "all") {
      filtered = filtered.filter(raffle => {
        if (winnerCountFilter === "single") return raffle.winners === 1;
        if (winnerCountFilter === "multiple") return raffle.winners > 1;
        if (winnerCountFilter === "2-5") return raffle.winners >= 2 && raffle.winners <= 5;
        if (winnerCountFilter === "5+") return raffle.winners > 5;
        return true;
      });
    }

    // Draw method filter
    if (drawMethodFilter !== "all") {
      filtered = filtered.filter(raffle => {
        const method = raffle.drawMethod.toLowerCase();
        if (drawMethodFilter === "blockchain") return method.includes("blockchain");
        if (drawMethodFilter === "smart-contract") return method.includes("smart contract") || method.includes("lottery");
        if (drawMethodFilter === "random-function") return method.includes("random");
        if (drawMethodFilter === "live-draw") return method.includes("live") || method.includes("draw");
        return true;
      });
    }

    // Time remaining filter
    if (timeRemainingFilter !== "all") {
      const now = new Date();
      filtered = filtered.filter(raffle => {
        const diff = raffle.endTime.getTime() - now.getTime();
        const hours = diff / (1000 * 60 * 60);
        const days = hours / 24;
        
        if (timeRemainingFilter === "ending-soon") return hours <= 24;
        if (timeRemainingFilter === "this-week") return days <= 7;
        if (timeRemainingFilter === "next-week") return days > 7 && days <= 14;
        if (timeRemainingFilter === "long-term") return days > 7;
        return true;
      });
    }

    // Verification filter
    if (verificationFilter !== "all") {
      filtered = filtered.filter(raffle => {
        if (verificationFilter === "verified-only") return raffle.isVerified;
        if (verificationFilter === "premium-verified") return raffle.isVerified && raffle.retailValue.includes("$") && parseInt(raffle.retailValue.replace(/[$,]/g, "")) > 10000;
        if (verificationFilter === "celebrity-verified") return raffle.isVerified;
        return true;
      });
    }

    // Special filters
    if (trendingOnly) {
      filtered = filtered.filter(raffle => raffle.totalEntries > 500000);
    }

    if (myEntriesOnly) {
      filtered = filtered.filter(raffle => raffle.userEntries && raffle.userEntries > 0);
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
    <div className="min-h-screen bg-white">
      {/* Enhanced Hero Section */}
      <div className="relative bg-black text-white py-24 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-black/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-pink-500/20 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-yellow-500/20 rounded-full animate-ping"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown className="h-12 w-12 text-yellow-500 animate-pulse" />
            <h1 className="text-6xl font-bold text-white">
              Celebrity Fashion Raffles
            </h1>
            <Sparkles className="h-12 w-12 text-pink-500 animate-bounce" />
          </div>
          
          <p className="text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
            Win authentic fashion pieces from your favorite celebrities through our transparent, 
            blockchain-verified raffle system. Every draw is live-streamed for complete fairness.
          </p>

          <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-white">LIVE DRAWS</span>
            </div>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              100% Verified Authentic
            </Badge>
            <div className="flex items-center gap-2 text-white">
              <Users className="h-4 w-4" />
              <span className="text-sm">{liveViewerCount.toLocaleString()} watching live</span>
            </div>
            <div className="flex items-center gap-2 text-white">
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

              {/* Enhanced Advanced Filters Panel */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="space-y-6">
                    {/* Filter Header */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Settings className="h-5 w-5" />
                        Advanced Filtering & Controls
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Reset all advanced filters
                          setSelectedPlatform("all");
                          setCelebrityFilter("all");
                          setMinEntries("");
                          setMaxEntries("");
                          setWinnerCountFilter("all");
                          setDrawMethodFilter("all");
                          setTimeRemainingFilter("all");
                          setVerificationFilter("all");
                          setTrendingOnly(false);
                          setMyEntriesOnly(false);
                          toast({
                            title: "Filters Reset",
                            description: "All advanced filters have been cleared",
                          });
                        }}
                        className="bg-white/90 border-white/30 text-black hover:bg-white"
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset All
                      </Button>
                    </div>

                    {/* Primary Filters Row */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <Label className="text-white text-sm font-medium mb-2 block flex items-center gap-2">
                          <Hash className="h-4 w-4" />
                          Social Platform
                        </Label>
                        <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                          <SelectTrigger className="bg-white/90 border-white/30 text-black">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Platforms</SelectItem>
                            <SelectItem value="instagram">📸 Instagram</SelectItem>
                            <SelectItem value="tiktok">🎵 TikTok</SelectItem>
                            <SelectItem value="youtube">📺 YouTube</SelectItem>
                            <SelectItem value="twitter">🐦 Twitter</SelectItem>
                            <SelectItem value="snapchat">👻 Snapchat</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-white text-sm font-medium mb-2 block flex items-center gap-2">
                          <Star className="h-4 w-4" />
                          Celebrity
                        </Label>
                        <Select value={celebrityFilter} onValueChange={setCelebrityFilter}>
                          <SelectTrigger className="bg-white/90 border-white/30 text-black">
                            <SelectValue placeholder="All Celebrities" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Celebrities</SelectItem>
                            <SelectItem value="bella-hadid">👩 Bella Hadid</SelectItem>
                            <SelectItem value="asap-rocky">🧑 A$AP Rocky</SelectItem>
                            <SelectItem value="zendaya">👩 Zendaya</SelectItem>
                            <SelectItem value="travis-scott">🧑 Travis Scott</SelectItem>
                            <SelectItem value="kylie-jenner">👩 Kylie Jenner</SelectItem>
                            <SelectItem value="taylor-swift">👩 Taylor Swift</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-white text-sm font-medium mb-2 block flex items-center gap-2">
                          <Trophy className="h-4 w-4" />
                          Winners Count
                        </Label>
                        <Select value={winnerCountFilter} onValueChange={setWinnerCountFilter}>
                          <SelectTrigger className="bg-white/90 border-white/30 text-black">
                            <SelectValue placeholder="Any Winners" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Any Winners</SelectItem>
                            <SelectItem value="single">🏆 Single Winner</SelectItem>
                            <SelectItem value="multiple">🏆🏆 Multiple Winners</SelectItem>
                            <SelectItem value="2-5">🏆 2-5 Winners</SelectItem>
                            <SelectItem value="5+">🏆+ 5+ Winners</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-white text-sm font-medium mb-2 block flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Time Remaining
                        </Label>
                        <Select value={timeRemainingFilter} onValueChange={setTimeRemainingFilter}>
                          <SelectTrigger className="bg-white/90 border-white/30 text-black">
                            <SelectValue placeholder="Any Time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Any Time</SelectItem>
                            <SelectItem value="ending-soon">⏰ Ending in 24h</SelectItem>
                            <SelectItem value="this-week">📅 Ending This Week</SelectItem>
                            <SelectItem value="next-week">📅 Ending Next Week</SelectItem>
                            <SelectItem value="long-term">📅 More Than 1 Week</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Secondary Filters Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-white text-sm font-medium mb-2 block flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Draw Method
                        </Label>
                        <Select value={drawMethodFilter} onValueChange={setDrawMethodFilter}>
                          <SelectTrigger className="bg-white/90 border-white/30 text-black">
                            <SelectValue placeholder="Any Method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Any Method</SelectItem>
                            <SelectItem value="blockchain">⛓️ Blockchain Verified</SelectItem>
                            <SelectItem value="smart-contract">📜 Smart Contract</SelectItem>
                            <SelectItem value="random-function">🎲 Verifiable Random</SelectItem>
                            <SelectItem value="live-draw">📺 Live Draw Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-white text-sm font-medium mb-2 block flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Verification Status
                        </Label>
                        <Select value={verificationFilter} onValueChange={setVerificationFilter}>
                          <SelectTrigger className="bg-white/90 border-white/30 text-black">
                            <SelectValue placeholder="Any Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Any Status</SelectItem>
                            <SelectItem value="verified-only">✅ Verified Only</SelectItem>
                            <SelectItem value="premium-verified">👑 Premium Verified</SelectItem>
                            <SelectItem value="celebrity-verified">⭐ Celebrity Verified</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-white text-sm font-medium block flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Entry Range
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Min entries"
                            value={minEntries}
                            onChange={(e) => setMinEntries(e.target.value)}
                            className="bg-white/90 border-white/30 text-black text-sm"
                          />
                          <Input
                            placeholder="Max entries"
                            value={maxEntries}
                            onChange={(e) => setMaxEntries(e.target.value)}
                            className="bg-white/90 border-white/30 text-black text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Toggle Filters */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <Label className="text-white text-sm font-medium block flex items-center gap-2">
                          <Flame className="h-4 w-4" />
                          Special Filters
                        </Label>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant={trendingOnly ? "default" : "outline"}
                            size="sm"
                            onClick={() => setTrendingOnly(!trendingOnly)}
                            className={`${trendingOnly 
                              ? 'bg-red-600 text-white hover:bg-red-700' 
                              : 'bg-white/90 border-white/30 text-black hover:bg-white'
                            }`}
                          >
                            <Flame className="h-4 w-4 mr-2" />
                            {trendingOnly ? '🔥 Trending Only' : 'Show Trending'}
                          </Button>
                          
                          <Button
                            variant={myEntriesOnly ? "default" : "outline"}
                            size="sm"
                            onClick={() => setMyEntriesOnly(!myEntriesOnly)}
                            className={`${myEntriesOnly 
                              ? 'bg-purple-600 text-white hover:bg-purple-700' 
                              : 'bg-white/90 border-white/30 text-black hover:bg-white'
                            }`}
                          >
                            <Heart className="h-4 w-4 mr-2" />
                            {myEntriesOnly ? '💜 My Entries Only' : 'Show My Entries'}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-white text-sm font-medium block flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          System Controls
                        </Label>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setNotifications(!notifications)}
                            className={`${notifications 
                              ? 'bg-blue-600 text-white hover:bg-blue-700 border-blue-600' 
                              : 'bg-white/90 border-white/30 text-black hover:bg-white'
                            }`}
                          >
                            <Bell className="h-4 w-4 mr-2" />
                            {notifications ? 'Notifications On' : 'Notifications Off'}
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setAutoRefresh(!autoRefresh)}
                            className={`${autoRefresh 
                              ? 'bg-green-600 text-white hover:bg-green-700 border-green-600' 
                              : 'bg-white/90 border-white/30 text-black hover:bg-white'
                            }`}
                          >
                            <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
                            Auto Refresh {autoRefresh ? 'On' : 'Off'}
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Active Filters Summary */}
                    <div className="bg-black/40 rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Active Filters Summary
                        </h4>
                        <Badge className="bg-blue-600 text-white">
                          {[
                            selectedPlatform !== "all" ? 1 : 0,
                            celebrityFilter !== "all" ? 1 : 0,
                            winnerCountFilter !== "all" ? 1 : 0,
                            timeRemainingFilter !== "all" ? 1 : 0,
                            drawMethodFilter !== "all" ? 1 : 0,
                            verificationFilter !== "all" ? 1 : 0,
                            minEntries ? 1 : 0,
                            maxEntries ? 1 : 0,
                            trendingOnly ? 1 : 0,
                            myEntriesOnly ? 1 : 0
                          ].reduce((a, b) => a + b, 0)} filters active
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 text-sm">
                        {selectedPlatform !== "all" && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Platform: {selectedPlatform}
                          </Badge>
                        )}
                        {celebrityFilter !== "all" && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Celebrity: {celebrityFilter}
                          </Badge>
                        )}
                        {winnerCountFilter !== "all" && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Winners: {winnerCountFilter}
                          </Badge>
                        )}
                        {timeRemainingFilter !== "all" && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Time: {timeRemainingFilter}
                          </Badge>
                        )}
                        {drawMethodFilter !== "all" && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Method: {drawMethodFilter}
                          </Badge>
                        )}
                        {verificationFilter !== "all" && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Verification: {verificationFilter}
                          </Badge>
                        )}
                        {(minEntries || maxEntries) && (
                          <Badge variant="outline" className="bg-white/90 text-black border-white/30">
                            Entries: {minEntries || '0'} - {maxEntries || '∞'}
                          </Badge>
                        )}
                        {trendingOnly && (
                          <Badge variant="outline" className="bg-red-100 text-red-700 border-red-200">
                            🔥 Trending Only
                          </Badge>
                        )}
                        {myEntriesOnly && (
                          <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-200">
                            💜 My Entries Only
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Live Stream Button & Stats */}
          <div className="flex justify-center gap-4 items-center">
            <Button
              onClick={() => setShowLiveStream(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg"
            >
              <Camera className="h-5 w-5 mr-2" />
              Watch Live Draw
            </Button>
            <div className="flex items-center gap-4 text-sm text-gray-200">
              <div className="flex items-center gap-1">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span>Next draw in 2h 45m</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span>$2.8M+ total value</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="container mx-auto px-4 relative z-10 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-black/70 border-gray-700 hover:shadow-lg transition-shadow backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                <div className="text-3xl font-bold text-white">$2.8M</div>
                <p className="text-sm text-gray-300">Total Value Raffled</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-400">+12% this week</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-black/70 border-gray-700 hover:shadow-lg transition-shadow backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <div className="text-3xl font-bold text-white">487K</div>
                <p className="text-sm text-gray-300">Happy Winners</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-400">+2.3K today</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-black/70 border-gray-700 hover:shadow-lg transition-shadow backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <div className="text-3xl font-bold text-white">234</div>
                <p className="text-sm text-gray-300">Celebrity Partners</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-400">+5 this month</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-black/70 border-gray-700 hover:shadow-lg transition-shadow backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <div className="text-3xl font-bold text-white">100%</div>
                <p className="text-sm text-gray-300">Verified Authentic</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-400">100% success rate</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced My Tickets Banner */}
        <Card className="mb-8 bg-black text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Ticket className="h-8 w-8" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <p className="text-sm opacity-90">Your Available Entries</p>
                  <p className="text-3xl font-bold">{myTickets.toLocaleString()}</p>
                  <p className="text-xs text-gray-300">+15% win rate improvement</p>
                </div>
              </div>
              <div className="text-right">
                <Button variant="secondary" className="bg-white text-black hover:bg-gray-100 mb-2">
                  <Zap className="h-4 w-4 mr-2" />
                  Get More Entries
                </Button>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <Target className="h-3 w-3" />
                  <span>67% chance to win something</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="bg-white shadow-sm border border-gray-200">
              <TabsTrigger value="active" className="flex items-center gap-2">
                <Flame className="h-4 w-4" />
                Active Raffles
              </TabsTrigger>
              <TabsTrigger value="upcoming" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="ended" className="flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                Past Winners
              </TabsTrigger>
              <TabsTrigger value="my-entries" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                My Entries
              </TabsTrigger>
            </TabsList>
            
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

          {/* Enhanced Active Raffles */}
          <TabsContent value="active">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-white">
                  {getFilteredRaffles(activeRaffles).length} Active Raffles
                </h2>
                <Badge className="bg-green-100 text-green-700">
                  <Zap className="h-3 w-3 mr-1" />
                  Live
                </Badge>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  Total Value: ${getFilteredRaffles(activeRaffles).reduce((sum, r) => sum + parseInt(r.retailValue.replace(/[$,]/g, "")), 0).toLocaleString()}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {getFilteredRaffles(activeRaffles).reduce((sum, r) => sum + r.totalEntries, 0).toLocaleString()} entries
                </div>
              </div>
            </div>

            <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {getFilteredRaffles(activeRaffles).map((raffle) => (
                <Card key={raffle.id} className="bg-white hover:shadow-xl transition-all duration-300 relative group overflow-hidden border border-gray-200 shadow-md">
                  {/* Enhanced Visual Indicators */}
                  {raffle.totalEntries > 500000 && (
                    <div className="absolute top-3 left-3 z-10">
                      <Badge className="bg-red-500 text-white animate-pulse border-0">
                        <Flame className="h-3 w-3 mr-1" />
                        TRENDING
                      </Badge>
                    </div>
                  )}
                  
                  {/* Enhanced Favorite Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(raffle.id)}
                    className="absolute top-3 right-3 z-10 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all bg-white/90 hover:bg-white"
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(raffle.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                  </Button>

                  {/* Win Probability Indicator */}
                  {raffle.userEntries && (
                    <div className="absolute top-3 right-14 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge className="bg-blue-100 text-blue-700 text-xs border-0">
                        <Target className="h-3 w-3 mr-1" />
                        {((raffle.userEntries / raffle.totalEntries) * 100).toFixed(2)}% chance
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="pb-3">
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
                            <h3 className="font-bold text-lg">{raffle.celebrityName}</h3>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                              <Users className="h-3 w-3 mr-1" />
                              {raffle.celebrityFollowers}
                            </Badge>
                            <Badge className="bg-green-100 text-green-700 text-xs border-0">LIVE</Badge>
                          </div>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Activity className="h-3 w-3 mr-1" />
                            {Math.floor(Math.random() * 1000) + 500} watching now
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="mb-4">
                      <div className="flex justify-center mb-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
                        <img 
                          src={raffle.itemImages[0]} 
                          alt={raffle.itemName}
                          className="w-full h-48 object-cover rounded-lg shadow-md"
                        />
                      </div>
                      <h4 className="font-bold text-lg mb-2">{raffle.itemName}</h4>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{raffle.itemDescription}</p>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Retail Value</span>
                        <div className="text-right">
                          <span className="font-bold text-xl text-green-600">{raffle.retailValue}</span>
                          <div className="text-xs text-gray-400">Verified authentic</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Time Remaining</span>
                        <div className="text-right">
                          <span className="font-medium flex items-center gap-1 text-orange-600">
                            <Clock className="h-4 w-4" />
                            {getTimeRemaining(raffle.endTime)}
                          </span>
                          <div className="text-xs text-gray-400">Ending soon</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-500">Entry Progress</span>
                          <span className="font-medium">
                            {raffle.totalEntries.toLocaleString()} / {raffle.maxEntries.toLocaleString()}
                          </span>
                        </div>
                        <Progress 
                          value={(raffle.totalEntries / raffle.maxEntries) * 100} 
                          className="h-3 bg-gray-100" 
                        />
                        <div className="text-xs text-gray-400 mt-1">
                          {Math.round((raffle.totalEntries / raffle.maxEntries) * 100)}% filled
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                      <Badge variant="outline" className="text-xs border-yellow-200 text-yellow-700">
                        <Trophy className="h-3 w-3 mr-1" />
                        {raffle.winners} Winner{raffle.winners > 1 ? 's' : ''}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-green-200 text-green-700">
                        <Shield className="h-3 w-3 mr-1" />
                        {raffle.drawMethod}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-purple-200 text-purple-700">
                        <Gem className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    </div>

                    {raffle.userEntries && (
                      <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg mb-4 border border-purple-100">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-purple-700">
                              Your Entries: {raffle.userEntries}
                            </p>
                            <p className="text-xs text-purple-600">
                              {((raffle.userEntries / raffle.totalEntries) * 100).toFixed(3)}% win probability
                            </p>
                          </div>
                          <div className="text-2xl">🎯</div>
                        </div>
                      </div>
                    )}

                    <Button 
                      className="w-full bg-black hover:bg-gray-800 text-white border-0 shadow-lg"
                      onClick={() => handleEnterRaffle(raffle)}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Enter Raffle
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {getFilteredRaffles(activeRaffles).length === 0 && (
              <div className="text-center py-12">
                <Search className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-white">No raffles found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
                <Button onClick={() => {
                  setSearchQuery("");
                  setFilterCategory("all");
                  setPriceFilter("all");
                  setSelectedPlatform("all");
                  setCelebrityFilter("all");
                  setMinEntries("");
                  setMaxEntries("");
                  setWinnerCountFilter("all");
                  setDrawMethodFilter("all");
                  setTimeRemainingFilter("all");
                  setVerificationFilter("all");
                  setTrendingOnly(false);
                  setMyEntriesOnly(false);
                }}>
                  Clear all filters
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Other tabs remain the same but enhanced */}
          <TabsContent value="upcoming">
            <div className="text-center py-12">
              <Timer className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-white">Upcoming Raffles</h3>
              <p className="text-gray-500 mb-4">Get ready for these exclusive drops</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <Card className="bg-white p-4 hover:shadow-lg transition-shadow border border-gray-200">
                  <div className="text-3xl mb-2">👗</div>
                  <p className="font-medium text-black">Taylor Swift</p>
                  <p className="text-sm text-gray-600">Eras Tour Outfits</p>
                  <Badge className="text-xs bg-purple-100 text-purple-700 mt-2">
                    Starts in 3 days
                  </Badge>
                </Card>
                <Card className="bg-white p-4 hover:shadow-lg transition-shadow border border-gray-200">
                  <div className="text-3xl mb-2">👟</div>
                  <p className="font-medium text-black">Travis Scott</p>
                  <p className="text-sm text-gray-600">Cactus Jack Collection</p>
                  <Badge className="text-xs bg-blue-100 text-blue-700 mt-2">
                    Starts in 5 days
                  </Badge>
                </Card>
                <Card className="bg-white p-4 hover:shadow-lg transition-shadow border border-gray-200">
                  <div className="text-3xl mb-2">👜</div>
                  <p className="font-medium text-black">Kylie Jenner</p>
                  <p className="text-sm text-gray-600">Birkin Bag Collection</p>
                  <Badge className="text-xs bg-green-100 text-green-700 mt-2">
                    Starts in 1 week
                  </Badge>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ended">
            <div className="text-center py-12">
              <Trophy className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-white">Past Winners</h3>
              <p className="text-gray-300 mb-4">Celebrating our community of winners</p>
            </div>
          </TabsContent>

          <TabsContent value="my-entries">
            <Card className="bg-white border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Heart className="h-5 w-5 text-red-500" />
                  Your Active Entries
                </CardTitle>
                <CardDescription className="text-gray-600">Track all your raffle participations and win probabilities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeRaffles.filter(r => r.userEntries).map((raffle) => (
                    <div key={raffle.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors bg-white">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img 
                            src={raffle.itemImages[0]} 
                            alt={raffle.itemName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium text-black">{raffle.itemName}</h4>
                          <p className="text-sm text-gray-600">by {raffle.celebrityName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className="text-xs bg-green-100 text-green-700">
                              <Clock className="h-3 w-3 mr-1" />
                              {getTimeRemaining(raffle.endTime)}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-purple-600">{raffle.userEntries} entries</p>
                        <p className="text-sm text-gray-600">
                          {((raffle.userEntries! / raffle.totalEntries) * 100).toFixed(3)}% chance
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <Target className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600">
                            {raffle.userEntries! > 50 ? 'High' : raffle.userEntries! > 20 ? 'Medium' : 'Low'} probability
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Enhanced Entry Modal */}
      {selectedRaffle && (
        <Dialog open={!!selectedRaffle} onOpenChange={() => setSelectedRaffle(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Enter Raffle: {selectedRaffle.itemName}
              </DialogTitle>
              <DialogDescription>
                Complete actions to earn entries. More entries = higher chance to win!
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* Entry Methods */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Earn Entries
                </h3>
                
                {/* Follow Actions */}
                {selectedRaffle.entryMethods.follow.map((method, idx) => (
                  <Card key={idx} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {method.platform === 'instagram' && <Instagram className="h-5 w-5 text-pink-500" />}
                        {method.platform === 'tiktok' && <FaTiktok className="h-5 w-5" />}
                        {method.platform === 'youtube' && <Youtube className="h-5 w-5 text-red-500" />}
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
                          className="bg-black hover:bg-gray-800 text-white"
                        >
                          Complete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Enhanced Transparency Info */}
              <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    Transparency & Fairness Guarantee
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

      {/* Enhanced Live Stream Modal */}
      {showLiveStream && (
        <Dialog open={showLiveStream} onOpenChange={setShowLiveStream}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-black border-gray-800">
            <DialogHeader className="border-b border-gray-800 pb-4">
              <DialogTitle className="flex items-center gap-3 text-white">
                <div className="relative">
                  <Camera className="h-6 w-6 text-red-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                Live Celebrity Raffle Draw
                <Badge className="bg-red-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  LIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-300">
                Watch authentic celebrity fashion items being drawn live with full transparency
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* Main Live Stream Video Area */}
              <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                {/* Video Player Mock */}
                <div className="aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-black/30"></div>
                  
                  {/* Video Content */}
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">🎥</div>
                    <h3 className="text-3xl font-bold text-white mb-2">Celebrity Raffle Draw Studio</h3>
                    <p className="text-xl text-gray-200 mb-6">Live from PERSONA Studios, New York</p>
                    
                    {/* Live Stats Overlay */}
                    <div className="flex justify-center gap-6 text-sm">
                      <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2">
                        <div className="flex items-center gap-2 text-red-400">
                          <Eye className="h-4 w-4" />
                          <span className="font-bold">{liveViewerCount.toLocaleString()}</span>
                          <span>watching</span>
                        </div>
                      </div>
                      <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2">
                        <div className="flex items-center gap-2 text-green-400">
                          <Clock className="h-4 w-4" />
                          <span className="font-bold">Next draw: 2h 45m</span>
                        </div>
                      </div>
                      <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2">
                        <div className="flex items-center gap-2 text-yellow-400">
                          <Trophy className="h-4 w-4" />
                          <span className="font-bold">$2.8M+ total value</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video Controls */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0">
                        <Volume2 className="h-4 w-4" />
                      </Button>
                      <div className="text-white text-sm font-medium">1:23:45 / Live</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0">
                        <Maximize className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Current Drawing Info */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Current Raffle Being Drawn */}
                  <Card className="bg-gray-900 border-gray-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white">
                        <Sparkles className="h-5 w-5 text-yellow-500" />
                        Now Drawing: Bella Hadid's Met Gala Gown
                      </CardTitle>
                      <CardDescription className="text-gray-300">
                        Custom Versace Gown from Met Gala 2024 • Retail Value: $45,000
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src="https://images.unsplash.com/photo-1566479179817-c75d2e8b8b7c?w=500&h=600&fit=crop&crop=center"
                          alt="Bella Hadid Met Gala Gown"
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold text-white">234,891</div>
                              <div className="text-xs text-gray-400">Total Entries</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-yellow-500">1</div>
                              <div className="text-xs text-gray-400">Winner</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-green-500">2:45</div>
                              <div className="text-xs text-gray-400">Until Draw</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Blockchain Verification */}
                      <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-800">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="h-4 w-4 text-blue-400" />
                          <span className="text-blue-300 font-medium">Blockchain Verification</span>
                        </div>
                        <div className="text-xs text-gray-300 space-y-1">
                          <div>Transaction Hash: 0x7d3f...8a9c</div>
                          <div>Block Number: 18,293,847</div>
                          <div>Smart Contract: Verified ✅</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Draw Schedule */}
                  <Card className="bg-gray-900 border-gray-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white">
                        <Calendar className="h-5 w-5 text-purple-500" />
                        Today's Live Draw Schedule
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { time: "2:00 PM EST", celebrity: "Bella Hadid", item: "Met Gala Versace Gown", status: "current", value: "$45,000" },
                          { time: "4:30 PM EST", celebrity: "A$AP Rocky", item: "AWGE x Needles Track Suit", status: "upcoming", value: "$12,000" },
                          { time: "7:00 PM EST", celebrity: "Zendaya", item: "Euphoria Wardrobe Collection", status: "upcoming", value: "$25,000" },
                          { time: "9:30 PM EST", celebrity: "Travis Scott", item: "Cactus Jack Archive Pieces", status: "upcoming", value: "$18,000" }
                        ].map((draw, idx) => (
                          <div key={idx} className={`flex items-center justify-between p-3 rounded-lg border ${
                            draw.status === 'current' 
                              ? 'bg-red-900/30 border-red-800' 
                              : 'bg-gray-800/30 border-gray-700'
                          }`}>
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${
                                draw.status === 'current' ? 'bg-red-500 animate-pulse' : 'bg-gray-500'
                              }`}></div>
                              <div>
                                <div className="text-white font-medium">{draw.time}</div>
                                <div className="text-sm text-gray-300">{draw.celebrity} • {draw.item}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-green-400 font-bold">{draw.value}</div>
                              <Badge className={`text-xs ${
                                draw.status === 'current' 
                                  ? 'bg-red-600 text-white' 
                                  : 'bg-gray-700 text-gray-300'
                              }`}>
                                {draw.status === 'current' ? 'LIVE NOW' : 'Upcoming'}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Live Chat & Stats */}
                <div className="space-y-6">
                  {/* Live Stats */}
                  <Card className="bg-gray-900 border-gray-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white">
                        <BarChart3 className="h-5 w-5 text-green-500" />
                        Live Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-400">{liveViewerCount.toLocaleString()}</div>
                          <div className="text-xs text-gray-400">Live Viewers</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-yellow-400">847</div>
                          <div className="text-xs text-gray-400">Comments/min</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-400">2.8M</div>
                          <div className="text-xs text-gray-400">Total Value</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-400">4</div>
                          <div className="text-xs text-gray-400">Draws Today</div>
                        </div>
                      </div>
                      
                      {/* Real-time Activity Feed */}
                      <div className="border-t border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-white mb-3">Recent Activity</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center gap-2 text-green-400">
                            <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                            <span>Sarah_M just entered with 50 tickets!</span>
                          </div>
                          <div className="flex items-center gap-2 text-blue-400">
                            <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                            <span>Mike_Fashion followed @bellahadid</span>
                          </div>
                          <div className="flex items-center gap-2 text-purple-400">
                            <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                            <span>Emma_Style shared to Instagram</span>
                          </div>
                          <div className="flex items-center gap-2 text-yellow-400">
                            <div className="w-1 h-1 bg-yellow-500 rounded-full"></div>
                            <span>Alex_NYC purchased premium entry</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Chat */}
                  <Card className="bg-gray-900 border-gray-700 flex-1">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white">
                        <MessageCircle className="h-5 w-5 text-blue-500" />
                        Live Chat
                        <Badge className="bg-blue-600 text-white text-xs">
                          {liveViewerCount > 10000 ? `${Math.floor(liveViewerCount/1000)}K` : liveViewerCount} online
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Chat Messages */}
                      <div className="h-64 overflow-y-auto space-y-2 bg-gray-800/30 rounded-lg p-3">
                        {[
                          { user: "FashionLover23", message: "Can't wait to see who wins! 🔥", verified: false },
                          { user: "StyleQueen", message: "This gown is absolutely stunning!", verified: true },
                          { user: "NYC_Fashion", message: "Bella looks amazing in everything", verified: false },
                          { user: "Designer_Mike", message: "The craftsmanship is incredible", verified: true },
                          { user: "MetGala_Fan", message: "I was there when she wore this! 😍", verified: false },
                          { user: "Fashion_Insider", message: "This is fashion history right here", verified: true },
                          { user: "VintageVibes", message: "Already entered 100 times! 🤞", verified: false }
                        ].map((chat, idx) => (
                          <div key={idx} className="text-sm">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`font-medium ${chat.verified ? 'text-blue-400' : 'text-white'}`}>
                                {chat.user}
                              </span>
                              {chat.verified && <CheckCircle className="h-3 w-3 text-blue-500" />}
                            </div>
                            <div className="text-gray-300 text-xs">{chat.message}</div>
                          </div>
                        ))}
                      </div>

                      {/* Chat Input */}
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Type your message..."
                          className="bg-gray-800 border-gray-700 text-white text-sm"
                        />
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex gap-2 flex-wrap">
                        <Button size="sm" variant="outline" className="text-xs border-gray-600 text-gray-300 hover:bg-gray-800">
                          🔥 Fire
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs border-gray-600 text-gray-300 hover:bg-gray-800">
                          ❤️ Love
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs border-gray-600 text-gray-300 hover:bg-gray-800">
                          🎉 Celebrate
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-4">
                <Button 
                  onClick={() => setShowLiveStream(false)}
                  variant="outline" 
                  className="border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Close Stream
                </Button>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Bell className="h-4 w-4 mr-2" />
                  Notify Me of Next Draw
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Stream
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced How It Works Modal */}
      <Dialog open={showHowItWorks} onOpenChange={setShowHowItWorks}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Crown className="h-6 w-6 text-yellow-500" />
              How Celebrity Fashion Raffles Work
            </DialogTitle>
            <DialogDescription>
              The most transparent and fair raffle system in fashion
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <p className="text-sm text-purple-700 dark:text-purple-300">
                <strong>Revolutionary Approach:</strong> PERSONA takes 0% commission on raffles. 100% of proceeds go to the celebrity's chosen charity or directly to them, making this the most ethical raffle platform in fashion.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}