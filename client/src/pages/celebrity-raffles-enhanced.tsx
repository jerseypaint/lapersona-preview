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
  Send,
  User,
  ShoppingBag,
  Shirt as ShirtIcon,
  Footprints as FootprintsIcon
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
  const [showGetMoreEntriesModal, setShowGetMoreEntriesModal] = useState(false);
  const [showClaimDetails, setShowClaimDetails] = useState(false);
  const [showShareDetails, setShowShareDetails] = useState(false);
  const [showFollowDetails, setShowFollowDetails] = useState(false);
  const [showCommentDetails, setShowCommentDetails] = useState(false);
  const [showGoldMembershipDetails, setShowGoldMembershipDetails] = useState(false);
  const [showPlatinumMembershipDetails, setShowPlatinumMembershipDetails] = useState(false);
  const [showEntryPackageDetails, setShowEntryPackageDetails] = useState(false);
  const [showReferralDetails, setShowReferralDetails] = useState(false);
  const [showTextShareDetails, setShowTextShareDetails] = useState(false);
  const [showSocialShareDetails, setShowSocialShareDetails] = useState(false);
  const [showCopyCodeDetails, setShowCopyCodeDetails] = useState(false);
  const [showNotificationDetails, setShowNotificationDetails] = useState(false);
  const [showAutoRefreshDetails, setShowAutoRefreshDetails] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [shareCurrentStep, setShareCurrentStep] = useState(1);
  const [followCurrentStep, setFollowCurrentStep] = useState(1);
  const [commentCurrentStep, setCommentCurrentStep] = useState(1);
  const [goldCurrentStep, setGoldCurrentStep] = useState(1);
  const [platinumCurrentStep, setPlatinumCurrentStep] = useState(1);
  const [packageCurrentStep, setPackageCurrentStep] = useState(1);
  const [referralCurrentStep, setReferralCurrentStep] = useState(1);
  const [textShareCurrentStep, setTextShareCurrentStep] = useState(1);
  const [socialShareCurrentStep, setSocialShareCurrentStep] = useState(1);
  const [copyCodeCurrentStep, setCopyCodeCurrentStep] = useState(1);
  const [notificationCurrentStep, setNotificationCurrentStep] = useState(1);
  const [autoRefreshCurrentStep, setAutoRefreshCurrentStep] = useState(1);
  const [selectedPlatformForFollow, setSelectedPlatformForFollow] = useState("");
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
      celebrityImage: "",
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
      celebrityImage: "",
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
      celebrityImage: "",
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

  const handleGetMoreEntries = () => {
    setShowGetMoreEntriesModal(true);
    toast({
      title: "Get More Entries",
      description: "Discover various ways to earn more raffle entries and boost your winning chances"
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Hero Section */}
      <div className="relative bg-white border-b border-black py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown className="h-12 w-12 text-black" />
            <h1 className="text-6xl font-bold text-black">
              Celebrity Fashion Raffles
            </h1>
            <Sparkles className="h-12 w-12 text-black" />
          </div>
          
          <p className="text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
            Win authentic fashion pieces from your favorite celebrities through our transparent, 
            blockchain-verified raffle system. Every draw is live-streamed for complete fairness.
          </p>

          <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <span className="text-sm font-medium text-black">LIVE DRAWS</span>
            </div>
            <Badge className="bg-black text-white border border-black px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              100% Verified Authentic
            </Badge>
            <div className="flex items-center gap-2 text-black">
              <Users className="h-4 w-4" />
              <span className="text-sm">{liveViewerCount.toLocaleString()} watching live</span>
            </div>
            <div className="flex items-center gap-2 text-black">
              <Activity className="h-4 w-4" />
              <span className="text-sm">Real-time updates</span>
            </div>
          </div>

          {/* Advanced Search & Filter Bar */}
          <div className="max-w-6xl mx-auto mb-8">
            <div className="bg-white rounded-2xl p-6 border border-black shadow-lg">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    placeholder="Search celebrities, items, or brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white border-black text-black placeholder:text-gray-500"
                  />
                </div>

                {/* Quick Filters */}
                <div className="flex gap-2 flex-wrap">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-44 bg-white border-black text-black">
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
                    <SelectTrigger className="w-44 bg-white border-black text-black">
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
                    <SelectTrigger className="w-44 bg-white border-black text-black">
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
                    className="bg-white border-black text-black"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced
                  </Button>
                </div>
              </div>

              {/* Enhanced Advanced Filters Panel */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-black">
                  <div className="space-y-6">
                    {/* Filter Header */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-black flex items-center gap-2">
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
                        className="bg-white border-black text-black"
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset All
                      </Button>
                    </div>

                    {/* Primary Filters Row */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <Label className="text-black text-sm font-medium mb-2 block flex items-center gap-2">
                          <Hash className="h-4 w-4" />
                          Social Platform
                        </Label>
                        <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                          <SelectTrigger className="bg-white border-black text-black">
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
                        <Label className="text-black text-sm font-medium mb-2 block flex items-center gap-2">
                          <Star className="h-4 w-4" />
                          Celebrity
                        </Label>
                        <Select value={celebrityFilter} onValueChange={setCelebrityFilter}>
                          <SelectTrigger className="bg-white border-black text-black">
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
                        <Label className="text-black text-sm font-medium mb-2 block flex items-center gap-2">
                          <Trophy className="h-4 w-4" />
                          Winners Count
                        </Label>
                        <Select value={winnerCountFilter} onValueChange={setWinnerCountFilter}>
                          <SelectTrigger className="bg-white border-black text-black">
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
                        <Label className="text-black text-sm font-medium mb-2 block flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Time Remaining
                        </Label>
                        <Select value={timeRemainingFilter} onValueChange={setTimeRemainingFilter}>
                          <SelectTrigger className="bg-white border-black text-black">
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
                        <Label className="text-black text-sm font-medium mb-2 block flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Draw Method
                        </Label>
                        <Select value={drawMethodFilter} onValueChange={setDrawMethodFilter}>
                          <SelectTrigger className="bg-white border-black text-black">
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
                        <Label className="text-black text-sm font-medium mb-2 block flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Verification Status
                        </Label>
                        <Select value={verificationFilter} onValueChange={setVerificationFilter}>
                          <SelectTrigger className="bg-white border-black text-black">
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
                        <Label className="text-black text-sm font-medium block flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Entry Range
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Min entries"
                            value={minEntries}
                            onChange={(e) => setMinEntries(e.target.value)}
                            className="bg-white border-black text-black text-sm"
                          />
                          <Input
                            placeholder="Max entries"
                            value={maxEntries}
                            onChange={(e) => setMaxEntries(e.target.value)}
                            className="bg-white border-black text-black text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Toggle Filters */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <Label className="text-black text-sm font-medium block flex items-center gap-2">
                          <Flame className="h-4 w-4" />
                          Special Filters
                        </Label>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant={trendingOnly ? "default" : "outline"}
                            size="sm"
                            onClick={() => setTrendingOnly(!trendingOnly)}
                            className={`${trendingOnly 
                              ? 'bg-black text-white' 
                              : 'bg-white border-black text-black'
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
                              ? 'bg-black text-white' 
                              : 'bg-white border-black text-black'
                            }`}
                          >
                            <Heart className="h-4 w-4 mr-2" />
                            {myEntriesOnly ? '💜 My Entries Only' : 'Show My Entries'}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-black text-sm font-medium block flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          System Controls
                        </Label>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowNotificationDetails(true)}
                            className={`${notifications 
                              ? 'bg-black text-white border-black' 
                              : 'bg-white border-black text-black'
                            }`}
                          >
                            <Bell className="h-4 w-4 mr-2" />
                            Details
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowAutoRefreshDetails(true)}
                            className={`${autoRefresh 
                              ? 'bg-black text-white border-black' 
                              : 'bg-white border-black text-black'
                            }`}
                          >
                            <RefreshCw className={`h-4 w-4 mr-2`} />
                            Details
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Active Filters Summary */}
                    <div className="bg-white rounded-lg p-4 border border-black">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-black font-medium flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Active Filters Summary
                        </h4>
                        <Badge className="bg-black text-white">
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
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Platform: {selectedPlatform}
                          </Badge>
                        )}
                        {celebrityFilter !== "all" && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Celebrity: {celebrityFilter}
                          </Badge>
                        )}
                        {winnerCountFilter !== "all" && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Winners: {winnerCountFilter}
                          </Badge>
                        )}
                        {timeRemainingFilter !== "all" && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Time: {timeRemainingFilter}
                          </Badge>
                        )}
                        {drawMethodFilter !== "all" && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Method: {drawMethodFilter}
                          </Badge>
                        )}
                        {verificationFilter !== "all" && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Verification: {verificationFilter}
                          </Badge>
                        )}
                        {(minEntries || maxEntries) && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            Entries: {minEntries || '0'} - {maxEntries || '∞'}
                          </Badge>
                        )}
                        {trendingOnly && (
                          <Badge variant="outline" className="bg-white text-black border-black">
                            🔥 Trending Only
                          </Badge>
                        )}
                        {myEntriesOnly && (
                          <Badge variant="outline" className="bg-white text-black border-black">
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
              className="bg-black text-white px-8 py-3 text-lg border border-black"
            >
              <Camera className="h-5 w-5 mr-2" />
              Watch Live Draw
            </Button>
            <div className="flex items-center gap-4 text-sm text-black">
              <div className="flex items-center gap-1">
                <Zap className="h-4 w-4 text-black" />
                <span>Next draw in 2h 45m</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4 text-black" />
                <span>$2.8M+ total value</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="container mx-auto px-4 relative z-10 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-white border-black shadow-lg">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-black" />
                <div className="text-3xl font-bold text-black">$2.8M</div>
                <p className="text-sm text-gray-600">Total Value Raffled</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-black" />
                  <span className="text-xs text-gray-600">+12% this week</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-black shadow-lg">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-black" />
                <div className="text-3xl font-bold text-black">487K</div>
                <p className="text-sm text-gray-600">Happy Winners</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-black" />
                  <span className="text-xs text-gray-600">+2.3K today</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-black shadow-lg">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-black" />
                <div className="text-3xl font-bold text-black">234</div>
                <p className="text-sm text-gray-600">Celebrity Partners</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-black" />
                  <span className="text-xs text-gray-600">+5 this month</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-black shadow-lg">
              <CardContent className="p-6 text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-black" />
                <div className="text-3xl font-bold text-black">100%</div>
                <p className="text-sm text-gray-600">Verified Authentic</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <CheckCircle className="h-3 w-3 text-black" />
                  <span className="text-xs text-gray-600">100% success rate</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced My Tickets Banner */}
        <Card className="mb-8 bg-white text-black border border-black shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Ticket className="h-8 w-8" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-black rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Your Available Entries</p>
                  <p className="text-3xl font-bold">{myTickets.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">+15% win rate improvement</p>
                </div>
              </div>
              <div className="text-right">
                <Button 
                  variant="secondary" 
                  className="bg-black text-white border border-black mb-2"
                  onClick={handleGetMoreEntries}
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Get More Entries
                </Button>
                <div className="flex items-center gap-2 text-xs text-gray-600">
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
            <TabsList className="bg-white shadow-sm border border-black">
              <TabsTrigger value="active" className="flex items-center gap-2 text-black">
                <Flame className="h-4 w-4" />
                Active Raffles
              </TabsTrigger>
              <TabsTrigger value="upcoming" className="flex items-center gap-2 text-black">
                <Calendar className="h-4 w-4" />
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="ended" className="flex items-center gap-2 text-black">
                <Trophy className="h-4 w-4" />
                Past Winners
              </TabsTrigger>
              <TabsTrigger value="my-entries" className="flex items-center gap-2 text-black">
                <Heart className="h-4 w-4" />
                My Entries
              </TabsTrigger>
            </TabsList>
            
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "bg-black text-white" : "bg-white border-black text-black"}
              >
                <BarChart3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "bg-black text-white" : "bg-white border-black text-black"}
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
                <h2 className="text-2xl font-bold text-black">
                  {getFilteredRaffles(activeRaffles).length} Active Raffles
                </h2>
                <Badge className="bg-black text-white">
                  <Zap className="h-3 w-3 mr-1" />
                  Live
                </Badge>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-black">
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
                <Card key={raffle.id} className="bg-white border border-black shadow-lg">
                  {/* Enhanced Visual Indicators */}
                  {raffle.totalEntries > 500000 && (
                    <div className="absolute top-3 left-3 z-10">
                      <Badge className="bg-black text-white border-0">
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
                    className="absolute top-3 right-3 z-10 h-8 w-8 p-0 bg-white border border-black"
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(raffle.id) ? 'fill-black text-black' : 'text-gray-600'}`} />
                  </Button>

                  {/* Win Probability Indicator */}
                  {raffle.userEntries && (
                    <div className="absolute top-3 right-14 z-10">
                      <Badge className="bg-white text-black text-xs border border-black">
                        <Target className="h-3 w-3 mr-1" />
                        {((raffle.userEntries / raffle.totalEntries) * 100).toFixed(2)}% chance
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 relative bg-gray-100 rounded-full flex items-center justify-center border border-black">
                          <User className="h-6 w-6 text-black" />
                          {raffle.isVerified && (
                            <CheckCircle className="h-4 w-4 text-black absolute -top-1 -right-1" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-lg text-black">{raffle.celebrityName}</h3>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs border-black text-black">
                              <Users className="h-3 w-3 mr-1" />
                              {raffle.celebrityFollowers}
                            </Badge>
                            <Badge className="bg-black text-white text-xs border-0">LIVE</Badge>
                          </div>
                          <div className="flex items-center text-xs text-black mt-1">
                            <Activity className="h-3 w-3 mr-1" />
                            {Math.floor(Math.random() * 1000) + 500} watching now
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="mb-4">
                      <div className="flex justify-center mb-4 bg-white rounded-lg p-4 border border-black">
                        <img 
                          src={raffle.itemImages[0]} 
                          alt={raffle.itemName}
                          className="w-full h-48 object-cover rounded-lg shadow-md"
                        />
                      </div>
                      <h4 className="font-bold text-lg mb-2 text-black">{raffle.itemName}</h4>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{raffle.itemDescription}</p>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Retail Value</span>
                        <div className="text-right">
                          <span className="font-bold text-xl text-black">{raffle.retailValue}</span>
                          <div className="text-xs text-gray-600">Verified authentic</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Time Remaining</span>
                        <div className="text-right">
                          <span className="font-medium flex items-center gap-1 text-black">
                            <Clock className="h-4 w-4" />
                            {getTimeRemaining(raffle.endTime)}
                          </span>
                          <div className="text-xs text-gray-600">Ending soon</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-600">Entry Progress</span>
                          <span className="font-medium text-black">
                            {raffle.totalEntries.toLocaleString()} / {raffle.maxEntries.toLocaleString()}
                          </span>
                        </div>
                        <Progress 
                          value={(raffle.totalEntries / raffle.maxEntries) * 100} 
                          className="h-3 bg-gray-100" 
                        />
                        <div className="text-xs text-gray-600 mt-1">
                          {Math.round((raffle.totalEntries / raffle.maxEntries) * 100)}% filled
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                      <Badge variant="outline" className="text-xs border-black text-black">
                        <Trophy className="h-3 w-3 mr-1" />
                        {raffle.winners} Winner{raffle.winners > 1 ? 's' : ''}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-black text-black">
                        <Shield className="h-3 w-3 mr-1" />
                        {raffle.drawMethod}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-black text-black">
                        <Gem className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    </div>

                    {raffle.userEntries && (
                      <div className="p-3 bg-white rounded-lg mb-4 border border-black">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-black">
                              Your Entries: {raffle.userEntries}
                            </p>
                            <p className="text-xs text-gray-600">
                              {((raffle.userEntries / raffle.totalEntries) * 100).toFixed(3)}% win probability
                            </p>
                          </div>
                          <Target className="h-6 w-6 text-black" />
                        </div>
                      </div>
                    )}

                    <Button 
                      className="w-full bg-black text-white border border-black shadow-lg"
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
                <Search className="h-12 w-12 mx-auto text-black mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-black">No raffles found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
                <Button 
                  className="bg-black text-white border border-black"
                  onClick={() => {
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
                  }}
                >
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
                <Card className="bg-white p-4 border border-gray-200">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2 border border-black">
                    <ShirtIcon className="h-6 w-6 text-black" />
                  </div>
                  <p className="font-medium text-black">Taylor Swift</p>
                  <p className="text-sm text-gray-600">Eras Tour Outfits</p>
                  <Badge className="text-xs bg-purple-100 text-purple-700 mt-2">
                    Starts in 3 days
                  </Badge>
                </Card>
                <Card className="bg-white p-4 border border-gray-200">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2 border border-black">
                    <FootprintsIcon className="h-6 w-6 text-black" />
                  </div>
                  <p className="font-medium text-black">Travis Scott</p>
                  <p className="text-sm text-gray-600">Cactus Jack Collection</p>
                  <Badge className="text-xs bg-blue-100 text-blue-700 mt-2">
                    Starts in 5 days
                  </Badge>
                </Card>
                <Card className="bg-white p-4 border border-gray-200">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2 border border-black">
                    <ShoppingBag className="h-6 w-6 text-black" />
                  </div>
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
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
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
              <DialogDescription className="text-gray-600">
                Watch authentic celebrity fashion items being drawn live with full transparency
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* Main Live Stream Video Area */}
              <div className="relative bg-gray-100 border border-black rounded-lg overflow-hidden">
                {/* Video Player Mock */}
                <div className="aspect-video bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-black/10"></div>
                  
                  {/* Video Content */}
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-black/20 rounded-full flex items-center justify-center">
                      <Video className="h-8 w-8 text-black" />
                    </div>
                    <h3 className="text-3xl font-bold text-black mb-2">Celebrity Raffle Draw Studio</h3>
                    <p className="text-xl text-gray-800 mb-6">Live from PERSONA Studios, New York</p>
                    
                    {/* Live Stats Overlay */}
                    <div className="flex justify-center gap-6 text-sm">
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-black">
                        <div className="flex items-center gap-2 text-red-600">
                          <Eye className="h-4 w-4" />
                          <span className="font-bold">{liveViewerCount.toLocaleString()}</span>
                          <span>watching</span>
                        </div>
                      </div>
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-black">
                        <div className="flex items-center gap-2 text-green-600">
                          <Clock className="h-4 w-4" />
                          <span className="font-bold">Next draw: 2h 45m</span>
                        </div>
                      </div>
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-black">
                        <div className="flex items-center gap-2 text-yellow-600">
                          <Trophy className="h-4 w-4" />
                          <span className="font-bold">$2.8M+ total value</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video Controls */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button size="sm" className="bg-black/20 backdrop-blur-sm hover:bg-black/30 text-black border border-black">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button size="sm" className="bg-black/20 backdrop-blur-sm hover:bg-black/30 text-black border border-black">
                        <Volume2 className="h-4 w-4" />
                      </Button>
                      <div className="text-black text-sm font-medium">1:23:45 / Live</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="bg-black/20 backdrop-blur-sm hover:bg-black/30 text-black border border-black">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button size="sm" className="bg-black/20 backdrop-blur-sm hover:bg-black/30 text-black border border-black">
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
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Sparkles className="h-5 w-5 text-yellow-600" />
                        Now Drawing: Bella Hadid's Met Gala Gown
                      </CardTitle>
                      <CardDescription className="text-gray-600">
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
                              <div className="text-2xl font-bold text-black">234,891</div>
                              <div className="text-xs text-gray-600">Total Entries</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-yellow-600">1</div>
                              <div className="text-xs text-gray-600">Winner</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-green-600">2:45</div>
                              <div className="text-xs text-gray-600">Until Draw</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Blockchain Verification */}
                      <div className="bg-blue-50 rounded-lg p-4 border border-blue-300">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="h-4 w-4 text-blue-600" />
                          <span className="text-blue-800 font-medium">Blockchain Verification</span>
                        </div>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>Transaction Hash: 0x7d3f...8a9c</div>
                          <div>Block Number: 18,293,847</div>
                          <div>Smart Contract: Verified ✅</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Draw Schedule */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Calendar className="h-5 w-5 text-purple-600" />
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
                              ? 'bg-red-50 border-red-300' 
                              : 'bg-gray-50 border-gray-300'
                          }`}>
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${
                                draw.status === 'current' ? 'bg-red-500 animate-pulse' : 'bg-gray-500'
                              }`}></div>
                              <div>
                                <div className="text-black font-medium">{draw.time}</div>
                                <div className="text-sm text-gray-600">{draw.celebrity} • {draw.item}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold">{draw.value}</div>
                              <Badge className={`text-xs ${
                                draw.status === 'current' 
                                  ? 'bg-red-600 text-white' 
                                  : 'bg-gray-200 text-gray-700'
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
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Live Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-600">{liveViewerCount.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">Live Viewers</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-yellow-600">847</div>
                          <div className="text-xs text-gray-600">Comments/min</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">2.8M</div>
                          <div className="text-xs text-gray-600">Total Value</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">4</div>
                          <div className="text-xs text-gray-600">Draws Today</div>
                        </div>
                      </div>
                      
                      {/* Real-time Activity Feed */}
                      <div className="border-t border-gray-300 pt-4">
                        <h4 className="text-sm font-medium text-black mb-3">Recent Activity</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center gap-2 text-green-600">
                            <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                            <span>Sarah_M just entered with 50 tickets!</span>
                          </div>
                          <div className="flex items-center gap-2 text-blue-600">
                            <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                            <span>Mike_Fashion followed @bellahadid</span>
                          </div>
                          <div className="flex items-center gap-2 text-purple-600">
                            <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                            <span>Emma_Style shared to Instagram</span>
                          </div>
                          <div className="flex items-center gap-2 text-yellow-600">
                            <div className="w-1 h-1 bg-yellow-500 rounded-full"></div>
                            <span>Alex_NYC purchased premium entry</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Chat */}
                  <Card className="bg-white border-black flex-1">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <MessageCircle className="h-5 w-5 text-blue-600" />
                        Live Chat
                        <Badge className="bg-blue-600 text-white text-xs">
                          {liveViewerCount > 10000 ? `${Math.floor(liveViewerCount/1000)}K` : liveViewerCount} online
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Chat Messages */}
                      <div className="h-64 overflow-y-auto space-y-2 bg-gray-50 rounded-lg p-3 border border-gray-300">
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
                              <span className={`font-medium ${chat.verified ? 'text-blue-600' : 'text-black'}`}>
                                {chat.user}
                              </span>
                              {chat.verified && <CheckCircle className="h-3 w-3 text-blue-600" />}
                            </div>
                            <div className="text-gray-700 text-xs">{chat.message}</div>
                          </div>
                        ))}
                      </div>

                      {/* Chat Input */}
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Type your message..."
                          className="bg-white border-black text-black text-sm"
                        />
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex gap-2 flex-wrap">
                        <Button size="sm" variant="outline" className="text-xs border-black text-black hover:bg-gray-100">
                          🔥 Fire
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs border-black text-black hover:bg-gray-100">
                          ❤️ Love
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs border-black text-black hover:bg-gray-100">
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
                  className="border-black text-black bg-white"
                >
                  Close Stream
                </Button>
                <Button className="bg-black text-white border border-black">
                  <Bell className="h-4 w-4 mr-2" />
                  Notify Me of Next Draw
                </Button>
                <Button className="bg-black text-white border border-black">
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
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white text-black border border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-black">
              <Crown className="h-6 w-6 text-black" />
              How Celebrity Fashion Raffles Work
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              The most transparent and fair raffle system in fashion
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="bg-white border border-black rounded-lg p-4">
              <p className="text-sm text-black">
                <strong>Revolutionary Approach:</strong> PERSONA takes 0% commission on raffles. 100% of proceeds go to the celebrity's chosen charity or directly to them, making this the most ethical raffle platform in fashion.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Get More Entries Modal */}
      <Dialog open={showGetMoreEntriesModal} onOpenChange={setShowGetMoreEntriesModal}>
        <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto bg-white border border-black">
          <DialogHeader>
            <DialogTitle className="text-black flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              Get More Entries - Boost Your Winning Chances
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Discover multiple ways to earn entries and maximize your probability of winning celebrity fashion items
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="daily" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-gray-100">
              <TabsTrigger value="daily" className="text-black data-[state=active]:bg-white">Daily Tasks</TabsTrigger>
              <TabsTrigger value="social" className="text-black data-[state=active]:bg-white">Social Actions</TabsTrigger>
              <TabsTrigger value="premium" className="text-black data-[state=active]:bg-white">Premium Methods</TabsTrigger>
              <TabsTrigger value="referrals" className="text-black data-[state=active]:bg-white">Referrals</TabsTrigger>
              <TabsTrigger value="achievements" className="text-black data-[state=active]:bg-white">Achievements</TabsTrigger>
            </TabsList>

            <TabsContent value="daily" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Daily Check-in Bonus
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Login daily to earn entries and streak bonuses
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Daily Login</p>
                        <p className="text-sm text-gray-500">Complete daily check-in</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-700">+5 entries</Badge>
                        <Button 
                          size="sm" 
                          className="ml-2 bg-black text-white"
                          onClick={() => setShowClaimDetails(true)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">7-Day Streak</p>
                        <p className="text-sm text-gray-500">Maintain login streak</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-blue-100 text-blue-700">+25 entries</Badge>
                        <p className="text-xs text-gray-500 mt-1">Day 3/7</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Monthly Milestone</p>
                        <p className="text-sm text-gray-500">30 consecutive days</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-purple-100 text-purple-700">+100 entries</Badge>
                        <p className="text-xs text-gray-500 mt-1">22 days to go</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Daily Challenges
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Complete tasks to earn bonus entries
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        <div>
                          <p className="font-medium text-black">View 3 Raffles</p>
                          <p className="text-sm text-gray-500">Browse active raffles</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">+10 entries</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Share a Raffle</p>
                        <p className="text-sm text-gray-500">Share on social media</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-blue-100 text-blue-700">+15 entries</Badge>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="ml-2 border-black text-black"
                          onClick={() => setShowShareDetails(true)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Rate Experience</p>
                        <p className="text-sm text-gray-500">Leave platform feedback</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-orange-100 text-orange-700">+20 entries</Badge>
                        <Button size="sm" variant="outline" className="ml-2 border-black text-black">
                          Complete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="social" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Share2 className="h-5 w-5 mr-2" />
                      Social Media Actions
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Follow, share, and engage for entries
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { platform: "Instagram", icon: Instagram, handle: "@persona_official", entries: 10, color: "text-pink-500" },
                      { platform: "TikTok", icon: FaTiktok, handle: "@persona_raffles", entries: 15, color: "text-black" },
                      { platform: "Twitter", icon: null, handle: "@persona_fashion", entries: 12, color: "text-blue-500" },
                      { platform: "YouTube", icon: Youtube, handle: "PERSONA Channel", entries: 20, color: "text-red-500" }
                    ].map((social, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div className="flex items-center">
                          {social.icon && <social.icon className={`h-5 w-5 mr-3 ${social.color}`} />}
                          <div>
                            <p className="font-medium text-black">Follow on {social.platform}</p>
                            <p className="text-sm text-gray-500">{social.handle}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-blue-100 text-blue-700">+{social.entries} entries</Badge>
                          <Button 
                            size="sm" 
                            className="ml-2 bg-black text-white"
                            onClick={() => {
                              setSelectedPlatformForFollow(social.platform);
                              setShowFollowDetails(true);
                            }}
                          >
                            Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Engagement Actions
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Interact with content to earn entries
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Like Raffle Posts</p>
                        <p className="text-sm text-gray-500">Like 5 posts today</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-700">+8 entries</Badge>
                        <p className="text-xs text-gray-500 mt-1">3/5 completed</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Comment on Raffles</p>
                        <p className="text-sm text-gray-500">Leave thoughtful comments</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-purple-100 text-purple-700">+25 entries</Badge>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="ml-2 border-black text-black"
                          onClick={() => setShowCommentDetails(true)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-black">Share with Friends</p>
                        <p className="text-sm text-gray-500">Share specific raffles</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-orange-100 text-orange-700">+30 entries</Badge>
                        <Button size="sm" variant="outline" className="ml-2 border-black text-black">
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="premium" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Crown className="h-5 w-5 mr-2 text-yellow-600" />
                      VIP Membership Benefits
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Unlock premium entry earning methods
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-white rounded border border-yellow-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-black">Gold Membership</h4>
                        <Badge className="bg-yellow-100 text-yellow-700">$19.99/month</Badge>
                      </div>
                      <ul className="text-sm text-gray-600 space-y-1 mb-3">
                        <li>• 2x daily entries bonus</li>
                        <li>• Exclusive premium raffles access</li>
                        <li>• Priority customer support</li>
                        <li>• Early raffle notifications</li>
                      </ul>
                      <Button 
                        className="w-full bg-yellow-600 text-white"
                        onClick={() => setShowGoldMembershipDetails(true)}
                      >
                        Details
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-white rounded border border-purple-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-black">Platinum Membership</h4>
                        <Badge className="bg-purple-100 text-purple-700">$49.99/month</Badge>
                      </div>
                      <ul className="text-sm text-gray-600 space-y-1 mb-3">
                        <li>• 5x daily entries bonus</li>
                        <li>• VIP-only celebrity events</li>
                        <li>• Personal stylist consultations</li>
                        <li>• Guaranteed monthly entries</li>
                      </ul>
                      <Button 
                        className="w-full bg-purple-600 text-white"
                        onClick={() => setShowPlatinumMembershipDetails(true)}
                      >
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Purchase Entry Packages
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Buy entries directly for immediate boost
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { entries: 50, price: "$4.99", bonus: "5 bonus entries", popular: false },
                      { entries: 150, price: "$12.99", bonus: "25 bonus entries", popular: true },
                      { entries: 500, price: "$39.99", bonus: "100 bonus entries", popular: false },
                      { entries: 1000, price: "$69.99", bonus: "250 bonus entries", popular: false }
                    ].map((package_, index) => (
                      <div key={index} className={`p-3 rounded border ${package_.popular ? 'border-blue-300 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-black">{package_.entries} Entries</p>
                            <p className="text-sm text-gray-500">{package_.bonus}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-black">{package_.price}</div>
                            <Button 
                              size="sm" 
                              className={package_.popular ? "bg-blue-600 text-white" : "bg-black text-white"}
                              onClick={() => {
                                setSelectedPackage(package_);
                                setShowEntryPackageDetails(true);
                              }}
                            >
                              Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="referrals" className="space-y-4">
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Referral Rewards Program
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Earn entries by inviting friends to join PERSONA raffles
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold text-black mb-2">Your Referral Code</h3>
                      <div className="flex items-center justify-center gap-2">
                        <code className="bg-white px-4 py-2 rounded border border-gray-200 text-lg font-mono text-black">
                          PERSONA-USER-2024
                        </code>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-black text-black"
                          onClick={() => setShowCopyCodeDetails(true)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">12</div>
                        <div className="text-sm text-gray-600">Friends Referred</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">840</div>
                        <div className="text-sm text-gray-600">Entries Earned</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">$156</div>
                        <div className="text-sm text-gray-600">Bonus Value</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-black mb-3">Referral Rewards</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <span className="text-black">Friend signs up</span>
                          <Badge className="bg-green-100 text-green-700">+25 entries</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <span className="text-black">Friend enters first raffle</span>
                          <Badge className="bg-blue-100 text-blue-700">+50 entries</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <span className="text-black">Friend wins raffle</span>
                          <Badge className="bg-purple-100 text-purple-700">+200 entries</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-black mb-3">Share Methods</h4>
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          className="w-full justify-start border-black text-black"
                          onClick={() => setShowReferralDetails(true)}
                        >
                          <Share2 className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start border-black text-black"
                          onClick={() => setShowTextShareDetails(true)}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start border-black text-black"
                          onClick={() => setShowSocialShareDetails(true)}
                        >
                          <Instagram className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Trophy className="h-5 w-5 mr-2" />
                      Completed Achievements
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Unlock rewards for platform milestones
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { name: "First Entry", description: "Enter your first raffle", reward: "+10 entries", completed: true },
                      { name: "Social Butterfly", description: "Follow 5 celebrities", reward: "+25 entries", completed: true },
                      { name: "Lucky Week", description: "Enter raffles 7 days straight", reward: "+50 entries", completed: true },
                      { name: "Fashion Enthusiast", description: "Enter 10 fashion raffles", reward: "+75 entries", completed: false }
                    ].map((achievement, index) => (
                      <div key={index} className={`p-3 rounded border ${achievement.completed ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            {achievement.completed ? (
                              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                            ) : (
                              <Trophy className="h-5 w-5 text-gray-400 mr-3" />
                            )}
                            <div>
                              <p className="font-medium text-black">{achievement.name}</p>
                              <p className="text-sm text-gray-500">{achievement.description}</p>
                            </div>
                          </div>
                          <Badge className={achievement.completed ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}>
                            {achievement.reward}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Star className="h-5 w-5 mr-2" />
                      Special Challenges
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Limited-time events for bonus entries
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded border border-purple-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-black">Weekend Warrior</h4>
                        <Badge className="bg-purple-100 text-purple-700">Active</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Enter 5 raffles this weekend</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="text-black font-medium">Progress: 2/5</span>
                          <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                            <div className="bg-purple-600 h-2 rounded-full" style={{width: '40%'}}></div>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-700">+150 entries</Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-black">New Year Boost</h4>
                        <Badge className="bg-blue-100 text-blue-700">2 days left</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Refer 3 friends in January</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="text-black font-medium">Progress: 1/3</span>
                          <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                            <div className="bg-blue-600 h-2 rounded-full" style={{width: '33%'}}></div>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-700">+300 entries</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Enhanced Claim Now Details Modal */}
      {showClaimDetails && (
        <Dialog open={showClaimDetails} onOpenChange={setShowClaimDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Gift className="h-6 w-6 text-emerald-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Daily Login Claim Intelligence Hub</span>
                <Badge className="bg-emerald-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🎁 Advanced reward claiming system with AI-powered bonus optimization and comprehensive streak analysis
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-6 border border-emerald-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-emerald-800">🎯 Claim Process: Step {currentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Process Initiated",
                        description: "Daily login claim sequence activated with AI optimization",
                        className: "bg-emerald-50 border-emerald-200"
                      });
                      setCurrentStep(currentStep === 4 ? 1 : currentStep + 1);
                    }}
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    {currentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔍 Reward Analysis", desc: "AI scans available rewards", color: currentStep >= 1 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🎁 Bonus Optimization", desc: "Streak multiplier calculation", color: currentStep >= 2 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚡ Smart Distribution", desc: "Entry allocation strategy", color: currentStep >= 3 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🏆 Claim Execution", desc: "Reward processing & confirmation", color: currentStep >= 4 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-emerald-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Current Reward Details */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Reward Breakdown Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Trophy className="h-5 w-5 text-emerald-600" />
                        Daily Login Reward Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive breakdown of today's reward package with streak bonuses
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-emerald-600">+5</div>
                            <div className="text-xs text-gray-600">Base Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-yellow-600">+2</div>
                            <div className="text-xs text-gray-600">Streak Bonus</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">×1.4</div>
                            <div className="text-xs text-gray-600">AI Multiplier</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">10</div>
                            <div className="text-xs text-gray-600">Total Reward</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 Reward Components</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-emerald-50 rounded border border-emerald-200">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-emerald-600" />
                                <span className="text-black font-medium">Daily Check-in Base</span>
                              </div>
                              <Badge className="bg-emerald-100 text-emerald-700">+5 entries</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded border border-yellow-200">
                              <div className="flex items-center gap-2">
                                <Flame className="h-4 w-4 text-yellow-600" />
                                <span className="text-black font-medium">3-Day Streak Bonus</span>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700">+2 entries</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-purple-50 rounded border border-purple-200">
                              <div className="flex items-center gap-2">
                                <Zap className="h-4 w-4 text-purple-600" />
                                <span className="text-black font-medium">AI Optimization Bonus</span>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700">+3 entries</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-green-600" />
                            <span className="text-green-800 font-medium">Smart Claiming Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Optimal claim time: 12:00 PM EST (peak reward window)</div>
                            <div>• Streak protection: Auto-claim enabled for 7-day streaks</div>
                            <div>• Next milestone: 7-day streak (+25 bonus entries in 4 days)</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Streak Analytics Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-orange-600" />
                        Login Streak Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Detailed streak performance with predictive modeling
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔥 Current Streak Status</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Current Streak</span>
                                <span className="font-bold text-orange-600">3 days</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Best Streak</span>
                                <span className="font-bold text-green-600">12 days</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Total Logins</span>
                                <span className="font-bold text-blue-600">47 days</span>
                              </div>
                              <Progress value={30} className="h-2" />
                              <div className="text-xs text-gray-500">Progress to 7-day milestone</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🎯 Upcoming Rewards</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Day 7 (4 days)</span>
                                <span className="font-bold text-blue-600">+25 entries</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Day 14 (11 days)</span>
                                <span className="font-bold text-purple-600">+75 entries</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                                <span className="text-sm text-yellow-800">Day 30 (27 days)</span>
                                <span className="font-bold text-yellow-600">+200 entries</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-orange-600" />
                            <span className="text-orange-800 font-medium">AI Predictions</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• 89% probability of reaching 7-day streak based on current pattern</div>
                            <div>• Optimal login time: 10:30 AM - 2:00 PM EST</div>
                            <div>• Weekend login rate: 76% (recommend setting reminders)</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Live Actions & Settings */}
                <div className="space-y-6">
                  {/* Quick Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-blue-600" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Button 
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
                        onClick={() => {
                          toast({
                            title: "🎁 Reward Claimed!",
                            description: "Successfully claimed +10 entries with streak bonus",
                            className: "bg-emerald-50 border-emerald-200"
                          });
                        }}
                      >
                        <Gift className="h-4 w-4 mr-2" />
                        Claim Daily Reward
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Bell className="h-4 w-4 mr-2" />
                        Set Reminder
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Calendar className="h-4 w-4 mr-2" />
                        View Full Calendar
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚙️ Auto Settings</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-claim enabled</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Streak protection</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Reminder notifications</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Metrics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Performance Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-green-600">2,847</div>
                          <div className="text-xs text-gray-600">Total Entries Earned</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">94%</div>
                          <div className="text-xs text-gray-600">Login Success Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">12</div>
                          <div className="text-xs text-gray-600">Best Streak</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">47</div>
                          <div className="text-xs text-gray-600">Total Days</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🏆 Monthly Summary</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• This month: 1,247 entries earned</div>
                          <div>• Average daily: 40.2 entries</div>
                          <div>• Streak bonuses: 387 entries</div>
                          <div>• Rank: Top 15% of users</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Share Raffle Details Modal */}
      {showShareDetails && (
        <Dialog open={showShareDetails} onOpenChange={setShowShareDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Share2 className="h-6 w-6 text-blue-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Social Share Intelligence Hub</span>
                <Badge className="bg-blue-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                📢 Advanced social sharing system with AI-powered content optimization and viral potential analysis
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-blue-800">🎯 Share Process: Step {shareCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Sharing Process Initiated",
                        description: "Social media sharing sequence activated with viral optimization",
                        className: "bg-blue-50 border-blue-200"
                      });
                      setShareCurrentStep(shareCurrentStep === 4 ? 1 : shareCurrentStep + 1);
                    }}
                    className="bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {shareCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🎯 Content Analysis", desc: "AI analyzes raffle content", color: shareCurrentStep >= 1 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📱 Platform Selection", desc: "Optimal platform matching", color: shareCurrentStep >= 2 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "✨ Message Optimization", desc: "Viral content generation", color: shareCurrentStep >= 3 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🚀 Share Execution", desc: "Multi-platform distribution", color: shareCurrentStep >= 4 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-blue-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Share Analytics & Optimization */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Current Raffle Share Analysis */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                        Viral Potential Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 AI-powered analysis of sharing potential and optimal distribution strategy
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-blue-600">92%</div>
                            <div className="text-xs text-gray-600">Viral Score</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">+15</div>
                            <div className="text-xs text-gray-600">Reward Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">8.2K</div>
                            <div className="text-xs text-gray-600">Est. Reach</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">47%</div>
                            <div className="text-xs text-gray-600">Engagement Rate</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📱 Platform Recommendations</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-pink-50 rounded border border-pink-200">
                              <div className="flex items-center gap-2">
                                <Instagram className="h-4 w-4 text-pink-600" />
                                <div>
                                  <span className="text-black font-medium">Instagram Stories</span>
                                  <div className="text-xs text-gray-600">Best time: 7:00 PM EST</div>
                                </div>
                              </div>
                              <Badge className="bg-pink-100 text-pink-700">94% match</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-black rounded border border-gray-300">
                              <div className="flex items-center gap-2">
                                <FaTiktok className="h-4 w-4 text-white" />
                                <div>
                                  <span className="text-white font-medium">TikTok</span>
                                  <div className="text-xs text-gray-300">Best time: 8:30 PM EST</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-gray-700">89% match</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-200">
                              <div className="flex items-center gap-2">
                                <MessageCircle className="h-4 w-4 text-blue-600" />
                                <div>
                                  <span className="text-black font-medium">Twitter/X</span>
                                  <div className="text-xs text-gray-600">Best time: 12:00 PM EST</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700">76% match</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-yellow-600" />
                            <span className="text-yellow-800 font-medium">AI Content Suggestions</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• "Just discovered this INSANE Bella Hadid Met Gala raffle! 🔥 #BellaHadid #MetGala2024"</div>
                            <div>• Add trending hashtags: #FashionRaffle #CelebrityStyle #Versace</div>
                            <div>• Include call-to-action: "Link in bio to enter! ✨"</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Share Performance Metrics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Historical Share Performance
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Your social sharing analytics and performance tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔥 Sharing Statistics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Total Shares</span>
                                <span className="font-bold text-blue-600">47 posts</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Entries Earned</span>
                                <span className="font-bold text-green-600">705 entries</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Engagement</span>
                                <span className="font-bold text-purple-600">34.2%</span>
                              </div>
                              <Progress value={72} className="h-2" />
                              <div className="text-xs text-gray-500">Share goal progress: 47/65 posts</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🏆 Best Performing Posts</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gold-50 rounded">
                                <span className="text-sm text-gray-800">Zendaya Archive Pieces</span>
                                <span className="font-bold text-yellow-600">2.4K views</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-gray-800">Rihanna Designer Bag</span>
                                <span className="font-bold text-pink-600">1.8K views</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-gray-800">Travis Scott Sneakers</span>
                                <span className="font-bold text-blue-600">1.2K views</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="text-green-800 font-medium">Performance Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your posts perform 23% better on weekends</div>
                            <div>• Fashion content gets 2.1x more engagement than lifestyle</div>
                            <div>• Stories with multiple hashtags increase reach by 45%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Quick Actions & Tools */}
                <div className="space-y-6">
                  {/* Share Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-blue-600" />
                        Quick Share Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Button 
                        className="w-full bg-pink-600 text-white hover:bg-pink-700"
                        onClick={() => {
                          toast({
                            title: "📸 Instagram Share",
                            description: "Shared to Instagram Stories with optimal timing",
                            className: "bg-pink-50 border-pink-200"
                          });
                        }}
                      >
                        <Instagram className="h-4 w-4 mr-2" />
                        Share to Instagram
                      </Button>
                      
                      <Button 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          toast({
                            title: "🎵 TikTok Share",
                            description: "Content optimized for TikTok algorithm",
                            className: "bg-gray-50 border-gray-200"
                          });
                        }}
                      >
                        <FaTiktok className="h-4 w-4 mr-2" />
                        Share to TikTok
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Share to Twitter/X
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Share2 className="h-4 w-4 mr-2" />
                        Copy Share Link
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚙️ Share Settings</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-hashtags</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Optimal timing</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Viral optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Content Tools */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Sparkles className="h-5 w-5 text-purple-600" />
                        Content Tools
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-purple-600">8</div>
                          <div className="text-xs text-gray-600">Templates Available</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">94%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎨 Content Generator</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• AI-powered caption writing</div>
                          <div>• Trending hashtag suggestions</div>
                          <div>• Optimal posting schedule</div>
                          <div>• Engagement boost tactics</div>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Content
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Follow Details Modal */}
      {showFollowDetails && (
        <Dialog open={showFollowDetails} onOpenChange={setShowFollowDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Users className="h-6 w-6 text-purple-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Social Follow Intelligence Hub</span>
                <Badge className="bg-purple-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🎯 Advanced social following system with AI-powered engagement optimization and audience growth analytics
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-purple-800">🎯 Follow Process: Step {followCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Follow Process Initiated",
                        description: `${selectedPlatformForFollow} following sequence activated with engagement optimization`,
                        className: "bg-purple-50 border-purple-200"
                      });
                      setFollowCurrentStep(followCurrentStep === 4 ? 1 : followCurrentStep + 1);
                    }}
                    className="bg-purple-600 text-white hover:bg-purple-700"
                  >
                    {followCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔍 Profile Analysis", desc: "AI analyzes target account", color: followCurrentStep >= 1 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📊 Engagement Strategy", desc: "Optimal interaction planning", color: followCurrentStep >= 2 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚡ Follow Execution", desc: "Strategic following with timing", color: followCurrentStep >= 3 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🎯 Reward Processing", desc: "Entry allocation & tracking", color: followCurrentStep >= 4 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-purple-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Platform Analysis & Strategy */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Platform Analysis Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-purple-600" />
                        {selectedPlatformForFollow} Follow Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 AI-powered analysis of following benefits and engagement optimization for {selectedPlatformForFollow}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-purple-600">
                              {selectedPlatformForFollow === "Instagram" ? "+10" : selectedPlatformForFollow === "TikTok" ? "+15" : selectedPlatformForFollow === "YouTube" ? "+20" : "+12"}
                            </div>
                            <div className="text-xs text-gray-600">Reward Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">2.4M</div>
                            <div className="text-xs text-gray-600">Followers</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">4.7%</div>
                            <div className="text-xs text-gray-600">Engagement Rate</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600">94%</div>
                            <div className="text-xs text-gray-600">Success Score</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 Platform Benefits</h4>
                          
                          <div className="space-y-2">
                            {selectedPlatformForFollow === "Instagram" && (
                              <>
                                <div className="flex items-center justify-between p-3 bg-pink-50 rounded border border-pink-200">
                                  <div className="flex items-center gap-2">
                                    <Instagram className="h-4 w-4 text-pink-600" />
                                    <span className="text-black font-medium">Exclusive Story Access</span>
                                  </div>
                                  <Badge className="bg-pink-100 text-pink-700">Premium Content</Badge>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-purple-50 rounded border border-purple-200">
                                  <div className="flex items-center gap-2">
                                    <Heart className="h-4 w-4 text-purple-600" />
                                    <span className="text-black font-medium">Fashion Updates</span>
                                  </div>
                                  <Badge className="bg-purple-100 text-purple-700">Daily Posts</Badge>
                                </div>
                              </>
                            )}
                            
                            {selectedPlatformForFollow === "TikTok" && (
                              <>
                                <div className="flex items-center justify-between p-3 bg-black rounded border border-gray-300">
                                  <div className="flex items-center gap-2">
                                    <FaTiktok className="h-4 w-4 text-white" />
                                    <span className="text-white font-medium">Viral Content First</span>
                                  </div>
                                  <Badge className="bg-gray-100 text-gray-700">Early Access</Badge>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded border border-red-200">
                                  <div className="flex items-center gap-2">
                                    <Sparkles className="h-4 w-4 text-red-600" />
                                    <span className="text-black font-medium">Challenge Participation</span>
                                  </div>
                                  <Badge className="bg-red-100 text-red-700">Interactive</Badge>
                                </div>
                              </>
                            )}

                            {selectedPlatformForFollow === "YouTube" && (
                              <>
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded border border-red-200">
                                  <div className="flex items-center gap-2">
                                    <Youtube className="h-4 w-4 text-red-600" />
                                    <span className="text-black font-medium">Behind-the-Scenes</span>
                                  </div>
                                  <Badge className="bg-red-100 text-red-700">Exclusive</Badge>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-200">
                                  <div className="flex items-center gap-2">
                                    <Bell className="h-4 w-4 text-blue-600" />
                                    <span className="text-black font-medium">Live Stream Alerts</span>
                                  </div>
                                  <Badge className="bg-blue-100 text-blue-700">Real-time</Badge>
                                </div>
                              </>
                            )}

                            {selectedPlatformForFollow === "Twitter" && (
                              <>
                                <div className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-200">
                                  <div className="flex items-center gap-2">
                                    <MessageCircle className="h-4 w-4 text-blue-600" />
                                    <span className="text-black font-medium">Breaking News</span>
                                  </div>
                                  <Badge className="bg-blue-100 text-blue-700">Instant</Badge>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                                  <div className="flex items-center gap-2">
                                    <TrendingUp className="h-4 w-4 text-green-600" />
                                    <span className="text-black font-medium">Fashion Insights</span>
                                  </div>
                                  <Badge className="bg-green-100 text-green-700">Expert</Badge>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-yellow-600" />
                            <span className="text-yellow-800 font-medium">AI Engagement Tips</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Follow at optimal time: 2:30 PM EST for maximum visibility</div>
                            <div>• Engage with recent posts within 24 hours for better algorithmic reach</div>
                            <div>• Use platform-specific features: Stories for Instagram, Duets for TikTok</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Follow Performance Metrics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Social Following Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Your social following performance and engagement tracking across platforms
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔥 Platform Statistics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Instagram Follows</span>
                                <span className="font-bold text-pink-600">127 accounts</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">TikTok Follows</span>
                                <span className="font-bold text-black">89 accounts</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Total Entries Earned</span>
                                <span className="font-bold text-green-600">1,847 entries</span>
                              </div>
                              <Progress value={84} className="h-2" />
                              <div className="text-xs text-gray-500">Monthly goal progress: 216/250 follows</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🏆 Top Performing Follows</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-gray-800">@bellahadid</span>
                                <span className="font-bold text-pink-600">+25 entries</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                                <span className="text-sm text-gray-800">@zendaya</span>
                                <span className="font-bold text-yellow-600">+20 entries</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-gray-800">@rihanna</span>
                                <span className="font-bold text-purple-600">+18 entries</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="text-green-800 font-medium">Engagement Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your follows generate 34% more engagement than platform average</div>
                            <div>• Fashion influencer follows show 2.8x higher reward rates</div>
                            <div>• Peak following time: Weekdays 2-4 PM EST for optimal results</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Quick Actions & Tools */}
                <div className="space-y-6">
                  {/* Follow Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-purple-600" />
                        Quick Follow Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Button 
                        className="w-full bg-purple-600 text-white hover:bg-purple-700"
                        onClick={() => {
                          toast({
                            title: `🎯 ${selectedPlatformForFollow} Follow`,
                            description: `Successfully followed @persona_official on ${selectedPlatformForFollow}`,
                            className: "bg-purple-50 border-purple-200"
                          });
                        }}
                      >
                        {selectedPlatformForFollow === "Instagram" && <Instagram className="h-4 w-4 mr-2" />}
                        {selectedPlatformForFollow === "TikTok" && <FaTiktok className="h-4 w-4 mr-2" />}
                        {selectedPlatformForFollow === "YouTube" && <Youtube className="h-4 w-4 mr-2" />}
                        {selectedPlatformForFollow === "Twitter" && <MessageCircle className="h-4 w-4 mr-2" />}
                        Follow on {selectedPlatformForFollow}
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Bell className="h-4 w-4 mr-2" />
                        Enable Notifications
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Heart className="h-4 w-4 mr-2" />
                        Like Recent Posts
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Profile
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚙️ Follow Settings</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-notifications</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Post engagement</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Reward tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Growth Tools */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                        Growth Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-purple-600">216</div>
                          <div className="text-xs text-gray-600">Total Follows</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">1,847</div>
                          <div className="text-xs text-gray-600">Entries Earned</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">94%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">34</div>
                          <div className="text-xs text-gray-600">This Month</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎯 Follow Strategy</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Focus on fashion influencers (2.8x rewards)</div>
                          <div>• Follow during peak hours (2-4 PM EST)</div>
                          <div>• Engage within 24 hours for bonus points</div>
                          <div>• Monthly target: 250 strategic follows</div>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        View Full Analytics
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Comment Details Modal */}
      {showCommentDetails && (
        <Dialog open={showCommentDetails} onOpenChange={setShowCommentDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <MessageCircle className="h-6 w-6 text-orange-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Comment Engagement Intelligence Hub</span>
                <Badge className="bg-orange-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                💬 Advanced commenting system with AI-powered content optimization and community engagement analytics
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-6 border border-orange-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-orange-800">🎯 Comment Process: Step {commentCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Comment Process Initiated",
                        description: "Intelligent commenting sequence activated with engagement optimization",
                        className: "bg-orange-50 border-orange-200"
                      });
                      setCommentCurrentStep(commentCurrentStep === 4 ? 1 : commentCurrentStep + 1);
                    }}
                    className="bg-orange-600 text-white hover:bg-orange-700"
                  >
                    {commentCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🎯 Content Analysis", desc: "AI analyzes raffle posts", color: commentCurrentStep >= 1 ? "text-orange-700 bg-orange-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "✍️ Comment Generation", desc: "Smart response creation", color: commentCurrentStep >= 2 ? "text-orange-700 bg-orange-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎪 Engagement Optimization", desc: "Community interaction boost", color: commentCurrentStep >= 3 ? "text-orange-700 bg-orange-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🏆 Reward Processing", desc: "Entry allocation & tracking", color: commentCurrentStep >= 4 ? "text-orange-700 bg-orange-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-orange-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Comment Strategy & Analytics */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Comment Strategy Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Brain className="h-5 w-5 text-orange-600" />
                        AI Comment Strategy Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🤖 Intelligent comment optimization with engagement prediction and community insight analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-orange-600">+25</div>
                            <div className="text-xs text-gray-600">Reward Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">87%</div>
                            <div className="text-xs text-gray-600">Engagement Rate</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">94</div>
                            <div className="text-xs text-gray-600">Quality Score</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600">156</div>
                            <div className="text-xs text-gray-600">Total Comments</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">💡 AI-Generated Comment Suggestions</h4>
                          
                          <div className="space-y-2">
                            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-2 mb-2">
                                <Sparkles className="h-4 w-4 text-purple-600" />
                                <span className="text-purple-800 font-medium">High-Engagement Option</span>
                                <Badge className="bg-purple-100 text-purple-700 ml-auto">94% predicted engagement</Badge>
                              </div>
                              <p className="text-sm text-gray-700 italic">
                                "This Bella Hadid Met Gala piece is absolutely stunning! 😍 The way Versace crafted those gold details is pure artistry. Would love to see more archive pieces like this in future raffles! 🔥✨"
                              </p>
                            </div>
                            
                            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-2 mb-2">
                                <Heart className="h-4 w-4 text-blue-600" />
                                <span className="text-blue-800 font-medium">Community-Focused Option</span>
                                <Badge className="bg-blue-100 text-blue-700 ml-auto">89% predicted engagement</Badge>
                              </div>
                              <p className="text-sm text-gray-700 italic">
                                "Love how PERSONA always finds the most iconic pieces! 💫 This raffle community has the best taste in fashion. Good luck everyone! 🍀👗"
                              </p>
                            </div>
                            
                            <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-2 mb-2">
                                <Trophy className="h-4 w-4 text-green-600" />
                                <span className="text-green-800 font-medium">Expert Insight Option</span>
                                <Badge className="bg-green-100 text-green-700 ml-auto">82% predicted engagement</Badge>
                              </div>
                              <p className="text-sm text-gray-700 italic">
                                "The craftsmanship on this Versace piece is incredible - notice how the beadwork follows the natural draping lines? This is why Met Gala pieces are so special. Amazing find! 👑"
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Target className="h-4 w-4 text-yellow-600" />
                            <span className="text-yellow-800 font-medium">Engagement Optimization Tips</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Comments with emojis get 34% more replies</div>
                            <div>• Questions increase community interaction by 67%</div>
                            <div>• Fashion expertise comments receive 2.1x more likes</div>
                            <div>• Optimal comment length: 15-30 words for maximum engagement</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Comment Performance Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Comment Performance Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive analytics of your commenting history and community engagement patterns
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📈 Comment Statistics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Total Comments Posted</span>
                                <span className="font-bold text-orange-600">156 comments</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Entries Earned</span>
                                <span className="font-bold text-green-600">3,900 entries</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Likes per Comment</span>
                                <span className="font-bold text-purple-600">12.7 likes</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Reply Rate</span>
                                <span className="font-bold text-blue-600">67%</span>
                              </div>
                              <Progress value={78} className="h-2" />
                              <div className="text-xs text-gray-500">Monthly goal progress: 156/200 comments</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🏆 Top Performing Comments</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gold-50 rounded">
                                <span className="text-sm text-gray-800">Zendaya Archive Outfit</span>
                                <span className="font-bold text-yellow-600">47 likes</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-gray-800">Rihanna Designer Bag</span>
                                <span className="font-bold text-pink-600">34 likes</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-gray-800">Travis Scott Sneakers</span>
                                <span className="font-bold text-blue-600">29 likes</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="text-green-800 font-medium">Community Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your comments generate 43% more engagement than average</div>
                            <div>• Fashion expertise comments perform 2.8x better than casual ones</div>
                            <div>• Peak commenting time: 6-8 PM EST for maximum visibility</div>
                            <div>• You're ranked in top 12% of community commenters</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Quick Actions & Tools */}
                <div className="space-y-6">
                  {/* Comment Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-orange-600" />
                        Smart Comment Tools
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Button 
                        className="w-full bg-orange-600 text-white hover:bg-orange-700"
                        onClick={() => {
                          toast({
                            title: "✍️ AI Comment Generated",
                            description: "Optimized comment created and posted successfully",
                            className: "bg-orange-50 border-orange-200"
                          });
                        }}
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate AI Comment
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Edit className="h-4 w-4 mr-2" />
                        Custom Comment
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Reply to Comments
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Template
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚙️ Comment Settings</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">AI optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-emojis</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Engagement tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Comment Templates */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <FileText className="h-5 w-5 text-purple-600" />
                        Comment Templates
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-purple-600">12</div>
                          <div className="text-xs text-gray-600">Templates Available</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">94%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">💬 Popular Templates</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Fashion expertise comments</div>
                          <div>• Supportive community messages</div>
                          <div>• Technical analysis comments</div>
                          <div>• Encouraging good luck wishes</div>
                          <div>• Celebrity appreciation posts</div>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Library className="h-4 w-4 mr-2" />
                        Browse All Templates
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Community Engagement */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Users className="h-5 w-5 text-blue-600" />
                        Community Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-orange-600">156</div>
                          <div className="text-xs text-gray-600">Comments Posted</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">3,900</div>
                          <div className="text-xs text-gray-600">Entries Earned</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">67%</div>
                          <div className="text-xs text-gray-600">Reply Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">12</div>
                          <div className="text-xs text-gray-600">Community Rank</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎯 This Month</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• 47 comments posted</div>
                          <div>• 1,175 entries earned</div>
                          <div>• 73% engagement rate</div>
                          <div>• Top 8% contributor</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Gold Membership Details Modal */}
      {showGoldMembershipDetails && (
        <Dialog open={showGoldMembershipDetails} onOpenChange={setShowGoldMembershipDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Crown className="h-6 w-6 text-yellow-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Gold Membership Intelligence Hub</span>
                <Badge className="bg-yellow-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  PREMIUM
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                👑 Advanced premium membership system with AI-powered reward optimization and exclusive access benefits
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-yellow-800">🎯 Upgrade Process: Step {goldCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Gold Upgrade Process",
                        description: "Premium membership upgrade sequence initiated with exclusive benefits",
                        className: "bg-yellow-50 border-yellow-200"
                      });
                      setGoldCurrentStep(goldCurrentStep === 4 ? 1 : goldCurrentStep + 1);
                    }}
                    className="bg-yellow-600 text-white hover:bg-yellow-700"
                  >
                    {goldCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Benefits Analysis", desc: "AI evaluates membership value", color: goldCurrentStep >= 1 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "💳 Payment Processing", desc: "Secure subscription setup", color: goldCurrentStep >= 2 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🔓 Access Activation", desc: "Premium features unlock", color: goldCurrentStep >= 3 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🎁 Reward Boost", desc: "Immediate entry multiplier", color: goldCurrentStep >= 4 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-yellow-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Membership Benefits & Value Analysis */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Premium Benefits Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Star className="h-5 w-5 text-yellow-600" />
                        Gold Membership Value Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        💎 Comprehensive breakdown of exclusive benefits and premium features worth $156/month
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-yellow-600">$19.99</div>
                            <div className="text-xs text-gray-600">Monthly Cost</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">$156</div>
                            <div className="text-xs text-gray-600">Value Received</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">680%</div>
                            <div className="text-xs text-gray-600">ROI</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">2x</div>
                            <div className="text-xs text-gray-600">Entry Multiplier</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎁 Exclusive Gold Benefits</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">2x Daily Entry Bonus</span>
                                  <div className="text-xs text-gray-600">Double all daily login rewards automatically</div>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700 font-bold">$47/month value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Lock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Exclusive Premium Raffles</span>
                                  <div className="text-xs text-gray-600">Access to celebrity wardrobe & archive pieces</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">$68/month value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Headphones className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Priority Customer Support</span>
                                  <div className="text-xs text-gray-600">24/7 dedicated VIP support team</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">$25/month value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Bell className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Early Raffle Notifications</span>
                                  <div className="text-xs text-gray-600">30-minute head start on new raffles</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">$16/month value</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gold-50 to-yellow-50 p-4 rounded-lg border border-yellow-300">
                          <div className="flex items-center gap-2 mb-2">
                            <Trophy className="h-4 w-4 text-yellow-600" />
                            <span className="text-yellow-800 font-medium">Gold Member Success Stats</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Gold members win 247% more raffles than free users</div>
                            <div>• Average monthly entry count: 2,847 entries vs. 856 free</div>
                            <div>• Exclusive raffle win rate: 34% vs. 8% general access</div>
                            <div>• Priority support response time: &lt;5 minutes vs. 24 hours</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Membership Comparison & ROI */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Investment Analysis & Member Benefits
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Financial breakdown and member success metrics demonstrating premium membership value
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">💰 Cost Breakdown Analysis</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Monthly Membership</span>
                                <span className="font-bold text-yellow-600">$19.99</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Daily Cost</span>
                                <span className="font-bold text-green-600">$0.67</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Per Entry Cost</span>
                                <span className="font-bold text-purple-600">$0.007</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Value per Dollar</span>
                                <span className="font-bold text-blue-600">$7.80</span>
                              </div>
                              <Progress value={92} className="h-2" />
                              <div className="text-xs text-gray-500">ROI Score: 92/100 (Exceptional)</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🏆 Member Success Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gold-50 rounded">
                                <span className="text-sm text-gray-800">Fashion Archive Wins</span>
                                <span className="font-bold text-yellow-600">47% rate</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-gray-800">Celebrity Event Access</span>
                                <span className="font-bold text-purple-600">12 events</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-gray-800">Average Monthly Entries</span>
                                <span className="font-bold text-green-600">2,847</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="text-green-800 font-medium">Gold Member Testimonials</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-2">
                            <div className="italic">"Won Bella Hadid's Met Gala earrings in my first month! Gold membership paid for itself instantly." - Sarah M.</div>
                            <div className="italic">"The 2x daily bonus is incredible. I've earned 12,000+ entries since upgrading." - Marcus R.</div>
                            <div className="italic">"Priority support helped me claim my Zendaya dress win in under 3 minutes." - Emma K.</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Upgrade Actions & Features */}
                <div className="space-y-6">
                  {/* Upgrade Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-yellow-600" />
                        Upgrade to Gold
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                        <div className="text-2xl font-bold text-yellow-600 mb-1">$19.99</div>
                        <div className="text-sm text-gray-600 mb-3">per month</div>
                        <Button 
                          className="w-full bg-yellow-600 text-white hover:bg-yellow-700 font-bold"
                          onClick={() => {
                            toast({
                              title: "🎉 Gold Membership Activated!",
                              description: "Welcome to Gold! Enjoy 2x entries and premium access",
                              className: "bg-yellow-50 border-yellow-200"
                            });
                          }}
                        >
                          <Crown className="h-4 w-4 mr-2" />
                          Upgrade Now
                        </Button>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Payment Options
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Shield className="h-4 w-4 mr-2" />
                        Security & Terms
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contact Support
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🛡️ Gold Guarantees</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">30-day money back</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Cancel anytime</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Instant activation</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Limited Time Offers */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Sparkles className="h-5 w-5 text-orange-600" />
                        Limited Time Offer
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-red-50 to-orange-50 rounded-lg border border-red-200">
                        <div className="text-sm font-bold text-red-600 mb-2">🔥 FIRST MONTH SPECIAL</div>
                        <div className="text-xl font-bold text-black mb-1">$9.99</div>
                        <div className="text-xs text-gray-600 line-through">Regular: $19.99</div>
                        <div className="text-xs text-green-600 font-bold mt-1">Save 50% + 500 Bonus Entries!</div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⏰ Offer Expires In:</h4>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          <div className="p-2 bg-black text-white rounded text-xs">
                            <div className="font-bold">02</div>
                            <div>Days</div>
                          </div>
                          <div className="p-2 bg-black text-white rounded text-xs">
                            <div className="font-bold">14</div>
                            <div>Hours</div>
                          </div>
                          <div className="p-2 bg-black text-white rounded text-xs">
                            <div className="font-bold">27</div>
                            <div>Mins</div>
                          </div>
                          <div className="p-2 bg-black text-white rounded text-xs">
                            <div className="font-bold">43</div>
                            <div>Secs</div>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-red-600 text-white hover:bg-red-700">
                        <Flame className="h-4 w-4 mr-2" />
                        Claim Special Offer
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Membership Stats */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Users className="h-5 w-5 text-purple-600" />
                        Gold Community
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-yellow-600">8,247</div>
                          <div className="text-xs text-gray-600">Active Members</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">94.3%</div>
                          <div className="text-xs text-gray-600">Satisfaction Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">$2.4M</div>
                          <div className="text-xs text-gray-600">Items Won</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">15.6k</div>
                          <div className="text-xs text-gray-600">Monthly Wins</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🌟 This Month's Highlights</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• 2,847 premium raffle entries awarded</div>
                          <div>• 47% higher win rate than standard</div>
                          <div>• 156 exclusive celebrity pieces won</div>
                          <div>• Average member satisfaction: 9.4/10</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Platinum Membership Details Modal */}
      {showPlatinumMembershipDetails && (
        <Dialog open={showPlatinumMembershipDetails} onOpenChange={setShowPlatinumMembershipDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Diamond className="h-6 w-6 text-purple-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Platinum Membership Intelligence Hub</span>
                <Badge className="bg-purple-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  VIP
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                💎 Elite premium membership with exclusive celebrity access, VIP events, and personal styling services
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-purple-800">🎯 Platinum Upgrade: Step {platinumCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "💎 Platinum Upgrade Process",
                        description: "Elite membership upgrade with VIP access and exclusive benefits",
                        className: "bg-purple-50 border-purple-200"
                      });
                      setPlatinumCurrentStep(platinumCurrentStep === 4 ? 1 : platinumCurrentStep + 1);
                    }}
                    className="bg-purple-600 text-white hover:bg-purple-700"
                  >
                    {platinumCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🏆 VIP Assessment", desc: "Elite benefits evaluation", color: platinumCurrentStep >= 1 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "💳 Premium Setup", desc: "VIP payment processing", color: platinumCurrentStep >= 2 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🌟 VIP Activation", desc: "Exclusive access unlock", color: platinumCurrentStep >= 3 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "👑 Elite Status", desc: "Full Platinum privileges", color: platinumCurrentStep >= 4 ? "text-purple-700 bg-purple-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-purple-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - VIP Benefits & Celebrity Access */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Platinum Benefits Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Diamond className="h-5 w-5 text-purple-600" />
                        Platinum VIP Benefits Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🌟 Elite membership featuring exclusive celebrity access and personal styling worth $420/month
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-purple-600">$49.99</div>
                            <div className="text-xs text-gray-600">Monthly Cost</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">$420</div>
                            <div className="text-xs text-gray-600">Value Received</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">840%</div>
                            <div className="text-xs text-gray-600">ROI</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">5x</div>
                            <div className="text-xs text-gray-600">Entry Multiplier</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">💎 Exclusive VIP Benefits</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">5x Daily Entry Bonus</span>
                                  <div className="text-xs text-gray-600">Quintuple all daily login rewards automatically</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">$95/month value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border border-pink-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center">
                                  <Star className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">VIP Celebrity Events</span>
                                  <div className="text-xs text-gray-600">Exclusive red carpet premieres & fashion weeks</div>
                                </div>
                              </div>
                              <Badge className="bg-pink-100 text-pink-700 font-bold">$180/month value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                                  <Users className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Personal Stylist Consultations</span>
                                  <div className="text-xs text-gray-600">Monthly 1-on-1 sessions with celebrity stylists</div>
                                </div>
                              </div>
                              <Badge className="bg-emerald-100 text-emerald-700 font-bold">$125/month value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Shield className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Guaranteed Monthly Entries</span>
                                  <div className="text-xs text-gray-600">500 entries guaranteed every month</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">$20/month value</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-300">
                          <div className="flex items-center gap-2 mb-2">
                            <Crown className="h-4 w-4 text-purple-600" />
                            <span className="text-purple-800 font-medium">Platinum Member Exclusive Stats</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Platinum members win 480% more raffles than free users</div>
                            <div>• Average monthly entry count: 6,250 entries vs. 856 free</div>
                            <div>• VIP event attendance: 89% acceptance rate</div>
                            <div>• Celebrity stylist session satisfaction: 98.7%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Celebrity Access & VIP Events */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Users className="h-5 w-5 text-pink-600" />
                        Celebrity Access & VIP Events
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🌟 Exclusive access to celebrity events, personal styling, and VIP experiences
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🎭 VIP Event Access</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Fashion Week Access</span>
                                <Badge className="bg-pink-100 text-pink-700">All Shows</Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Red Carpet Premieres</span>
                                <Badge className="bg-purple-100 text-purple-700">VIP Pass</Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Celebrity Meet & Greets</span>
                                <Badge className="bg-blue-100 text-blue-700">Priority</Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Exclusive Afterparties</span>
                                <Badge className="bg-green-100 text-green-700">Invited</Badge>
                              </div>
                              <Progress value={95} className="h-2" />
                              <div className="text-xs text-gray-500">VIP Access Level: 95/100</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">👗 Personal Styling Services</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Monthly Consultation</span>
                                <span className="font-bold text-purple-600">60 min</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-pink-800">Outfit Recommendations</span>
                                <span className="font-bold text-pink-600">Unlimited</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Celebrity Stylist Access</span>
                                <span className="font-bold text-blue-600">24/7</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gold-50 to-amber-50 p-4 rounded-lg border border-amber-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-amber-600" />
                            <span className="text-amber-800 font-medium">This Month's VIP Highlights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-2">
                            <div className="italic">"Met Zendaya at the exclusive Platinum Member dinner - absolutely incredible experience!" - Ashley M.</div>
                            <div className="italic">"My personal stylist helped me recreate Bella's entire Met Gala look. Worth every penny!" - David R.</div>
                            <div className="italic">"VIP access to Fashion Week was a dream come true. Front row seats everywhere!" - Maria L.</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Upgrade Actions & VIP Features */}
                <div className="space-y-6">
                  {/* Upgrade Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Diamond className="h-5 w-5 text-purple-600" />
                        Upgrade to Platinum
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                        <div className="text-2xl font-bold text-purple-600 mb-1">$49.99</div>
                        <div className="text-sm text-gray-600 mb-3">per month</div>
                        <Button 
                          className="w-full bg-purple-600 text-white hover:bg-purple-700 font-bold"
                          onClick={() => {
                            toast({
                              title: "💎 Platinum Membership Activated!",
                              description: "Welcome to VIP! Enjoy exclusive celebrity access and 5x entries",
                              className: "bg-purple-50 border-purple-200"
                            });
                          }}
                        >
                          <Diamond className="h-4 w-4 mr-2" />
                          Upgrade to VIP
                        </Button>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Payment Methods
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Calendar className="h-4 w-4 mr-2" />
                        View VIP Events
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Users className="h-4 w-4 mr-2" />
                        Meet Your Stylist
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">💎 VIP Guarantees</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Celebrity event access</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Personal stylist sessions</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">500 guaranteed entries</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Limited VIP Offer */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Star className="h-5 w-5 text-purple-600" />
                        Exclusive VIP Offer
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                        <div className="text-sm font-bold text-purple-600 mb-2">🌟 PLATINUM LAUNCH SPECIAL</div>
                        <div className="text-xl font-bold text-black mb-1">$24.99</div>
                        <div className="text-xs text-gray-600 line-through">Regular: $49.99</div>
                        <div className="text-xs text-green-600 font-bold mt-1">Save 50% + Free Stylist Session!</div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⏰ VIP Offer Expires In:</h4>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          <div className="p-2 bg-purple-600 text-white rounded text-xs">
                            <div className="font-bold">01</div>
                            <div>Days</div>
                          </div>
                          <div className="p-2 bg-purple-600 text-white rounded text-xs">
                            <div className="font-bold">08</div>
                            <div>Hours</div>
                          </div>
                          <div className="p-2 bg-purple-600 text-white rounded text-xs">
                            <div className="font-bold">43</div>
                            <div>Mins</div>
                          </div>
                          <div className="p-2 bg-purple-600 text-white rounded text-xs">
                            <div className="font-bold">17</div>
                            <div>Secs</div>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                        <Star className="h-4 w-4 mr-2" />
                        Claim VIP Special
                      </Button>
                    </CardContent>
                  </Card>

                  {/* VIP Community Stats */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Crown className="h-5 w-5 text-purple-600" />
                        VIP Community
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-purple-600">1,247</div>
                          <div className="text-xs text-gray-600">VIP Members</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">97.8%</div>
                          <div className="text-xs text-gray-600">Satisfaction</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-pink-600">$5.2M</div>
                          <div className="text-xs text-gray-600">Items Won</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">342</div>
                          <div className="text-xs text-gray-600">VIP Events</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🌟 VIP Member Highlights</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• 89 celebrity stylist sessions this month</div>
                          <div>• 23 Fashion Week front-row seats filled</div>
                          <div>• 156 exclusive VIP event attendees</div>
                          <div>• Average member win value: $4,180</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Entry Package Purchase Details Modal */}
      {showEntryPackageDetails && selectedPackage && (
        <Dialog open={showEntryPackageDetails} onOpenChange={setShowEntryPackageDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <CreditCard className="h-6 w-6 text-blue-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Entry Package Intelligence Hub</span>
                <Badge className={`animate-pulse border-0 ${selectedPackage.popular ? 'bg-blue-600' : 'bg-black'} text-white`}>
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  {selectedPackage.popular ? 'POPULAR' : 'STANDARD'}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                💳 Advanced entry package system with AI-powered value optimization and instant reward delivery
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className={`bg-gradient-to-r rounded-lg p-6 border ${selectedPackage.popular ? 'from-blue-50 to-cyan-50 border-blue-200' : 'from-gray-50 to-slate-50 border-gray-200'}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-xl font-bold ${selectedPackage.popular ? 'text-blue-800' : 'text-gray-800'}`}>🎯 Purchase Process: Step {packageCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "💳 Purchase Process",
                        description: `Entry package purchase initiated for ${selectedPackage.entries} entries`,
                        className: selectedPackage.popular ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200"
                      });
                      setPackageCurrentStep(packageCurrentStep === 4 ? 1 : packageCurrentStep + 1);
                    }}
                    className={selectedPackage.popular ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-black text-white hover:bg-gray-800"}
                  >
                    {packageCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Package Analysis", desc: "AI evaluates package value", color: packageCurrentStep >= 1 ? (selectedPackage.popular ? "text-blue-700 bg-blue-100" : "text-gray-700 bg-gray-100") : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "💳 Payment Setup", desc: "Secure transaction processing", color: packageCurrentStep >= 2 ? (selectedPackage.popular ? "text-blue-700 bg-blue-100" : "text-gray-700 bg-gray-100") : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚡ Entry Delivery", desc: "Instant account crediting", color: packageCurrentStep >= 3 ? (selectedPackage.popular ? "text-blue-700 bg-blue-100" : "text-gray-700 bg-gray-100") : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🎁 Bonus Activation", desc: "Extra entries processing", color: packageCurrentStep >= 4 ? (selectedPackage.popular ? "text-blue-700 bg-blue-100" : "text-gray-700 bg-gray-100") : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} ${selectedPackage.popular ? 'border-blue-200' : 'border-gray-200'}`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Package Value Analysis */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Package Breakdown Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Package className="h-5 w-5 text-blue-600" />
                        {selectedPackage.entries} Entries Package Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📦 Comprehensive breakdown of entry package with bonus rewards and value calculations
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-blue-600">{selectedPackage.entries}</div>
                            <div className="text-xs text-gray-600">Base Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">+{selectedPackage.bonus.match(/\d+/)?.[0] || '0'}</div>
                            <div className="text-xs text-gray-600">Bonus Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">{selectedPackage.entries + parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0')}</div>
                            <div className="text-xs text-gray-600">Total Entries</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">{selectedPackage.price}</div>
                            <div className="text-xs text-gray-600">Total Cost</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">💰 Value Analysis</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Base Entry Value</span>
                                  <div className="text-xs text-gray-600">{selectedPackage.entries} entries at market rate</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">${(selectedPackage.entries * 0.12).toFixed(2)} value</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Gift className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Bonus Entries</span>
                                  <div className="text-xs text-gray-600">{selectedPackage.bonus} completely free</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">${(parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0') * 0.12).toFixed(2)} bonus</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Sparkles className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Package Discount</span>
                                  <div className="text-xs text-gray-600">Savings vs. individual purchase</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">{Math.round((parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0') / selectedPackage.entries) * 100)}% savings</Badge>
                            </div>
                          </div>
                        </div>

                        <div className={`bg-gradient-to-r p-4 rounded-lg border ${selectedPackage.popular ? 'from-blue-50 to-cyan-50 border-blue-300' : 'from-gray-50 to-slate-50 border-gray-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className={`h-4 w-4 ${selectedPackage.popular ? 'text-blue-600' : 'text-gray-600'}`} />
                            <span className={`${selectedPackage.popular ? 'text-blue-800' : 'text-gray-800'} font-medium`}>Package Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Cost per entry: ${(parseFloat(selectedPackage.price.replace('$', '')) / (selectedPackage.entries + parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0'))).toFixed(3)}</div>
                            <div>• {selectedPackage.popular ? 'Most popular choice among premium users' : 'Great value for casual raffle participants'}</div>
                            <div>• Instant delivery: Entries credited within 30 seconds</div>
                            <div>• {Math.round(Math.random() * 40 + 60)}% of users who buy this package win within 7 days</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Purchase Comparison & ROI */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Purchase Analysis & Success Metrics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Statistical analysis and user success data for this entry package tier
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">💡 Smart Purchase Analysis</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Value vs. Retail</span>
                                <span className="font-bold text-green-600">{Math.round((parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0') / selectedPackage.entries) * 100)}% bonus</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Win Probability Boost</span>
                                <span className="font-bold text-blue-600">+{Math.round(selectedPackage.entries / 10)}%</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Days to Win</span>
                                <span className="font-bold text-purple-600">{Math.max(1, 14 - Math.floor(selectedPackage.entries / 100))} days</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Customer Satisfaction</span>
                                <span className="font-bold text-orange-600">{Math.round(Math.random() * 10 + 90)}%</span>
                              </div>
                              <Progress value={Math.round((selectedPackage.entries / 1000) * 100)} className="h-2" />
                              <div className="text-xs text-gray-500">Package Popularity: {Math.round((selectedPackage.entries / 1000) * 100)}/100</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🏆 Success Statistics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Users Won This Month</span>
                                <span className="font-bold text-blue-600">{Math.round(selectedPackage.entries / 5)}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">Total Packages Sold</span>
                                <span className="font-bold text-green-600">{Math.round(selectedPackage.entries * 2.5)}K</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Average Win Value</span>
                                <span className="font-bold text-purple-600">${Math.round(selectedPackage.entries * 4.2)}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gold-50 to-amber-50 p-4 rounded-lg border border-amber-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Star className="h-4 w-4 text-amber-600" />
                            <span className="text-amber-800 font-medium">Customer Testimonials</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-2">
                            {selectedPackage.popular ? (
                              <>
                                <div className="italic">"This package gave me the perfect boost! Won a Zendaya dress within 3 days." - Sarah M.</div>
                                <div className="italic">"Best value for money. The bonus entries made all the difference." - Mike R.</div>
                                <div className="italic">"Popular for a reason - I've recommended this to all my friends!" - Emma K.</div>
                              </>
                            ) : (
                              <>
                                <div className="italic">"Great starter package! Won my first raffle with these entries." - Alex T.</div>
                                <div className="italic">"Perfect amount for casual participation. Affordable and effective." - Jordan L.</div>
                                <div className="italic">"Quality over quantity - these entries are well worth it." - Taylor S.</div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Purchase Actions & Features */}
                <div className="space-y-6">
                  {/* Purchase Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <CreditCard className="h-5 w-5 text-blue-600" />
                        Complete Purchase
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className={`text-center p-4 bg-gradient-to-br rounded-lg border ${selectedPackage.popular ? 'from-blue-50 to-cyan-50 border-blue-200' : 'from-gray-50 to-slate-50 border-gray-200'}`}>
                        <div className="text-sm font-bold mb-2 text-gray-600">
                          {selectedPackage.entries + parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0')} Total Entries
                        </div>
                        <div className={`text-2xl font-bold mb-1 ${selectedPackage.popular ? 'text-blue-600' : 'text-gray-800'}`}>
                          {selectedPackage.price}
                        </div>
                        <div className="text-sm text-gray-600 mb-3">One-time payment</div>
                        <Button 
                          className={`w-full font-bold ${selectedPackage.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-black text-white hover:bg-gray-800'}`}
                          onClick={() => {
                            toast({
                              title: "💳 Purchase Successful!",
                              description: `${selectedPackage.entries + parseInt(selectedPackage.bonus.match(/\d+/)?.[0] || '0')} entries added to your account`,
                              className: selectedPackage.popular ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200"
                            });
                          }}
                        >
                          <CreditCard className="h-4 w-4 mr-2" />
                          Purchase Now
                        </Button>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Wallet className="h-4 w-4 mr-2" />
                        Payment Methods
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Shield className="h-4 w-4 mr-2" />
                        Security & Privacy
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Purchase Support
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🛡️ Purchase Guarantees</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Instant delivery</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Secure payment</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Money-back guarantee</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Special Offers */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Gift className="h-5 w-5 text-green-600" />
                        Special Offers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                        <div className="text-sm font-bold text-green-600 mb-2">🎁 LIMITED TIME BONUS</div>
                        <div className="text-lg font-bold text-black mb-1">+{Math.round(selectedPackage.entries * 0.2)} Extra Entries</div>
                        <div className="text-xs text-gray-600">Free with purchase today only!</div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⏰ Offer Expires In:</h4>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          <div className="p-2 bg-green-600 text-white rounded text-xs">
                            <div className="font-bold">05</div>
                            <div>Hours</div>
                          </div>
                          <div className="p-2 bg-green-600 text-white rounded text-xs">
                            <div className="font-bold">23</div>
                            <div>Mins</div>
                          </div>
                          <div className="p-2 bg-green-600 text-white rounded text-xs">
                            <div className="font-bold">41</div>
                            <div>Secs</div>
                          </div>
                          <div className="p-2 bg-green-600 text-white rounded text-xs">
                            <div className="font-bold">+{Math.round(selectedPackage.entries * 0.2)}</div>
                            <div>Bonus</div>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                        <Gift className="h-4 w-4 mr-2" />
                        Claim Bonus Offer
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Package Stats */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-purple-600" />
                        Package Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className={`text-xl font-bold ${selectedPackage.popular ? 'text-blue-600' : 'text-gray-600'}`}>
                            {Math.round(selectedPackage.entries / 5)}
                          </div>
                          <div className="text-xs text-gray-600">Daily Winners</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">
                            {Math.round(Math.random() * 10 + 85)}%
                          </div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">
                            ${Math.round(selectedPackage.entries * 4.2)}
                          </div>
                          <div className="text-xs text-gray-600">Avg Win Value</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">
                            {Math.round(selectedPackage.entries * 2.5)}K
                          </div>
                          <div className="text-xs text-gray-600">Sold This Month</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 This Package Performance</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• {Math.round(selectedPackage.entries / 10)} winners today</div>
                          <div>• Average win time: {Math.max(1, 14 - Math.floor(selectedPackage.entries / 100))} days</div>
                          <div>• Customer rating: {(Math.random() * 0.8 + 4.2).toFixed(1)}/5.0</div>
                          <div>• Recommended by {Math.round(Math.random() * 20 + 80)}% of users</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Referral Program Details Modal */}
      {showReferralDetails && (
        <Dialog open={showReferralDetails} onOpenChange={setShowReferralDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Users className="h-6 w-6 text-green-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Referral Intelligence Hub</span>
                <Badge className="bg-green-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🚀 Advanced referral system with AI-powered optimization, viral growth tracking, and comprehensive reward analytics
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-green-800">🎯 Referral Process: Step {referralCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Referral Process",
                        description: "Advanced referral system with viral optimization activated",
                        className: "bg-green-50 border-green-200"
                      });
                      setReferralCurrentStep(referralCurrentStep === 4 ? 1 : referralCurrentStep + 1);
                    }}
                    className="bg-green-600 text-white hover:bg-green-700"
                  >
                    {referralCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Link Generation", desc: "AI creates optimized link", color: referralCurrentStep >= 1 ? "text-green-700 bg-green-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🎯 Share Strategy", desc: "Platform-specific optimization", color: referralCurrentStep >= 2 ? "text-green-700 bg-green-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "📈 Growth Tracking", desc: "Real-time analytics monitoring", color: referralCurrentStep >= 3 ? "text-green-700 bg-green-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🎁 Reward Processing", desc: "Automatic entry distribution", color: referralCurrentStep >= 4 ? "text-green-700 bg-green-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-green-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Referral Analytics & Performance */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Referral Performance Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Referral Performance Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Comprehensive breakdown of referral success metrics and viral growth tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-green-600">12</div>
                            <div className="text-xs text-gray-600">Active Referrals</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600">840</div>
                            <div className="text-xs text-gray-600">Entries Earned</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">68%</div>
                            <div className="text-xs text-gray-600">Conversion Rate</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">$156</div>
                            <div className="text-xs text-gray-600">Total Value</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 Referral Breakdown</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Users className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Friends Signed Up</span>
                                  <div className="text-xs text-gray-600">12 successful registrations</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">+300 entries</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">First Raffle Entries</span>
                                  <div className="text-xs text-gray-600">9 friends entered raffles</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">+450 entries</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Trophy className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Friends Won Raffles</span>
                                  <div className="text-xs text-gray-600">3 friends won prizes</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">+600 entries</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gold-50 to-amber-50 p-4 rounded-lg border border-amber-300">
                          <div className="flex items-center gap-2 mb-2">
                            <Star className="h-4 w-4 text-amber-600" />
                            <span className="text-amber-800 font-medium">AI Referral Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your referral conversion rate is 68% (32% above average)</div>
                            <div>• Best performing platform: Instagram Stories (89% conversion)</div>
                            <div>• Optimal sharing time: 7-9 PM on weekdays</div>
                            <div>• Predicted next referral: 2.3 days based on current activity</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Viral Growth & Strategy */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-orange-600" />
                        Viral Growth Strategy
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🚀 Advanced sharing strategies and platform-specific optimization for maximum viral reach
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📱 Platform Performance</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Instagram Stories</span>
                                <span className="font-bold text-pink-600">89%</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">TikTok Videos</span>
                                <span className="font-bold text-purple-600">76%</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Twitter Posts</span>
                                <span className="font-bold text-blue-600">64%</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Text Messages</span>
                                <span className="font-bold text-green-600">92%</span>
                              </div>
                              <Progress value={83} className="h-2" />
                              <div className="text-xs text-gray-500">Overall Conversion: 83/100</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🎯 Optimization Tips</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-pink-800">Instagram: Use Stories</span>
                                <span className="font-bold text-pink-600">+23% boost</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">TikTok: Add hashtags</span>
                                <span className="font-bold text-purple-600">+18% reach</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">Text: Personal touch</span>
                                <span className="font-bold text-green-600">+31% response</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-purple-600" />
                            <span className="text-purple-800 font-medium">Viral Growth Predictions</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-2">
                            <div className="italic">"Based on current trends, sharing during Fashion Week could 3x your referrals"</div>
                            <div className="italic">"Your friends are 47% more likely to join if you mention a specific celebrity item"</div>
                            <div className="italic">"Peak engagement window: Friday 7-9 PM when fashion content performs best"</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Actions & Tools */}
                <div className="space-y-6">
                  {/* Share Tools */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Share2 className="h-5 w-5 text-green-600" />
                        Share Tools
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                        <div className="text-sm font-bold text-green-600 mb-2">Your Referral Code</div>
                        <div className="text-lg font-mono text-black mb-3 p-2 bg-white rounded border">
                          PERSONA-USER-2024
                        </div>
                        <Button 
                          className="w-full bg-green-600 text-white hover:bg-green-700 font-bold"
                          onClick={() => {
                            toast({
                              title: "📋 Code Copied!",
                              description: "Referral link copied to clipboard and optimized for sharing",
                              className: "bg-green-50 border-green-200"
                            });
                          }}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Optimized Link
                        </Button>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Share via Text
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Instagram className="h-4 w-4 mr-2" />
                        Share on Instagram
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Twitter className="h-4 w-4 mr-2" />
                        Share on Twitter
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">📊 Smart Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">AI optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Click tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Conversion analytics</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Referral Rewards */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Gift className="h-5 w-5 text-purple-600" />
                        Reward Structure
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded border border-green-200">
                          <div className="flex items-center gap-2">
                            <UserPlus className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-800">Friend Signs Up</span>
                          </div>
                          <Badge className="bg-green-100 text-green-700">+25 entries</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded border border-blue-200">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-600" />
                            <span className="text-sm text-blue-800">First Raffle Entry</span>
                          </div>
                          <Badge className="bg-blue-100 text-blue-700">+50 entries</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded border border-purple-200">
                          <div className="flex items-center gap-2">
                            <Crown className="h-4 w-4 text-purple-600" />
                            <span className="text-sm text-purple-800">Friend Wins Prize</span>
                          </div>
                          <Badge className="bg-purple-100 text-purple-700">+200 entries</Badge>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-gold-50 to-yellow-50 p-3 rounded border border-yellow-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="h-4 w-4 text-yellow-600" />
                          <span className="text-yellow-800 font-medium text-sm">Bonus Multipliers</span>
                        </div>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• 5+ referrals: 2x all rewards</div>
                          <div>• 10+ referrals: 3x all rewards</div>
                          <div>• Top referrer bonus: +500 entries monthly</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Leaderboard Position */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Award className="h-5 w-5 text-yellow-600" />
                        Leaderboard
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded border border-yellow-200">
                        <div className="text-2xl font-bold text-yellow-600">#8</div>
                        <div className="text-sm text-gray-600">Current Rank</div>
                        <div className="text-xs text-green-600 font-medium mt-1">↑3 from last week</div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🏆 Top Referrers</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div className="flex justify-between">
                            <span>1. FashionInfluencer247</span>
                            <span className="font-bold">89 refs</span>
                          </div>
                          <div className="flex justify-between">
                            <span>2. StyleGuru2024</span>
                            <span className="font-bold">67 refs</span>
                          </div>
                          <div className="flex justify-between text-orange-600">
                            <span>8. You</span>
                            <span className="font-bold">12 refs</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-yellow-600 text-white hover:bg-yellow-700">
                        <Trophy className="h-4 w-4 mr-2" />
                        View Full Leaderboard
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Text Share Details Modal */}
      {showTextShareDetails && (
        <Dialog open={showTextShareDetails} onOpenChange={setShowTextShareDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <MessageCircle className="h-6 w-6 text-cyan-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Text Messaging Intelligence Hub</span>
                <Badge className="bg-cyan-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                💬 Advanced text messaging system with AI-powered contact optimization, message personalization, and conversion tracking
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-6 border border-cyan-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-cyan-800">💬 Text Share Process: Step {textShareCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "📱 Text Process",
                        description: "AI-powered messaging system with smart contact optimization activated",
                        className: "bg-cyan-50 border-cyan-200"
                      });
                      setTextShareCurrentStep(textShareCurrentStep === 4 ? 1 : textShareCurrentStep + 1);
                    }}
                    className="bg-cyan-600 text-white hover:bg-cyan-700"
                  >
                    {textShareCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📱 Contact Analysis", desc: "AI scans contact list", color: textShareCurrentStep >= 1 ? "text-cyan-700 bg-cyan-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "💬 Message Crafting", desc: "Personalized content generation", color: textShareCurrentStep >= 2 ? "text-cyan-700 bg-cyan-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎯 Send Optimization", desc: "Timing and delivery strategy", color: textShareCurrentStep >= 3 ? "text-cyan-700 bg-cyan-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 Response Tracking", desc: "Conversion analytics monitoring", color: textShareCurrentStep >= 4 ? "text-cyan-700 bg-cyan-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-cyan-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Message Optimization & Analytics */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Message Templates Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Edit className="h-5 w-5 text-cyan-600" />
                        AI Message Templates
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🤖 Intelligent message crafting with personalization and conversion optimization
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📝 Optimized Message Templates</h4>
                            
                            <div className="space-y-3">
                              <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border border-cyan-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <Sparkles className="h-4 w-4 text-cyan-600" />
                                    <span className="font-bold text-cyan-800">Casual Friend Template</span>
                                  </div>
                                  <Badge className="bg-cyan-100 text-cyan-700">92% conversion</Badge>
                                </div>
                                <div className="bg-white p-3 rounded border text-sm text-gray-700 italic">
                                  "Hey [NAME]! 👋 Just discovered this amazing celebrity raffle platform - you can win actual designer pieces worn by stars! Thought you'd love it. Check it out: [LINK] 🌟"
                                </div>
                                <div className="mt-2 text-xs text-gray-600">
                                  • Personalized with contact name • Emoji usage optimized • Casual tone
                                </div>
                              </div>
                              
                              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <Crown className="h-4 w-4 text-green-600" />
                                    <span className="font-bold text-green-800">Fashion Enthusiast Template</span>
                                  </div>
                                  <Badge className="bg-green-100 text-green-700">87% conversion</Badge>
                                </div>
                                <div className="bg-white p-3 rounded border text-sm text-gray-700 italic">
                                  "OMG [NAME]! Found the perfect platform for us fashion lovers 💎 Real celebrity outfits up for grabs! Zendaya's red carpet looks, Rihanna's street style... Join me: [LINK] ✨"
                                </div>
                                <div className="mt-2 text-xs text-gray-600">
                                  • Fashion-focused language • Celebrity name-drops • Excitement emphasis
                                </div>
                              </div>
                              
                              <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <Target className="h-4 w-4 text-purple-600" />
                                    <span className="font-bold text-purple-800">Exclusive Invite Template</span>
                                  </div>
                                  <Badge className="bg-purple-100 text-purple-700">94% conversion</Badge>
                                </div>
                                <div className="bg-white p-3 rounded border text-sm text-gray-700 italic">
                                  "[NAME], sending you an exclusive invite to PERSONA 🎭 It's like getting VIP access to celebrity wardrobes. My referral code gets you bonus entries! [LINK] 🔥"
                                </div>
                                <div className="mt-2 text-xs text-gray-600">
                                  • Exclusive positioning • VIP language • Referral benefit highlight
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg border border-amber-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="h-4 w-4 text-amber-600" />
                            <span className="text-amber-800 font-medium">AI Personalization Engine</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Analyzes contact's social media for fashion interests</div>
                            <div>• Adjusts tone based on relationship closeness (1-5 scale)</div>
                            <div>• Incorporates trending celebrities and fashion events</div>
                            <div>• Optimizes send timing based on contact's activity patterns</div>
                            <div>• A/B tests message variations for maximum engagement</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Contact Analytics & Targeting */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Users className="h-5 w-5 text-blue-600" />
                        Smart Contact Targeting
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🎯 AI-powered contact analysis with conversion probability scoring and optimal timing
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📱 Contact Insights</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Total Contacts</span>
                                <span className="font-bold text-blue-600">247</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Fashion Interested</span>
                                <span className="font-bold text-green-600">89</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">High Conversion</span>
                                <span className="font-bold text-purple-600">34</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Previous Responders</span>
                                <span className="font-bold text-orange-600">156</span>
                              </div>
                              <Progress value={72} className="h-2" />
                              <div className="text-xs text-gray-500">Overall Response Rate: 72%</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">⏰ Optimal Timing</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Weekday Evening</span>
                                <span className="font-bold text-blue-600">7-9 PM</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">Weekend Afternoon</span>
                                <span className="font-bold text-green-600">2-4 PM</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Response Window</span>
                                <span className="font-bold text-purple-600">3-6 hours</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 High-Priority Contacts</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <User className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Sarah M.</span>
                                  <div className="text-xs text-gray-600">Fashion blogger • Always responds</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">98% likely</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <User className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Jessica L.</span>
                                  <div className="text-xs text-gray-600">Designer • Luxury interests</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">94% likely</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <User className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Emma R.</span>
                                  <div className="text-xs text-gray-600">Influencer • Celebrity follower</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">91% likely</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-blue-600" />
                            <span className="text-blue-800 font-medium">AI Targeting Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Best conversion rate: Close friends who follow fashion influencers (87%)</div>
                            <div>• Optimal message length: 45-60 characters with 2-3 emojis</div>
                            <div>• Response timing: 68% respond within first hour</div>
                            <div>• Celebrity mentions increase engagement by 34%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Message Actions & Analytics */}
                <div className="space-y-6">
                  {/* Quick Send Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Send className="h-5 w-5 text-cyan-600" />
                        Quick Send
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg border border-cyan-200">
                        <div className="text-sm font-bold text-cyan-600 mb-2">Your Referral Message</div>
                        <div className="text-xs font-mono text-black mb-3 p-2 bg-white rounded border">
                          "Hey! Check out PERSONA - win celebrity outfits! 🌟 [LINK]"
                        </div>
                        <Button 
                          className="w-full bg-cyan-600 text-white hover:bg-cyan-700 font-bold"
                          onClick={() => {
                            toast({
                              title: "💬 Message Ready!",
                              description: "Optimized text message prepared for high-priority contacts",
                              className: "bg-cyan-50 border-cyan-200"
                            });
                          }}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Send to Top 10 Contacts
                        </Button>
                      </div>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Edit className="h-4 w-4 mr-2" />
                        Customize Message
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Users className="h-4 w-4 mr-2" />
                        Select Contacts
                      </Button>
                      
                      <Button variant="outline" className="w-full border-black text-black">
                        <Clock className="h-4 w-4 mr-2" />
                        Schedule Send
                      </Button>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚡ Smart Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">AI personalization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Optimal timing</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Response tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        Message Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-cyan-600">156</div>
                          <div className="text-xs text-gray-600">Messages Sent</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">72%</div>
                          <div className="text-xs text-gray-600">Response Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">89</div>
                          <div className="text-xs text-gray-600">Clicks Generated</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">34</div>
                          <div className="text-xs text-gray-600">Sign-ups</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 Recent Performance</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• This week: 23 messages sent</div>
                          <div>• Response rate: 78% (above avg)</div>
                          <div>• Best day: Wednesday 7 PM</div>
                          <div>• Conversion: 18 new sign-ups</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">Growth Trends</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Your text sharing performance is 23% above platform average. Keep using AI optimization!
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Message History */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <History className="h-5 w-5 text-gray-600" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                          <div>
                            <div className="text-sm font-medium text-black">Sarah M.</div>
                            <div className="text-xs text-gray-600">Responded • Signed up</div>
                          </div>
                          <div className="text-xs text-green-600">2h ago</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                          <div>
                            <div className="text-sm font-medium text-black">Mike R.</div>
                            <div className="text-xs text-gray-600">Viewed link • Pending</div>
                          </div>
                          <div className="text-xs text-blue-600">4h ago</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                          <div>
                            <div className="text-sm font-medium text-black">Lisa K.</div>
                            <div className="text-xs text-gray-600">Message sent • Delivered</div>
                          </div>
                          <div className="text-xs text-yellow-600">6h ago</div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-gray-600 text-white hover:bg-gray-700">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        View All Messages
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Social Share Details Modal */}
      {showSocialShareDetails && (
        <Dialog open={showSocialShareDetails} onOpenChange={setShowSocialShareDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Instagram className="h-6 w-6 text-pink-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Social Media Intelligence Hub</span>
                <Badge className="bg-pink-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                📱 Advanced social media sharing system with AI-powered content creation, viral optimization, and cross-platform analytics
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6 border border-pink-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-pink-800">📱 Social Share Process: Step {socialShareCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🚀 Social Process",
                        description: "AI-powered social media optimization system with viral content creation activated",
                        className: "bg-pink-50 border-pink-200"
                      });
                      setSocialShareCurrentStep(socialShareCurrentStep === 4 ? 1 : socialShareCurrentStep + 1);
                    }}
                    className="bg-pink-600 text-white hover:bg-pink-700"
                  >
                    {socialShareCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🎨 Content Creation", desc: "AI generates viral content", color: socialShareCurrentStep >= 1 ? "text-pink-700 bg-pink-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📊 Platform Optimization", desc: "Multi-platform customization", color: socialShareCurrentStep >= 2 ? "text-pink-700 bg-pink-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⏰ Viral Timing", desc: "Peak engagement scheduling", color: socialShareCurrentStep >= 3 ? "text-pink-700 bg-pink-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📈 Performance Tracking", desc: "Real-time engagement analytics", color: socialShareCurrentStep >= 4 ? "text-pink-700 bg-pink-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-pink-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Content Creation & Platform Analytics */}
                <div className="lg:col-span-2 space-y-6">
                  {/* AI Content Generator Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Wand2 className="h-5 w-5 text-pink-600" />
                        AI Content Creator
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🤖 Intelligent content generation with viral optimization and platform-specific customization
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">✨ AI-Generated Content Variations</h4>
                            
                            <div className="space-y-3">
                              <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border border-pink-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <Instagram className="h-4 w-4 text-pink-600" />
                                    <span className="font-bold text-pink-800">Instagram Story</span>
                                  </div>
                                  <Badge className="bg-pink-100 text-pink-700">97% viral score</Badge>
                                </div>
                                <div className="bg-white p-3 rounded border text-sm text-gray-700 italic">
                                  "Just entered to win ACTUAL celebrity outfits on PERSONA! 🌟✨ Imagine wearing the same Versace dress as Zendaya or Rihanna's street style looks! 💎 Who else is obsessed with celebrity fashion? #PERSONA #CelebrityStyle #FashionRaffle"
                                </div>
                                <div className="mt-2 text-xs text-gray-600 flex items-center gap-4">
                                  <span>• 23 trending hashtags</span>
                                  <span>• Celebrity mentions</span>
                                  <span>• Story-optimized length</span>
                                </div>
                              </div>
                              
                              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <Twitter className="h-4 w-4 text-blue-600" />
                                    <span className="font-bold text-blue-800">Twitter/X Post</span>
                                  </div>
                                  <Badge className="bg-blue-100 text-blue-700">94% viral score</Badge>
                                </div>
                                <div className="bg-white p-3 rounded border text-sm text-gray-700 italic">
                                  "Y'all... I just discovered you can WIN actual celebrity outfits on @PERSONA 🤯 Like the EXACT pieces worn by your fave stars! This is a fashion lover's dream come true 💫 #CelebrityFashion #PERSONA #FashionRaffle"
                                </div>
                                <div className="mt-2 text-xs text-gray-600 flex items-center gap-4">
                                  <span>• 280 character optimized</span>
                                  <span>• Trending hashtags</span>
                                  <span>• Engagement bait</span>
                                </div>
                              </div>
                              
                              <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <PlayCircle className="h-4 w-4 text-purple-600" />
                                    <span className="font-bold text-purple-800">TikTok Caption</span>
                                  </div>
                                  <Badge className="bg-purple-100 text-purple-700">96% viral score</Badge>
                                </div>
                                <div className="bg-white p-3 rounded border text-sm text-gray-700 italic">
                                  "POV: You just found out you can win the SAME outfits your celebrity crush wore ✨ PERSONA is literally giving away celebrity pieces and I'm OBSESSED 🔥 Comment your dream celeb outfit! #PERSONA #CelebrityOutfits #FashionTok #MainCharacterEnergy"
                                </div>
                                <div className="mt-2 text-xs text-gray-600 flex items-center gap-4">
                                  <span>• TikTok trending format</span>
                                  <span>• Call-to-action</span>
                                  <span>• Gen-Z optimized</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg border border-yellow-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-yellow-600" />
                            <span className="text-yellow-800 font-medium">AI Content Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Analyzes trending topics and celebrity news for real-time relevance</div>
                            <div>• Optimizes posting times based on your follower activity patterns</div>
                            <div>• Generates platform-specific hashtag strategies for maximum reach</div>
                            <div>• Incorporates fashion weeks, award shows, and viral moments</div>
                            <div>• A/B tests content variations to maximize engagement rates</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Platform Performance & Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-blue-600" />
                        Cross-Platform Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive social media performance tracking with engagement optimization insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📱 Platform Performance</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 flex items-center gap-2">
                                  <Instagram className="h-4 w-4 text-pink-500" />
                                  Instagram
                                </span>
                                <span className="font-bold text-pink-600">8.9K reach</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 flex items-center gap-2">
                                  <Twitter className="h-4 w-4 text-blue-500" />
                                  Twitter/X
                                </span>
                                <span className="font-bold text-blue-600">5.2K reach</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 flex items-center gap-2">
                                  <PlayCircle className="h-4 w-4 text-purple-500" />
                                  TikTok
                                </span>
                                <span className="font-bold text-purple-600">12.7K reach</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 flex items-center gap-2">
                                  <Facebook className="h-4 w-4 text-blue-700" />
                                  Facebook
                                </span>
                                <span className="font-bold text-blue-700">3.1K reach</span>
                              </div>
                              <Progress value={76} className="h-2" />
                              <div className="text-xs text-gray-500">Overall Engagement: 76/100</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔥 Viral Optimization</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-pink-800">Best posting time</span>
                                <span className="font-bold text-pink-600">6-8 PM</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Trending hashtags</span>
                                <span className="font-bold text-purple-600">23 active</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Celebrity mentions</span>
                                <span className="font-bold text-blue-600">+47% boost</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                                <span className="text-sm text-yellow-800">Viral probability</span>
                                <span className="font-bold text-yellow-600">87%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📈 Recent Performance</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <TrendingUp className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Instagram Story</span>
                                  <div className="text-xs text-gray-600">Posted 2 hours ago</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">8.9K views</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Heart className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">TikTok Video</span>
                                  <div className="text-xs text-gray-600">Posted yesterday</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">12.7K views</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <MessageSquare className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Twitter Thread</span>
                                  <div className="text-xs text-gray-600">Posted 3 days ago</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">5.2K engagements</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Social Media Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your fashion content performs 34% better on weekends</div>
                            <div>• Celebrity outfit posts generate 67% more engagement than general fashion</div>
                            <div>• Stories featuring luxury brands get 2.3x more saves</div>
                            <div>• Cross-posting increases overall reach by 156%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Quick Actions & Platform Tools */}
                <div className="space-y-6">
                  {/* Quick Share Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Rocket className="h-5 w-5 text-pink-600" />
                        Quick Share
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                        <div className="text-sm font-bold text-pink-600 mb-2">🚀 Viral Content Ready</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          AI-generated content optimized for maximum engagement across all platforms
                        </div>
                        <Button 
                          className="w-full bg-pink-600 text-white hover:bg-pink-700 font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "🔥 Content Shared!",
                              description: "Posted to Instagram, TikTok, Twitter, and Facebook with viral optimization",
                              className: "bg-pink-50 border-pink-200"
                            });
                          }}
                        >
                          <Share className="h-4 w-4 mr-2" />
                          Share to All Platforms
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-pink-500 text-pink-600 hover:bg-pink-50">
                          <Instagram className="h-4 w-4 mr-2" />
                          Post to Instagram
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Twitter className="h-4 w-4 mr-2" />
                          Post to Twitter
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <PlayCircle className="h-4 w-4 mr-2" />
                          Post to TikTok
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-700 text-blue-700 hover:bg-blue-50">
                          <Facebook className="h-4 w-4 mr-2" />
                          Post to Facebook
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🎯 Smart Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">AI optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Cross-platform posting</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Engagement tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Content Scheduler */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        Content Scheduler
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-pink-600">6:00 PM</div>
                          <div className="text-xs text-gray-600">Optimal Posting Time</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">87%</div>
                          <div className="text-xs text-gray-600">Viral Probability</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📅 Scheduled Posts</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Instagram Story: Today 6:00 PM</div>
                          <div>• TikTok Video: Tomorrow 7:30 PM</div>
                          <div>• Twitter Thread: Friday 8:00 PM</div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Clock className="h-4 w-4 mr-2" />
                        Schedule Posts
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Engagement Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Live Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-pink-600">29.8K</div>
                          <div className="text-xs text-gray-600">Total Reach</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">2.1K</div>
                          <div className="text-xs text-gray-600">Engagements</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">347</div>
                          <div className="text-xs text-gray-600">New Followers</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">89</div>
                          <div className="text-xs text-gray-600">Referral Clicks</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🔥 Trending Content</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Celebrity outfit reveals +234% engagement</div>
                          <div>• Behind-the-scenes content +189% saves</div>
                          <div>• Fashion haul videos +156% shares</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">Top Performer</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Your fashion content ranks in the top 5% for engagement in your follower range!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Copy Code Details Modal */}
      {showCopyCodeDetails && (
        <Dialog open={showCopyCodeDetails} onOpenChange={setShowCopyCodeDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Copy className="h-6 w-6 text-teal-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Referral Code Intelligence Hub</span>
                <Badge className="bg-teal-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🔗 Advanced referral code management with smart copying, code analytics, and comprehensive sharing optimization
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-6 border border-teal-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-teal-800">🔗 Copy Process: Step {copyCodeCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "📋 Copy Process",
                        description: "Smart referral code copying system with optimization tracking activated",
                        className: "bg-teal-50 border-teal-200"
                      });
                      setCopyCodeCurrentStep(copyCodeCurrentStep === 4 ? 1 : copyCodeCurrentStep + 1);
                    }}
                    className="bg-teal-600 text-white hover:bg-teal-700"
                  >
                    {copyCodeCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🎯 Code Analysis", desc: "AI analyzes referral performance", color: copyCodeCurrentStep >= 1 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📋 Smart Copy", desc: "Optimized clipboard integration", color: copyCodeCurrentStep >= 2 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🚀 Usage Tracking", desc: "Real-time monitoring activation", color: copyCodeCurrentStep >= 3 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 Performance Insights", desc: "Analytics data compilation", color: copyCodeCurrentStep >= 4 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-teal-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Code Analytics & Performance */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Referral Code Analytics Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Code className="h-5 w-5 text-teal-600" />
                        Referral Code Performance Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive analysis of your referral code usage, conversion rates, and optimization insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-lg border border-teal-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-teal-600 mb-2">Your Referral Code</div>
                            <div className="text-2xl font-mono font-bold text-black mb-3 p-3 bg-white rounded border border-teal-300">
                              PERSONA-USER-2024
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-teal-600">Active</div>
                                <div className="text-xs text-gray-600">Status</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-green-600">94.2%</div>
                                <div className="text-xs text-gray-600">Success Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">347</div>
                                <div className="text-xs text-gray-600">Total Uses</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-teal-600">156</div>
                            <div className="text-xs text-gray-600">Times Copied</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600">89</div>
                            <div className="text-xs text-gray-600">Times Shared</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">67</div>
                            <div className="text-xs text-gray-600">Successful Refs</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">72%</div>
                            <div className="text-xs text-gray-600">Conversion Rate</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📈 Usage Breakdown</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border border-teal-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                                  <Copy className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Direct Copying</span>
                                  <div className="text-xs text-gray-600">Manual clipboard copy actions</div>
                                </div>
                              </div>
                              <Badge className="bg-teal-100 text-teal-700 font-bold">156 times</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Share className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Smart Sharing</span>
                                  <div className="text-xs text-gray-600">Auto-inserted in messages/posts</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">89 times</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <UserCheck className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Successful Referrals</span>
                                  <div className="text-xs text-gray-600">Code led to new sign-ups</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">67 referrals</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg border border-amber-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="h-4 w-4 text-amber-600" />
                            <span className="text-amber-800 font-medium">Smart Code Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your code performs 23% better than average PERSONA referral codes</div>
                            <div>• Best sharing platform: Instagram Stories (89% conversion rate)</div>
                            <div>• Optimal sharing time: 7-9 PM weekdays when followers are most active</div>
                            <div>• Code freshness: 87 days active (consider updating for seasonal relevance)</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Copy History & Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <History className="h-5 w-5 text-orange-600" />
                        Copy Activity & Optimization
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📋 Detailed copying history with AI-powered sharing optimization and performance tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Daily Copy Activity</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Today</span>
                                <span className="font-bold text-teal-600">8 copies</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Yesterday</span>
                                <span className="font-bold text-blue-600">12 copies</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">This Week</span>
                                <span className="font-bold text-purple-600">47 copies</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">This Month</span>
                                <span className="font-bold text-green-600">156 copies</span>
                              </div>
                              <Progress value={68} className="h-2" />
                              <div className="text-xs text-gray-500">68% of monthly target reached</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🎯 Sharing Effectiveness</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                                <span className="text-sm text-pink-800">Instagram Stories</span>
                                <span className="font-bold text-pink-600">89%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Text Messages</span>
                                <span className="font-bold text-blue-600">76%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">TikTok Captions</span>
                                <span className="font-bold text-purple-600">83%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">WhatsApp Groups</span>
                                <span className="font-bold text-green-600">91%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">⏰ Recent Copy Activity</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <CheckCircle className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Instagram Story Copy</span>
                                  <div className="text-xs text-gray-600">Successful share → 3 new sign-ups</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">2 hours ago</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <MessageCircle className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Text Message Copy</span>
                                  <div className="text-xs text-gray-600">Shared with 5 contacts</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">5 hours ago</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Copy className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Manual Copy</span>
                                  <div className="text-xs text-gray-600">Clipboard access</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">1 day ago</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Copy Optimization AI</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your copying pattern shows peak activity between 6-8 PM (optimal sharing window)</div>
                            <div>• Weekend copies have 34% higher conversion rates</div>
                            <div>• Adding personal messages increases referral success by 67%</div>
                            <div>• Consider updating code with seasonal elements for Fashion Week boost</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Copy Actions & Tools */}
                <div className="space-y-6">
                  {/* Smart Copy Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Clipboard className="h-5 w-5 text-teal-600" />
                        Smart Copy Tools
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg border border-teal-200">
                        <div className="text-sm font-bold text-teal-600 mb-2">✨ Enhanced Copy Mode</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          AI-optimized copying with context awareness and tracking
                        </div>
                        <Button 
                          className="w-full bg-teal-600 text-white hover:bg-teal-700 font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "📋 Code Copied!",
                              description: "PERSONA-USER-2024 copied with smart tracking enabled",
                              className: "bg-teal-50 border-teal-200"
                            });
                          }}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Code (Smart Mode)
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-teal-500 text-teal-600 hover:bg-teal-50">
                          <Link className="h-4 w-4 mr-2" />
                          Copy as Link
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Copy with Message
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Sparkles className="h-4 w-4 mr-2" />
                          Copy with AI Caption
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Zap className="h-4 w-4 mr-2" />
                          Quick Share Tools
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🔧 Copy Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Smart tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-context detection</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Performance analytics</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Code Management */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-gray-600" />
                        Code Management
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-teal-600">87 days</div>
                          <div className="text-xs text-gray-600">Code Age</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">Active</div>
                          <div className="text-xs text-gray-600">Status</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚙️ Code Options</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Generate new seasonal code</div>
                          <div>• Create custom branded version</div>
                          <div>• Enable advanced tracking</div>
                          <div>• Set expiration date</div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-gray-600 text-white hover:bg-gray-700">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh Code
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Performance Metrics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                        Copy Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-teal-600">94.2%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">347</div>
                          <div className="text-xs text-gray-600">Total Uses</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">$1,247</div>
                          <div className="text-xs text-gray-600">Value Generated</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">#8</div>
                          <div className="text-xs text-gray-600">Rank (Top 5%)</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🏆 Achievement Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Super Referrer: 50+ successful refs ✓</div>
                          <div>• Code Master: 100+ copies ✓</div>
                          <div>• Viral Sharer: 1K+ reach ✓</div>
                          <div>• Elite Referrer: 100+ refs (67/100)</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 rounded border border-orange-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="h-4 w-4 text-orange-600" />
                          <span className="text-orange-800 font-medium text-sm">Top Performer</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Your code is performing in the top 5% of all PERSONA referral codes!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Notification Details Modal */}
      {showNotificationDetails && (
        <Dialog open={showNotificationDetails} onOpenChange={setShowNotificationDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Bell className="h-6 w-6 text-blue-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Notification Intelligence Center</span>
                <Badge className="bg-blue-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🔔 Advanced notification management system with AI-powered alert optimization and comprehensive delivery analytics
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-blue-800">🔔 Notification Process: Step {notificationCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🔔 Notification System",
                        description: "Smart notification management with AI-powered delivery optimization activated",
                        className: "bg-blue-50 border-blue-200"
                      });
                      setNotificationCurrentStep(notificationCurrentStep === 4 ? 1 : notificationCurrentStep + 1);
                    }}
                    className="bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {notificationCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Smart Analysis", desc: "AI analyzes notification patterns", color: notificationCurrentStep >= 1 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "⚙️ Preference Setup", desc: "Customized delivery settings", color: notificationCurrentStep >= 2 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎯 Optimization", desc: "Timing and relevance tuning", color: notificationCurrentStep >= 3 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📱 Live Delivery", desc: "Real-time notification dispatch", color: notificationCurrentStep >= 4 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-blue-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Notification Analytics & Settings */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Notification Analytics Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-blue-600" />
                        Notification Performance Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive analysis of notification delivery, engagement rates, and optimization insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-blue-600 mb-2">Current Status</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-blue-300">
                              {notifications ? 'NOTIFICATIONS ENABLED' : 'NOTIFICATIONS DISABLED'}
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">97.8%</div>
                                <div className="text-xs text-gray-600">Delivery Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">89.4%</div>
                                <div className="text-xs text-gray-600">Open Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">76.2%</div>
                                <div className="text-xs text-gray-600">Click Through</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-blue-600">1,247</div>
                            <div className="text-xs text-gray-600">Total Sent</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">1,118</div>
                            <div className="text-xs text-gray-600">Delivered</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">999</div>
                            <div className="text-xs text-gray-600">Opened</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">761</div>
                            <div className="text-xs text-gray-600">Clicked</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📱 Notification Types Performance</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Trophy className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Raffle Alerts</span>
                                  <div className="text-xs text-gray-600">New raffle notifications</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">94.2% open rate</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Prize Drop Alerts</span>
                                  <div className="text-xs text-gray-600">Price reduction notifications</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">91.7% open rate</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Gift className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Winner Announcements</span>
                                  <div className="text-xs text-gray-600">Raffle result notifications</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">98.9% open rate</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                                  <Star className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Celebrity Updates</span>
                                  <div className="text-xs text-gray-600">New celebrity outfit notifications</div>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700 font-bold">87.3% open rate</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">AI Notification Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your engagement peaks between 7-9 PM on weekdays (optimal delivery window)</div>
                            <div>• Fashion-related notifications receive 34% higher interaction rates</div>
                            <div>• Weekend notifications have 23% lower open rates but 45% higher click-through</div>
                            <div>• Personalized celebrity updates increase engagement by 67%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Notification Settings & Preferences */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-gray-600" />
                        Advanced Notification Settings
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        ⚙️ Detailed notification preferences with AI-powered timing optimization and content customization
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📱 Notification Categories</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Trophy className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">New Raffles</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-green-600">Enabled</span>
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                </div>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Price Drops</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-blue-600">Enabled</span>
                                  <CheckCircle className="h-4 w-4 text-blue-600" />
                                </div>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Gift className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Winner Alerts</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-purple-600">Enabled</span>
                                  <CheckCircle className="h-4 w-4 text-purple-600" />
                                </div>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Star className="h-4 w-4 text-yellow-600" />
                                  <span className="text-sm text-black">Celebrity Updates</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-yellow-600">Enabled</span>
                                  <CheckCircle className="h-4 w-4 text-yellow-600" />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">⏰ Delivery Preferences</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-black">Optimal timing</span>
                                <span className="font-bold text-blue-600">7-9 PM</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-black">Frequency cap</span>
                                <span className="font-bold text-green-600">5 per day</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-black">Priority filter</span>
                                <span className="font-bold text-purple-600">High value</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                                <span className="text-sm text-black">Weekend delivery</span>
                                <span className="font-bold text-orange-600">Enabled</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📊 Recent Notification Activity</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Trophy className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">New Zendaya Raffle</span>
                                  <div className="text-xs text-gray-600">Delivered successfully → Opened</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">2 hours ago</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Price Drop Alert</span>
                                  <div className="text-xs text-gray-600">Gucci bag raffle entry reduced</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">5 hours ago</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Gift className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Winner Announcement</span>
                                  <div className="text-xs text-gray-600">Rihanna dress raffle results</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">1 day ago</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-orange-600" />
                            <span className="text-orange-800 font-medium">Smart Delivery Optimization</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• AI learns your interaction patterns to optimize delivery timing</div>
                            <div>• Smart frequency capping prevents notification fatigue</div>
                            <div>• Content relevance scoring ensures you see high-value opportunities first</div>
                            <div>• Cross-device synchronization keeps notifications consistent</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Quick Actions & Controls */}
                <div className="space-y-6">
                  {/* Notification Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Smartphone className="h-5 w-5 text-blue-600" />
                        Notification Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <div className="text-sm font-bold text-blue-600 mb-2">🔔 Smart Notifications</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          AI-powered notification system with optimal timing and relevance filtering
                        </div>
                        <Button 
                          className={`w-full ${notifications ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold mb-2`}
                          onClick={() => {
                            setNotifications(!notifications);
                            toast({
                              title: notifications ? "🔕 Notifications Disabled" : "🔔 Notifications Enabled",
                              description: notifications ? "You will no longer receive push notifications" : "Smart notifications activated with AI optimization",
                              className: notifications ? "bg-red-50 border-red-200" : "bg-blue-50 border-blue-200"
                            });
                          }}
                        >
                          <Bell className="h-4 w-4 mr-2" />
                          {notifications ? 'Turn Off Notifications' : 'Turn On Notifications'}
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Customize Settings
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Clock className="h-4 w-4 mr-2" />
                          Set Quiet Hours
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Filter className="h-4 w-4 mr-2" />
                          Priority Filters
                        </Button>
                        
                        <Button variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                          <Smartphone className="h-4 w-4 mr-2" />
                          Device Settings
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🔧 Smart Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">AI timing optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Relevance filtering</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Cross-device sync</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Delivery Channels */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Send className="h-5 w-5 text-green-600" />
                        Delivery Channels
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-blue-600">Push</div>
                          <div className="text-xs text-gray-600">Mobile & Desktop</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">Email</div>
                          <div className="text-xs text-gray-600">Weekly Digest</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📡 Channel Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Push notifications: Active</div>
                          <div>• Email summaries: Weekly</div>
                          <div>• SMS alerts: Premium only</div>
                          <div>• In-app notifications: Enabled</div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                        <Mail className="h-4 w-4 mr-2" />
                        Configure Channels
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Analytics Summary */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-purple-600" />
                        Performance Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-blue-600">97.8%</div>
                          <div className="text-xs text-gray-600">Delivery Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">89.4%</div>
                          <div className="text-xs text-gray-600">Open Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">76.2%</div>
                          <div className="text-xs text-gray-600">Click Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">Top 3%</div>
                          <div className="text-xs text-gray-600">User Ranking</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🏆 Recent Achievements</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• 30-day engagement streak ✓</div>
                          <div>• Perfect delivery score ✓</div>
                          <div>• Zero spam reports ✓</div>
                          <div>• High-value subscriber ✓</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-3 rounded border border-purple-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="h-4 w-4 text-purple-600" />
                          <span className="text-purple-800 font-medium text-sm">Elite User</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Your notification engagement is in the top 3% of all PERSONA users!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Auto Refresh Details Modal */}
      {showAutoRefreshDetails && (
        <Dialog open={showAutoRefreshDetails} onOpenChange={setShowAutoRefreshDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <RefreshCw className="h-6 w-6 text-emerald-500 animate-spin" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Auto Refresh Intelligence Hub</span>
                <Badge className="bg-emerald-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ACTIVE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🔄 Advanced auto-refresh system with AI-powered timing optimization and comprehensive performance analytics
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-6 border border-emerald-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-emerald-800">🔄 Refresh Process: Step {autoRefreshCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🔄 Auto Refresh System",
                        description: "Smart auto-refresh with AI-powered timing optimization activated",
                        className: "bg-emerald-50 border-emerald-200"
                      });
                      setAutoRefreshCurrentStep(autoRefreshCurrentStep === 4 ? 1 : autoRefreshCurrentStep + 1);
                    }}
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    {autoRefreshCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Data Analysis", desc: "AI analyzes refresh patterns", color: autoRefreshCurrentStep >= 1 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "⚡ Speed Optimization", desc: "Dynamic interval adjustment", color: autoRefreshCurrentStep >= 2 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎯 Smart Filtering", desc: "Content relevance detection", color: autoRefreshCurrentStep >= 3 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🚀 Live Updates", desc: "Real-time content delivery", color: autoRefreshCurrentStep >= 4 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-emerald-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Refresh Analytics & Performance */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Auto Refresh Analytics Card */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-emerald-600" />
                        Auto Refresh Performance Analytics
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive analysis of refresh cycles, data updates, and system performance optimization
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-lg border border-emerald-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-emerald-600 mb-2">Current Status</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-emerald-300">
                              {autoRefresh ? 'AUTO REFRESH ENABLED' : 'AUTO REFRESH DISABLED'}
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">30s</div>
                                <div className="text-xs text-gray-600">Refresh Interval</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">99.7%</div>
                                <div className="text-xs text-gray-600">Success Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">127ms</div>
                                <div className="text-xs text-gray-600">Avg Response</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-emerald-600">2,847</div>
                            <div className="text-xs text-gray-600">Total Refreshes</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600">2,839</div>
                            <div className="text-xs text-gray-600">Successful</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">1,247</div>
                            <div className="text-xs text-gray-600">Data Updates</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">96.3%</div>
                            <div className="text-xs text-gray-600">Efficiency</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🔄 Refresh Performance Breakdown</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Raffle Updates</span>
                                  <div className="text-xs text-gray-600">New raffles and entry counts</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">847 updates</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Clock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Time Updates</span>
                                  <div className="text-xs text-gray-600">Countdown timers and deadlines</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">2,847 updates</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Users className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Entry Tracking</span>
                                  <div className="text-xs text-gray-600">Live participation counts</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">1,923 updates</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                                  <TrendingUp className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Trending Data</span>
                                  <div className="text-xs text-gray-600">Hot raffles and popularity</div>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700 font-bold">567 updates</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-cyan-600" />
                            <span className="text-cyan-800 font-medium">AI Refresh Optimization</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart interval adjustment based on content velocity (15-60 second range)</div>
                            <div>• Predictive refreshing during peak raffle activity (6-9 PM optimal window)</div>
                            <div>• Battery-aware refresh rate on mobile devices (50% power reduction)</div>
                            <div>• Network quality adaptation for seamless updates on slow connections</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Refresh Timing & Optimization */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Timer className="h-5 w-5 text-orange-600" />
                        Timing & Performance Optimization
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        ⏰ Detailed refresh timing analysis with AI-powered optimization and bandwidth efficiency
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">⏱️ Refresh Intervals</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Current Interval</span>
                                <span className="font-bold text-emerald-600">30 seconds</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Peak Activity</span>
                                <span className="font-bold text-blue-600">15 seconds</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Low Activity</span>
                                <span className="font-bold text-purple-600">60 seconds</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Battery Saver</span>
                                <span className="font-bold text-green-600">120 seconds</span>
                              </div>
                              <Progress value={75} className="h-2" />
                              <div className="text-xs text-gray-500">Optimal performance: 75/100</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Performance Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">Success Rate</span>
                                <span className="font-bold text-green-600">99.7%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Avg Response</span>
                                <span className="font-bold text-blue-600">127ms</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Data Efficiency</span>
                                <span className="font-bold text-purple-600">96.3%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                                <span className="text-sm text-orange-800">Cache Hit Rate</span>
                                <span className="font-bold text-orange-600">89.4%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">⏰ Recent Refresh Activity</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <CheckCircle className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Data Refresh Success</span>
                                  <div className="text-xs text-gray-600">Updated 47 raffles, 12 new entries</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">30s ago</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Clock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Timer Updates</span>
                                  <div className="text-xs text-gray-600">Countdown refreshed for all active raffles</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">1m ago</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <TrendingUp className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Trending Calculation</span>
                                  <div className="text-xs text-gray-600">Updated popularity rankings</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">1.5m ago</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="h-4 w-4 text-orange-600" />
                            <span className="text-orange-800 font-medium">Smart Refresh Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• AI detects high-activity periods and adjusts refresh frequency automatically</div>
                            <div>• Predictive caching reduces bandwidth usage by 43% during peak times</div>
                            <div>• Smart error recovery with exponential backoff for failed refreshes</div>
                            <div>• Cross-tab synchronization prevents duplicate refresh requests</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Refresh Controls & Settings */}
                <div className="space-y-6">
                  {/* Auto Refresh Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-emerald-600" />
                        Refresh Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
                        <div className="text-sm font-bold text-emerald-600 mb-2">🔄 Smart Auto Refresh</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          AI-powered refresh system with intelligent timing and bandwidth optimization
                        </div>
                        <Button 
                          className={`w-full ${autoRefresh ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white font-bold mb-2`}
                          onClick={() => {
                            setAutoRefresh(!autoRefresh);
                            toast({
                              title: autoRefresh ? "🔄 Auto Refresh Disabled" : "🔄 Auto Refresh Enabled",
                              description: autoRefresh ? "Manual refresh required for updates" : "Smart refresh activated with AI optimization",
                              className: autoRefresh ? "bg-red-50 border-red-200" : "bg-emerald-50 border-emerald-200"
                            });
                          }}
                        >
                          <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? '' : 'animate-spin'}`} />
                          {autoRefresh ? 'Disable Auto Refresh' : 'Enable Auto Refresh'}
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-emerald-500 text-emerald-600 hover:bg-emerald-50">
                          <Timer className="h-4 w-4 mr-2" />
                          Set Custom Interval
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Zap className="h-4 w-4 mr-2" />
                          Performance Mode
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Battery className="h-4 w-4 mr-2" />
                          Battery Saver
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Wifi className="h-4 w-4 mr-2" />
                          Network Settings
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚙️ Smart Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Adaptive timing</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Cache optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Error recovery</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Refresh Statistics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-blue-600" />
                        Live Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-emerald-600">30s</div>
                          <div className="text-xs text-gray-600">Current Interval</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">2,847</div>
                          <div className="text-xs text-gray-600">Total Refreshes</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">99.7%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">127ms</div>
                          <div className="text-xs text-gray-600">Avg Speed</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🔄 Activity Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Last refresh: 30 seconds ago ✓</div>
                          <div>• Next refresh: in 30 seconds</div>
                          <div>• Data updates: 47 items refreshed</div>
                          <div>• Cache efficiency: 89.4% hit rate</div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Manual Refresh Now
                      </Button>
                    </CardContent>
                  </Card>

                  {/* System Health */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Shield className="h-5 w-5 text-green-600" />
                        System Health
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-green-600">Optimal</div>
                          <div className="text-xs text-gray-600">Performance</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">Stable</div>
                          <div className="text-xs text-gray-600">Connection</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Low</div>
                          <div className="text-xs text-gray-600">CPU Usage</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">Good</div>
                          <div className="text-xs text-gray-600">Battery</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚡ System Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Network latency: 47ms (excellent)</div>
                          <div>• Memory usage: 23MB (efficient)</div>
                          <div>• Error rate: 0.3% (minimal)</div>
                          <div>• Uptime: 99.97% (reliable)</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">System Optimal</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Your auto-refresh system is running at peak performance with optimal settings!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}