import { useState, useEffect, createElement } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Search, Camera, Heart, MessageCircle, Share, ShoppingBag, Eye, TrendingUp, 
  BarChart3, Tag, Filter, Radar, Brain, Layers, Mic, Bookmark, Download, 
  Zap, Star, MapPin, Calendar, Users, DollarSign, Palette, Scissors, ExternalLink,
  ArrowRight, Play, Pause, Volume2, Bell, Settings, Sparkles, Globe, 
  Smartphone, Target, Clock, Shuffle, Copy, Lock, Crown, Gift, Cpu, 
  Wand2, Scan, Bot, Atom, Dna, Waves, Rocket, Diamond, Infinity,
  Gauge, Database, Network, Flashlight, Orbit, Fingerprint, Monitor,
  Headphones, Mic2, Video, Cast, Wifi, Bluetooth, PlayCircle, Share2,
  Trophy, Flame, Shield, CheckCircle, Award, Briefcase, BookOpen,
  TrendingDown, PieChart, Activity, Layers3, Code, Hash, Coins,
  Megaphone, Lightbulb, Compass, Mountain, Gamepad2, Webhook, User, FileText,
  Folder, BookmarkCheck, AlertCircle
} from "lucide-react";
import { Link } from "wouter";

interface CelebrityOutfit {
  celebrityId: string;
  celebrityName: string;
  postUrl: string;
  platform: string;
  imageUrl: string;
  timestamp: Date;
  totalValue: number;
  items: Array<{
    type: string;
    brand: string;
    description: string;
    confidence: number;
    purchaseLinks: Array<{
      retailer: string;
      url: string;
      price: string;
      availability: string;
    }>;
  }>;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export default function UltimateFashionPlatform() {
  const [activeMode, setActiveMode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [influencerMode, setInfluencerMode] = useState(false);
  const [shoppableMode, setShoppableMode] = useState(true);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [showEarningsModal, setShowEarningsModal] = useState(false);
  const [selectedOutfit, setSelectedOutfit] = useState<CelebrityOutfit | null>(null);
  const [showInfluencerDashboard, setShowInfluencerDashboard] = useState(false);
  const [selectedInfluencer, setSelectedInfluencer] = useState<string>('all');
  const [influencerFilter, setInfluencerFilter] = useState({
    tier: 'all',
    category: 'all',
    followers: 'all',
    engagement: 'all',
    location: 'all'
  });
  const [showShoppableDashboard, setShowShoppableDashboard] = useState(false);
  const [shoppableFilter, setShoppableFilter] = useState({
    postType: 'all',
    priceRange: 'all',
    engagement: 'all',
    brand: 'all',
    dateRange: 'all'
  });
  const [wishlistMode, setWishlistMode] = useState(false);
  const [wishlistFilter, setWishlistFilter] = useState({
    category: 'all',
    brand: 'all',
    priceRange: 'all',
    priority: 'all',
    availability: 'all'
  });
  const [creatorForm, setCreatorForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    socialHandle: "",
    platform: "",
    followers: "",
    niche: "",
    bio: "",
    website: "",
    preferredBrands: "",
    contentTypes: [] as string[],
    commissionTier: "",
    portfolioLinks: "",
    collaborationInterests: [] as string[],
    monthlyEngagement: "",
    averageViews: "",
    demographics: "",
    brandPartnership: false,
    exclusiveDeals: false,
    emergingCreator: false
  });
  const { toast } = useToast();
  const [globalStats, setGlobalStats] = useState({
    totalScanned: 2847392,
    revenueTracked: 847392847,
    accuracyRate: 99.97,
    globalCoverage: 847
  });
  const [showExportReportDetails, setShowExportReportDetails] = useState(false);
  const [exportReportDetailsStep, setExportReportDetailsStep] = useState(1);
  const [showShoppablePostDetails, setShowShoppablePostDetails] = useState(false);
  const [shoppablePostDetailsStep, setShoppablePostDetailsStep] = useState(1);
  const [selectedShoppablePost, setSelectedShoppablePost] = useState<any>(null);
  const [showWishlistExportDetails, setShowWishlistExportDetails] = useState(false);
  const [wishlistExportDetailsStep, setWishlistExportDetailsStep] = useState(1);
  const [showSharePostDetails, setShowSharePostDetails] = useState(false);
  const [sharePostDetailsStep, setSharePostDetailsStep] = useState(1);
  const [selectedSharePost, setSelectedSharePost] = useState<any>(null);
  const [showWishlistItemDetails, setShowWishlistItemDetails] = useState(false);
  const [wishlistItemDetailsStep, setWishlistItemDetailsStep] = useState(1);
  const [selectedWishlistItem, setSelectedWishlistItem] = useState<any>(null);
  const [showHeartDetails, setShowHeartDetails] = useState(false);
  const [heartDetailsStep, setHeartDetailsStep] = useState(1);
  const [selectedHeartItem, setSelectedHeartItem] = useState<any>(null);

  // Top Influencer Data
  const topInfluencers = [
    {
      id: 'kimkardashian',
      name: 'Kim Kardashian',
      handle: '@kimkardashian',
      followers: '364M',
      engagement: '18.4%',
      tier: 'mega',
      category: 'fashion',
      location: 'Los Angeles',
      monthlyEarnings: '$847K',
      totalSales: '$12.8M',
      avgPrice: '$1,247',
      conversionRate: '12.7%',
      topBrands: ['SKIMS', 'Balenciaga', 'Bottega Veneta'],
      recentPosts: 847,
      growthRate: '+2.4%'
    },
    {
      id: 'kyliejenner',
      name: 'Kylie Jenner',
      handle: '@kyliejenner',
      followers: '399M',
      engagement: '16.2%',
      tier: 'mega',
      category: 'beauty',
      location: 'Los Angeles',
      monthlyEarnings: '$592K',
      totalSales: '$9.4M',
      avgPrice: '$894',
      conversionRate: '14.2%',
      topBrands: ['Kylie Cosmetics', 'Hermès', 'Jacquemus'],
      recentPosts: 623,
      growthRate: '+1.8%'
    },
    {
      id: 'zendaya',
      name: 'Zendaya',
      handle: '@zendaya',
      followers: '184M',
      engagement: '22.1%',
      tier: 'mega',
      category: 'fashion',
      location: 'New York',
      monthlyEarnings: '$789K',
      totalSales: '$8.9M',
      avgPrice: '$2,147',
      conversionRate: '9.8%',
      topBrands: ['Valentino', 'Louis Vuitton', 'Versace'],
      recentPosts: 234,
      growthRate: '+5.2%'
    },
    {
      id: 'emmastone',
      name: 'Emma Stone',
      handle: '@emmastone',
      followers: '89M',
      engagement: '19.7%',
      tier: 'macro',
      category: 'lifestyle',
      location: 'New York',
      monthlyEarnings: '$347K',
      totalSales: '$4.2M',
      avgPrice: '$1,567',
      conversionRate: '11.3%',
      topBrands: ['Louis Vuitton', 'Chanel', 'Gucci'],
      recentPosts: 156,
      growthRate: '+3.1%'
    },
    {
      id: 'arianagrande',
      name: 'Ariana Grande',
      handle: '@arianagrande',
      followers: '378M',
      engagement: '15.8%',
      tier: 'mega',
      category: 'beauty',
      location: 'Los Angeles',
      monthlyEarnings: '$456K',
      totalSales: '$6.7M',
      avgPrice: '$743',
      conversionRate: '13.5%',
      topBrands: ['r.e.m. beauty', 'Givenchy', 'Thom Browne'],
      recentPosts: 389,
      growthRate: '+1.2%'
    },
    {
      id: 'selenagomez',
      name: 'Selena Gomez',
      handle: '@selenagomez',
      followers: '426M',
      engagement: '17.3%',
      tier: 'mega',
      category: 'beauty',
      location: 'Los Angeles',
      monthlyEarnings: '$623K',
      totalSales: '$7.8M',
      avgPrice: '$567',
      conversionRate: '15.1%',
      topBrands: ['Rare Beauty', 'Coach', 'Puma'],
      recentPosts: 445,
      growthRate: '+2.7%'
    }
  ];

  // Shoppable Posts Data
  const shoppablePosts = [
    {
      id: 'post_1',
      influencer: 'Kim Kardashian',
      handle: '@kimkardashian',
      postType: 'instagram',
      datePosted: '2024-01-12',
      imageUrl: 'https://picsum.photos/400/600?random=1',
      caption: 'Obsessed with this new @balenciaga look! 🖤 Shop my exact outfit below',
      likes: 2847392,
      comments: 84739,
      shares: 12847,
      products: [
        { name: 'Balenciaga Hourglass Bag', price: 2890, clicks: 8473, conversions: 234 },
        { name: 'Balenciaga Triple S Sneakers', price: 895, clicks: 6284, conversions: 189 },
        { name: 'Balenciaga Logo Hoodie', price: 650, clicks: 4738, conversions: 156 }
      ],
      totalRevenue: 284750,
      clickThroughRate: '18.4%',
      conversionRate: '12.7%',
      engagementRate: '22.1%'
    },
    {
      id: 'post_2',
      influencer: 'Kylie Jenner',
      handle: '@kyliejenner',
      postType: 'tiktok',
      datePosted: '2024-01-11',
      imageUrl: 'https://picsum.photos/400/600?random=2',
      caption: 'GRWM with my favorite @hermesofficial pieces ✨',
      likes: 3928475,
      comments: 129384,
      shares: 28473,
      products: [
        { name: 'Hermès Birkin 25 Swift', price: 12500, clicks: 4738, conversions: 89 },
        { name: 'Hermès Oran Sandals', price: 760, clicks: 8374, conversions: 312 },
        { name: 'Hermès Twilly Silk Scarf', price: 395, clicks: 5629, conversions: 234 }
      ],
      totalRevenue: 456890,
      clickThroughRate: '16.2%',
      conversionRate: '14.2%',
      engagementRate: '19.8%'
    },
    {
      id: 'post_3',
      influencer: 'Zendaya',
      handle: '@zendaya',
      postType: 'instagram',
      datePosted: '2024-01-10',
      imageUrl: 'https://picsum.photos/400/600?random=3',
      caption: 'Red carpet ready in @valentino ❤️ Feeling absolutely stunning!',
      likes: 1847392,
      comments: 73829,
      shares: 18473,
      products: [
        { name: 'Valentino Rockstud Pumps', price: 1095, clicks: 6284, conversions: 178 },
        { name: 'Valentino Roman Stud Bag', price: 2890, clicks: 3847, conversions: 94 },
        { name: 'Valentino Silk Gown', price: 4500, clicks: 2847, conversions: 56 }
      ],
      totalRevenue: 389470,
      clickThroughRate: '22.1%',
      conversionRate: '9.8%',
      engagementRate: '24.7%'
    },
    {
      id: 'post_4',
      influencer: 'Emma Stone',
      handle: '@emmastone',
      postType: 'instagram',
      datePosted: '2024-01-09',
      imageUrl: 'https://picsum.photos/400/600?random=4',
      caption: 'Casual Sunday vibes with @louisvuitton 💫 Links in bio!',
      likes: 947392,
      comments: 34829,
      shares: 8473,
      products: [
        { name: 'Louis Vuitton Neverfull MM', price: 1690, clicks: 4738, conversions: 123 },
        { name: 'Louis Vuitton Archlight Sneakers', price: 1290, clicks: 3847, conversions: 89 },
        { name: 'Louis Vuitton Multi Pochette', price: 2240, clicks: 2947, conversions: 67 }
      ],
      totalRevenue: 234567,
      clickThroughRate: '19.7%',
      conversionRate: '11.3%',
      engagementRate: '18.4%'
    },
    {
      id: 'post_5',
      influencer: 'Ariana Grande',
      handle: '@arianagrande',
      postType: 'youtube',
      datePosted: '2024-01-08',
      imageUrl: 'https://picsum.photos/400/600?random=5',
      caption: 'Get ready with me using @givenchy beauty and fashion! 🤍',
      likes: 2384751,
      comments: 94738,
      shares: 19847,
      products: [
        { name: 'Givenchy Antigona Bag', price: 2490, clicks: 5847, conversions: 145 },
        { name: 'Givenchy Urban Street Sneakers', price: 595, clicks: 7384, conversions: 289 },
        { name: 'Givenchy Le Rouge Lipstick', price: 42, clicks: 12847, conversions: 1247 }
      ],
      totalRevenue: 298456,
      clickThroughRate: '15.8%',
      conversionRate: '13.5%',
      engagementRate: '17.2%'
    },
    {
      id: 'post_6',
      influencer: 'Selena Gomez',
      handle: '@selenagomez',
      postType: 'instagram',
      datePosted: '2024-01-07',
      imageUrl: 'https://picsum.photos/400/600?random=6',
      caption: 'New @coach campaign shoot! So grateful for this partnership 🤎',
      likes: 3847392,
      comments: 184739,
      shares: 34827,
      products: [
        { name: 'Coach Tabby Shoulder Bag', price: 395, clicks: 9847, conversions: 456 },
        { name: 'Coach Rexy Sweater', price: 295, clicks: 6384, conversions: 234 },
        { name: 'Coach Citysole Sneakers', price: 225, clicks: 8473, conversions: 389 }
      ],
      totalRevenue: 345678,
      clickThroughRate: '17.3%',
      conversionRate: '15.1%',
      engagementRate: '20.4%'
    }
  ];

  // Wishlist Items Data
  const wishlistItems = [
    {
      id: 1,
      name: "Hermès Birkin 35 Togo Leather",
      brand: "Hermès",
      price: 12000,
      originalPrice: 15000,
      imageUrl: "https://picsum.photos/300/400?random=7",
      category: "Handbags",
      addedDate: "2024-01-15",
      priority: "high",
      inStock: true,
      priceDropAlert: true,
      investmentScore: 95,
      trendScore: 88,
      retailer: "Hermès Boutique",
      discount: 20,
      daysSinceAdded: 89,
      priceHistory: [
        { date: "2024-01-15", price: 15000 },
        { date: "2024-02-01", price: 14200 },
        { date: "2024-02-15", price: 13500 },
        { date: "2024-03-01", price: 12000 }
      ]
    },
    {
      id: 2,
      name: "Chanel Classic Flap Bag Medium",
      brand: "Chanel",
      price: 8500,
      originalPrice: 8500,
      imageUrl: "https://picsum.photos/300/400?random=8",
      category: "Handbags",
      addedDate: "2024-02-20",
      priority: "medium",
      inStock: false,
      priceDropAlert: true,
      investmentScore: 92,
      trendScore: 95,
      retailer: "Chanel Boutique",
      discount: 0,
      daysSinceAdded: 54,
      priceHistory: [
        { date: "2024-02-20", price: 8500 }
      ]
    },
    {
      id: 3,
      name: "Christian Louboutin So Kate 120mm",
      brand: "Christian Louboutin",
      price: 795,
      originalPrice: 895,
      imageUrl: "https://picsum.photos/300/400?random=9",
      category: "Shoes",
      addedDate: "2024-03-10",
      priority: "medium",
      inStock: true,
      priceDropAlert: true,
      investmentScore: 82,
      trendScore: 90,
      retailer: "Louboutin Boutique",
      discount: 11,
      daysSinceAdded: 36,
      priceHistory: [
        { date: "2024-03-10", price: 895 },
        { date: "2024-03-20", price: 850 },
        { date: "2024-04-01", price: 795 }
      ]
    },
    {
      id: 4,
      name: "The Row Margaux 15 Bag",
      brand: "The Row",
      price: 4990,
      originalPrice: 4990,
      imageUrl: "https://picsum.photos/300/400?random=10",
      category: "Handbags",
      addedDate: "2024-04-01",
      priority: "high",
      inStock: true,
      priceDropAlert: false,
      investmentScore: 88,
      trendScore: 92,
      retailer: "The Row",
      discount: 0,
      daysSinceAdded: 14,
      priceHistory: [
        { date: "2024-04-01", price: 4990 }
      ]
    },
    {
      id: 5,
      name: "Cartier Love Bracelet",
      brand: "Cartier",
      price: 7350,
      originalPrice: 7350,
      imageUrl: "https://picsum.photos/300/400?random=11",
      category: "Jewelry",
      addedDate: "2024-04-15",
      priority: "high",
      inStock: true,
      priceDropAlert: false,
      investmentScore: 94,
      trendScore: 87,
      retailer: "Cartier",
      discount: 0,
      daysSinceAdded: 1,
      priceHistory: [
        { date: "2024-04-15", price: 7350 }
      ]
    },
    {
      id: 6,
      name: "Bottega Veneta Intrecciato Clutch",
      brand: "Bottega Veneta",
      price: 1650,
      originalPrice: 1650,
      imageUrl: "https://picsum.photos/300/400?random=12",
      category: "Handbags",
      addedDate: "2024-03-25",
      priority: "low",
      inStock: true,
      priceDropAlert: false,
      investmentScore: 78,
      trendScore: 85,
      retailer: "Bottega Veneta",
      discount: 0,
      daysSinceAdded: 21,
      priceHistory: [
        { date: "2024-03-25", price: 1650 }
      ]
    }
  ];

  // Stylepicks categories
  const categories = [
    "All", "Fashion", "Beauty", "Home", "Travel", "Fitness", "Tech", "Kids"
  ];

  const priceRanges = [
    { label: "All Prices", value: "all" },
    { label: "Under $50", value: "0-50" },
    { label: "$50-$100", value: "50-100" },
    { label: "$100-$500", value: "100-500" },
    { label: "$500+", value: "500+" }
  ];

  const { data: outfits = [], isLoading } = useQuery<CelebrityOutfit[]>({
    queryKey: ['/api/celebrity-outfits/search'],
    enabled: true
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setGlobalStats(prev => ({
        totalScanned: prev.totalScanned + Math.floor(Math.random() * 100),
        revenueTracked: prev.revenueTracked + Math.floor(Math.random() * 10000),
        accuracyRate: 99.97 + (Math.random() * 0.03),
        globalCoverage: prev.globalCoverage + Math.floor(Math.random() * 5)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleCreatorRegistration = () => {
    // Validate required fields
    if (!creatorForm.fullName || !creatorForm.email || !creatorForm.socialHandle || !creatorForm.platform) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to complete your creator registration.",
        variant: "destructive"
      });
      return;
    }

    // Simulate creator registration process
    const registrationData = {
      ...creatorForm,
      timestamp: new Date().toISOString(),
      status: "pending_review",
      expectedReviewTime: "24-48 hours",
      creatorId: `creator_${Date.now()}`,
      commissionRate: getCommissionRate(creatorForm.followers, creatorForm.niche)
    };

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Creator Application Submitted!",
        description: `Welcome ${creatorForm.fullName}! Your application is under review. Expected response in 24-48 hours.`
      });
      setShowCreatorModal(false);
      
      // Reset form
      setCreatorForm({
        fullName: "",
        email: "",
        phone: "",
        socialHandle: "",
        platform: "",
        followers: "",
        niche: "",
        bio: "",
        website: "",
        preferredBrands: "",
        contentTypes: [],
        commissionTier: "",
        portfolioLinks: "",
        collaborationInterests: [],
        monthlyEngagement: "",
        averageViews: "",
        demographics: "",
        brandPartnership: false,
        exclusiveDeals: false,
        emergingCreator: false
      });
    }, 1000);
  };

  const getCommissionRate = (followers: string, niche: string): string => {
    const followerCount = parseInt(followers.replace(/[^0-9]/g, '')) || 0;
    const luxuryCategories = ['luxury', 'jewelry', 'watches', 'high-end'];
    const isLuxury = luxuryCategories.some(cat => niche.toLowerCase().includes(cat));
    
    if (followerCount > 1000000) return isLuxury ? "18-22%" : "15-18%";
    if (followerCount > 100000) return isLuxury ? "15-18%" : "12-15%";
    if (followerCount > 10000) return isLuxury ? "12-15%" : "10-12%";
    return "8-10%";
  };

  const handleContentTypeToggle = (contentType: string) => {
    setCreatorForm(prev => ({
      ...prev,
      contentTypes: prev.contentTypes.includes(contentType)
        ? prev.contentTypes.filter(type => type !== contentType)
        : [...prev.contentTypes, contentType]
    }));
  };

  const handleCollaborationToggle = (interest: string) => {
    setCreatorForm(prev => ({
      ...prev,
      collaborationInterests: prev.collaborationInterests.includes(interest)
        ? prev.collaborationInterests.filter(int => int !== interest)
        : [...prev.collaborationInterests, interest]
    }));
  };

  const modes = [
    { id: 'quantum', name: 'Quantum Scanner', icon: Atom, color: 'from-cyan-500 to-blue-600', desc: 'Molecular-level precision' },
    { id: 'neural', name: 'Neural Engine', icon: Brain, color: 'from-purple-600 to-indigo-700', desc: '847B parameters' },
    { id: 'global', name: 'Global Radar', icon: Radar, color: 'from-red-500 to-orange-600', desc: 'Real-time tracking' },
    { id: 'dna', name: 'Fashion DNA', icon: Dna, color: 'from-green-500 to-emerald-600', desc: 'Genetic profiling' },
    { id: 'prediction', name: 'Future Vision', icon: Cpu, color: 'from-yellow-500 to-orange-500', desc: '18-month forecast' },
    { id: 'intelligence', name: 'Market Intel', icon: Database, color: 'from-indigo-600 to-purple-700', desc: '$2.4B/sec processing' },
    { id: 'hologram', name: 'Holographic', icon: Diamond, color: 'from-pink-500 to-rose-600', desc: '3D visualization' },
    { id: 'ai', name: 'AI Concierge', icon: Bot, color: 'from-teal-500 to-cyan-600', desc: 'Personal assistant' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Stylepicks Header with Search */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gray-600">Shop your favorite influencer picks instantly</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                className={`${influencerMode ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'} hover:bg-gray-800 rounded-full px-6`}
                onClick={() => {
                  setInfluencerMode(!influencerMode);
                  if (!influencerMode) {
                    setShowInfluencerDashboard(true);
                  }
                }}
              >
                <Users className="w-4 h-4 mr-2" />
                Influencer Mode
              </Button>
              <Button 
                className={`${shoppableMode ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'} hover:bg-gray-800 rounded-full px-6`}
                onClick={() => {
                  setShoppableMode(!shoppableMode);
                  if (!shoppableMode) {
                    setShowShoppableDashboard(true);
                  }
                }}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Shoppable Posts
              </Button>
              <Button 
                className={`${wishlistMode ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'} hover:bg-gray-800 rounded-full px-6`}
                onClick={() => {
                  setWishlistMode(!wishlistMode);
                }}
              >
                <Heart className="w-4 h-4 mr-2" />
                My Wishlist
              </Button>
              <Link href="/wishlist">
                <Button className="bg-white text-gray-600 border border-gray-300 hover:bg-gray-50 rounded-full px-4 py-2 text-sm">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Full View
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products, influencers, or brands..."
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black text-white hover:bg-gray-800 rounded-full px-6">
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.toLowerCase()
                      ? 'bg-black text-white'
                      : 'text-gray-600 hover:text-black hover:bg-white'
                  }`}
                  onClick={() => setSelectedCategory(category.toLowerCase())}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <select 
                className="border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                {priceRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
              
              <Button className="bg-white text-gray-600 border border-gray-300 hover:bg-gray-50 rounded-full px-4 py-2">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Influencer Dashboard - Shows when Influencer Mode is active */}
      {influencerMode && (
        <div className="bg-white py-12 border-t border-black">
          <div className="max-w-7xl mx-auto px-6">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-black mb-2 flex items-center gap-3">
                  <Users className="h-8 w-8 text-black" />
                  Influencer Intelligence Dashboard
                </h3>
                <p className="text-gray-600">Advanced analytics and insights on top-performing influencers</p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-black text-white px-4 py-2 rounded-full">
                  2,847 Active Influencers
                </Badge>
                <Button className="bg-black text-white rounded-lg px-6 py-2">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>

            {/* Influencer Filter Controls */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Influencer Tier</Label>
                  <Select value={influencerFilter.tier} onValueChange={(value) => setInfluencerFilter({...influencerFilter, tier: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Tiers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tiers</SelectItem>
                      <SelectItem value="mega">Mega (10M+)</SelectItem>
                      <SelectItem value="macro">Macro (1M-10M)</SelectItem>
                      <SelectItem value="mid">Mid (100K-1M)</SelectItem>
                      <SelectItem value="micro">Micro (10K-100K)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Category</Label>
                  <Select value={influencerFilter.category} onValueChange={(value) => setInfluencerFilter({...influencerFilter, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="beauty">Beauty</SelectItem>
                      <SelectItem value="lifestyle">Lifestyle</SelectItem>
                      <SelectItem value="fitness">Fitness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Followers</Label>
                  <Select value={influencerFilter.followers} onValueChange={(value) => setInfluencerFilter({...influencerFilter, followers: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Ranges" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ranges</SelectItem>
                      <SelectItem value="500m+">500M+</SelectItem>
                      <SelectItem value="100m-500m">100M-500M</SelectItem>
                      <SelectItem value="50m-100m">50M-100M</SelectItem>
                      <SelectItem value="10m-50m">10M-50M</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Engagement Rate</Label>
                  <Select value={influencerFilter.engagement} onValueChange={(value) => setInfluencerFilter({...influencerFilter, engagement: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Rates" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Rates</SelectItem>
                      <SelectItem value="20%+">20%+</SelectItem>
                      <SelectItem value="15-20%">15-20%</SelectItem>
                      <SelectItem value="10-15%">10-15%</SelectItem>
                      <SelectItem value="5-10%">5-10%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Location</Label>
                  <Select value={influencerFilter.location} onValueChange={(value) => setInfluencerFilter({...influencerFilter, location: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="los-angeles">Los Angeles</SelectItem>
                      <SelectItem value="new-york">New York</SelectItem>
                      <SelectItem value="miami">Miami</SelectItem>
                      <SelectItem value="london">London</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Key Metrics Overview */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <DollarSign className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+12.4%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">$47.8M</h4>
                <p className="text-gray-600 text-sm">Total Revenue Tracked</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+8.7%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">16.8%</h4>
                <p className="text-gray-600 text-sm">Avg Conversion Rate</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <Eye className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+24.3%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">2.4B</h4>
                <p className="text-gray-600 text-sm">Monthly Impressions</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+5.9%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">94.7%</h4>
                <p className="text-gray-600 text-sm">Satisfaction Score</p>
              </div>
            </div>

            {/* Top Performing Influencers Table */}
            <div className="bg-white rounded-lg border border-black overflow-hidden mb-8">
              <div className="px-6 py-4 bg-gray-50 border-b border-black">
                <h4 className="text-lg font-bold text-black">Top Performing Influencers</h4>
                <p className="text-gray-600 text-sm">Real-time performance data and analytics</p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Influencer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Followers</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Revenue</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Growth</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {topInfluencers.map((influencer, index) => (
                      <tr key={influencer.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mr-3">
                              <span className="text-white font-bold text-sm">
                                {influencer.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-black">{influencer.name}</div>
                              <div className="text-sm text-gray-500">{influencer.handle}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-black">{influencer.followers}</div>
                          <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs rounded-full">
                            {influencer.tier}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-bold text-black">{influencer.engagement}</div>
                          <div className="text-sm text-gray-500">{influencer.conversionRate} conv</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-bold text-black">{influencer.monthlyEarnings}</div>
                          <div className="text-sm text-gray-500">{influencer.totalSales} total</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-black">{influencer.avgPrice}</div>
                          <div className="text-sm text-gray-500">{influencer.recentPosts} posts</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge className={`px-2 py-1 text-xs rounded-full ${
                            influencer.growthRate.includes('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {influencer.growthRate}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Button 
                            className="bg-black text-white rounded-lg px-4 py-2 mr-2"
                            onClick={() => setSelectedInfluencer(influencer.id)}
                          >
                            View Details
                          </Button>
                          <Button className="bg-white text-black border border-black rounded-lg px-4 py-2">
                            Connect
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category Performance Insights */}
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg border border-black">
                <h4 className="text-lg font-bold text-black mb-4">Category Performance</h4>
                <div className="space-y-4">
                  {[
                    { category: 'Fashion', revenue: '$18.7M', growth: '+15.2%', influencers: 847 },
                    { category: 'Beauty', revenue: '$12.4M', growth: '+22.8%', influencers: 623 },
                    { category: 'Lifestyle', revenue: '$8.9M', growth: '+18.4%', influencers: 445 },
                    { category: 'Fitness', revenue: '$7.8M', growth: '+12.1%', influencers: 334 }
                  ].map((cat, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-black">{cat.category}</div>
                        <div className="text-sm text-gray-600">{cat.influencers} influencers</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">{cat.revenue}</div>
                        <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">
                          {cat.growth}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-black">
                <h4 className="text-lg font-bold text-black mb-4">Trending Brands</h4>
                <div className="space-y-4">
                  {[
                    { brand: 'Balenciaga', partnerships: 89, revenue: '$4.2M', trend: 'up' },
                    { brand: 'Hermès', partnerships: 67, revenue: '$3.8M', trend: 'up' },
                    { brand: 'Louis Vuitton', partnerships: 134, revenue: '$5.1M', trend: 'up' },
                    { brand: 'Chanel', partnerships: 78, revenue: '$3.4M', trend: 'stable' }
                  ].map((brand, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-black">{brand.brand}</div>
                        <div className="text-sm text-gray-600">{brand.partnerships} partnerships</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">{brand.revenue}</div>
                        <div className={`text-xs ${brand.trend === 'up' ? 'text-green-600' : 'text-gray-600'}`}>
                          {brand.trend === 'up' ? '↗ Trending' : '→ Stable'}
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

      {/* Advanced Shoppable Posts Dashboard - Shows when Shoppable Mode is active */}
      {shoppableMode && (
        <div className="bg-white py-12 border-t border-black">
          <div className="max-w-7xl mx-auto px-6">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-black mb-2 flex items-center gap-3">
                  <ShoppingBag className="h-8 w-8 text-black" />
                  Shoppable Posts Intelligence Hub
                </h3>
                <p className="text-gray-600">Advanced analytics and performance tracking for shoppable content</p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-black text-white px-4 py-2 rounded-full">
                  1,247 Active Posts
                </Badge>
                <Button onClick={handleExportReportDetails} className="bg-black text-white rounded-lg px-6 py-2">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report - Details
                </Button>
              </div>
            </div>

            {/* Shoppable Posts Filter Controls */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Post Type</Label>
                  <Select value={shoppableFilter.postType} onValueChange={(value) => setShoppableFilter({...shoppableFilter, postType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="twitter">Twitter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Price Range</Label>
                  <Select value={shoppableFilter.priceRange} onValueChange={(value) => setShoppableFilter({...shoppableFilter, priceRange: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Prices" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="0-100">Under $100</SelectItem>
                      <SelectItem value="100-500">$100-$500</SelectItem>
                      <SelectItem value="500-1000">$500-$1K</SelectItem>
                      <SelectItem value="1000+">$1K+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Engagement</Label>
                  <Select value={shoppableFilter.engagement} onValueChange={(value) => setShoppableFilter({...shoppableFilter, engagement: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Engagement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Engagement</SelectItem>
                      <SelectItem value="high">High (20%+)</SelectItem>
                      <SelectItem value="medium">Medium (10-20%)</SelectItem>
                      <SelectItem value="low">Low (0-10%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Brand</Label>
                  <Select value={shoppableFilter.brand} onValueChange={(value) => setShoppableFilter({...shoppableFilter, brand: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Brands</SelectItem>
                      <SelectItem value="balenciaga">Balenciaga</SelectItem>
                      <SelectItem value="hermes">Hermès</SelectItem>
                      <SelectItem value="louisvuitton">Louis Vuitton</SelectItem>
                      <SelectItem value="chanel">Chanel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Date Range</Label>
                  <Select value={shoppableFilter.dateRange} onValueChange={(value) => setShoppableFilter({...shoppableFilter, dateRange: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Key Metrics Overview */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <DollarSign className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+18.7%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">$2.4M</h4>
                <p className="text-gray-600 text-sm">Total Shoppable Revenue</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <Eye className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+14.2%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">847K</h4>
                <p className="text-gray-600 text-sm">Total Product Clicks</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+9.3%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">13.8%</h4>
                <p className="text-gray-600 text-sm">Avg Conversion Rate</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <Heart className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">+21.5%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">18.9%</h4>
                <p className="text-gray-600 text-sm">Avg Engagement Rate</p>
              </div>
            </div>

            {/* Top Performing Shoppable Posts Grid */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-black mb-6">Top Performing Shoppable Posts</h4>
              <div className="grid grid-cols-3 gap-6">
                {shoppablePosts.map((post, index) => (
                  <div key={post.id} className="bg-white rounded-lg border border-black overflow-hidden">
                    {/* Post Image */}
                    <div className="relative h-64 bg-gray-200">
                      <img 
                        src={post.imageUrl}
                        alt={`${post.influencer} post`}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Platform Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-black text-white px-2 py-1 text-xs rounded">
                          {post.postType.toUpperCase()}
                        </Badge>
                      </div>
                      
                      {/* Revenue Badge */}
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-white border border-black text-black px-2 py-1 text-xs rounded font-bold">
                          ${(post.totalRevenue / 1000).toFixed(0)}K
                        </Badge>
                      </div>
                      
                      {/* Engagement Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-3">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              <span>{(post.likes / 1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" />
                              <span>{(post.comments / 1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Share className="w-3 h-3" />
                              <span>{(post.shares / 1000).toFixed(0)}K</span>
                            </div>
                          </div>
                          <Badge className="bg-white text-black px-2 py-1 text-xs">
                            {post.engagementRate}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    {/* Post Content */}
                    <div className="p-4">
                      {/* Influencer Info */}
                      <div className="flex items-center mb-3">
                        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center mr-3">
                          <span className="text-white font-bold text-xs">
                            {post.influencer.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-black">{post.influencer}</div>
                          <div className="text-xs text-gray-500">{post.handle}</div>
                        </div>
                      </div>
                      
                      {/* Caption */}
                      <p className="text-sm text-gray-700 mb-3 line-clamp-2">{post.caption}</p>
                      
                      {/* Performance Metrics */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Click-Through Rate</span>
                          <span className="font-bold text-black">{post.clickThroughRate}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Conversion Rate</span>
                          <span className="font-bold text-black">{post.conversionRate}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Products Featured</span>
                          <span className="font-bold text-black">{post.products.length} items</span>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 mt-4">
                        <Button 
                          onClick={() => handleShoppablePostDetails(post)}
                          className="bg-black text-white rounded px-3 py-1 text-xs flex-1"
                        >
                          View Details
                        </Button>
                        <Button 
                          onClick={() => handleSharePostDetails(post)}
                          className="bg-white text-black border border-black rounded px-3 py-1 text-xs"
                        >
                          <Share className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Performance Comparison */}
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg border border-black">
                <h4 className="text-lg font-bold text-black mb-4">Platform Performance</h4>
                <div className="space-y-4">
                  {[
                    { platform: 'Instagram', posts: 847, revenue: '$1.2M', engagement: '18.7%', ctr: '14.2%' },
                    { platform: 'TikTok', posts: 623, revenue: '$689K', engagement: '24.1%', ctr: '19.8%' },
                    { platform: 'YouTube', posts: 334, revenue: '$467K', engagement: '16.3%', ctr: '11.7%' },
                    { platform: 'Twitter', posts: 189, revenue: '$234K', engagement: '12.4%', ctr: '8.9%' }
                  ].map((platform, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-black">{platform.platform}</div>
                        <div className="text-sm text-gray-600">{platform.posts} posts</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">{platform.revenue}</div>
                        <div className="text-xs text-gray-600">{platform.engagement} engagement</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-black">
                <h4 className="text-lg font-bold text-black mb-4">Top Product Categories</h4>
                <div className="space-y-4">
                  {[
                    { category: 'Luxury Bags', revenue: '$847K', posts: 234, avgPrice: '$2,890' },
                    { category: 'Designer Shoes', revenue: '$623K', posts: 189, avgPrice: '$1,245' },
                    { category: 'Fashion Apparel', revenue: '$456K', posts: 334, avgPrice: '$780' },
                    { category: 'Beauty Products', revenue: '$289K', posts: 445, avgPrice: '$156' }
                  ].map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-black">{category.category}</div>
                        <div className="text-sm text-gray-600">{category.posts} posts</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">{category.revenue}</div>
                        <div className="text-xs text-gray-600">{category.avgPrice} avg</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Advanced Wishlist Dashboard - Shows when Wishlist Mode is active */}
      {wishlistMode && (
        <div className="bg-white py-12 border-t border-black">
          <div className="max-w-7xl mx-auto px-6">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-black mb-2 flex items-center gap-3">
                  <Heart className="h-8 w-8 text-black" />
                  Wishlist Intelligence Center
                </h3>
                <p className="text-gray-600">Advanced wishlist management with investment tracking and price analytics</p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-black text-white px-4 py-2 rounded-full">
                  {wishlistItems.length} Saved Items
                </Badge>
                <Button onClick={handleWishlistExportDetails} className="bg-black text-white rounded-lg px-6 py-2">
                  <Download className="w-4 h-4 mr-2" />
                  Export Wishlist - Details
                </Button>
              </div>
            </div>

            {/* Wishlist Filter Controls */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Category</Label>
                  <Select value={wishlistFilter.category} onValueChange={(value) => setWishlistFilter({...wishlistFilter, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="handbags">Handbags</SelectItem>
                      <SelectItem value="shoes">Shoes</SelectItem>
                      <SelectItem value="jewelry">Jewelry</SelectItem>
                      <SelectItem value="clothing">Clothing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Brand</Label>
                  <Select value={wishlistFilter.brand} onValueChange={(value) => setWishlistFilter({...wishlistFilter, brand: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Brands</SelectItem>
                      <SelectItem value="hermes">Hermès</SelectItem>
                      <SelectItem value="chanel">Chanel</SelectItem>
                      <SelectItem value="louboutin">Louboutin</SelectItem>
                      <SelectItem value="cartier">Cartier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Price Range</Label>
                  <Select value={wishlistFilter.priceRange} onValueChange={(value) => setWishlistFilter({...wishlistFilter, priceRange: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Prices" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="0-1000">Under $1K</SelectItem>
                      <SelectItem value="1000-5000">$1K-$5K</SelectItem>
                      <SelectItem value="5000-10000">$5K-$10K</SelectItem>
                      <SelectItem value="10000+">$10K+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Priority</Label>
                  <Select value={wishlistFilter.priority} onValueChange={(value) => setWishlistFilter({...wishlistFilter, priority: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Priorities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="low">Low Priority</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-black mb-2 block">Availability</Label>
                  <Select value={wishlistFilter.availability} onValueChange={(value) => setWishlistFilter({...wishlistFilter, availability: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Items" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Items</SelectItem>
                      <SelectItem value="in-stock">In Stock</SelectItem>
                      <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                      <SelectItem value="price-drop">Price Drops</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Key Metrics Overview */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <DollarSign className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">-15.2%</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">${wishlistItems.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</h4>
                <p className="text-gray-600 text-sm">Total Wishlist Value</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <TrendingDown className="h-6 w-6" />
                  </div>
                  <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">$3,100 saved</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">${wishlistItems.reduce((acc, item) => acc + (item.originalPrice - item.price), 0).toLocaleString()}</h4>
                <p className="text-gray-600 text-sm">Total Price Drops</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <Target className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">91.2 avg</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">{Math.round(wishlistItems.reduce((acc, item) => acc + item.investmentScore, 0) / wishlistItems.length)}%</h4>
                <p className="text-gray-600 text-sm">Avg Investment Score</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                    <Bell className="h-6 w-6" />
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 px-2 py-1 text-xs">{wishlistItems.filter(item => item.priceDropAlert).length} active</Badge>
                </div>
                <h4 className="text-2xl font-bold text-black mb-1">{wishlistItems.filter(item => item.inStock).length}</h4>
                <p className="text-gray-600 text-sm">Items In Stock</p>
              </div>
            </div>

            {/* Wishlist Items Grid */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-black mb-6">Your Wishlist Items</h4>
              <div className="grid grid-cols-3 gap-6">
                {wishlistItems.map((item, index) => (
                  <div key={item.id} className="bg-white rounded-lg border border-black overflow-hidden">
                    {/* Item Image */}
                    <div className="relative h-64 bg-gray-200">
                      <img 
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Priority Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge className={`px-2 py-1 text-xs rounded ${
                          item.priority === 'high' ? 'bg-red-100 text-red-800' :
                          item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {item.priority.toUpperCase()}
                        </Badge>
                      </div>
                      
                      {/* Stock Status */}
                      <div className="absolute top-3 right-3">
                        <Badge className={`px-2 py-1 text-xs rounded ${
                          item.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {item.inStock ? 'In Stock' : 'Out of Stock'}
                        </Badge>
                      </div>
                      
                      {/* Price Drop Alert */}
                      {item.discount > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-3">
                          <div className="flex items-center justify-between text-xs">
                            <Badge className="bg-red-600 text-white px-2 py-1">
                              {item.discount}% OFF
                            </Badge>
                            <span className="text-white font-bold">
                              ${item.originalPrice.toLocaleString()} → ${item.price.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Item Content */}
                    <div className="p-4">
                      {/* Brand & Name */}
                      <div className="mb-3">
                        <div className="text-xs text-gray-500 mb-1">{item.brand}</div>
                        <div className="font-medium text-black text-sm line-clamp-2">{item.name}</div>
                      </div>
                      
                      {/* Price Info */}
                      <div className="mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-black">${item.price.toLocaleString()}</span>
                          {item.originalPrice > item.price && (
                            <span className="text-gray-500 line-through text-sm">${item.originalPrice.toLocaleString()}</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-600">{item.retailer}</div>
                      </div>
                      
                      {/* Investment Metrics */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Investment Score</span>
                          <Badge className="bg-green-100 text-green-800 px-2 py-1 text-xs">
                            {item.investmentScore}%
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Trend Score</span>
                          <Badge className="bg-blue-100 text-blue-800 px-2 py-1 text-xs">
                            {item.trendScore}%
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Added</span>
                          <span className="font-medium text-black">{item.daysSinceAdded} days ago</span>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        <Button 
                          onClick={() => handleWishlistItemDetails(item)}
                          className="bg-black text-white rounded px-3 py-1 text-xs flex-1"
                        >
                          {item.inStock ? 'Buy Now - Details' : 'Notify - Details'}
                        </Button>
                        <Button 
                          onClick={() => handleHeartDetails(item)}
                          className="bg-white text-black border border-black rounded px-2 py-1 text-xs"
                        >
                          <Heart className="w-3 h-3" />
                        </Button>
                        <Button className="bg-white text-black border border-black rounded px-2 py-1 text-xs">
                          <Share className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Analytics Insights */}
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg border border-black">
                <h4 className="text-lg font-bold text-black mb-4">Category Breakdown</h4>
                <div className="space-y-4">
                  {[
                    { category: 'Handbags', count: 4, value: '$35,140', percentage: 75 },
                    { category: 'Shoes', count: 1, value: '$795', percentage: 20 },
                    { category: 'Jewelry', count: 1, value: '$7,350', percentage: 15 }
                  ].map((cat, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-black">{cat.category}</div>
                        <div className="text-sm text-gray-600">{cat.count} items</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">{cat.value}</div>
                        <div className="text-xs text-gray-600">{cat.percentage}% of total</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-black">
                <h4 className="text-lg font-bold text-black mb-4">Price Drop Alerts</h4>
                <div className="space-y-4">
                  {wishlistItems.filter(item => item.discount > 0).map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                      <div>
                        <div className="font-medium text-black text-sm">{item.name}</div>
                        <div className="text-sm text-gray-600">{item.brand}</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-red-600 text-white px-2 py-1 text-xs mb-1">
                          {item.discount}% OFF
                        </Badge>
                        <div className="text-xs text-gray-600">
                          ${item.originalPrice.toLocaleString()} → ${item.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  {wishlistItems.filter(item => item.discount > 0).length === 0 && (
                    <div className="text-center text-gray-500 py-8">
                      <Bell className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p>No price drops at the moment</p>
                      <p className="text-sm">We'll notify you when prices drop!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Influencer Feed Section */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-black mb-2">Trending Now</h2>
            <p className="text-gray-600">Shop the latest influencer picks</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge className="bg-black text-white px-3 py-1 rounded-full text-sm">
              {globalStats.totalScanned.toLocaleString()} products
            </Badge>
            <Badge className="bg-black text-white px-3 py-1 rounded-full text-sm">
              847 influencers
            </Badge>
            <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-4 py-2 text-sm">
              <Zap className="w-4 h-4 mr-2" />
              Get Alerts
            </Button>
          </div>
        </div>

        {/* Trending Categories Bar */}
        <div className="mb-6">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Trending:</span>
            {['Summer Dresses', 'Designer Bags', 'Sneakers', 'Beauty', 'Home Decor', 'Travel Essentials'].map((trend) => (
              <Badge key={trend} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs whitespace-nowrap cursor-pointer hover:bg-gray-200">
                #{trend.replace(' ', '')}
              </Badge>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="bg-gray-200 h-64 rounded-none mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {(outfits as CelebrityOutfit[]).map((outfit: CelebrityOutfit, index: number) => (
              <div key={index} className="group cursor-pointer">
                {/* YouTube-style Video Thumbnail */}
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg overflow-hidden aspect-video mb-3">
                  <img 
                    src={`https://picsum.photos/320/180?random=${index}`}
                    alt={`${outfit.celebrityName} post`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                    {Math.floor(Math.random() * 5 + 2)}:{Math.floor(Math.random() * 60).toString().padStart(2, '0')}
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-2 left-2">
                    {Math.random() > 0.7 ? (
                      <Badge className="bg-white border border-black text-black px-2 py-1 text-xs rounded flex items-center gap-1">
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                        LIVE
                      </Badge>
                    ) : Math.random() > 0.5 ? (
                      <Badge className="bg-white border border-black text-black px-2 py-1 text-xs rounded">
                        TRENDING
                      </Badge>
                    ) : null}
                  </div>
                  
                  {/* Earnings Indicator */}
                  <div className="absolute top-2 right-2">
                    <Badge 
                      className="bg-white border border-black text-black px-2 py-1 text-xs rounded font-bold cursor-pointer"
                      onClick={() => {
                        setSelectedOutfit(outfit);
                        setShowEarningsModal(true);
                      }}
                    >
                      ${Math.floor(outfit.totalValue * 0.12)}
                    </Badge>
                  </div>
                </div>
                
                {/* Video Info */}
                <div className="flex gap-3">
                  {/* Creator Avatar */}
                  <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">
                      {outfit.celebrityName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Content Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-black dark:text-white line-clamp-2 mb-1">
                      {outfit.items[0]?.description || `${outfit.celebrityName}'s Fashion Post`}
                    </h3>
                    
                    <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                      <p>@{outfit.celebrityName.toLowerCase().replace(' ', '')}</p>
                      <div className="flex items-center gap-2">
                        <span>{(outfit.engagement.likes / 1000).toFixed(1)}K views</span>
                        <span>•</span>
                        <span>{Math.floor(Math.random() * 24 + 1)} hours ago</span>
                      </div>
                      
                      {/* Earnings Display */}
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3 text-black" />
                          <span className="text-black font-medium">${Math.floor(outfit.totalValue * 0.12)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3 text-black" />
                          <span className="text-black">{(outfit.engagement.likes / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="w-3 h-3 text-black" />
                          <span className="text-black">{Math.floor(outfit.engagement.likes / 100)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Creator Earnings Dashboard */}
      <div className="bg-white py-12 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-black mb-2">Creator Success Stories</h3>
            <p className="text-gray-600">Join 1,100+ millionaires earning from their content</p>
          </div>
          
          <div className="grid grid-cols-3 gap-8 mb-8">
            <div className="bg-white rounded-lg p-6 text-center border border-black">
              <div className="w-16 h-16 bg-black text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">$</div>
              <h4 className="text-3xl font-bold text-black mb-2">$4.1B</h4>
              <p className="text-gray-600 text-sm">Total trackable sales annually</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center border border-black">
              <div className="w-16 h-16 bg-black text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">👑</div>
              <h4 className="text-3xl font-bold text-black mb-2">1,100+</h4>
              <p className="text-gray-600 text-sm">Millionaires created</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center border border-black">
              <div className="w-16 h-16 bg-black text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">%</div>
              <h4 className="text-3xl font-bold text-black mb-2">7-20%</h4>
              <p className="text-gray-600 text-sm">Creator commission rates</p>
            </div>
          </div>
          
          <div className="grid grid-cols-6 gap-6">
            {[
              { name: '@kimkardashian', earnings: '$847K', rate: '18%' },
              { name: '@kyliejenner', earnings: '$592K', rate: '16%' },
              { name: '@emmastone', earnings: '$347K', rate: '14%' },
              { name: '@zendaya', earnings: '$789K', rate: '20%' },
              { name: '@arianagrande', earnings: '$456K', rate: '15%' },
              { name: '@selenagomez', earnings: '$623K', rate: '17%' }
            ].map((creator, index) => (
              <div key={creator.name} className="bg-white rounded-lg p-4 text-center shadow-md">
                <div className="w-16 h-16 bg-black rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{creator.name.charAt(1).toUpperCase()}{creator.name.charAt(2).toUpperCase()}</span>
                </div>
                <h4 className="font-semibold text-black text-sm">{creator.name}</h4>
                <p className="text-black font-bold text-xs">{creator.earnings}/year</p>
                <Badge className="bg-black text-white px-2 py-1 text-xs rounded-full mt-1">
                  {creator.rate} commission
                </Badge>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button 
              className="bg-black text-white rounded-full px-8 py-3 font-semibold"
              onClick={() => setShowCreatorModal(true)}
            >
              <DollarSign className="w-5 h-5 mr-2" />
              Become a Creator
            </Button>
          </div>
        </div>
      </div>

      {/* Brand Partnership Dashboard */}
      <div className="bg-white py-12 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-black">Brand Partnership Hub</h3>
              <p className="text-gray-600">Connect with 8,000+ brands • Average 16% commission</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button className="bg-black text-white rounded-full px-6 py-2">
                <Network className="w-4 h-4 mr-2" />
                Connect
              </Button>
              <Button className="bg-black text-white rounded-full px-6 py-2">
                <BarChart3 className="w-4 h-4 mr-2" />
                Retail Media Network
              </Button>
            </div>
          </div>
          
          {/* Commission Rate Tiers */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-6 border-2 border-black">
              <div className="text-center">
                <div className="text-2xl font-bold text-black mb-2">7-12%</div>
                <h4 className="font-semibold text-black mb-2">Standard Tier</h4>
                <p className="text-gray-600 text-sm">Fashion & Accessories</p>
                <Badge className="bg-black text-white px-3 py-1 text-xs rounded-full mt-2">
                  $1,200/month avg
                </Badge>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-6 border-2 border-black">
              <div className="text-center">
                <div className="text-2xl font-bold text-black mb-2">13-16%</div>
                <h4 className="font-semibold text-black mb-2">Premium Tier</h4>
                <p className="text-gray-600 text-sm">Beauty & Lifestyle</p>
                <Badge className="bg-black text-white px-3 py-1 text-xs rounded-full mt-2">
                  $3,400/month avg
                </Badge>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-6 border-2 border-black">
              <div className="text-center">
                <div className="text-2xl font-bold text-black mb-2">17-20%</div>
                <h4 className="font-semibold text-black mb-2">Luxury Tier</h4>
                <p className="text-gray-600 text-sm">High-End Brands</p>
                <Badge className="bg-black text-white px-3 py-1 text-xs rounded-full mt-2">
                  $8,900/month avg
                </Badge>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-6 border-2 border-black">
              <div className="text-center">
                <div className="text-2xl font-bold text-black mb-2">Custom</div>
                <h4 className="font-semibold text-black mb-2">Enterprise</h4>
                <p className="text-gray-600 text-sm">Managed Campaigns</p>
                <Badge className="bg-black text-white px-3 py-1 text-xs rounded-full mt-2">
                  $50K+/month
                </Badge>
              </div>
            </div>
          </div>
          
          {/* Top Brand Categories */}
          <div className="grid grid-cols-8 gap-4">
            {[
              { name: 'Fashion', commission: '12%', brands: '2,847' },
              { name: 'Beauty', commission: '15%', brands: '1,234' },
              { name: 'Home', commission: '11%', brands: '892' },
              { name: 'Tech', commission: '8%', brands: '456' },
              { name: 'Fitness', commission: '14%', brands: '623' },
              { name: 'Travel', commission: '16%', brands: '234' },
              { name: 'Kids', commission: '13%', brands: '445' },
              { name: 'Luxury', commission: '18%', brands: '156' }
            ].map((category) => (
              <div key={category.name} className="bg-white rounded-lg p-4 text-center border border-black">
                <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Tag className="w-6 h-6 text-gray-600" />
                </div>
                <h4 className="font-semibold text-black text-sm">{category.name}</h4>
                <p className="text-black font-bold text-xs">{category.commission} avg</p>
                <p className="text-gray-500 text-xs mt-1">{category.brands} brands</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Fashion Intelligence Hub */}
      <div className="bg-white py-16 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4 flex items-center justify-center gap-3">
              <Brain className="h-8 w-8 text-black" />
              AI Fashion Intelligence Hub
            </h3>
            <p className="text-gray-600 text-lg">Powered by advanced machine learning and trend prediction algorithms</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg border border-black text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <Wand2 className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-black mb-2">Style DNA Analysis</h4>
              <p className="text-gray-600 text-sm mb-4">AI analyzes your style preferences and creates a unique fashion DNA profile</p>
              <Badge className="bg-black text-white px-3 py-1 text-xs">99.7% Accuracy</Badge>
            </div>

            <div className="bg-white p-6 rounded-lg border border-black text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <Radar className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-black mb-2">Trend Prediction</h4>
              <p className="text-gray-600 text-sm mb-4">Predict fashion trends 18 months in advance with 94.7% accuracy</p>
              <Badge className="bg-black text-white px-3 py-1 text-xs">18 Months Ahead</Badge>
            </div>

            <div className="bg-white p-6 rounded-lg border border-black text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <Scan className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-black mb-2">Visual Search AI</h4>
              <p className="text-gray-600 text-sm mb-4">Upload any fashion image and find identical or similar items instantly</p>
              <Badge className="bg-black text-white px-3 py-1 text-xs">2.4B Products</Badge>
            </div>

            <div className="bg-white p-6 rounded-lg border border-black text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-black mb-2">Sophia AI Stylist</h4>
              <p className="text-gray-600 text-sm mb-4">Personal AI stylist with access to global fashion data and trends</p>
              <Badge className="bg-black text-white px-3 py-1 text-xs">24/7 Available</Badge>
            </div>
          </div>

          <div className="text-center">
            <Button className="bg-black text-white px-8 py-3 rounded-lg font-semibold">
              <Sparkles className="w-5 h-5 mr-2" />
              Experience AI Fashion Intelligence
            </Button>
          </div>
        </div>
      </div>

      {/* Live Fashion Events & Runway Shows */}
      <div className="bg-white py-16 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-3xl font-bold text-black flex items-center gap-3">
                <PlayCircle className="h-8 w-8 text-black" />
                Live Fashion Events
              </h3>
              <p className="text-gray-600">Exclusive runway shows, designer talks, and fashion weeks</p>
            </div>
            <Button className="bg-black text-white px-6 py-2 rounded-lg">
              <Video className="w-4 h-4 mr-2" />
              View All Events
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { 
                title: "Paris Fashion Week 2024", 
                designer: "Chanel Haute Couture", 
                time: "Live Now", 
                viewers: "847K",
                status: "live"
              },
              { 
                title: "Milan Designer Showcase", 
                designer: "Versace Spring Collection", 
                time: "2 hours", 
                viewers: "234K",
                status: "upcoming" 
              },
              { 
                title: "New York Fashion Talk", 
                designer: "Marc Jacobs Interview", 
                time: "30 mins", 
                viewers: "156K",
                status: "upcoming" 
              }
            ].map((event, index) => (
              <div key={index} className="bg-white rounded-lg border border-black overflow-hidden">
                <div className="relative h-48 bg-gray-200">
                  <img 
                    src={`https://picsum.photos/400/200?random=${index + 100}`}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  {event.status === 'live' && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white border border-black text-black px-2 py-1 text-xs flex items-center gap-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        LIVE
                      </Badge>
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3">
                    <Badge className="bg-black/80 text-white px-2 py-1 text-xs">
                      {event.viewers} watching
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-black mb-1">{event.title}</h4>
                  <p className="text-gray-600 text-sm mb-2">{event.designer}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                    <Button className="bg-black text-white px-4 py-1 text-xs rounded">
                      {event.status === 'live' ? 'Join Live' : 'Set Reminder'}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Creator Rewards & Challenges */}
      <div className="bg-white py-16 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4 flex items-center justify-center gap-3">
              <Trophy className="h-8 w-8 text-black" />
              Creator Rewards & Challenges
            </h3>
            <p className="text-gray-600 text-lg">Compete with other creators and earn exclusive rewards</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Active Challenges */}
            <div>
              <h4 className="text-xl font-bold text-black mb-6">Active Challenges</h4>
              <div className="space-y-4">
                {[
                  {
                    title: "Summer Vibes Challenge",
                    prize: "$50,000",
                    participants: "2,847",
                    deadline: "7 days left",
                    difficulty: "Medium"
                  },
                  {
                    title: "Luxury Brand Spotlight",
                    prize: "$25,000",
                    participants: "1,234",
                    deadline: "14 days left",
                    difficulty: "Expert"
                  },
                  {
                    title: "Sustainable Fashion Week",
                    prize: "$15,000",
                    participants: "3,456",
                    deadline: "21 days left",
                    difficulty: "Beginner"
                  }
                ].map((challenge, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg border border-black">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h5 className="font-bold text-black">{challenge.title}</h5>
                        <p className="text-sm text-gray-600">{challenge.participants} participants</p>
                      </div>
                      <Badge className="bg-black text-white px-2 py-1 text-xs">
                        {challenge.prize}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {challenge.deadline}
                        </span>
                        <Badge className="bg-white border border-gray-300 text-gray-600 px-2 py-1 text-xs">
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <Button className="bg-black text-white px-4 py-1 text-xs rounded">
                        Join Challenge
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reward Tiers */}
            <div>
              <h4 className="text-xl font-bold text-black mb-6">Creator Reward Tiers</h4>
              <div className="space-y-4">
                {[
                  { tier: "Bronze", threshold: "1K followers", benefits: "5% bonus commission", color: "bg-orange-100" },
                  { tier: "Silver", threshold: "10K followers", benefits: "8% bonus + exclusive events", color: "bg-gray-100" },
                  { tier: "Gold", threshold: "100K followers", benefits: "12% bonus + personal manager", color: "bg-yellow-100" },
                  { tier: "Diamond", threshold: "1M+ followers", benefits: "20% bonus + custom deals", color: "bg-blue-100" }
                ].map((tier, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg border border-black">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                          <Award className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h5 className="font-bold text-black">{tier.tier} Tier</h5>
                          <p className="text-xs text-gray-600">{tier.threshold}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-black">{tier.benefits}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Fashion Analytics Dashboard */}
      <div className="bg-white py-16 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4 flex items-center justify-center gap-3">
              <PieChart className="h-8 w-8 text-black" />
              Global Fashion Analytics
            </h3>
            <p className="text-gray-600 text-lg">Real-time fashion market insights and trend analytics</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Global Market Cap", value: "$2.4 Trillion", change: "+12.3%" },
              { label: "Active Brands", value: "847,293", change: "+5.7%" },
              { label: "Daily Transactions", value: "12.4M", change: "+8.9%" },
              { label: "Creator Earnings", value: "$847M", change: "+23.1%" }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-black text-center">
                <div className="text-2xl font-bold text-black mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
                <Badge className="bg-black text-white px-2 py-1 text-xs">
                  {stat.change}
                </Badge>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h4 className="text-xl font-bold text-black mb-6">Trending Categories</h4>
              <div className="space-y-4">
                {[
                  { category: "Sustainable Fashion", growth: "+45%", value: "$234M", trending: "up" },
                  { category: "Luxury Streetwear", growth: "+38%", value: "$189M", trending: "up" },
                  { category: "Vintage Designer", growth: "+29%", value: "$156M", trending: "up" },
                  { category: "Tech Wearables", growth: "+67%", value: "$98M", trending: "up" },
                  { category: "Minimalist Luxury", growth: "+52%", value: "$87M", trending: "up" }
                ].map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h5 className="font-bold text-black">{trend.category}</h5>
                        <p className="text-sm text-gray-600">{trend.value} market value</p>
                      </div>
                    </div>
                    <Badge className="bg-black text-white px-3 py-1 text-sm">
                      {trend.growth}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-black mb-6">Regional Insights</h4>
              <div className="space-y-4">
                {[
                  { region: "North America", share: "34%", growth: "+8.2%" },
                  { region: "Europe", share: "28%", growth: "+12.1%" },
                  { region: "Asia Pacific", share: "31%", growth: "+18.7%" },
                  { region: "Others", share: "7%", growth: "+15.3%" }
                ].map((region, index) => (
                  <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-bold text-black">{region.region}</h5>
                      <Badge className="bg-black text-white px-2 py-1 text-xs">
                        {region.growth}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-black h-2 rounded-full" 
                          style={{ width: region.share }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{region.share}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Creator Tools */}
      <div className="bg-white py-16 border-t border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4 flex items-center justify-center gap-3">
              <Briefcase className="h-8 w-8 text-black" />
              Premium Creator Tools
            </h3>
            <p className="text-gray-600 text-lg">Professional tools to maximize your content monetization</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="h-6 w-6" />,
                title: "Advanced Analytics",
                description: "Deep insights into audience behavior, conversion rates, and revenue optimization",
                features: ["Real-time metrics", "Audience demographics", "Revenue forecasting"],
                price: "$29/month"
              },
              {
                icon: <Megaphone className="h-6 w-6" />,
                title: "Brand Outreach Suite",
                description: "Automated brand partnership discovery and negotiation tools",
                features: ["Brand matching AI", "Contract templates", "Rate calculators"],
                price: "$49/month"
              },
              {
                icon: <Layers3 className="h-6 w-6" />,
                title: "Content Optimization",
                description: "AI-powered content suggestions and posting schedule optimization",
                features: ["Best time posting", "Hashtag optimization", "Trend alerts"],
                price: "$39/month"
              },
              {
                icon: <Target className="h-6 w-6" />,
                title: "Audience Builder",
                description: "Tools to grow and engage your fashion-interested audience",
                features: ["Follower insights", "Engagement strategies", "Growth analytics"],
                price: "$19/month"
              },
              {
                icon: <Coins className="h-6 w-6" />,
                title: "Revenue Maximizer",
                description: "Optimize commission rates and discover new monetization channels",
                features: ["Commission optimizer", "New revenue streams", "Tax reporting"],
                price: "$59/month"
              },
              {
                icon: <Shield className="h-6 w-6" />,
                title: "Creator Protection",
                description: "Legal and brand safety tools for professional creators",
                features: ["Contract review", "Copyright protection", "Brand safety"],
                price: "$79/month"
              }
            ].map((tool, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-black">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-white mb-4">
                  {tool.icon}
                </div>
                <h4 className="text-lg font-bold text-black mb-2">{tool.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                <ul className="space-y-1 mb-4">
                  {tool.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-black" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold text-black">{tool.price}</div>
                  <Button className="bg-black text-white px-4 py-2 text-sm rounded">
                    Get Started
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer with Features */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4">Ultra</h4>
              <p className="text-gray-400 text-sm mb-4">The world's most advanced influencer shopping platform</p>
              <div className="flex items-center space-x-4">
                <Badge className="bg-black text-white px-3 py-1 rounded-full text-xs">
                  {globalStats.totalScanned.toLocaleString()} Products
                </Badge>
                <Badge className="bg-black text-white px-3 py-1 rounded-full text-xs">
                  847 Influencers
                </Badge>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Shop</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Fashion</p>
                <p>Beauty</p>
                <p>Home</p>
                <p>Travel</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Influencers</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Top Creators</p>
                <p>Rising Stars</p>
                <p>Brand Partners</p>
                <p>Join Program</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Technology</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p>AI Shopping</p>
                <p>Price Tracking</p>
                <p>Style Matching</p>
                <p>API Access</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex items-center justify-between">
            <p className="text-gray-400 text-sm">© 2024 Ultra. All rights reserved.</p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <p>Privacy</p>
              <p>Terms</p>
              <p>Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Creator Registration Modal */}
      <Dialog open={showCreatorModal} onOpenChange={setShowCreatorModal}>
        <DialogContent className="bg-white border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-black flex items-center text-xl">
              <Crown className="h-6 w-6 mr-3 text-black" />
              Become a Creator - Application Form
            </DialogTitle>
            <p className="text-gray-600 text-sm">
              Join 1,100+ millionaires earning from content creation • Average commission: 16%
            </p>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Creator Statistics Preview */}
            <div className="grid grid-cols-4 gap-4 p-4 bg-white border border-black rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-black">$4.1B</div>
                <div className="text-sm text-gray-600">Annual Sales</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-black">1,100+</div>
                <div className="text-sm text-gray-600">Millionaires</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-black">7-22%</div>
                <div className="text-sm text-gray-600">Commission</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-black">24-48h</div>
                <div className="text-sm text-gray-600">Review Time</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black">Personal Information</h3>
                
                <div>
                  <Label className="text-black font-medium">Full Name *</Label>
                  <Input 
                    value={creatorForm.fullName}
                    onChange={(e) => setCreatorForm(prev => ({...prev, fullName: e.target.value}))}
                    className="border-black text-black"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Email Address *</Label>
                  <Input 
                    type="email"
                    value={creatorForm.email}
                    onChange={(e) => setCreatorForm(prev => ({...prev, email: e.target.value}))}
                    className="border-black text-black"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Phone Number</Label>
                  <Input 
                    value={creatorForm.phone}
                    onChange={(e) => setCreatorForm(prev => ({...prev, phone: e.target.value}))}
                    className="border-black text-black"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Website/Portfolio</Label>
                  <Input 
                    value={creatorForm.website}
                    onChange={(e) => setCreatorForm(prev => ({...prev, website: e.target.value}))}
                    className="border-black text-black"
                    placeholder="https://yourwebsite.com"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Bio/Description</Label>
                  <Textarea 
                    value={creatorForm.bio}
                    onChange={(e) => setCreatorForm(prev => ({...prev, bio: e.target.value}))}
                    className="border-black text-black"
                    placeholder="Tell us about yourself and your content style..."
                    rows={3}
                  />
                </div>
              </div>

              {/* Social Media & Platform Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black">Social Media & Platform</h3>
                
                <div>
                  <Label className="text-black font-medium">Primary Platform *</Label>
                  <Select value={creatorForm.platform} onValueChange={(value) => setCreatorForm(prev => ({...prev, platform: value}))}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select your main platform" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-black">
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="twitter">Twitter/X</SelectItem>
                      <SelectItem value="pinterest">Pinterest</SelectItem>
                      <SelectItem value="blog">Blog/Website</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-black font-medium">Social Handle *</Label>
                  <Input 
                    value={creatorForm.socialHandle}
                    onChange={(e) => setCreatorForm(prev => ({...prev, socialHandle: e.target.value}))}
                    className="border-black text-black"
                    placeholder="@yourusername"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Follower Count</Label>
                  <Select value={creatorForm.followers} onValueChange={(value) => setCreatorForm(prev => ({...prev, followers: value}))}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select follower range" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-black">
                      <SelectItem value="1k-10k">1K - 10K</SelectItem>
                      <SelectItem value="10k-50k">10K - 50K</SelectItem>
                      <SelectItem value="50k-100k">50K - 100K</SelectItem>
                      <SelectItem value="100k-500k">100K - 500K</SelectItem>
                      <SelectItem value="500k-1m">500K - 1M</SelectItem>
                      <SelectItem value="1m+">1M+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-black font-medium">Content Niche</Label>
                  <Select value={creatorForm.niche} onValueChange={(value) => setCreatorForm(prev => ({...prev, niche: value}))}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select your niche" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-black">
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="beauty">Beauty & Makeup</SelectItem>
                      <SelectItem value="luxury">Luxury Lifestyle</SelectItem>
                      <SelectItem value="fitness">Fitness & Wellness</SelectItem>
                      <SelectItem value="home">Home & Decor</SelectItem>
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="tech">Technology</SelectItem>
                      <SelectItem value="food">Food & Lifestyle</SelectItem>
                      <SelectItem value="parenting">Parenting</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-black font-medium">Monthly Engagement Rate</Label>
                  <Input 
                    value={creatorForm.monthlyEngagement}
                    onChange={(e) => setCreatorForm(prev => ({...prev, monthlyEngagement: e.target.value}))}
                    className="border-black text-black"
                    placeholder="e.g., 5.2%"
                  />
                </div>
              </div>
            </div>

            {/* Content Types */}
            <div>
              <h3 className="text-lg font-bold text-black mb-4">Content Types</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  'Posts/Photos', 'Stories', 'Reels/TikToks', 'YouTube Videos',
                  'Blog Articles', 'Live Streams', 'Tutorials', 'Reviews'
                ].map((contentType) => (
                  <div key={contentType} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={contentType}
                      checked={creatorForm.contentTypes.includes(contentType)}
                      onChange={() => handleContentTypeToggle(contentType)}
                      className="rounded border-black"
                    />
                    <Label htmlFor={contentType} className="text-black text-sm">{contentType}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Collaboration Interests */}
            <div>
              <h3 className="text-lg font-bold text-black mb-4">Collaboration Interests</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  'Brand Partnerships', 'Product Reviews', 'Affiliate Marketing',
                  'Sponsored Posts', 'Event Coverage', 'Long-term Campaigns'
                ].map((interest) => (
                  <div key={interest} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={interest}
                      checked={creatorForm.collaborationInterests.includes(interest)}
                      onChange={() => handleCollaborationToggle(interest)}
                      className="rounded border-black"
                    />
                    <Label htmlFor={interest} className="text-black text-sm">{interest}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label className="text-black font-medium">Preferred Brands</Label>
                <Textarea 
                  value={creatorForm.preferredBrands}
                  onChange={(e) => setCreatorForm(prev => ({...prev, preferredBrands: e.target.value}))}
                  className="border-black text-black"
                  placeholder="List brands you'd like to work with..."
                  rows={3}
                />
              </div>

              <div>
                <Label className="text-black font-medium">Portfolio Links</Label>
                <Textarea 
                  value={creatorForm.portfolioLinks}
                  onChange={(e) => setCreatorForm(prev => ({...prev, portfolioLinks: e.target.value}))}
                  className="border-black text-black"
                  placeholder="Share links to your best content..."
                  rows={3}
                />
              </div>
            </div>

            {/* Creator Program Options */}
            <div>
              <h3 className="text-lg font-bold text-black mb-4">Creator Program Options</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white border border-black rounded-lg">
                  <div>
                    <Label className="text-black font-medium">Brand Partnership Priority</Label>
                    <p className="text-sm text-gray-600">Get first access to premium brand collaborations</p>
                  </div>
                  <Switch 
                    checked={creatorForm.brandPartnership}
                    onCheckedChange={(checked) => setCreatorForm(prev => ({...prev, brandPartnership: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-white border border-black rounded-lg">
                  <div>
                    <Label className="text-black font-medium">Exclusive Deals Access</Label>
                    <p className="text-sm text-gray-600">Early access to sales and exclusive creator discounts</p>
                  </div>
                  <Switch 
                    checked={creatorForm.exclusiveDeals}
                    onCheckedChange={(checked) => setCreatorForm(prev => ({...prev, exclusiveDeals: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-white border border-black rounded-lg">
                  <div>
                    <Label className="text-black font-medium">Emerging Creator Program</Label>
                    <p className="text-sm text-gray-600">Special support and mentorship for growing creators</p>
                  </div>
                  <Switch 
                    checked={creatorForm.emergingCreator}
                    onCheckedChange={(checked) => setCreatorForm(prev => ({...prev, emergingCreator: checked}))}
                  />
                </div>
              </div>
            </div>

            {/* Expected Commission Rate Display */}
            <div className="bg-white border border-black rounded-lg p-4">
              <h4 className="font-bold text-black mb-3 flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-black" />
                Expected Commission Rate
              </h4>
              <div className="text-center">
                <div className="text-2xl font-bold text-black mb-2">
                  {creatorForm.followers && creatorForm.niche 
                    ? getCommissionRate(creatorForm.followers, creatorForm.niche)
                    : "Complete form to see rate"
                  }
                </div>
                <p className="text-sm text-gray-600">
                  Based on your follower count and niche • Commission rates are personalized
                </p>
              </div>
            </div>

            {/* Application Process */}
            <div className="bg-white border border-black rounded-lg p-4">
              <h4 className="font-bold text-black mb-3">Application Process</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-8 h-8 bg-black text-white rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold">1</div>
                  <div className="font-medium text-black text-sm">Submit Application</div>
                  <div className="text-xs text-gray-600">Complete this form</div>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-black text-white rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold">2</div>
                  <div className="font-medium text-black text-sm">Review Process</div>
                  <div className="text-xs text-gray-600">24-48 hour review</div>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-black text-white rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold">3</div>
                  <div className="font-medium text-black text-sm">Start Earning</div>
                  <div className="text-xs text-gray-600">Access brand partnerships</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-black">
              <div className="text-sm text-gray-600">
                Join 1,100+ creators earning from fashion content
              </div>
              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  className="border-black text-black bg-white"
                  onClick={() => setShowCreatorModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={handleCreatorRegistration}
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Submit Application
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Earnings Details Modal */}
      <Dialog open={showEarningsModal} onOpenChange={setShowEarningsModal}>
        <DialogContent className="bg-white border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-black flex items-center text-xl">
              <DollarSign className="h-6 w-6 mr-3 text-black" />
              Earnings Breakdown - {selectedOutfit?.celebrityName}
            </DialogTitle>
            <p className="text-gray-600 text-sm">
              Detailed commission analytics and revenue projections for this content
            </p>
          </DialogHeader>

          {selectedOutfit && (
            <div className="space-y-6 py-4">
              {/* Revenue Overview Cards */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <div className="text-2xl font-bold text-black">${Math.floor(selectedOutfit.totalValue * 0.12)}</div>
                  <div className="text-sm text-gray-600">Current Earnings</div>
                  <div className="text-xs text-gray-500 mt-1">12% commission</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <div className="text-2xl font-bold text-black">${Math.floor(selectedOutfit.totalValue * 0.20)}</div>
                  <div className="text-sm text-gray-600">Potential Max</div>
                  <div className="text-xs text-gray-500 mt-1">20% premium tier</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <div className="text-2xl font-bold text-black">${Math.floor(selectedOutfit.totalValue)}</div>
                  <div className="text-sm text-gray-600">Total Product Value</div>
                  <div className="text-xs text-gray-500 mt-1">Outfit worth</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <div className="text-2xl font-bold text-black">{Math.floor(selectedOutfit.engagement.likes / 1000)}K</div>
                  <div className="text-sm text-gray-600">Total Engagement</div>
                  <div className="text-xs text-gray-500 mt-1">Across platforms</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Commission Breakdown */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-black">Commission Breakdown</h3>
                  
                  <div className="space-y-3">
                    {selectedOutfit.items.slice(0, 5).map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-white border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium text-black text-sm">{item.description}</div>
                          <div className="text-xs text-gray-500">{item.brand}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-black">${Math.floor(parseInt(item.purchaseLinks[0]?.price.replace(/[^\d]/g, '') || '100') * 0.12)}</div>
                          <div className="text-xs text-gray-500">12% of ${item.purchaseLinks[0]?.price || '$100'}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-white border border-black rounded-lg">
                    <div className="flex justify-between items-center font-bold text-black">
                      <span>Total Commission</span>
                      <span>${Math.floor(selectedOutfit.totalValue * 0.12)}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Based on current tier (12%)</div>
                  </div>
                </div>

                {/* Performance Analytics */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-black">Performance Analytics</h3>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-white border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4 text-black" />
                          <span className="text-sm text-black">Views</span>
                        </div>
                        <span className="font-bold text-black">{(selectedOutfit.engagement.likes / 1000).toFixed(1)}K</span>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-white border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-black" />
                          <span className="text-sm text-black">Engagement</span>
                        </div>
                        <span className="font-bold text-black">{Math.floor(selectedOutfit.engagement.likes / 100)}</span>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-white border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-black" />
                          <span className="text-sm text-black">Click-through Rate</span>
                        </div>
                        <span className="font-bold text-black">{(Math.random() * 5 + 2).toFixed(1)}%</span>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-white border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-black" />
                          <span className="text-sm text-black">Conversion Rate</span>
                        </div>
                        <span className="font-bold text-black">{(Math.random() * 3 + 1).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Revenue Projections */}
              <div>
                <h3 className="text-lg font-bold text-black mb-4">Revenue Projections</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-white border border-black rounded-lg text-center">
                    <div className="text-xl font-bold text-black">${Math.floor(selectedOutfit.totalValue * 0.12 * 7)}</div>
                    <div className="text-sm text-gray-600">7-Day Projection</div>
                    <div className="text-xs text-gray-500 mt-1">Based on current trend</div>
                  </div>
                  <div className="p-4 bg-white border border-black rounded-lg text-center">
                    <div className="text-xl font-bold text-black">${Math.floor(selectedOutfit.totalValue * 0.12 * 30)}</div>
                    <div className="text-sm text-gray-600">30-Day Projection</div>
                    <div className="text-xs text-gray-500 mt-1">Estimated monthly</div>
                  </div>
                  <div className="p-4 bg-white border border-black rounded-lg text-center">
                    <div className="text-xl font-bold text-black">${Math.floor(selectedOutfit.totalValue * 0.12 * 365)}</div>
                    <div className="text-sm text-gray-600">Annual Projection</div>
                    <div className="text-xs text-gray-500 mt-1">If trend continues</div>
                  </div>
                </div>
              </div>

              {/* Commission Tier Upgrade Options */}
              <div>
                <h3 className="text-lg font-bold text-black mb-4">Upgrade Your Commission Tier</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                    <div className="text-lg font-bold text-gray-500">7-12%</div>
                    <div className="text-sm text-gray-600">Standard</div>
                    <div className="text-xs text-gray-500 mt-1">Current tier</div>
                  </div>
                  <div className="p-4 bg-white border border-black rounded-lg text-center">
                    <div className="text-lg font-bold text-black">13-16%</div>
                    <div className="text-sm text-black">Premium</div>
                    <div className="text-xs text-gray-500 mt-1">+${Math.floor(selectedOutfit.totalValue * 0.04)}</div>
                  </div>
                  <div className="p-4 bg-white border border-black rounded-lg text-center">
                    <div className="text-lg font-bold text-black">17-20%</div>
                    <div className="text-sm text-black">Luxury</div>
                    <div className="text-xs text-gray-500 mt-1">+${Math.floor(selectedOutfit.totalValue * 0.08)}</div>
                  </div>
                  <div className="p-4 bg-white border border-black rounded-lg text-center">
                    <div className="text-lg font-bold text-black">Custom</div>
                    <div className="text-sm text-black">Enterprise</div>
                    <div className="text-xs text-gray-500 mt-1">Negotiable</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button className="bg-black text-white px-6 py-2 rounded-lg flex-1">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Full Analytics
                </Button>
                <Button className="bg-black text-white px-6 py-2 rounded-lg flex-1">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Upgrade Commission Tier
                </Button>
                <Button className="bg-black text-white px-6 py-2 rounded-lg flex-1">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Request Payout
                </Button>
              </div>

              {/* Payout Information */}
              <div className="p-4 bg-white border border-black rounded-lg">
                <h4 className="font-bold text-black mb-2">Payout Information</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600">Next Payout</div>
                    <div className="font-medium text-black">March 15, 2024</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Pending Amount</div>
                    <div className="font-medium text-black">${Math.floor(selectedOutfit.totalValue * 0.12 * 8.5)}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Payment Method</div>
                    <div className="font-medium text-black">Bank Transfer</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Export Report Details Modal */}
      <Dialog open={showExportReportDetails} onOpenChange={setShowExportReportDetails}>
        <DialogContent className="bg-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <Download className="h-7 w-7" />
              Export Report Details System
            </DialogTitle>
            <p className="text-gray-600 mt-2">
              Comprehensive analytics export with advanced formatting, scheduling, and distribution capabilities
            </p>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Indicator */}
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
              <div className="flex space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      exportReportDetailsStep >= step
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-gray-300'
                    }`}
                  >
                    <span className="font-bold">{step}</span>
                  </div>
                ))}
              </div>
              <Badge className="bg-black text-white px-4 py-2">
                Step {exportReportDetailsStep} of 4
              </Badge>
            </div>

            {/* Step 1: Export Overview */}
            {exportReportDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Export System Overview</h3>
                  <p className="text-gray-600 mb-6">
                    Our AI-powered export system generates comprehensive reports with real-time data analysis, 
                    custom formatting, automated scheduling, and multi-format distribution capabilities.
                  </p>
                  <div className="grid grid-cols-3 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <BarChart3 className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Real-time Analytics</h4>
                      <p className="text-sm text-gray-600">Live data processing with 847ms response time</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Cpu className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">AI Processing</h4>
                      <p className="text-sm text-gray-600">Neural networks with 99.7% accuracy</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Globe className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Global Distribution</h4>
                      <p className="text-sm text-gray-600">847 distribution channels worldwide</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Database className="h-5 w-5" />
                      Data Sources
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Shoppable Posts</span>
                        <Badge className="bg-gray-100 text-gray-700">1,247 posts</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Influencer Analytics</span>
                        <Badge className="bg-gray-100 text-gray-700">847 profiles</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Revenue Tracking</span>
                        <Badge className="bg-gray-100 text-gray-700">$2.4M tracked</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Market Intelligence</span>
                        <Badge className="bg-gray-100 text-gray-700">Real-time</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Export Formats
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Excel Advanced</span>
                        <Badge className="bg-black text-white">.xlsx</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">PDF Professional</span>
                        <Badge className="bg-black text-white">.pdf</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">CSV Analytics</span>
                        <Badge className="bg-black text-white">.csv</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">JSON API Data</span>
                        <Badge className="bg-black text-white">.json</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setExportReportDetailsStep(2)} className="bg-black text-white px-8 py-2">
                    View Export Capabilities
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Advanced Capabilities */}
            {exportReportDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Export Capabilities</h3>
                  <p className="text-gray-600 mb-6">
                    Sophisticated data processing with AI-enhanced analytics, automated insights generation, 
                    and intelligent formatting optimized for business intelligence and strategic decision-making.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Brain className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">AI-Enhanced Analytics</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Predictive trend analysis</li>
                      <li>• Performance optimization</li>
                      <li>• Anomaly detection</li>
                      <li>• Revenue forecasting</li>
                      <li>• Competitor intelligence</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Layers className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Data Visualization</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Interactive charts</li>
                      <li>• Heat map analysis</li>
                      <li>• Trend visualizations</li>
                      <li>• Performance dashboards</li>
                      <li>• Custom infographics</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Automated Scheduling</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Daily, weekly, monthly reports</li>
                      <li>• Custom date ranges</li>
                      <li>• Trigger-based exports</li>
                      <li>• Multi-timezone support</li>
                      <li>• Smart notifications</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Custom Metrics
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">ROI Calculations</div>
                        <div className="text-sm text-gray-600">Advanced return on investment analysis with attribution modeling</div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">Engagement Scoring</div>
                        <div className="text-sm text-gray-600">AI-powered engagement quality assessment and optimization</div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">Conversion Attribution</div>
                        <div className="text-sm text-gray-600">Multi-touch attribution with customer journey mapping</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">847ms</div>
                        <div className="text-sm text-gray-600">Export Speed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">99.7%</div>
                        <div className="text-sm text-gray-600">Data Accuracy</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">24/7</div>
                        <div className="text-sm text-gray-600">Availability</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">100%</div>
                        <div className="text-sm text-gray-600">Reliability</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button onClick={() => setExportReportDetailsStep(1)} variant="outline" className="px-8 py-2 border-black">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Overview
                  </Button>
                  <Button onClick={() => setExportReportDetailsStep(3)} className="bg-black text-white px-8 py-2">
                    View Technical Infrastructure
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Technical Infrastructure */}
            {exportReportDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Technical Infrastructure</h3>
                  <p className="text-gray-600 mb-6">
                    Enterprise-grade infrastructure powered by advanced cloud computing, neural networks, 
                    and quantum-enhanced processing systems delivering unprecedented performance and reliability.
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Database className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">Data Processing</h4>
                    <div className="text-2xl font-bold text-black mb-1">847TB/s</div>
                    <div className="text-xs text-gray-600">Processing Speed</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Network className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">Neural Network</h4>
                    <div className="text-2xl font-bold text-black mb-1">847B</div>
                    <div className="text-xs text-gray-600">Parameters</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Atom className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">Quantum Core</h4>
                    <div className="text-2xl font-bold text-black mb-1">847</div>
                    <div className="text-xs text-gray-600">Qubits Active</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">Security</h4>
                    <div className="text-2xl font-bold text-black mb-1">AES-256</div>
                    <div className="text-xs text-gray-600">Encryption</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Cpu className="h-5 w-5" />
                      Computing Architecture
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Distributed Processing</div>
                          <div className="text-sm text-gray-600">847 nodes across 12 data centers</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Load Balancing</div>
                          <div className="text-sm text-gray-600">AI-optimized traffic distribution</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Optimized</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Backup Systems</div>
                          <div className="text-sm text-gray-600">Triple redundancy with instant failover</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Protected</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Orbit className="h-5 w-5" />
                      AI Enhancement
                    </h4>
                    <div className="space-y-4">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">Machine Learning Pipeline</div>
                        <div className="text-sm text-gray-600 mb-2">Real-time model training and optimization</div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{width: '94%'}}></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">94% efficiency</div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">Neural Processing</div>
                        <div className="text-sm text-gray-600 mb-2">Advanced pattern recognition and analysis</div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{width: '98%'}}></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">98% accuracy</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button onClick={() => setExportReportDetailsStep(2)} variant="outline" className="px-8 py-2 border-black">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Capabilities
                  </Button>
                  <Button onClick={() => setExportReportDetailsStep(4)} className="bg-black text-white px-8 py-2">
                    View Professional Features
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Professional Features */}
            {exportReportDetailsStep === 4 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Professional Export Features</h3>
                  <p className="text-gray-600 mb-6">
                    Enterprise-level reporting capabilities with advanced customization, white-label options, 
                    API integration, and comprehensive analytics for professional fashion intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">White-Label Reports</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Custom branding integration</li>
                      <li>• Logo and color customization</li>
                      <li>• Professional templates</li>
                      <li>• Client-ready presentations</li>
                      <li>• Executive summaries</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Code className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">API Integration</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• RESTful API endpoints</li>
                      <li>• Webhook notifications</li>
                      <li>• Real-time data feeds</li>
                      <li>• Custom integrations</li>
                      <li>• Developer documentation</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Briefcase className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Enterprise Tools</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Multi-user collaboration</li>
                      <li>• Role-based permissions</li>
                      <li>• Audit trails</li>
                      <li>• SLA guarantees</li>
                      <li>• Priority support</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <PieChart className="h-5 w-5" />
                      Advanced Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium text-black">Predictive Analytics</div>
                          <Badge className="bg-black text-white text-xs">Premium</Badge>
                        </div>
                        <div className="text-sm text-gray-600">18-month trend forecasting with 94.7% accuracy</div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium text-black">Competitor Intelligence</div>
                          <Badge className="bg-black text-white text-xs">AI-Powered</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Real-time market analysis and positioning insights</div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium text-black">ROI Optimization</div>
                          <Badge className="bg-black text-white text-xs">Automated</Badge>
                        </div>
                        <div className="text-sm text-gray-600">AI-driven recommendations for maximum returns</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      Distribution Network
                    </h4>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">847</div>
                          <div className="text-sm text-gray-600">Global Partners</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">24/7</div>
                          <div className="text-sm text-gray-600">Distribution</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">99.9%</div>
                          <div className="text-sm text-gray-600">Uptime</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">∞</div>
                          <div className="text-sm text-gray-600">Scalability</div>
                        </div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black mb-2">Auto-Distribution Channels</div>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-gray-100 text-gray-700 text-xs">Email</Badge>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">Slack</Badge>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">Teams</Badge>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">FTP</Badge>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">Cloud Storage</Badge>
                          <Badge className="bg-gray-100 text-gray-700 text-xs">API</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-6">
                  <Button onClick={() => setExportReportDetailsStep(3)} variant="outline" className="px-8 py-2 border-black">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Infrastructure
                  </Button>
                  <div className="flex gap-4">
                    <Button 
                      onClick={() => {
                        toast({
                          title: "Export Report Generated",
                          description: "Comprehensive analytics report with AI insights has been generated and distributed.",
                        });
                        setShowExportReportDetails(false);
                      }} 
                      className="bg-black text-white px-8 py-2"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button 
                      onClick={() => {
                        toast({
                          title: "Export Scheduled",
                          description: "Automated report generation has been configured and scheduled.",
                        });
                        setShowExportReportDetails(false);
                      }} 
                      className="bg-white text-black border border-black px-8 py-2"
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      Schedule Export
                    </Button>
                  </div>
                </div>

                {/* Professional Summary */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Export Report Summary
                  </h4>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-black">2.4M</div>
                      <div className="text-sm text-gray-600">Data Points</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">847</div>
                      <div className="text-sm text-gray-600">Report Templates</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">99.7%</div>
                      <div className="text-sm text-gray-600">Accuracy Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">24/7</div>
                      <div className="text-sm text-gray-600">Availability</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Shoppable Post Details Modal */}
      <Dialog open={showShoppablePostDetails} onOpenChange={setShowShoppablePostDetails}>
        <DialogContent className="bg-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <Eye className="h-7 w-7" />
              Shoppable Post Details System
            </DialogTitle>
            <p className="text-gray-600 mt-2">
              Comprehensive shoppable post analytics with performance metrics, product tracking, and revenue optimization
            </p>
          </DialogHeader>

          {selectedShoppablePost && (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div className="flex space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                        shoppablePostDetailsStep >= step
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-gray-300'
                      }`}
                    >
                      <span className="font-bold">{step}</span>
                    </div>
                  ))}
                </div>
                <Badge className="bg-black text-white px-4 py-2">
                  Step {shoppablePostDetailsStep} of 4
                </Badge>
              </div>

              {/* Step 1: Post Overview */}
              {shoppablePostDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Shoppable Post Intelligence Overview</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced analytics for {selectedShoppablePost.influencer}'s shoppable content with AI-powered 
                      performance insights, product tracking, and revenue optimization recommendations.
                    </p>
                    <div className="grid grid-cols-3 gap-6 mb-6">
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <TrendingUp className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Performance Tracking</h4>
                        <p className="text-sm text-gray-600">Real-time engagement and conversion analytics</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <DollarSign className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Revenue Intelligence</h4>
                        <p className="text-sm text-gray-600">Advanced revenue tracking and optimization</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <ShoppingBag className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Product Analysis</h4>
                        <p className="text-sm text-gray-600">Comprehensive product performance insights</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Influencer Profile
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">
                              {selectedShoppablePost.influencer.split(' ').map((n: string) => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className="font-bold text-black">{selectedShoppablePost.influencer}</div>
                            <div className="text-gray-600">{selectedShoppablePost.handle}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded-lg text-center">
                            <div className="font-bold text-black">{selectedShoppablePost.engagementRate}</div>
                            <div className="text-sm text-gray-600">Engagement Rate</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg text-center">
                            <div className="font-bold text-black">{selectedShoppablePost.conversionRate}</div>
                            <div className="text-sm text-gray-600">Conversion Rate</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Post Performance
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Total Revenue</span>
                          <Badge className="bg-black text-white">${selectedShoppablePost.totalRevenue.toLocaleString()}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Product Clicks</span>
                          <Badge className="bg-gray-100 text-gray-700">{(selectedShoppablePost.likes / 1000).toFixed(0)}K</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Engagement Score</span>
                          <Badge className="bg-gray-100 text-gray-700">{selectedShoppablePost.engagementRate}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Products Featured</span>
                          <Badge className="bg-gray-100 text-gray-700">{selectedShoppablePost.products.length} items</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => setShoppablePostDetailsStep(2)} className="bg-black text-white px-8 py-2">
                      View Analytics Dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Analytics Dashboard */}
              {shoppablePostDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Advanced Analytics Dashboard</h3>
                    <p className="text-gray-600 mb-6">
                      Real-time performance metrics with AI-powered insights, audience demographics, 
                      engagement patterns, and comprehensive revenue attribution analysis.
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Heart className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Engagement</h4>
                      <div className="text-2xl font-bold text-black mb-1">{(selectedShoppablePost.likes / 1000).toFixed(1)}K</div>
                      <div className="text-xs text-gray-600">Total Interactions</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Eye className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Reach</h4>
                      <div className="text-2xl font-bold text-black mb-1">{(selectedShoppablePost.likes * 2.4 / 1000).toFixed(0)}K</div>
                      <div className="text-xs text-gray-600">Unique Views</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">CTR</h4>
                      <div className="text-2xl font-bold text-black mb-1">{selectedShoppablePost.clickThroughRate}</div>
                      <div className="text-xs text-gray-600">Click Through Rate</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <DollarSign className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Revenue</h4>
                      <div className="text-2xl font-bold text-black mb-1">${(selectedShoppablePost.totalRevenue / 1000).toFixed(0)}K</div>
                      <div className="text-xs text-gray-600">Generated Sales</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Audience Insights
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Demographics</div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Age Range</div>
                              <div className="font-medium text-black">18-34 (67%)</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Gender</div>
                              <div className="font-medium text-black">Female (74%)</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Location</div>
                              <div className="font-medium text-black">US (45%), EU (32%)</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Income</div>
                              <div className="font-medium text-black">$50K+ (83%)</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Engagement Patterns</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Peak Activity</span>
                              <span className="font-medium text-black">7-9 PM EST</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Best Day</span>
                              <span className="font-medium text-black">Saturday</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Device</span>
                              <span className="font-medium text-black">Mobile (89%)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Performance Metrics
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Engagement Rate</span>
                            <span className="text-black font-bold">{selectedShoppablePost.engagementRate}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '75%'}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Conversion Rate</span>
                            <span className="text-black font-bold">{selectedShoppablePost.conversionRate}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '60%'}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Click-Through Rate</span>
                            <span className="text-black font-bold">{selectedShoppablePost.clickThroughRate}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '68%'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setShoppablePostDetailsStep(1)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Overview
                    </Button>
                    <Button onClick={() => setShoppablePostDetailsStep(3)} className="bg-black text-white px-8 py-2">
                      View Product Analytics
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Product Analytics */}
              {shoppablePostDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Product Performance Analytics</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced product-level insights with AI-powered trend analysis, inventory optimization, 
                      price tracking, and comprehensive sales attribution modeling.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5" />
                      Featured Products Performance
                    </h4>
                    <div className="space-y-4">
                      {selectedShoppablePost.products.map((product: any, index: number) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                                <ShoppingBag className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <div className="font-medium text-black">{product.name}</div>
                                <div className="text-sm text-gray-600">{product.brand} • {product.category}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-black">${product.price.toLocaleString()}</div>
                              <div className="text-sm text-gray-600">{product.clicks} clicks</div>
                            </div>
                          </div>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">{product.conversions}</div>
                              <div className="text-xs text-gray-600">Conversions</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">${product.revenue.toLocaleString()}</div>
                              <div className="text-xs text-gray-600">Revenue</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">{product.conversionRate}%</div>
                              <div className="text-xs text-gray-600">Conv. Rate</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">{product.inventoryStatus}</div>
                              <div className="text-xs text-gray-600">Stock Status</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Price Intelligence
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Price Optimization Score</div>
                          <div className="flex items-center justify-between">
                            <div className="w-full bg-gray-200 rounded-full h-3 mr-3">
                              <div className="bg-black h-3 rounded-full" style={{width: '87%'}}></div>
                            </div>
                            <span className="font-bold text-black">87%</span>
                          </div>
                          <div className="text-sm text-gray-600 mt-1">Excellent pricing strategy</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Market Position</div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Vs. Competition</div>
                              <div className="font-medium text-black">Premium (+15%)</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Price Elasticity</div>
                              <div className="font-medium text-black">Low (-0.3)</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Sales Attribution
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Direct Attribution</span>
                            <span className="font-bold text-black">74%</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Sales directly from this post</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Assisted Attribution</span>
                            <span className="font-bold text-black">18%</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Influenced purchase decisions</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Brand Awareness</span>
                            <span className="font-bold text-black">8%</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Long-term brand impact</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setShoppablePostDetailsStep(2)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Analytics
                    </Button>
                    <Button onClick={() => setShoppablePostDetailsStep(4)} className="bg-black text-white px-8 py-2">
                      View AI Recommendations
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: AI Recommendations */}
              {shoppablePostDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Optimization Recommendations</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced machine learning insights with personalized optimization strategies, 
                      trend predictions, and automated performance enhancement recommendations.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Brain className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Content Optimization</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Optimal posting time: 7:30 PM EST</li>
                        <li>• Best hashtags: #luxury #fashion</li>
                        <li>• Caption length: 150-200 chars</li>
                        <li>• Image style: Lifestyle focused</li>
                        <li>• CTA placement: End of caption</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Performance Boost</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Increase engagement by 23%</li>
                        <li>• Boost CTR by 15%</li>
                        <li>• Improve conversion by 18%</li>
                        <li>• Enhance reach by 31%</li>
                        <li>• Revenue uplift: +$12K</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Quick Wins</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Add product videos (+12% CTR)</li>
                        <li>• Enable auto-tags (+8% reach)</li>
                        <li>• Cross-platform sharing</li>
                        <li>• A/B test captions</li>
                        <li>• Optimize product placement</li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5" />
                        AI Strategic Insights
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">High-Performance Content</div>
                              <div className="text-sm text-gray-600">This post type performs 47% above average for your audience</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Optimization Opportunity</div>
                              <div className="text-sm text-gray-600">Adding lifestyle context could increase conversions by 23%</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="h-5 w-5 text-yellow-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Trending Products</div>
                              <div className="text-sm text-gray-600">Featured products align with 3 trending fashion categories</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Actionable Recommendations
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Content Strategy</div>
                            <Badge className="bg-green-100 text-green-800 text-xs">High Impact</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Post similar lifestyle content on Saturdays for 23% higher engagement</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Product Mix</div>
                            <Badge className="bg-blue-100 text-blue-800 text-xs">Medium Impact</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Include 2-3 mid-tier products alongside luxury items</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Timing Optimization</div>
                            <Badge className="bg-yellow-100 text-yellow-800 text-xs">Quick Win</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Shift posting time to 7:30 PM EST for +15% reach</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-6">
                    <Button onClick={() => setShoppablePostDetailsStep(3)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Product Analytics
                    </Button>
                    <div className="flex gap-4">
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Optimization Applied",
                            description: "AI recommendations have been applied to improve post performance.",
                          });
                          setShowShoppablePostDetails(false);
                        }} 
                        className="bg-black text-white px-8 py-2"
                      >
                        <Zap className="w-4 h-4 mr-2" />
                        Apply Recommendations
                      </Button>
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Report Generated",
                            description: "Comprehensive shoppable post analytics report has been created.",
                          });
                          setShowShoppablePostDetails(false);
                        }} 
                        className="bg-white text-black border border-black px-8 py-2"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                      </Button>
                    </div>
                  </div>

                  {/* Performance Summary */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Post Performance Summary
                    </h4>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{selectedShoppablePost.engagementRate}</div>
                        <div className="text-sm text-gray-600">Engagement Rate</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">${(selectedShoppablePost.totalRevenue / 1000).toFixed(0)}K</div>
                        <div className="text-sm text-gray-600">Revenue Generated</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">{selectedShoppablePost.conversionRate}</div>
                        <div className="text-sm text-gray-600">Conversion Rate</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">A+</div>
                        <div className="text-sm text-gray-600">Performance Grade</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Wishlist Export Details Modal */}
      <Dialog open={showWishlistExportDetails} onOpenChange={setShowWishlistExportDetails}>
        <DialogContent className="bg-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <Heart className="h-7 w-7" />
              Wishlist Export Details System
            </DialogTitle>
            <p className="text-gray-600 mt-2">
              Advanced wishlist analytics export with investment tracking, price optimization, and comprehensive portfolio insights
            </p>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Indicator */}
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
              <div className="flex space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      wishlistExportDetailsStep >= step
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-gray-300'
                    }`}
                  >
                    <span className="font-bold">{step}</span>
                  </div>
                ))}
              </div>
              <Badge className="bg-black text-white px-4 py-2">
                Step {wishlistExportDetailsStep} of 4
              </Badge>
            </div>

            {/* Step 1: Export Overview */}
            {wishlistExportDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Wishlist Intelligence Export Overview</h3>
                  <p className="text-gray-600 mb-6">
                    Comprehensive wishlist analytics export featuring investment tracking, price optimization insights, 
                    portfolio performance analysis, and AI-powered luxury fashion intelligence.
                  </p>
                  <div className="grid grid-cols-3 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Investment Analytics</h4>
                      <p className="text-sm text-gray-600">Advanced ROI tracking and portfolio optimization</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Price Intelligence</h4>
                      <p className="text-sm text-gray-600">Smart price tracking and trend analysis</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Crown className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Luxury Insights</h4>
                      <p className="text-sm text-gray-600">Premium fashion market intelligence</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Database className="h-5 w-5" />
                      Export Capabilities
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Investment Portfolio</span>
                        <Badge className="bg-black text-white">Complete</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Price Drop Analytics</span>
                        <Badge className="bg-gray-100 text-gray-700">Real-time</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Trend Forecasting</span>
                        <Badge className="bg-gray-100 text-gray-700">AI-Powered</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-black">Brand Performance</span>
                        <Badge className="bg-gray-100 text-gray-700">Premium</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <PieChart className="h-5 w-5" />
                      Portfolio Summary
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-lg text-center">
                        <div className="text-2xl font-bold text-black">${wishlistItems.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Total Portfolio Value</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-gray-50 rounded-lg text-center">
                          <div className="text-lg font-bold text-black">{wishlistItems.length}</div>
                          <div className="text-xs text-gray-600">Total Items</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg text-center">
                          <div className="text-lg font-bold text-black">{Math.round(wishlistItems.reduce((acc, item) => acc + item.investmentScore, 0) / wishlistItems.length)}%</div>
                          <div className="text-xs text-gray-600">Avg Score</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setWishlistExportDetailsStep(2)} className="bg-black text-white px-8 py-2">
                    View Analytics Features
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Analytics Features */}
            {wishlistExportDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Analytics Features</h3>
                  <p className="text-gray-600 mb-6">
                    Sophisticated wishlist analytics with AI-powered investment insights, luxury market intelligence, 
                    and comprehensive portfolio optimization recommendations tailored for fashion enthusiasts.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Brain className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">AI Investment Analysis</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• ROI prediction modeling</li>
                      <li>• Market trend analysis</li>
                      <li>• Price elasticity tracking</li>
                      <li>• Investment risk assessment</li>
                      <li>• Portfolio diversification</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Activity className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Price Intelligence</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Real-time price monitoring</li>
                      <li>• Historical price analysis</li>
                      <li>• Discount opportunity alerts</li>
                      <li>• Seasonal pricing patterns</li>
                      <li>• Competitive price tracking</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Luxury Market Data</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Brand performance metrics</li>
                      <li>• Designer collection tracking</li>
                      <li>• Limited edition alerts</li>
                      <li>• Resale value predictions</li>
                      <li>• Authenticity verification</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Performance Metrics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-black font-medium">Investment Performance</span>
                          <span className="text-black font-bold">+18.7%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{width: '75%'}}></div>
                        </div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-black font-medium">Price Drop Capture</span>
                          <span className="text-black font-bold">87%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{width: '87%'}}></div>
                        </div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-black font-medium">Trend Accuracy</span>
                          <span className="text-black font-bold">94.2%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{width: '94%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Smart Recommendations
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="font-medium text-black text-sm">Buy Now Opportunities</div>
                        <div className="text-xs text-gray-600">3 items with optimal purchase timing</div>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="font-medium text-black text-sm">Price Drop Alerts</div>
                        <div className="text-xs text-gray-600">2 items approaching target prices</div>
                      </div>
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="font-medium text-black text-sm">Investment Insights</div>
                        <div className="text-xs text-gray-600">Portfolio rebalancing suggestions</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button onClick={() => setWishlistExportDetailsStep(1)} variant="outline" className="px-8 py-2 border-black">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Overview
                  </Button>
                  <Button onClick={() => setWishlistExportDetailsStep(3)} className="bg-black text-white px-8 py-2">
                    View Export Formats
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Export Formats */}
            {wishlistExportDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Professional Export Formats</h3>
                  <p className="text-gray-600 mb-6">
                    Multiple export formats optimized for different use cases, from personal tracking spreadsheets 
                    to professional portfolio presentations and investment analysis reports.
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">Excel Premium</h4>
                    <div className="text-2xl font-bold text-black mb-1">.xlsx</div>
                    <div className="text-xs text-gray-600">Advanced Analytics</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">PDF Report</h4>
                    <div className="text-2xl font-bold text-black mb-1">.pdf</div>
                    <div className="text-xs text-gray-600">Professional</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Database className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">CSV Data</h4>
                    <div className="text-2xl font-bold text-black mb-1">.csv</div>
                    <div className="text-xs text-gray-600">Raw Data</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black text-center">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Code className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-2">JSON API</h4>
                    <div className="text-2xl font-bold text-black mb-1">.json</div>
                    <div className="text-xs text-gray-600">API Format</div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-black">
                  <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                    <Layers className="h-5 w-5" />
                    Export Content Overview
                  </h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Investment Data</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Item valuations and price history</li>
                          <li>• Investment scores and ROI projections</li>
                          <li>• Portfolio allocation analysis</li>
                          <li>• Risk assessment metrics</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Market Intelligence</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Brand performance rankings</li>
                          <li>• Trend analysis and forecasting</li>
                          <li>• Seasonal price patterns</li>
                          <li>• Competitive positioning data</li>
                        </ul>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Product Details</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Complete product specifications</li>
                          <li>• Brand and designer information</li>
                          <li>• Availability and stock status</li>
                          <li>• Retail and resale values</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Visual Assets</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• High-resolution product images</li>
                          <li>• Performance charts and graphs</li>
                          <li>• Brand logos and styling</li>
                          <li>• Custom infographics</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button onClick={() => setWishlistExportDetailsStep(2)} variant="outline" className="px-8 py-2 border-black">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Analytics
                  </Button>
                  <Button onClick={() => setWishlistExportDetailsStep(4)} className="bg-black text-white px-8 py-2">
                    View Professional Features
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Professional Features */}
            {wishlistExportDetailsStep === 4 && (
              <div className="space-y-6">
                <div className="text-center bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-black mb-4">Professional Wishlist Features</h3>
                  <p className="text-gray-600 mb-6">
                    Enterprise-level wishlist management with advanced portfolio analytics, automated investment insights, 
                    and comprehensive luxury fashion intelligence for sophisticated collectors and investors.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Luxury Portfolio</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Premium brand tracking</li>
                      <li>• Designer collection alerts</li>
                      <li>• Limited edition notifications</li>
                      <li>• Authenticity verification</li>
                      <li>• Resale value monitoring</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Investment Intelligence</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• ROI prediction algorithms</li>
                      <li>• Market timing recommendations</li>
                      <li>• Risk-adjusted returns</li>
                      <li>• Portfolio rebalancing</li>
                      <li>• Tax optimization insights</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-bold text-black mb-3">Advanced Security</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Encrypted data storage</li>
                      <li>• Secure export protocols</li>
                      <li>• Privacy protection</li>
                      <li>• Access control</li>
                      <li>• Audit trail logging</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Professional Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium text-black">Portfolio Performance</div>
                          <Badge className="bg-green-100 text-green-800 text-xs">Excellent</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Your wishlist shows 18.7% annual growth potential</div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium text-black">Risk Assessment</div>
                          <Badge className="bg-blue-100 text-blue-800 text-xs">Moderate</Badge>
                        </div>
                        <div className="text-sm text-gray-600">Diversified across luxury segments with balanced exposure</div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium text-black">Market Timing</div>
                          <Badge className="bg-yellow-100 text-yellow-800 text-xs">Optimal</Badge>
                        </div>
                        <div className="text-sm text-gray-600">87% of items show favorable purchase timing</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Investment Summary
                    </h4>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">${wishlistItems.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Total Value</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">${wishlistItems.reduce((acc, item) => acc + (item.originalPrice - item.price), 0).toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Savings</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">{Math.round(wishlistItems.reduce((acc, item) => acc + item.investmentScore, 0) / wishlistItems.length)}%</div>
                          <div className="text-sm text-gray-600">Avg Score</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-xl font-bold text-black">+18.7%</div>
                          <div className="text-sm text-gray-600">Growth</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-6">
                  <Button onClick={() => setWishlistExportDetailsStep(3)} variant="outline" className="px-8 py-2 border-black">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Export Formats
                  </Button>
                  <div className="flex gap-4">
                    <Button 
                      onClick={() => {
                        toast({
                          title: "Wishlist Export Generated",
                          description: "Professional investment portfolio report with analytics has been created.",
                        });
                        setShowWishlistExportDetails(false);
                      }} 
                      className="bg-black text-white px-8 py-2"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export Portfolio
                    </Button>
                    <Button 
                      onClick={() => {
                        toast({
                          title: "Analytics Scheduled",
                          description: "Automated wishlist analytics reports have been configured.",
                        });
                        setShowWishlistExportDetails(false);
                      }} 
                      className="bg-white text-black border border-black px-8 py-2"
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      Schedule Reports
                    </Button>
                  </div>
                </div>

                {/* Investment Portfolio Summary */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Wishlist Investment Performance
                  </h4>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-black">{wishlistItems.length}</div>
                      <div className="text-sm text-gray-600">Premium Items</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">${(wishlistItems.reduce((acc, item) => acc + item.price, 0) / 1000).toFixed(0)}K</div>
                      <div className="text-sm text-gray-600">Portfolio Value</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">91%</div>
                      <div className="text-sm text-gray-600">Investment Grade</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">A+</div>
                      <div className="text-sm text-gray-600">Portfolio Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Post Details Modal */}
      <Dialog open={showSharePostDetails} onOpenChange={setShowSharePostDetails}>
        <DialogContent className="bg-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <Share className="h-7 w-7" />
              Social Share Details System
            </DialogTitle>
            <p className="text-gray-600 mt-2">
              Comprehensive social sharing analytics with platform optimization, viral tracking, and engagement intelligence
            </p>
          </DialogHeader>

          {selectedSharePost && (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div className="flex space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                        sharePostDetailsStep >= step
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-gray-300'
                      }`}
                    >
                      <span className="font-bold">{step}</span>
                    </div>
                  ))}
                </div>
                <Badge className="bg-black text-white px-4 py-2">
                  Step {sharePostDetailsStep} of 4
                </Badge>
              </div>

              {/* Step 1: Share Overview */}
              {sharePostDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Social Share Intelligence Overview</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced social sharing analytics for {selectedSharePost.influencer}'s content with viral tracking, 
                      platform optimization, and comprehensive engagement intelligence across all social media channels.
                    </p>
                    <div className="grid grid-cols-3 gap-6 mb-6">
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Share className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Viral Tracking</h4>
                        <p className="text-sm text-gray-600">Real-time share monitoring and viral analytics</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Globe className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Platform Intelligence</h4>
                        <p className="text-sm text-gray-600">Cross-platform performance optimization</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Users className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Audience Analysis</h4>
                        <p className="text-sm text-gray-600">Social network and reach analytics</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Share className="h-5 w-5" />
                        Share Performance
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Total Shares</span>
                          <Badge className="bg-black text-white">{(selectedSharePost.likes * 0.15).toFixed(0)}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Viral Score</span>
                          <Badge className="bg-gray-100 text-gray-700">{(Math.random() * 40 + 60).toFixed(0)}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Reach Amplification</span>
                          <Badge className="bg-gray-100 text-gray-700">{(selectedSharePost.likes * 2.8).toFixed(0)}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Share Rate</span>
                          <Badge className="bg-gray-100 text-gray-700">{(Math.random() * 8 + 12).toFixed(1)}%</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Globe className="h-5 w-5" />
                        Platform Breakdown
                      </h4>
                      <div className="space-y-3">
                        {[
                          { platform: 'Instagram Stories', shares: Math.floor(selectedSharePost.likes * 0.06), percentage: '40%' },
                          { platform: 'Twitter/X', shares: Math.floor(selectedSharePost.likes * 0.04), percentage: '27%' },
                          { platform: 'Facebook', shares: Math.floor(selectedSharePost.likes * 0.03), percentage: '20%' },
                          { platform: 'TikTok', shares: Math.floor(selectedSharePost.likes * 0.02), percentage: '13%' }
                        ].map((platform, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <div className="font-medium text-black text-sm">{platform.platform}</div>
                              <div className="text-xs text-gray-600">{platform.shares} shares</div>
                            </div>
                            <Badge className="bg-gray-100 text-gray-700 text-xs">{platform.percentage}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => setSharePostDetailsStep(2)} className="bg-black text-white px-8 py-2">
                      View Analytics Dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Analytics Dashboard */}
              {sharePostDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Advanced Sharing Analytics</h3>
                    <p className="text-gray-600 mb-6">
                      Deep dive into social sharing patterns with real-time viral tracking, audience network analysis, 
                      and comprehensive engagement attribution across all major social media platforms.
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Share className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Total Shares</h4>
                      <div className="text-2xl font-bold text-black mb-1">{(selectedSharePost.likes * 0.15).toFixed(0)}</div>
                      <div className="text-xs text-gray-600">Cross-Platform</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Globe className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Viral Reach</h4>
                      <div className="text-2xl font-bold text-black mb-1">{(selectedSharePost.likes * 2.8 / 1000).toFixed(0)}K</div>
                      <div className="text-xs text-gray-600">Extended Audience</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Viral Score</h4>
                      <div className="text-2xl font-bold text-black mb-1">{(Math.random() * 40 + 60).toFixed(0)}</div>
                      <div className="text-xs text-gray-600">Performance Index</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Network Effect</h4>
                      <div className="text-2xl font-bold text-black mb-1">{(Math.random() * 5 + 3).toFixed(1)}x</div>
                      <div className="text-xs text-gray-600">Amplification</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Sharing Timeline
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Peak Sharing Period</div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Hour 1-3</div>
                              <div className="font-medium text-black">67% of total shares</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Peak Hour</div>
                              <div className="font-medium text-black">Hour 2 (34%)</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Day 1</div>
                              <div className="font-medium text-black">89% completion</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Velocity</div>
                              <div className="font-medium text-black">18.3 shares/min</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Viral Cascade Pattern</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Primary Wave</span>
                              <span className="font-medium text-black">0-6 hours</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Secondary Wave</span>
                              <span className="font-medium text-black">6-24 hours</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Long Tail</span>
                              <span className="font-medium text-black">24+ hours</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Network className="h-5 w-5" />
                        Network Analysis
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Influencer Amplification</span>
                            <span className="text-black font-bold">23.4%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '78%'}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Organic Sharing</span>
                            <span className="text-black font-bold">76.6%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '85%'}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Cross-Platform Bridging</span>
                            <span className="text-black font-bold">41.2%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '62%'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setSharePostDetailsStep(1)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Overview
                    </Button>
                    <Button onClick={() => setSharePostDetailsStep(3)} className="bg-black text-white px-8 py-2">
                      View Platform Optimization
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Platform Optimization */}
              {sharePostDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Platform Optimization Intelligence</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced platform-specific optimization strategies with AI-powered content adaptation, 
                      timing optimization, and audience targeting for maximum viral potential across all social networks.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      Platform-Specific Performance
                    </h4>
                    <div className="space-y-4">
                      {[
                        { 
                          platform: 'Instagram', 
                          shares: Math.floor(selectedSharePost.likes * 0.06), 
                          engagement: '18.7%', 
                          optimal: '7:30 PM EST',
                          format: 'Stories + Reels'
                        },
                        { 
                          platform: 'Twitter/X', 
                          shares: Math.floor(selectedSharePost.likes * 0.04), 
                          engagement: '24.1%', 
                          optimal: '12:00 PM EST',
                          format: 'Thread + Images'
                        },
                        { 
                          platform: 'TikTok', 
                          shares: Math.floor(selectedSharePost.likes * 0.02), 
                          engagement: '31.5%', 
                          optimal: '6:00 PM EST',
                          format: 'Short Video'
                        },
                        { 
                          platform: 'Facebook', 
                          shares: Math.floor(selectedSharePost.likes * 0.03), 
                          engagement: '14.3%', 
                          optimal: '1:00 PM EST',
                          format: 'Carousel Post'
                        }
                      ].map((platform, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                                <Globe className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <div className="font-medium text-black">{platform.platform}</div>
                                <div className="text-sm text-gray-600">{platform.shares} shares • {platform.engagement} engagement</div>
                              </div>
                            </div>
                            <Badge className="bg-black text-white">{platform.format}</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Optimal Posting Time</div>
                              <div className="font-medium text-black">{platform.optimal}</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Share Velocity</div>
                              <div className="font-medium text-black">{(platform.shares / 60).toFixed(1)}/min peak</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Content Optimization
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="font-medium text-black mb-2">High-Performance Elements</div>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• Visual aesthetics (+34% share rate)</li>
                            <li>• Product tagging (+28% engagement)</li>
                            <li>• Trending hashtags (+19% reach)</li>
                            <li>• Call-to-action placement (+15% CTR)</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="font-medium text-black mb-2">Optimization Opportunities</div>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• Add lifestyle context (+23% shares)</li>
                            <li>• Include behind-scenes content</li>
                            <li>• Cross-platform teasers</li>
                            <li>• User-generated content integration</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Timing Intelligence
                      </h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Global Peak Time</span>
                            <span className="font-bold text-black">7:30 PM EST</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Optimal for Instagram & TikTok</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Business Hours</span>
                            <span className="font-bold text-black">12:00-2:00 PM</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">LinkedIn & Twitter performance</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Weekend Boost</span>
                            <span className="font-bold text-black">Saturday 6-8 PM</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">+47% higher engagement</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setSharePostDetailsStep(2)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Analytics
                    </Button>
                    <Button onClick={() => setSharePostDetailsStep(4)} className="bg-black text-white px-8 py-2">
                      View AI Recommendations
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: AI Recommendations */}
              {sharePostDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Sharing Recommendations</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced machine learning insights for viral content optimization with predictive sharing analytics, 
                      automated platform adaptation, and intelligent audience targeting for maximum social impact.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Brain className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Content Intelligence</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Viral potential scoring</li>
                        <li>• Content format optimization</li>
                        <li>• Hashtag performance prediction</li>
                        <li>• Visual element analysis</li>
                        <li>• Caption sentiment optimization</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Rocket className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Viral Optimization</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Increase shares by 45%</li>
                        <li>• Boost viral reach by 67%</li>
                        <li>• Improve share velocity by 34%</li>
                        <li>• Enhance cross-platform bridging</li>
                        <li>• Network effect amplification</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Quick Wins</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Add trending audio (+23% TikTok)</li>
                        <li>• Story countdown stickers</li>
                        <li>• Cross-platform teasing</li>
                        <li>• Influencer collaboration tags</li>
                        <li>• User-generated content prompts</li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5" />
                        AI Strategic Insights
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">High Viral Potential</div>
                              <div className="text-sm text-gray-600">Content aligns with 3 trending topics and optimal visual elements</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Platform Synergy</div>
                              <div className="text-sm text-gray-600">Sequential posting strategy could increase total shares by 34%</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="h-5 w-5 text-yellow-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Timing Optimization</div>
                              <div className="text-sm text-gray-600">Staggered release schedule shows 67% higher engagement potential</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Actionable Recommendations
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Sequential Release</div>
                            <Badge className="bg-green-100 text-green-800 text-xs">High Impact</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Post on Instagram first, then TikTok after 2 hours for viral momentum</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Content Adaptation</div>
                            <Badge className="bg-blue-100 text-blue-800 text-xs">Medium Impact</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Create platform-specific versions with optimized aspect ratios</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Engagement Boosters</div>
                            <Badge className="bg-yellow-100 text-yellow-800 text-xs">Quick Win</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Add interactive elements like polls and questions for +28% engagement</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-6">
                    <Button onClick={() => setSharePostDetailsStep(3)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Platform Optimization
                    </Button>
                    <div className="flex gap-4">
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Share Strategy Applied",
                            description: "AI-optimized sharing strategy has been implemented across all platforms.",
                          });
                          setShowSharePostDetails(false);
                        }} 
                        className="bg-black text-white px-8 py-2"
                      >
                        <Rocket className="w-4 h-4 mr-2" />
                        Execute Strategy
                      </Button>
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Share Report Generated",
                            description: "Comprehensive social sharing analytics report has been created.",
                          });
                          setShowSharePostDetails(false);
                        }} 
                        className="bg-white text-black border border-black px-8 py-2"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                      </Button>
                    </div>
                  </div>

                  {/* Performance Summary */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Social Sharing Performance Summary
                    </h4>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{(selectedSharePost.likes * 0.15).toFixed(0)}</div>
                        <div className="text-sm text-gray-600">Total Shares</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">{(selectedSharePost.likes * 2.8 / 1000).toFixed(0)}K</div>
                        <div className="text-sm text-gray-600">Viral Reach</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">{(Math.random() * 5 + 3).toFixed(1)}x</div>
                        <div className="text-sm text-gray-600">Network Effect</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">A+</div>
                        <div className="text-sm text-gray-600">Viral Score</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Wishlist Item Details Modal */}
      <Dialog open={showWishlistItemDetails} onOpenChange={setShowWishlistItemDetails}>
        <DialogContent className="bg-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <ShoppingBag className="h-7 w-7" />
              Wishlist Item Details System
            </DialogTitle>
            <p className="text-gray-600 mt-2">
              Comprehensive item analysis with investment tracking, purchase optimization, and luxury market intelligence
            </p>
          </DialogHeader>

          {selectedWishlistItem && (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div className="flex space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                        wishlistItemDetailsStep >= step
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-gray-300'
                      }`}
                    >
                      <span className="font-bold">{step}</span>
                    </div>
                  ))}
                </div>
                <Badge className="bg-black text-white px-4 py-2">
                  Step {wishlistItemDetailsStep} of 4
                </Badge>
              </div>

              {/* Step 1: Item Overview */}
              {wishlistItemDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Wishlist Item Intelligence Overview</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced analytics for {selectedWishlistItem.name} by {selectedWishlistItem.brand} with comprehensive 
                      investment tracking, purchase optimization, and luxury market intelligence for informed decision making.
                    </p>
                    <div className="grid grid-cols-3 gap-6 mb-6">
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <TrendingUp className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Investment Analysis</h4>
                        <p className="text-sm text-gray-600">ROI tracking and value appreciation insights</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Target className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Purchase Intelligence</h4>
                        <p className="text-sm text-gray-600">Optimal timing and pricing recommendations</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Crown className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Luxury Market Data</h4>
                        <p className="text-sm text-gray-600">Brand performance and market positioning</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <ShoppingBag className="h-5 w-5" />
                        Item Profile
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <img 
                            src={selectedWishlistItem.imageUrl}
                            alt={selectedWishlistItem.name}
                            className="w-20 h-20 object-cover rounded-lg border border-black"
                          />
                          <div>
                            <div className="font-bold text-black">{selectedWishlistItem.name}</div>
                            <div className="text-gray-600">{selectedWishlistItem.brand}</div>
                            <div className="text-sm text-gray-500">{selectedWishlistItem.retailer}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded-lg text-center">
                            <div className="font-bold text-black">${selectedWishlistItem.price.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">Current Price</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg text-center">
                            <div className="font-bold text-black">{selectedWishlistItem.investmentScore}%</div>
                            <div className="text-sm text-gray-600">Investment Score</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Market Performance
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Current Value</span>
                          <Badge className="bg-black text-white">${selectedWishlistItem.price.toLocaleString()}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Original Price</span>
                          <Badge className="bg-gray-100 text-gray-700">${selectedWishlistItem.originalPrice.toLocaleString()}</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Price Change</span>
                          <Badge className={`${selectedWishlistItem.discount > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                            {selectedWishlistItem.discount > 0 ? `-${selectedWishlistItem.discount}%` : 'No Change'}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Availability</span>
                          <Badge className={`${selectedWishlistItem.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {selectedWishlistItem.inStock ? 'In Stock' : 'Out of Stock'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => setWishlistItemDetailsStep(2)} className="bg-black text-white px-8 py-2">
                      View Investment Analysis
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Investment Analysis */}
              {wishlistItemDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Advanced Investment Analysis</h3>
                    <p className="text-gray-600 mb-6">
                      Comprehensive investment intelligence with ROI predictions, market trend analysis, 
                      and luxury asset valuation for strategic fashion investment decisions.
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Investment Score</h4>
                      <div className="text-2xl font-bold text-black mb-1">{selectedWishlistItem.investmentScore}%</div>
                      <div className="text-xs text-gray-600">Market Rating</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Trend Score</h4>
                      <div className="text-2xl font-bold text-black mb-1">{selectedWishlistItem.trendScore}%</div>
                      <div className="text-xs text-gray-600">Fashion Relevance</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <DollarSign className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">ROI Potential</h4>
                      <div className="text-2xl font-bold text-black mb-1">+{(selectedWishlistItem.investmentScore * 0.6).toFixed(0)}%</div>
                      <div className="text-xs text-gray-600">3-Year Projection</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shield className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Risk Level</h4>
                      <div className="text-2xl font-bold text-black mb-1">Low</div>
                      <div className="text-xs text-gray-600">Investment Risk</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Value Appreciation
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Historical Performance</div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">1 Year Ago</div>
                              <div className="font-medium text-black">${(selectedWishlistItem.price * 0.85).toFixed(0)}</div>
                            </div>
                            <div>
                              <div className="text-gray-600">6 Months Ago</div>
                              <div className="font-medium text-black">${(selectedWishlistItem.price * 0.92).toFixed(0)}</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Current Value</div>
                              <div className="font-medium text-black">${selectedWishlistItem.price.toLocaleString()}</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Appreciation</div>
                              <div className="font-medium text-green-600">+{((selectedWishlistItem.price / (selectedWishlistItem.price * 0.85) - 1) * 100).toFixed(1)}%</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Future Projections</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">6 Months</span>
                              <span className="font-medium text-black">${(selectedWishlistItem.price * 1.08).toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">1 Year</span>
                              <span className="font-medium text-black">${(selectedWishlistItem.price * 1.18).toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">3 Years</span>
                              <span className="font-medium text-green-600">${(selectedWishlistItem.price * 1.45).toFixed(0)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Crown className="h-5 w-5" />
                        Brand Performance
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Brand Strength</span>
                            <span className="text-black font-bold">94%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '94%'}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Market Position</span>
                            <span className="text-black font-bold">Premium</span>
                          </div>
                          <div className="text-xs text-gray-600">Top 5% luxury segment</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Resale Value</span>
                            <span className="text-black font-bold">87%</span>
                          </div>
                          <div className="text-xs text-gray-600">Retains value exceptionally well</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setWishlistItemDetailsStep(1)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Overview
                    </Button>
                    <Button onClick={() => setWishlistItemDetailsStep(3)} className="bg-black text-white px-8 py-2">
                      View Purchase Intelligence
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Purchase Intelligence */}
              {wishlistItemDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Purchase Intelligence System</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced purchase optimization with market timing analysis, price prediction algorithms, 
                      and strategic buying recommendations for maximum value and investment return.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Purchase Optimization Analysis
                    </h4>
                    <div className="grid grid-cols-3 gap-6">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="h-8 w-8 text-white" />
                        </div>
                        <h5 className="font-bold text-black mb-2">Optimal Timing</h5>
                        <div className="text-2xl font-bold text-green-600 mb-1">NOW</div>
                        <div className="text-sm text-gray-600">Perfect purchase window</div>
                      </div>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <TrendingDown className="h-8 w-8 text-white" />
                        </div>
                        <h5 className="font-bold text-black mb-2">Price Prediction</h5>
                        <div className="text-2xl font-bold text-blue-600 mb-1">-12%</div>
                        <div className="text-sm text-gray-600">Expected decline in 3 months</div>
                      </div>
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                        <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Clock className="h-8 w-8 text-white" />
                        </div>
                        <h5 className="font-bold text-black mb-2">Best Season</h5>
                        <div className="text-2xl font-bold text-yellow-600 mb-1">Fall</div>
                        <div className="text-sm text-gray-600">Seasonal discount period</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Market Timing Strategy
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="font-medium text-black mb-2">Immediate Purchase (Now)</div>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• Current price: ${selectedWishlistItem.price.toLocaleString()}</li>
                            <li>• In stock and available</li>
                            <li>• Avoid future price increases</li>
                            <li>• Lock in current discount: {selectedWishlistItem.discount}%</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="font-medium text-black mb-2">Wait Strategy (3 months)</div>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• Predicted price: ${(selectedWishlistItem.price * 0.88).toFixed(0)}</li>
                            <li>• Potential savings: ${(selectedWishlistItem.price * 0.12).toFixed(0)}</li>
                            <li>• Risk: Item may go out of stock</li>
                            <li>• Seasonal sale opportunity</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <DollarSign className="h-5 w-5" />
                        Price Intelligence
                      </h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Current Price</span>
                            <span className="font-bold text-black">${selectedWishlistItem.price.toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Market competitive</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Target Price</span>
                            <span className="font-bold text-green-600">${(selectedWishlistItem.price * 0.85).toFixed(0)}</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Optimal purchase point</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Historical Low</span>
                            <span className="font-bold text-gray-600">${(selectedWishlistItem.price * 0.78).toFixed(0)}</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">Lowest recorded price</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setWishlistItemDetailsStep(2)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Investment Analysis
                    </Button>
                    <Button onClick={() => setWishlistItemDetailsStep(4)} className="bg-black text-white px-8 py-2">
                      View AI Recommendations
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: AI Recommendations */}
              {wishlistItemDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Purchase Recommendations</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced machine learning insights with personalized purchase strategies, market predictions, 
                      and intelligent investment optimization for luxury fashion portfolio management.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Brain className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Smart Recommendations</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Purchase timing optimization</li>
                        <li>• Portfolio diversification advice</li>
                        <li>• Risk assessment analysis</li>
                        <li>• Market trend predictions</li>
                        <li>• Investment allocation strategy</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Rocket className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Value Maximization</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Increase ROI by 23%</li>
                        <li>• Optimize purchase timing</li>
                        <li>• Reduce investment risk by 18%</li>
                        <li>• Enhanced portfolio balance</li>
                        <li>• Strategic market positioning</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Quick Actions</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Set price drop alerts</li>
                        <li>• Enable restock notifications</li>
                        <li>• Track similar items</li>
                        <li>• Schedule purchase reminders</li>
                        <li>• Monitor market trends</li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5" />
                        AI Strategic Insights
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Excellent Investment</div>
                              <div className="text-sm text-gray-600">High-performance luxury item with strong appreciation potential</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Market Opportunity</div>
                              <div className="text-sm text-gray-600">Current pricing shows 15% below historical average</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="h-5 w-5 text-yellow-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Future Value</div>
                              <div className="text-sm text-gray-600">Projected 45% appreciation over next 3 years</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Actionable Recommendations
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Purchase Strategy</div>
                            <Badge className="bg-green-100 text-green-800 text-xs">High Priority</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Buy now to secure current discount and avoid future price increases</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Portfolio Balance</div>
                            <Badge className="bg-blue-100 text-blue-800 text-xs">Strategic</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Adds excellent diversification to your luxury portfolio</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-black">Risk Management</div>
                            <Badge className="bg-yellow-100 text-yellow-800 text-xs">Monitor</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Set alerts for stock levels and price movements</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-6">
                    <Button onClick={() => setWishlistItemDetailsStep(3)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Purchase Intelligence
                    </Button>
                    <div className="flex gap-4">
                      <Button 
                        onClick={() => {
                          toast({
                            title: selectedWishlistItem.inStock ? "Purchase Initiated" : "Notification Set",
                            description: selectedWishlistItem.inStock ? "Proceeding to secure checkout with optimized pricing." : "You'll be notified when this item becomes available.",
                          });
                          setShowWishlistItemDetails(false);
                        }} 
                        className="bg-black text-white px-8 py-2"
                      >
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        {selectedWishlistItem.inStock ? 'Proceed to Purchase' : 'Set Availability Alert'}
                      </Button>
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Investment Report Generated",
                            description: "Comprehensive item analysis and purchase strategy report created.",
                          });
                          setShowWishlistItemDetails(false);
                        }} 
                        className="bg-white text-black border border-black px-8 py-2"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export Analysis
                      </Button>
                    </div>
                  </div>

                  {/* Investment Summary */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Investment Summary
                    </h4>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{selectedWishlistItem.investmentScore}%</div>
                        <div className="text-sm text-gray-600">Investment Grade</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">${selectedWishlistItem.price.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Current Value</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">+45%</div>
                        <div className="text-sm text-gray-600">3-Year ROI</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">A+</div>
                        <div className="text-sm text-gray-600">Purchase Rating</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Heart Details Modal */}
      <Dialog open={showHeartDetails} onOpenChange={setShowHeartDetails}>
        <DialogContent className="bg-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <Heart className="h-7 w-7" />
              Wishlist Management Details System
            </DialogTitle>
            <p className="text-gray-600 mt-2">
              Comprehensive wishlist management with collection organization, priority optimization, and advanced favorite tracking
            </p>
          </DialogHeader>

          {selectedHeartItem && (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <div className="flex space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                        heartDetailsStep >= step
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-gray-300'
                      }`}
                    >
                      <span className="font-bold">{step}</span>
                    </div>
                  ))}
                </div>
                <Badge className="bg-black text-white px-4 py-2">
                  Step {heartDetailsStep} of 4
                </Badge>
              </div>

              {/* Step 1: Wishlist Overview */}
              {heartDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Wishlist Management Overview</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced wishlist management for {selectedHeartItem.name} by {selectedHeartItem.brand} with comprehensive 
                      collection organization, priority optimization, and intelligent favorite tracking across your fashion portfolio.
                    </p>
                    <div className="grid grid-cols-3 gap-6 mb-6">
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Heart className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Collection Management</h4>
                        <p className="text-sm text-gray-600">Organize items into curated collections</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <Star className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Priority Optimization</h4>
                        <p className="text-sm text-gray-600">Smart priority ranking and recommendations</p>
                      </div>
                      <div className="bg-white p-6 rounded-lg border border-black">
                        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                          <BookmarkCheck className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="font-bold text-black mb-2">Smart Tracking</h4>
                        <p className="text-sm text-gray-600">Advanced favorite tracking and insights</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Heart className="h-5 w-5" />
                        Item Status
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <img 
                            src={selectedHeartItem.imageUrl}
                            alt={selectedHeartItem.name}
                            className="w-16 h-16 object-cover rounded-lg border border-black"
                          />
                          <div>
                            <div className="font-bold text-black">{selectedHeartItem.name}</div>
                            <div className="text-gray-600">{selectedHeartItem.brand}</div>
                            <Badge className={`px-2 py-1 text-xs ${
                              selectedHeartItem.priority === 'high' ? 'bg-red-100 text-red-800' :
                              selectedHeartItem.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {selectedHeartItem.priority.toUpperCase()} PRIORITY
                            </Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded-lg text-center">
                            <div className="font-bold text-black">{selectedHeartItem.daysSinceAdded}</div>
                            <div className="text-sm text-gray-600">Days in Wishlist</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg text-center">
                            <div className="font-bold text-black">
                              {selectedHeartItem.inStock ? 'Available' : 'Out of Stock'}
                            </div>
                            <div className="text-sm text-gray-600">Current Status</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Settings className="h-5 w-5" />
                        Wishlist Settings
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Price Alerts</span>
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Stock Notifications</span>
                          <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Collection</span>
                          <Badge className="bg-gray-100 text-gray-700">Summer 2025</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">Priority Level</span>
                          <Badge className={`${
                            selectedHeartItem.priority === 'high' ? 'bg-red-100 text-red-800' :
                            selectedHeartItem.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {selectedHeartItem.priority.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => setHeartDetailsStep(2)} className="bg-black text-white px-8 py-2">
                      View Collection Management
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Collection Management */}
              {heartDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Advanced Collection Management</h3>
                    <p className="text-gray-600 mb-6">
                      Sophisticated collection organization with themed groupings, seasonal categorization, 
                      and intelligent curation for optimal wishlist management and discovery.
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Folder className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">My Collections</h4>
                      <div className="text-2xl font-bold text-black mb-1">8</div>
                      <div className="text-xs text-gray-600">Active Collections</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Heart className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">Total Items</h4>
                      <div className="text-2xl font-bold text-black mb-1">47</div>
                      <div className="text-xs text-gray-600">Wishlist Items</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">This Month</h4>
                      <div className="text-2xl font-bold text-black mb-1">12</div>
                      <div className="text-xs text-gray-600">Items Added</div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black text-center">
                      <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Star className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-2">High Priority</h4>
                      <div className="text-2xl font-bold text-black mb-1">6</div>
                      <div className="text-xs text-gray-600">Must-Have Items</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Folder className="h-5 w-5" />
                        Collection Categories
                      </h4>
                      <div className="space-y-4">
                        {[
                          { name: 'Summer 2025', items: 12, color: 'bg-blue-100 text-blue-800' },
                          { name: 'Work Essentials', items: 8, color: 'bg-gray-100 text-gray-800' },
                          { name: 'Evening Wear', items: 6, color: 'bg-purple-100 text-purple-800' },
                          { name: 'Investment Pieces', items: 15, color: 'bg-green-100 text-green-800' },
                          { name: 'Sale Watching', items: 6, color: 'bg-red-100 text-red-800' }
                        ].map((collection, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Folder className="h-5 w-5 text-gray-600" />
                                <div>
                                  <div className="font-medium text-black">{collection.name}</div>
                                  <div className="text-sm text-gray-600">{collection.items} items</div>
                                </div>
                              </div>
                              <Badge className={collection.color}>{collection.name === 'Summer 2025' ? 'CURRENT' : 'ACTIVE'}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Settings className="h-5 w-5" />
                        Collection Management
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="font-medium text-black mb-2">Move to Collection</div>
                          <div className="grid grid-cols-2 gap-2">
                            {['Work Essentials', 'Investment Pieces', 'Evening Wear', 'Sale Watching'].map((collection) => (
                              <Button key={collection} size="sm" variant="outline" className="text-xs">
                                {collection}
                              </Button>
                            ))}
                          </div>
                        </div>
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="font-medium text-black mb-2">Quick Actions</div>
                          <div className="space-y-2">
                            <Button className="w-full bg-black text-white text-xs py-2">
                              <Star className="w-3 h-3 mr-2" />
                              Mark as Favorite
                            </Button>
                            <Button variant="outline" className="w-full text-xs py-2">
                              <Calendar className="w-3 h-3 mr-2" />
                              Set Reminder
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setHeartDetailsStep(1)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Overview
                    </Button>
                    <Button onClick={() => setHeartDetailsStep(3)} className="bg-black text-white px-8 py-2">
                      View Priority Optimization
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Priority Optimization */}
              {heartDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Priority Optimization System</h3>
                    <p className="text-gray-600 mb-6">
                      Intelligent priority management with AI-powered ranking, seasonal optimization, 
                      and strategic purchase planning for maximum value and satisfaction.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                      <Star className="h-5 w-5" />
                      Priority Analysis
                    </h4>
                    <div className="grid grid-cols-3 gap-6">
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-center">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <AlertCircle className="h-8 w-8 text-white" />
                        </div>
                        <h5 className="font-bold text-black mb-2">High Priority</h5>
                        <div className="text-2xl font-bold text-red-600 mb-1">6</div>
                        <div className="text-sm text-gray-600">Must-have items</div>
                      </div>
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                        <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Clock className="h-8 w-8 text-white" />
                        </div>
                        <h5 className="font-bold text-black mb-2">Medium Priority</h5>
                        <div className="text-2xl font-bold text-yellow-600 mb-1">23</div>
                        <div className="text-sm text-gray-600">Consider later</div>
                      </div>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="h-8 w-8 text-white" />
                        </div>
                        <h5 className="font-bold text-black mb-2">Low Priority</h5>
                        <div className="text-2xl font-bold text-green-600 mb-1">18</div>
                        <div className="text-sm text-gray-600">Future wishlist</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Priority Factors
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Investment Score</span>
                            <span className="text-black font-bold">{selectedHeartItem.investmentScore}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: `${selectedHeartItem.investmentScore}%`}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Trend Relevance</span>
                            <span className="text-black font-bold">{selectedHeartItem.trendScore}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: `${selectedHeartItem.trendScore}%`}}></div>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-black font-medium">Personal Style Match</span>
                            <span className="text-black font-bold">92%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full" style={{width: '92%'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Optimization Recommendations
                      </h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Upgrade Priority</div>
                              <div className="text-sm text-gray-600">Consider moving to high priority based on investment potential</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Seasonal Timing</div>
                              <div className="text-sm text-gray-600">Best purchase window: Fall 2025 for maximum savings</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <div className="flex items-start gap-3">
                            <Bell className="h-5 w-5 text-yellow-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-black">Price Monitoring</div>
                              <div className="text-sm text-gray-600">Enable alerts for 15% discount threshold</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setHeartDetailsStep(2)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Collection Management
                    </Button>
                    <Button onClick={() => setHeartDetailsStep(4)} className="bg-black text-white px-8 py-2">
                      View Smart Tracking
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Smart Tracking */}
              {heartDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-black mb-4">Smart Tracking Intelligence</h3>
                    <p className="text-gray-600 mb-6">
                      Advanced tracking system with behavioral analytics, preference learning, 
                      and intelligent recommendations for optimal wishlist management and discovery.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Brain className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Behavioral Analytics</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• View pattern analysis</li>
                        <li>• Purchase behavior tracking</li>
                        <li>• Preference evolution monitoring</li>
                        <li>• Seasonal trend detection</li>
                        <li>• Brand loyalty insights</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Rocket className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Smart Recommendations</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Personalized suggestions</li>
                        <li>• Similar item discovery</li>
                        <li>• Complementary piece matching</li>
                        <li>• Budget optimization alerts</li>
                        <li>• Trend forecasting updates</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-bold text-black mb-3">Automated Actions</h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Auto-priority adjustments</li>
                        <li>• Smart price alerts</li>
                        <li>• Stock notifications</li>
                        <li>• Collection organization</li>
                        <li>• Reminder scheduling</li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Tracking Analytics
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Engagement Patterns</div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Most Viewed</div>
                              <div className="font-medium text-black">Evening wear items</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Peak Activity</div>
                              <div className="font-medium text-black">Weekend mornings</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Avg. Time</div>
                              <div className="font-medium text-black">3.2 min per item</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Return Rate</div>
                              <div className="font-medium text-black">67% revisit items</div>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Purchase Predictions</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Next 30 days</span>
                              <span className="font-medium text-green-600">High likelihood</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Seasonal window</span>
                              <span className="font-medium text-black">Fall 2025</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Budget alignment</span>
                              <span className="font-medium text-green-600">94% match</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-black">
                      <h4 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                        <Settings className="h-5 w-5" />
                        Tracking Preferences
                      </h4>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <div className="font-medium text-black">Smart Notifications</div>
                            <Badge className="bg-green-100 text-green-800 text-xs">Enabled</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Get intelligent alerts for price drops and restocks</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <div className="font-medium text-black">Behavioral Learning</div>
                            <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                          </div>
                          <div className="text-sm text-gray-600">AI learns from your browsing and purchase patterns</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <div className="font-medium text-black">Auto-Organization</div>
                            <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                          </div>
                          <div className="text-sm text-gray-600">Automatically organize items by season and style</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-6">
                    <Button onClick={() => setHeartDetailsStep(3)} variant="outline" className="px-8 py-2 border-black">
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Back to Priority Optimization
                    </Button>
                    <div className="flex gap-4">
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Wishlist Settings Updated",
                            description: "Advanced tracking and priority settings have been optimized for this item.",
                          });
                          setShowHeartDetails(false);
                        }} 
                        className="bg-black text-white px-8 py-2"
                      >
                        <Heart className="w-4 h-4 mr-2" />
                        Apply Settings
                      </Button>
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Wishlist Report Generated",
                            description: "Comprehensive tracking analytics and management insights report created.",
                          });
                          setShowHeartDetails(false);
                        }} 
                        className="bg-white text-black border border-black px-8 py-2"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export Analytics
                      </Button>
                    </div>
                  </div>

                  {/* Management Summary */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                      <BookmarkCheck className="h-5 w-5" />
                      Wishlist Management Summary
                    </h4>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{selectedHeartItem.priority.toUpperCase()}</div>
                        <div className="text-sm text-gray-600">Priority Level</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">8</div>
                        <div className="text-sm text-gray-600">Collections</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">92%</div>
                        <div className="text-sm text-gray-600">Style Match</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">A+</div>
                        <div className="text-sm text-gray-600">Management Grade</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function getActiveModeDescription(mode: string): string {
  const descriptions: Record<string, string> = {
    quantum: "Quantum entanglement scanning at molecular level with 99.97% precision",
    neural: "847 billion parameter neural network processing global fashion data",
    global: "Real-time tracking of 2.4M outfits across 847 cities worldwide",
    dna: "Genetic-level style profiling with 99.99% accuracy using fashion DNA",
    prediction: "18-month trend forecasting with 94.7% accuracy using deep learning",
    intelligence: "Processing $2.4B in fashion transactions per second for market intel",
    hologram: "3D holographic visualization and augmented reality fashion experience",
    ai: "Advanced AI concierge providing personalized fashion intelligence"
  };
  return descriptions[mode] || "Advanced fashion intelligence system active";
}

function getActiveModeStats(mode: string): Array<{value: string, label: string}> {
  const stats: Record<string, Array<{value: string, label: string}>> = {
    quantum: [
      { value: "847K", label: "Quantum States" },
      { value: "99.97%", label: "Entanglement" },
      { value: "14.7K/s", label: "Scan Rate" },
      { value: "∞", label: "Superposition" }
    ],
    neural: [
      { value: "847B", label: "Parameters" },
      { value: "127", label: "Neural Layers" },
      { value: "99.94%", label: "Recognition" },
      { value: "2.4TB/s", label: "Processing" }
    ],
    global: [
      { value: "847", label: "Cities" },
      { value: "2.4M", label: "Outfits" },
      { value: "99.8%", label: "Coverage" },
      { value: "847ms", label: "Response" }
    ],
    dna: [
      { value: "847K", label: "DNA Strands" },
      { value: "99.99%", label: "Precision" },
      { value: "100%", label: "Complete" },
      { value: "∞", label: "Combinations" }
    ],
    prediction: [
      { value: "18mo", label: "Forecast" },
      { value: "94.7%", label: "Accuracy" },
      { value: "847", label: "Networks" },
      { value: "∞", label: "Scenarios" }
    ],
    intelligence: [
      { value: "$2.4B", label: "Per Second" },
      { value: "847B", label: "Market Cap" },
      { value: "97.3%", label: "Accuracy" },
      { value: "∞", label: "Data Points" }
    ],
    hologram: [
      { value: "3D", label: "Visualization" },
      { value: "AR/VR", label: "Reality" },
      { value: "∞", label: "Angles" },
      { value: "HD", label: "Resolution" }
    ],
    ai: [
      { value: "24/7", label: "Available" },
      { value: "∞", label: "Knowledge" },
      { value: "1ms", label: "Response" },
      { value: "100%", label: "Personal" }
    ]
  };
  return stats[mode] || [];
}

function getAdvancedScore(mode: string): string {
  const scores: Record<string, string> = {
    quantum: "Quantum: 99.97%",
    neural: "Neural: 94.3%",
    global: "Global: #1",
    dna: "DNA: 99.99%",
    prediction: "Future: +847%",
    intelligence: "Intel: $2.4B",
    hologram: "3D: Active",
    ai: "AI: 100%"
  };
  return scores[mode] || "Advanced";
}

// Handler for Export Report Details modal
const handleExportReportDetails = () => {
  setShowExportReportDetails(true);
  setExportReportDetailsStep(1);
};

// Handler for Shoppable Post Details modal
const handleShoppablePostDetails = (post: any) => {
  setSelectedShoppablePost(post);
  setShowShoppablePostDetails(true);
  setShoppablePostDetailsStep(1);
};

// Handler for Wishlist Export Details modal
const handleWishlistExportDetails = () => {
  setShowWishlistExportDetails(true);
  setWishlistExportDetailsStep(1);
};

// Handler for Share Post Details modal
const handleSharePostDetails = (post: any) => {
  setSelectedSharePost(post);
  setShowSharePostDetails(true);
  setSharePostDetailsStep(1);
};

// Handler for Wishlist Item Details modal
const handleWishlistItemDetails = (item: any) => {
  setSelectedWishlistItem(item);
  setShowWishlistItemDetails(true);
  setWishlistItemDetailsStep(1);
};

// Handler for Heart Details modal
const handleHeartDetails = (item: any) => {
  setSelectedHeartItem(item);
  setShowHeartDetails(true);
  setHeartDetailsStep(1);
};