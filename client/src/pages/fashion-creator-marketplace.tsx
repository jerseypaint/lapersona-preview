import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/header";
import { 
  Star, 
  TrendingUp, 
  Users, 
  DollarSign,
  Camera,
  Heart,
  MessageSquare,
  Sparkles,
  Briefcase,
  Trophy,
  Target,
  Zap,
  Globe,
  Video,
  ShoppingBag,
  BarChart,
  Award,
  Crown,
  Rocket,
  Eye,
  CheckCircle,
  Shield,
  Filter,
  Search,
  Calendar,
  Link,
  Instagram,
  Youtube,
  ArrowRight,
  Verified,
  ChartBar,
  Clock,
  UserCheck,
  Megaphone,
  Package,
  CreditCard,
  Send,
  Gift,
  AlertCircle,
  Hash,
  Percent,
  Store,
  Play,
  Download,
  Upload,
  Share2,
  Bell,
  Settings,
  MapPin,
  TrendingDown,
  Activity,
  PieChart,
  LineChart,
  BarChart3,
  Coins,
  Wallet,
  FileText,
  Image,
  Layers,
  Grid,
  List,
  Bookmark,
  Archive,
  RefreshCw,
  ExternalLink,
  Plus,
  Minus,
  Edit,
  Trash2,
  Copy,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Filter as FilterIcon,
  SortAsc,
  SortDesc,
  Flame,
  Lightning,
  Diamond,
  Gem,
  Cpu,
  Palette,
  Scissors,
  Shirt,
  ShoppingCart,
  CameraIcon,
  Mic,
  Mouse,
  Keyboard,
  Monitor,
  Smartphone,
  Tablet,
  Headphones,
  Speaker,
  Music,
  Film,
  Clapperboard,
  Tv,
  Radio,
  Signal,
  Wifi,
  Bluetooth,
  Usb,
  Battery,
  Plug,
  Power,
  Sun,
  Moon,
  CloudRain,
  CloudSnow,
  Wind,
  Thermometer,
  Umbrella,
  Glasses,
  Watch,
  Necklace,
  Ring,
  Briefcase as BriefcaseIcon,
  Handbag,
  ShoppingBag as ShoppingBagIcon,
  Backpack,
  Suitcase,
  PiggyBank,
  CreditCard as CreditCardIcon,
  Banknote,
  Receipt,
  Calculator,
  Scale,
  Ruler,
  Scissors as ScissorsIcon,
  Paintbrush,
  Brush,
  Pen,
  PenTool,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlight,
  Quote,
  Code,
  Terminal,
  Command,
  Option,
  Shift,
  Control,
  Alt,
  Space,
  Enter,
  Tab,
  Escape,
  Delete,
  Backspace,
  Home,
  End,
  PageUp,
  PageDown,
  ArrowLeft,
  Filter as FilterIcon
} from "lucide-react";
import { SiTiktok, SiPinterest, SiLinkedin, SiX, SiInstagram, SiYoutube, SiTwitter, SiFacebook, SiDiscord, SiTwitch, SiSnapchat, SiReddit } from "react-icons/si";

interface Campaign {
  id: string;
  brandName: string;
  brandLogo: string;
  title: string;
  description: string;
  budget: string;
  duration: string;
  platforms: string[];
  contentTypes: string[];
  requirements: {
    followers: string;
    engagement: string;
    niche: string[];
    location?: string;
  };
  deliverables: string[];
  paymentType: 'fixed' | 'performance' | 'hybrid';
  commissionRate?: string;
  status: 'open' | 'in-progress' | 'completed';
  applicants: number;
  spotsAvailable: number;
  deadline: string;
  tags: string[];
  verified: boolean;
  exclusivity?: boolean;
  bonuses?: string[];
}

interface CreatorProfile {
  id: string;
  name: string;
  avatar: string;
  followers: {
    instagram?: number;
    tiktok?: number;
    youtube?: number;
    pinterest?: number;
  };
  engagement: number;
  niche: string[];
  location: string;
  rating: number;
  completedCampaigns: number;
  earnings: string;
  verified: boolean;
  topBrands: string[];
}

export default function FashionCreatorMarketplace() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [selectedTab, setSelectedTab] = useState("discover");
  const [filterPlatform, setFilterPlatform] = useState("all");
  const [budgetRange, setBudgetRange] = useState([0, 50000]);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [favoriteCreators, setFavoriteCreators] = useState<string[]>([]);
  const [savedCampaigns, setSavedCampaigns] = useState<string[]>([]);
  
  // Enhanced analytics data
  const analyticsData = {
    totalEarnings: 125600,
    monthlyGrowth: 18.5,
    activeCampaigns: 12,
    completionRate: 96,
    averageRating: 4.8,
    totalReach: 3200000,
    engagementRate: 8.7,
    conversionRate: 4.2,
    topPlatforms: {
      instagram: 45,
      tiktok: 35,
      youtube: 15,
      pinterest: 5
    },
    monthlyStats: [
      { month: "Oct", earnings: 18500, campaigns: 8 },
      { month: "Nov", earnings: 22800, campaigns: 10 },
      { month: "Dec", earnings: 31200, campaigns: 14 },
      { month: "Jan", earnings: 28900, campaigns: 12 }
    ],
    recentPayments: [
      { brand: "Balenciaga", amount: 12500, date: "Feb 1, 2025", status: "completed" },
      { brand: "Reformation", amount: 8200, date: "Jan 28, 2025", status: "completed" },
      { brand: "Off-White", amount: 15800, date: "Jan 25, 2025", status: "pending" }
    ]
  };

  // Mock data for campaigns
  const campaigns: Campaign[] = [
    {
      id: "1",
      brandName: "Balenciaga",
      brandLogo: "B",
      title: "Spring 2024 Campaign - Street Style Creators",
      description: "Looking for authentic street style creators to showcase our new Triple S collection. Creative freedom encouraged.",
      budget: "$10,000 - $25,000",
      duration: "3 months",
      platforms: ["Instagram", "TikTok", "YouTube"],
      contentTypes: ["Reels", "Stories", "Posts", "Videos"],
      requirements: {
        followers: "50K+",
        engagement: "5%+",
        niche: ["Streetwear", "Luxury Fashion", "Sneakers"],
        location: "US, UK, France"
      },
      deliverables: ["10 Instagram Posts", "5 Reels", "20 Stories", "2 YouTube Videos"],
      paymentType: "hybrid",
      commissionRate: "15%",
      status: "open",
      applicants: 127,
      spotsAvailable: 5,
      deadline: "Feb 15, 2025",
      tags: ["Luxury", "Streetwear", "High-Fashion"],
      verified: true,
      exclusivity: true,
      bonuses: ["Fashion Week Tickets", "Product Gifting", "Store Credit"]
    },
    {
      id: "2",
      brandName: "Reformation",
      brandLogo: "R",
      title: "Sustainable Fashion Ambassador Program",
      description: "Join our ambassador program promoting sustainable fashion. Long-term partnership opportunities available.",
      budget: "$5,000 - $15,000",
      duration: "6 months",
      platforms: ["Instagram", "TikTok", "Pinterest"],
      contentTypes: ["Posts", "Stories", "Pins"],
      requirements: {
        followers: "25K+",
        engagement: "4%+",
        niche: ["Sustainable Fashion", "Eco-Friendly", "Minimalist"]
      },
      deliverables: ["15 Posts", "30 Stories", "10 Pinterest Pins"],
      paymentType: "performance",
      commissionRate: "20%",
      status: "open",
      applicants: 89,
      spotsAvailable: 10,
      deadline: "Feb 20, 2025",
      tags: ["Sustainable", "Eco-Friendly", "Ethical"],
      verified: true,
      bonuses: ["Monthly Product Box", "Exclusive Previews"]
    },
    {
      id: "3",
      brandName: "Off-White",
      brandLogo: "OW",
      title: "TikTok Shop Holiday Collection",
      description: "Create viral TikTok content for our exclusive TikTok Shop collection. High commission rates!",
      budget: "$3,000 - $8,000",
      duration: "1 month",
      platforms: ["TikTok"],
      contentTypes: ["TikTok Videos", "Live Streams"],
      requirements: {
        followers: "100K+",
        engagement: "7%+",
        niche: ["Streetwear", "Fashion", "Gen-Z Style"]
      },
      deliverables: ["15 TikTok Videos", "2 Live Streams"],
      paymentType: "performance",
      commissionRate: "30%",
      status: "open",
      applicants: 256,
      spotsAvailable: 3,
      deadline: "Feb 10, 2025",
      tags: ["TikTok Shop", "Viral", "High-Commission"],
      verified: true
    }
  ];

  // Mock creator profiles
  const topCreators: CreatorProfile[] = [
    {
      id: "1",
      name: "Emma Chen",
      avatar: "EC",
      followers: {
        instagram: 250000,
        tiktok: 500000,
        youtube: 100000
      },
      engagement: 8.5,
      niche: ["Luxury Fashion", "Street Style", "Minimalist"],
      location: "New York, US",
      rating: 4.9,
      completedCampaigns: 47,
      earnings: "$185,000",
      verified: true,
      topBrands: ["Celine", "Bottega Veneta", "The Row"]
    },
    {
      id: "2",
      name: "Marcus Williams",
      avatar: "MW",
      followers: {
        instagram: 180000,
        tiktok: 320000,
        pinterest: 50000
      },
      engagement: 6.2,
      niche: ["Menswear", "Streetwear", "Sneakers"],
      location: "Los Angeles, US",
      rating: 4.8,
      completedCampaigns: 35,
      earnings: "$142,000",
      verified: true,
      topBrands: ["Off-White", "Fear of God", "Stone Island"]
    }
  ];

  const handleApplyCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    toast({
      title: "Application Started",
      description: `Starting application for ${campaign.brandName} campaign`
    });
  };

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted!",
      description: "Your application has been sent to the brand. You'll hear back within 48 hours."
    });
    setSelectedCampaign(null);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      {/* Enhanced Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-900/50 via-black to-pink-900/50 border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <Crown className="h-16 w-16 text-purple-400" />
                <Sparkles className="h-6 w-6 absolute -top-1 -right-1 text-pink-400 animate-pulse" />
              </div>
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-3">
                  LAPERSONA Creator Hub
                </h1>
                <p className="text-xl text-gray-300 mb-2">
                  Premium Fashion Creator Marketplace & Campaign Management
                </p>
                <p className="text-gray-400">
                  Connect with luxury brands, earn premium rates, and grow your fashion influence
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-xl">
                <div className="text-4xl font-bold text-white">${analyticsData.totalEarnings.toLocaleString()}</div>
                <div className="text-purple-200">Your Total Earnings</div>
                <div className="flex items-center justify-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+{analyticsData.monthlyGrowth}% this month</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Active Campaigns</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.activeCampaigns}</p>
                  </div>
                  <Briefcase className="h-8 w-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total Reach</p>
                    <p className="text-2xl font-bold text-white">{(analyticsData.totalReach / 1000000).toFixed(1)}M</p>
                  </div>
                  <Eye className="h-8 w-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Success Rate</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.completionRate}%</p>
                  </div>
                  <Trophy className="h-8 w-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Avg Rating</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.averageRating}</p>
                  </div>
                  <Star className="h-8 w-8 text-pink-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 border-yellow-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Engagement</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.engagementRate}%</p>
                  </div>
                  <Heart className="h-8 w-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-red-900/50 to-red-800/50 border-red-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Conversion</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.conversionRate}%</p>
                  </div>
                  <Target className="h-8 w-8 text-red-400" />
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Quick Action Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Create Campaign Brief
            </Button>
            <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10">
              <Upload className="h-4 w-4 mr-2" />
              Upload Portfolio
            </Button>
            <Button variant="outline" className="border-pink-500 text-pink-400 hover:bg-pink-500/10">
              <BarChart3 className="h-4 w-4 mr-2" />
              View Analytics
            </Button>
            <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10">
              <Users className="h-4 w-4 mr-2" />
              Creator Network
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid grid-cols-8 w-full bg-gray-900/50 border border-gray-800">
            <TabsTrigger value="discover" className="data-[state=active]:bg-purple-600">
              <Search className="h-4 w-4 mr-2" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="my-campaigns" className="data-[state=active]:bg-purple-600">
              <Briefcase className="h-4 w-4 mr-2" />
              My Campaigns
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="payments" className="data-[state=active]:bg-purple-600">
              <Wallet className="h-4 w-4 mr-2" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="community" className="data-[state=active]:bg-purple-600">
              <Users className="h-4 w-4 mr-2" />
              Community
            </TabsTrigger>
            <TabsTrigger value="creator-tools" className="data-[state=active]:bg-purple-600">
              <Palette className="h-4 w-4 mr-2" />
              Creator Tools
            </TabsTrigger>
            <TabsTrigger value="brand-network" className="data-[state=active]:bg-purple-600">
              <Crown className="h-4 w-4 mr-2" />
              Brand Network
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="data-[state=active]:bg-purple-600">
              <Store className="h-4 w-4 mr-2" />
              Marketplace
            </TabsTrigger>
          </TabsList>

          {/* Enhanced Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Advanced Search and Filters */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Search className="h-5 w-5 mr-2 text-purple-400" />
                  Discover Premium Campaigns
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Find exclusive brand partnerships and high-paying opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search luxury brands, campaigns, or keywords..."
                      className="pl-10 bg-black border-gray-700 text-white"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
                    onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                  >
                    {viewMode === "grid" ? <List className="h-4 w-4 mr-2" /> : <Grid className="h-4 w-4 mr-2" />}
                    {viewMode === "grid" ? "List View" : "Grid View"}
                  </Button>
                  <Button variant="outline" className="border-pink-500 text-pink-400 hover:bg-pink-500/10">
                    <FilterIcon className="h-4 w-4 mr-2" />
                    Advanced Filters
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                  <Select value={filterPlatform} onValueChange={setFilterPlatform}>
                    <SelectTrigger className="bg-black border-gray-700 text-white">
                      <SelectValue placeholder="Platform" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-gray-700">
                      <SelectItem value="all">All Platforms</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="pinterest">Pinterest</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="bg-black border-gray-700 text-white">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-gray-700">
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="luxury">Luxury Fashion</SelectItem>
                      <SelectItem value="streetwear">Streetwear</SelectItem>
                      <SelectItem value="beauty">Beauty & Lifestyle</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="bg-black border-gray-700 text-white">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-gray-700">
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="exclusive">Exclusive</SelectItem>
                      <SelectItem value="featured">Featured</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="bg-black border-gray-700 text-white">
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-gray-700">
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="budget-high">Highest Budget</SelectItem>
                      <SelectItem value="budget-low">Lowest Budget</SelectItem>
                      <SelectItem value="deadline">Deadline Soon</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="col-span-2">
                    <Label className="text-gray-400 text-sm mb-2 block">Budget Range: ${budgetRange[0]} - ${budgetRange[1]}+</Label>
                    <Slider 
                      value={budgetRange}
                      onValueChange={setBudgetRange}
                      max={50000}
                      step={1000}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Quick Filter Badges */}
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 cursor-pointer hover:bg-purple-500/30">
                    <Lightning className="h-3 w-3 mr-1" />
                    High Commission
                  </Badge>
                  <Badge className="bg-pink-500/20 text-pink-400 border-pink-500/30 cursor-pointer hover:bg-pink-500/30">
                    <Crown className="h-3 w-3 mr-1" />
                    Luxury Brands
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 cursor-pointer hover:bg-blue-500/30">
                    <Zap className="h-3 w-3 mr-1" />
                    Quick Approval
                  </Badge>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 cursor-pointer hover:bg-green-500/30">
                    <Gift className="h-3 w-3 mr-1" />
                    Bonus Perks
                  </Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 cursor-pointer hover:bg-yellow-500/30">
                    <Flame className="h-3 w-3 mr-1" />
                    Trending
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Campaign Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-r from-purple-900/30 to-purple-800/30 border-purple-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Active Campaigns</p>
                      <p className="text-2xl font-bold text-white">847</p>
                      <p className="text-xs text-green-400">+23 today</p>
                    </div>
                    <Briefcase className="h-8 w-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-blue-900/30 to-blue-800/30 border-blue-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Avg Budget</p>
                      <p className="text-2xl font-bold text-white">$12.5K</p>
                      <p className="text-xs text-green-400">+8% this week</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-pink-900/30 to-pink-800/30 border-pink-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Success Rate</p>
                      <p className="text-2xl font-bold text-white">94%</p>
                      <p className="text-xs text-green-400">Industry leading</p>
                    </div>
                    <Trophy className="h-8 w-8 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-green-900/30 to-green-800/30 border-green-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Exclusive Access</p>
                      <p className="text-2xl font-bold text-white">126</p>
                      <p className="text-xs text-purple-400">VIP campaigns</p>
                    </div>
                    <Crown className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Platform</label>
                    <select 
                      className="w-full p-2 border rounded-md"
                      value={filterPlatform}
                      onChange={(e) => setFilterPlatform(e.target.value)}
                    >
                      <option value="all">All Platforms</option>
                      <option value="instagram">Instagram</option>
                      <option value="tiktok">TikTok</option>
                      <option value="youtube">YouTube</option>
                      <option value="pinterest">Pinterest</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Campaign Type</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Types</option>
                      <option>Product Launch</option>
                      <option>Brand Ambassador</option>
                      <option>Seasonal Campaign</option>
                      <option>TikTok Shop</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Payment Model</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Models</option>
                      <option>Fixed Payment</option>
                      <option>Performance Based</option>
                      <option>Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Budget Range</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">${budgetRange[0]}</span>
                      <Slider 
                        value={budgetRange}
                        onValueChange={setBudgetRange}
                        max={50000}
                        step={1000}
                        className="flex-1"
                      />
                      <span className="text-sm">${budgetRange[1]}+</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Featured Campaigns */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white">Premium Campaign Collection</h2>
                  <p className="text-gray-400 mt-1">Handpicked exclusive opportunities from luxury brands</p>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
                    onClick={() => setSavedCampaigns([])}
                  >
                    <Bookmark className="h-4 w-4 mr-2" />
                    Saved ({savedCampaigns.length})
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  >
                    <ArrowRight className="h-4 w-4 mr-2" />
                    View All Campaigns
                  </Button>
                </div>
              </div>

              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                {campaigns.map((campaign) => (
                  <Card 
                    key={campaign.id} 
                    className={`group bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 ${
                      viewMode === "list" ? "flex" : ""
                    }`}
                  >
                    <CardHeader className={viewMode === "list" ? "flex-shrink-0" : ""}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-lg">
                              {campaign.brandLogo}
                            </div>
                            {campaign.verified && (
                              <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                                <Check className="h-3 w-3 text-white" />
                              </div>
                            )}
                          </div>
                          <div>
                            <CardTitle className="flex items-center gap-2 text-white">
                              {campaign.brandName}
                              {campaign.exclusivity && (
                                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                                  <Crown className="h-3 w-3 mr-1" />
                                  VIP
                                </Badge>
                              )}
                            </CardTitle>
                            <CardDescription className="text-gray-400 mt-1">
                              {campaign.title}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="text-gray-400 hover:text-purple-400"
                            onClick={() => {
                              const newSaved = savedCampaigns.includes(campaign.id) 
                                ? savedCampaigns.filter(id => id !== campaign.id)
                                : [...savedCampaigns, campaign.id];
                              setSavedCampaigns(newSaved);
                            }}
                          >
                            <Bookmark className={`h-4 w-4 ${savedCampaigns.includes(campaign.id) ? 'fill-purple-400 text-purple-400' : ''}`} />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-gray-400 hover:text-blue-400">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className={`space-y-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {campaign.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {campaign.platforms.map((platform) => (
                          <Badge key={platform} className="bg-gray-800 text-gray-300 border-gray-700">
                            {platform === "Instagram" && <SiInstagram className="h-3 w-3 mr-1 text-pink-400" />}
                            {platform === "TikTok" && <SiTiktok className="h-3 w-3 mr-1 text-white" />}
                            {platform === "YouTube" && <SiYoutube className="h-3 w-3 mr-1 text-red-400" />}
                            {platform === "Pinterest" && <SiPinterest className="h-3 w-3 mr-1 text-red-500" />}
                            {platform}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-800/50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Budget Range</p>
                          <p className="font-bold text-white text-lg">{campaign.budget}</p>
                        </div>
                        <div className="bg-gray-800/50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Commission</p>
                          <p className="font-bold text-green-400 text-lg">{campaign.commissionRate || "Fixed Rate"}</p>
                        </div>
                        <div className="bg-gray-800/50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Duration</p>
                          <p className="font-bold text-blue-400 text-lg">{campaign.duration}</p>
                        </div>
                        <div className="bg-gray-800/50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Deadline</p>
                          <p className="font-bold text-yellow-400 text-lg">{campaign.deadline}</p>
                        </div>
                      </div>

                      {campaign.bonuses && (
                        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-4 rounded-lg border border-purple-500/30">
                          <p className="text-sm font-medium text-purple-300 mb-3 flex items-center">
                            <Gift className="h-4 w-4 mr-2" />
                            Exclusive Perks & Bonuses
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {campaign.bonuses.map((bonus) => (
                              <Badge key={bonus} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                                {bonus}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            <span>{campaign.applicants} Applied</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            <span>{campaign.spotsAvailable} Spots Left</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>3 days left</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-800"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Preview
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyCampaign(campaign)}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Apply Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Top Performing Creators */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-600" />
                  Top Performing Creators
                </CardTitle>
                <CardDescription>
                  Learn from the best in the fashion creator community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topCreators.map((creator) => (
                    <div key={creator.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                          {creator.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{creator.name}</p>
                            {creator.verified && (
                              <Verified className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>{creator.location}</span>
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-yellow-500" />
                              {creator.rating}
                            </span>
                            <span>{creator.completedCampaigns} campaigns</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{creator.earnings}</p>
                        <p className="text-sm text-gray-500">Total Earnings</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced My Campaigns Tab */}
          <TabsContent value="my-campaigns" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Campaign Dashboard</h2>
                <p className="text-gray-400">Manage your active partnerships and track performance</p>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Campaign Brief
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Active Campaigns</CardTitle>
                  <Briefcase className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">{analyticsData.activeCampaigns}</div>
                  <p className="text-xs text-purple-300">2 ending this week</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                    <span className="text-xs text-green-400">+25% vs last month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Pending Applications</CardTitle>
                  <Clock className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">7</div>
                  <p className="text-xs text-blue-300">Awaiting brand response</p>
                  <div className="flex items-center mt-2">
                    <Activity className="h-3 w-3 text-yellow-400 mr-1" />
                    <span className="text-xs text-yellow-400">3 urgent responses</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Content Due</CardTitle>
                  <AlertCircle className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">5</div>
                  <p className="text-xs text-green-300">Upload by Feb 12</p>
                  <div className="flex items-center mt-2">
                    <Calendar className="h-3 w-3 text-orange-400 mr-1" />
                    <span className="text-xs text-orange-400">2 overdue</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Monthly Earnings</CardTitle>
                  <DollarSign className="h-4 w-4 text-pink-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">${(analyticsData.totalEarnings / 4).toLocaleString()}</div>
                  <p className="text-xs text-pink-300">This month</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                    <span className="text-xs text-green-400">+{analyticsData.monthlyGrowth}% growth</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Campaign Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                          C
                        </div>
                        <div>
                          <p className="font-semibold">Celine - Summer Campaign</p>
                          <p className="text-sm text-gray-500">Due: Feb 15, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">On Track</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>7/10 deliverables</span>
                      </div>
                      <Progress value={70} className="h-2" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center font-bold text-sm">
                          GV
                        </div>
                        <div>
                          <p className="font-semibold">Givenchy - TikTok Shop</p>
                          <p className="text-sm text-gray-500">Due: Feb 20, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>3/15 videos</span>
                      </div>
                      <Progress value={20} className="h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Performance Analytics</h2>
                <p className="text-gray-400">Deep insights into your creator performance and earnings</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Advanced Analytics
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Total Reach</CardTitle>
                  <Eye className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">{(analyticsData.totalReach / 1000000).toFixed(1)}M</div>
                  <p className="text-xs text-green-400">+12% from last month</p>
                  <div className="mt-2">
                    <Progress value={75} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.7%</div>
                  <p className="text-xs text-green-600">+0.5% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Click-Through Rate</CardTitle>
                  <Link className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.2%</div>
                  <p className="text-xs text-green-600">+1.1% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2.8%</div>
                  <p className="text-xs text-green-600">+0.3% from last month</p>
                </CardContent>
              </Card>
            </div>

            {/* Performance by Platform */}
            <Card>
              <CardHeader>
                <CardTitle>Performance by Platform</CardTitle>
                <CardDescription>Your content performance across different platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Instagram className="h-5 w-5" />
                      <span className="font-medium">Instagram</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">850K reach</span>
                      <Progress value={85} className="w-32 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <SiTiktok className="h-5 w-5" />
                      <span className="font-medium">TikTok</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">1.2M reach</span>
                      <Progress value={95} className="w-32 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Youtube className="h-5 w-5" />
                      <span className="font-medium">YouTube</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">450K reach</span>
                      <Progress value={45} className="w-32 h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$12,450</div>
                  <Button size="sm" className="mt-2 w-full">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Withdraw
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$3,200</div>
                  <p className="text-xs text-muted-foreground">Processing in 2-3 days</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$87,650</div>
                  <p className="text-xs text-muted-foreground">Since Jan 2024</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Balenciaga Campaign</p>
                        <p className="text-sm text-gray-500">Fixed payment + commission</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">+$5,200</p>
                      <p className="text-xs text-gray-500">Feb 5, 2025</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <Store className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">TikTok Shop Commission</p>
                        <p className="text-sm text-gray-500">30% commission on sales</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">+$1,850</p>
                      <p className="text-xs text-gray-500">Feb 3, 2025</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Creator Community Hub</CardTitle>
                <CardDescription>Connect, learn, and grow with other fashion creators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Community Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <MessageSquare className="h-12 w-12 mx-auto mb-3 text-purple-600" />
                      <h3 className="font-semibold mb-2">Creator Forums</h3>
                      <p className="text-sm text-gray-600">Share tips, ask questions, and network</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Video className="h-12 w-12 mx-auto mb-3 text-pink-600" />
                      <h3 className="font-semibold mb-2">Live Workshops</h3>
                      <p className="text-sm text-gray-600">Weekly sessions with top creators</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Award className="h-12 w-12 mx-auto mb-3 text-yellow-600" />
                      <h3 className="font-semibold mb-2">Creator Awards</h3>
                      <p className="text-sm text-gray-600">Monthly recognition and prizes</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Trending Topics */}
                <div>
                  <h3 className="font-semibold mb-3">Trending in Community</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      TikTokShopTips
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      LuxuryBrandCollab
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      ContentStrategy2025
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      FashionWeekAccess
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Creator Tools Tab */}
          <TabsContent value="creator-tools" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Creator Tools & Resources</h2>
                <p className="text-gray-400">Professional tools to elevate your content and streamline workflows</p>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Request Custom Tool
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Palette className="h-5 w-5 mr-2 text-purple-400" />
                    Content Creation Suite
                  </CardTitle>
                  <CardDescription className="text-gray-400">AI-powered creative tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Image className="h-4 w-4 mr-2 text-purple-400" />
                    AI Photo Editor Pro
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Video className="h-4 w-4 mr-2 text-pink-400" />
                    Video Template Library
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Type className="h-4 w-4 mr-2 text-blue-400" />
                    Smart Caption Generator
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Hash className="h-4 w-4 mr-2 text-green-400" />
                    Trending Hashtag Research
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Scissors className="h-4 w-4 mr-2 text-yellow-400" />
                    Advanced Video Editor
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
                    Analytics & Performance
                  </CardTitle>
                  <CardDescription className="text-gray-400">Data-driven insights</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <TrendingUp className="h-4 w-4 mr-2 text-blue-400" />
                    Real-time Performance
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Users className="h-4 w-4 mr-2 text-purple-400" />
                    Audience Deep Dive
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Target className="h-4 w-4 mr-2 text-pink-400" />
                    Competitor Intelligence
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Calendar className="h-4 w-4 mr-2 text-green-400" />
                    Smart Content Planner
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <PieChart className="h-4 w-4 mr-2 text-yellow-400" />
                    ROI Calculator
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Briefcase className="h-5 w-5 mr-2 text-green-400" />
                    Business Management
                  </CardTitle>
                  <CardDescription className="text-gray-400">Professional workflow tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <FileText className="h-4 w-4 mr-2 text-green-400" />
                    Contract Generator
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Calculator className="h-4 w-4 mr-2 text-blue-400" />
                    Rate Calculator Pro
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Receipt className="h-4 w-4 mr-2 text-purple-400" />
                    Invoice Automation
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Shield className="h-4 w-4 mr-2 text-pink-400" />
                    Brand Safety Scanner
                  </Button>
                  <Button className="w-full justify-start bg-gray-800 hover:bg-gray-700 text-white">
                    <Archive className="h-4 w-4 mr-2 text-yellow-400" />
                    Media Kit Builder
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Tool Usage Statistics */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Your Tool Usage This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">1,247</div>
                    <div className="text-sm text-gray-400">Photos edited</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">89</div>
                    <div className="text-sm text-gray-400">Videos created</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">342</div>
                    <div className="text-sm text-gray-400">Captions generated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-400">156</div>
                    <div className="text-sm text-gray-400">Analytics reports</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Brand Network Tab */}
          <TabsContent value="brand-network" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Luxury Brand Network</h2>
                <p className="text-gray-400">Explore exclusive partnerships with premium fashion houses</p>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                <Crown className="h-4 w-4 mr-2" />
                Request VIP Access
              </Button>
            </div>

            {/* Premium Brand Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[
                { name: "Hermès", tier: "Ultra Luxury", campaigns: 15, commission: "25%" },
                { name: "Chanel", tier: "Haute Couture", campaigns: 23, commission: "22%" },
                { name: "Louis Vuitton", tier: "Luxury", campaigns: 31, commission: "20%" },
                { name: "Gucci", tier: "Contemporary", campaigns: 42, commission: "18%" },
                { name: "Prada", tier: "Luxury", campaigns: 18, commission: "24%" },
                { name: "Balenciaga", tier: "Designer", campaigns: 27, commission: "21%" },
                { name: "Saint Laurent", tier: "Luxury", campaigns: 19, commission: "23%" },
                { name: "Bottega Veneta", tier: "Ultra Luxury", campaigns: 12, commission: "26%" }
              ].map((brand, index) => (
                <Card key={brand.name} className="bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300 group">
                  <CardContent className="p-6 text-center">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto">
                        {brand.name.charAt(0)}
                      </div>
                      {index < 3 && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Crown className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <h3 className="text-white font-bold mb-1">{brand.name}</h3>
                    <Badge className="bg-purple-500/20 text-purple-400 mb-3">{brand.tier}</Badge>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-400">
                        <span>Active Campaigns:</span>
                        <span className="text-white">{brand.campaigns}</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Avg Commission:</span>
                        <span className="text-green-400">{brand.commission}</span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-4 bg-gray-800 hover:bg-gray-700 text-white">
                      <Eye className="h-4 w-4 mr-2" />
                      View Campaigns
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Partnership Tiers */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="h-5 w-5 mr-2 text-yellow-400" />
                  Partnership Tiers & Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-6 rounded-lg border border-gray-600">
                    <h3 className="text-white font-bold mb-3 flex items-center">
                      <Badge className="bg-gray-600 text-gray-300 mr-2">SILVER</Badge>
                      Emerging Creator
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li>• Access to 50+ premium brands</li>
                      <li>• 15-18% commission rates</li>
                      <li>• Basic campaign matching</li>
                      <li>• Monthly payment cycles</li>
                    </ul>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 p-6 rounded-lg border border-yellow-500/30">
                    <h3 className="text-white font-bold mb-3 flex items-center">
                      <Badge className="bg-yellow-600 text-white mr-2">GOLD</Badge>
                      Established Creator
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li>• Access to 100+ luxury brands</li>
                      <li>• 20-23% commission rates</li>
                      <li>• Priority campaign access</li>
                      <li>• Weekly payment options</li>
                      <li>• Dedicated account manager</li>
                    </ul>
                  </div>
                  <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 p-6 rounded-lg border border-purple-500/30">
                    <h3 className="text-white font-bold mb-3 flex items-center">
                      <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mr-2">PLATINUM</Badge>
                      Elite Creator
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li>• Exclusive ultra-luxury access</li>
                      <li>• 25-30% commission rates</li>
                      <li>• Custom campaign creation</li>
                      <li>• Instant payments available</li>
                      <li>• VIP brand relationships</li>
                      <li>• Fashion Week invitations</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Marketplace Tab */}
          <TabsContent value="marketplace" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Creator Marketplace</h2>
                <p className="text-gray-400">Buy, sell, and trade creator services and digital assets</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10">
                  <Wallet className="h-4 w-4 mr-2" />
                  My Earnings: $2,847
                </Button>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                  <Store className="h-4 w-4 mr-2" />
                  List Your Services
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Creator Services */}
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <ShoppingBag className="h-5 w-5 mr-2 text-purple-400" />
                    Creator Services
                  </CardTitle>
                  <CardDescription className="text-gray-400">Professional content creation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { service: "Instagram Post Package", price: "$500-800", creator: "Emma Chen", rating: "4.9", sold: "156 sold" },
                    { service: "TikTok Video Series", price: "$1,200", creator: "Marcus Williams", rating: "4.8", sold: "89 sold" },
                    { service: "Brand Strategy Consultation", price: "$300/hr", creator: "Sofia Rodriguez", rating: "5.0", sold: "234 sold" },
                    { service: "Fashion Photography", price: "$1,500", creator: "Alex Kim", rating: "4.9", sold: "67 sold" }
                  ].map((item, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-white font-medium text-sm">{item.service}</h4>
                        <Badge className="bg-green-500/20 text-green-400">{item.price}</Badge>
                      </div>
                      <p className="text-gray-400 text-xs mb-2">by {item.creator}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-yellow-400 text-xs">{item.rating}</span>
                          </div>
                          <span className="text-gray-500 text-xs">{item.sold}</span>
                        </div>
                        <Button size="sm" variant="outline" className="border-purple-500 text-purple-400 text-xs">
                          Order
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Digital Assets */}
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Download className="h-5 w-5 mr-2 text-blue-400" />
                    Digital Assets
                  </CardTitle>
                  <CardDescription className="text-gray-400">Templates, presets & guides</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { asset: "Luxury Brand Preset Pack", price: "$99", downloads: "2.3K", type: "Presets" },
                    { asset: "Fashion Photography Course", price: "$299", downloads: "856", type: "Course" },
                    { asset: "Instagram Growth Guide", price: "$49", downloads: "4.1K", type: "Guide" },
                    { asset: "TikTok Template Bundle", price: "$79", downloads: "1.8K", type: "Templates" }
                  ].map((item, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-white font-medium text-sm">{item.asset}</h4>
                        <Badge className="bg-blue-500/20 text-blue-400">{item.price}</Badge>
                      </div>
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="outline" className="border-blue-500 text-blue-400 text-xs">{item.type}</Badge>
                        <span className="text-gray-400 text-xs">{item.downloads} downloads</span>
                      </div>
                      <Button size="sm" className="w-full bg-gray-800 hover:bg-gray-700 text-white text-xs">
                        <Download className="h-3 w-3 mr-1" />
                        Purchase & Download
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Collaboration Hub */}
              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="h-5 w-5 mr-2 text-green-400" />
                    Collaboration Hub
                  </CardTitle>
                  <CardDescription className="text-gray-400">Team up with other creators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { collab: "Fashion Week Coverage Team", members: "5/8", budget: "$15K", deadline: "3 days" },
                    { collab: "Sustainable Fashion Campaign", members: "3/6", budget: "$8K", deadline: "1 week" },
                    { collab: "Luxury Unboxing Series", members: "2/4", budget: "$12K", deadline: "5 days" },
                    { collab: "NYC Style Documentary", members: "6/10", budget: "$25K", deadline: "2 weeks" }
                  ].map((item, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <h4 className="text-white font-medium text-sm mb-2">{item.collab}</h4>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between text-gray-400">
                          <span>Team: {item.members}</span>
                          <Badge className="bg-green-500/20 text-green-400">{item.budget}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Deadline: {item.deadline}</span>
                          <Button size="sm" className="bg-gray-800 hover:bg-gray-700 text-white text-xs">
                            Join Project
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Marketplace Stats */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Marketplace Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">$847K</div>
                    <div className="text-sm text-gray-400">Total Volume</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">3,247</div>
                    <div className="text-sm text-gray-400">Active Listings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">1,892</div>
                    <div className="text-sm text-gray-400">Creators</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-400">856</div>
                    <div className="text-sm text-gray-400">Collaborations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">4.8</div>
                    <div className="text-sm text-gray-400">Avg Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-400">24h</div>
                    <div className="text-sm text-gray-400">Avg Delivery</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Application Modal */}
        {selectedCampaign && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Apply to {selectedCampaign.brandName}</CardTitle>
                <CardDescription>{selectedCampaign.title}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Why are you perfect for this campaign?</h3>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[100px]"
                    placeholder="Tell the brand why you're the ideal creator for this campaign..."
                  />
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Content Proposal</h3>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[100px]"
                    placeholder="Describe your creative ideas and content strategy..."
                  />
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Portfolio Links</h3>
                  <Input placeholder="Add links to your best work..." />
                </div>

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setSelectedCampaign(null)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSubmitApplication}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}