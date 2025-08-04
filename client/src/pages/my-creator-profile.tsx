import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  User, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, ChevronRight, Plus, Edit, Camera, Video, Image,
  Gift, Sparkles, TrendingUp, Star, Eye, Lock, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy, Send,
  Coffee, Shirt, Watch, Headphones, Palette, Package,
  Check, Circle, HandHeart, BarChart, BarChart3, Activity, Briefcase,
  Clock, Flame, BookOpen, Link2, ThumbsUp, Bell, MessageSquare, 
  ChevronUp, ChevronDown, PlayCircle, Radio, Megaphone, Mic,
  FileText, Hash, AtSign, AlertCircle, ArrowUpRight,
  Lightbulb, TrendingDown, Bookmark, Download, RefreshCw,
  ChevronLeft, Play, Scissors, Wand2, Scan, Layers, Wind,
  Smartphone, Monitor, MapPin, Thermometer, Cloudy, Sun,
  Zap as Lightning, Fingerprint, QrCode, Gauge, Cpu,
  Network, Sparkle, Rainbow, Shuffle, Filter, Search
} from "lucide-react";
import { motion } from "framer-motion";

export default function MyCreatorProfile() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("posts");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [createType, setCreateType] = useState("");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [profileData, setProfileData] = useState({
    displayName: "Your Creator Profile",
    username: "@yourhandle",
    bio: "Fashion creator, style innovator, and trendsetter. 🌟 Building the future of fashion on Ultra."
  });

  // Mock data for shop items
  const shopItems = [
    {
      id: 1,
      name: "Vintage Denim Jacket",
      category: "Outerwear",
      price: 89,
      originalPrice: 120,
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
      rating: 4.8,
      onSale: true
    },
    {
      id: 2,
      name: "Silk Scarf Collection",
      category: "Accessories",
      price: 45,
      image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400",
      rating: 4.9,
      onSale: false
    },
    {
      id: 3,
      name: "Designer Handbag",
      category: "Bags",
      price: 320,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      rating: 4.7,
      onSale: false
    },
    {
      id: 4,
      name: "Sustainable Sneakers",
      category: "Footwear",
      price: 155,
      originalPrice: 200,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
      rating: 4.6,
      onSale: true
    }
  ];

  // Mock data for NFTs
  const nfts = [
    {
      id: 1,
      name: "Fashion Forward #001",
      price: "2.5",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
      rarity: "Ultra Rare",
      edition: 1
    },
    {
      id: 2,
      name: "Runway Dreams #005",
      price: "1.8",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
      rarity: "Rare",
      edition: 5
    },
    {
      id: 3,
      name: "Style Icon #012",
      price: "3.2",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400",
      rarity: "Legendary",
      edition: 12
    }
  ];

  // Mock data for fundraisers
  const fundraisers = [
    {
      id: 1,
      title: "Sustainable Fashion Initiative",
      description: "Supporting eco-friendly fashion brands and sustainable manufacturing processes.",
      goal: 50000,
      raised: 32500,
      percentage: 65,
      backers: 234,
      daysLeft: 12
    },
    {
      id: 2,
      title: "Fashion Education Fund",
      description: "Providing scholarships for aspiring fashion designers from underrepresented communities.",
      goal: 25000,
      raised: 18750,
      percentage: 75,
      backers: 156,
      daysLeft: 8
    }
  ];

  // Mock data for challenges
  const challenges = [
    {
      id: 1,
      title: "30-Day Style Challenge",
      description: "Create a unique outfit every day for 30 days using sustainable fashion choices.",
      reward: "500 EMMA",
      participants: 1247,
      timeLeft: "5 days"
    },
    {
      id: 2,
      title: "Vintage Remix Contest",
      description: "Transform vintage pieces into modern looks and share your creativity.",
      reward: "300 EMMA",
      participants: 892,
      timeLeft: "12 days"
    },
    {
      id: 3,
      title: "Designer Collaboration",
      description: "Partner with emerging designers to create exclusive fashion content.",
      reward: "1000 EMMA",
      participants: 456,
      timeLeft: "18 days"
    }
  ];

  // Mock data for chat rooms
  const chatRooms = [
    {
      id: 1,
      name: "Fashion Talk",
      members: 234,
      lastActive: "2 min ago"
    },
    {
      id: 2,
      name: "Styling Tips",
      members: 189,
      lastActive: "5 min ago"
    },
    {
      id: 3,
      name: "Sustainable Fashion",
      members: 156,
      lastActive: "8 min ago"
    },
    {
      id: 4,
      name: "Designer Spotlight",
      members: 98,
      lastActive: "15 min ago"
    }
  ];

  // Mock data for charity initiatives
  const charityInitiatives = [
    {
      id: 1,
      title: "Clean Water Fashion",
      description: "Providing clean water access through fashion industry partnerships and sustainable practices.",
      category: "Water Access",
      raised: 45000,
      peopleHelped: 2340,
      impactPercentage: 78
    },
    {
      id: 2,
      title: "Education Through Style",
      description: "Supporting educational programs in developing communities through fashion workshops.",
      category: "Education",
      raised: 28500,
      peopleHelped: 1560,
      impactPercentage: 65
    }
  ];

  // Button click handlers
  const handleChangeCover = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        toast({
          title: "Cover photo updated",
          description: "Your new cover photo has been uploaded successfully.",
        });
      }
    };
    input.click();
  };

  const handleChangeProfilePic = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        toast({
          title: "Profile picture updated",
          description: "Your new profile picture has been uploaded successfully.",
        });
      }
    };
    input.click();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: profileData.displayName,
        text: `Check out my creator profile on FashionSense!`,
        url: window.location.href,
      }).catch(() => {
        // User cancelled or error
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Profile link has been copied to your clipboard.",
      });
    }
  };

  const handleExport = () => {
    toast({
      title: "Export started",
      description: "Your analytics data is being prepared for download.",
    });
  };

  const handleNewDeal = () => {
    toast({
      title: "Create brand deal",
      description: "Opening brand partnership form...",
    });
  };

  const handleScheduleEvent = () => {
    toast({
      title: "Schedule event",
      description: "Opening event scheduler...",
    });
  };

  const handleGoLive = () => {
    toast({
      title: "Going live",
      description: "Setting up your live stream...",
    });
  };

  const handleButtonClick = (action: string) => {
    toast({
      title: action,
      description: `${action} feature coming soon!`,
    });
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Show auth prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Sign In Required</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-6">
              Please sign in to access your creator profile and manage your content.
            </p>
            <Button 
              className="w-full" 
              onClick={() => window.location.href = '/api/login'}
            >
              <User className="mr-2 h-4 w-4" />
              Sign In with Replit
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Mock profile data
  const profile = {
    username: "@yourhandle",
    displayName: "Your Creator Profile",
    bio: "Fashion creator, style innovator, and trendsetter. 🌟 Building the future of fashion on Ultra.",
    profileImage: "/api/placeholder/150/150",
    coverImage: "/api/placeholder/1200/400",
    isVerified: true,
    followerCount: 125432,
    followingCount: 892,
    postCount: 342,
    tokenSymbol: "STYLE",
    walletAddress: "0x1234...5678",
    balance: "12,345 STYLE",
    marketCap: "$2.4M",
    holders: 8932,
    joinedAt: "2024"
  };

  const posts = [
    {
      id: 1,
      type: "photo",
      content: "New collection dropping soon! Get ready for sustainable luxury 🌿✨",
      media: ["/api/placeholder/400/400"],
      likes: 12453,
      comments: 342,
      shares: 89,
      saves: 567,
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      type: "video",
      content: "Behind the scenes of our latest photoshoot 📸",
      media: ["/api/placeholder/400/600"],
      likes: 8932,
      comments: 156,
      shares: 45,
      saves: 234,
      timestamp: "5 hours ago"
    }
  ];

  const products = [
    { id: 1, name: "Signature Hoodie", price: "$89", image: "/api/placeholder/200/200", sales: 234 },
    { id: 2, name: "Limited Edition Tee", price: "$49", image: "/api/placeholder/200/200", sales: 567 },
    { id: 3, name: "Designer Bag", price: "$299", image: "/api/placeholder/200/200", sales: 89 },
    { id: 4, name: "Exclusive NFT", price: "0.5 ETH", image: "/api/placeholder/200/200", sales: 45 }
  ];



  return (
    <div className="min-h-screen bg-white text-black">
      {/* Cover Image */}
      <div className="relative h-96 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-6 right-6">
          <Button onClick={handleChangeCover} className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
            <Camera className="h-4 w-4 mr-2" />
            Change Cover
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="container max-w-6xl mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white rounded-xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-200">
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity" />
              <Avatar className="relative h-32 w-32 border-3 border-white shadow-lg">
                <AvatarImage src={profile.profileImage} />
                <AvatarFallback className="bg-black text-white text-xl font-semibold">YP</AvatarFallback>
              </Avatar>
              <Button onClick={handleChangeProfilePic} size="icon" className="absolute bottom-1 right-1 h-8 w-8 rounded-full bg-black text-white hover:bg-gray-800 shadow-md transition-all hover:scale-105">
                <Camera className="h-4 w-4" />
              </Button>
              <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 h-5 w-5 rounded-full border-3 border-white" />
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3 mb-2 border-2 border-black rounded-lg p-4">
                <h1 className="text-3xl font-bold tracking-tight">{profile.displayName}</h1>
                <Verified className="h-6 w-6 text-black fill-current" />
                <Badge className="bg-black text-white px-3 py-1 text-sm font-medium">{profile.tokenSymbol} Creator</Badge>
              </div>
              <p className="text-gray-600 mb-2 font-medium">{profile.username}</p>
              <p className="text-base text-gray-700 leading-relaxed mb-4 max-w-2xl">{profile.bio}</p>
              
              <div className="flex flex-wrap gap-8">
                <div className="text-center">
                  <span className="block text-2xl font-bold">{profile.followerCount.toLocaleString()}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-wide">Followers</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold">{profile.followingCount.toLocaleString()}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-wide">Following</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold">{profile.postCount}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-wide">Posts</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setShowEditProfile(true)} className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
              <Button onClick={() => setShowSettings(true)} variant="outline" className="border-2 border-black text-black hover:bg-gray-50 px-5 py-2 rounded-lg font-medium transition-all">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button onClick={handleShare} variant="outline" className="border-2 border-black text-black hover:bg-gray-50 px-5 py-2 rounded-lg font-medium transition-all">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Creator Token & Wallet Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <Card className="bg-white border-2 border-black hover:shadow-md group transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Creator Token</span>
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-black group-hover:text-white transition-all">
                    <Coins className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-black mb-1">{profile.tokenSymbol}</p>
                <p className="text-xs text-gray-600">Market Cap: {profile.marketCap}</p>
                <div className="mt-2 flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-600 font-medium">+24.5% (24h)</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-black hover:shadow-md group transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Wallet Balance</span>
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-black group-hover:text-white transition-all">
                    <Wallet className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-black mb-1">{profile.balance}</p>
                <p className="text-xs text-gray-600">{profile.holders} holders</p>
                <Progress value={75} className="mt-2 h-1 bg-gray-100" />
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-black hover:shadow-md group transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Earnings</span>
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-black group-hover:text-white transition-all">
                    <DollarSign className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-black mb-1">$48,234</p>
                <p className="text-xs text-gray-600">+12.5% this month</p>
                <div className="mt-2 flex items-center gap-2">
                  <Sparkles className="h-3 w-3 text-yellow-500" />
                  <span className="text-xs text-gray-600 font-medium">Top 5% earner</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-black hover:shadow-md group transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement Rate</span>
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-black group-hover:text-white transition-all">
                    <Heart className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-black mb-1">8.7%</p>
                <p className="text-xs text-gray-600">Above average</p>
                <div className="mt-2 flex items-center gap-1">
                  {[1,2,3,4,5].map((i) => (
                    <div key={i} className={`h-1 w-5 rounded ${i <= 4 ? 'bg-black' : 'bg-gray-200'}`} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fashion AI Features Section */}
          <div className="mt-8 bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50 p-6 rounded-xl border-2 border-black">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Fashion AI Studio</h3>
                <p className="text-gray-600">Cutting-edge tools for creators and style enthusiasts</p>
              </div>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1">
                <Cpu className="h-3 w-3 mr-1" />
                AI Powered
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Virtual Try-On */}
              <Card className="bg-white border-2 border-black hover:shadow-lg transition-all group cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-full p-3 w-12 h-12 mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Monitor className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-bold text-sm mb-1">Virtual Try-On</h4>
                  <p className="text-xs text-gray-600">See how outfits look on you</p>
                </CardContent>
              </Card>

              {/* AI Style Assistant */}
              <Card className="bg-white border-2 border-black hover:shadow-lg transition-all group cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="bg-gradient-to-br from-pink-500 to-red-500 rounded-full p-3 w-12 h-12 mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Wand2 className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-bold text-sm mb-1">AI Stylist</h4>
                  <p className="text-xs text-gray-600">Personal styling recommendations</p>
                </CardContent>
              </Card>

              {/* Outfit Scanner */}
              <Card className="bg-white border-2 border-black hover:shadow-lg transition-all group cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-full p-3 w-12 h-12 mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Scan className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-bold text-sm mb-1">Outfit Scanner</h4>
                  <p className="text-xs text-gray-600">Identify & shop any look</p>
                </CardContent>
              </Card>

              {/* Color Palette Generator */}
              <Card className="bg-white border-2 border-black hover:shadow-lg transition-all group cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full p-3 w-12 h-12 mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Palette className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-bold text-sm mb-1">Color Harmony</h4>
                  <p className="text-xs text-gray-600">Perfect color combinations</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                <Camera className="h-4 w-4 mr-2" />
                Start Fashion Shoot
              </Button>
              <Button variant="outline" className="border-2 border-black hover:bg-gray-50">
                <QrCode className="h-4 w-4 mr-2" />
                QR Style Share
              </Button>
              <Button variant="outline" className="border-2 border-black hover:bg-gray-50">
                <Layers className="h-4 w-4 mr-2" />
                Layer Looks
              </Button>
              <Button variant="outline" className="border-2 border-black hover:bg-gray-50">
                <Lightning className="h-4 w-4 mr-2" />
                Trend Pulse
              </Button>
            </div>
          </div>

          {/* Interactive Fashion Features */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Weather-Based Styling */}
            <Card className="bg-white border-2 border-black hover:shadow-lg transition-all">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Thermometer className="h-5 w-5 text-blue-500" />
                    Smart Weather Styling
                  </CardTitle>
                  <Badge className="bg-blue-100 text-blue-700 text-xs">Live</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Sun className="h-6 w-6 text-yellow-500" />
                      <div>
                        <p className="font-medium text-sm">Today: 72°F Sunny</p>
                        <p className="text-xs text-gray-600">Perfect for light layers</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                      Get Outfit
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 bg-gray-50 rounded">
                      <Shirt className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                      <p className="text-xs text-gray-600">Light Top</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <Package className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                      <p className="text-xs text-gray-600">Denim</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <Shield className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                      <p className="text-xs text-gray-600">Sneakers</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Body Type & Style Analysis */}
            <Card className="bg-white border-2 border-black hover:shadow-lg transition-all">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Fingerprint className="h-5 w-5 text-purple-500" />
                    Personal Style DNA
                  </CardTitle>
                  <Badge className="bg-purple-100 text-purple-700 text-xs">AI Analysis</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm font-medium text-purple-700">Body Type</p>
                      <p className="text-xs text-gray-600 mt-1">Hourglass</p>
                    </div>
                    <div className="text-center p-3 bg-pink-50 rounded-lg">
                      <p className="text-sm font-medium text-pink-700">Style Profile</p>
                      <p className="text-xs text-gray-600 mt-1">Chic Minimalist</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Classic</span>
                      <div className="flex-1 mx-2 h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-purple-500 rounded-full" style={{width: '85%'}}></div>
                      </div>
                      <span className="text-xs font-medium">85%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Trendy</span>
                      <div className="flex-1 mx-2 h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-pink-500 rounded-full" style={{width: '72%'}}></div>
                      </div>
                      <span className="text-xs font-medium">72%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Bohemian</span>
                      <div className="flex-1 mx-2 h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-blue-500 rounded-full" style={{width: '45%'}}></div>
                      </div>
                      <span className="text-xs font-medium">45%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Real-Time Fashion Trends */}
          <div className="mt-6">
            <Card className="bg-white border-2 border-black">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Live Fashion Trends
                  </CardTitle>
                  <div className="flex gap-2">
                    <Badge className="bg-green-100 text-green-700 text-xs">Real-time</Badge>
                    <Button size="sm" variant="outline" className="border-black">
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Trending Now */}
                  <div>
                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                      <Flame className="h-4 w-4 text-red-500" />
                      Trending Now
                    </h4>
                    <div className="space-y-2">
                      {['Oversized Blazers', 'Chunky Gold Jewelry', 'Wide-Leg Trousers', 'Statement Earrings'].map((trend, i) => (
                        <div key={i} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{trend}</span>
                          <Badge className="bg-red-500 text-white text-xs">+{12 + i * 3}%</Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Color of the Week */}
                  <div>
                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                      <Rainbow className="h-4 w-4 text-purple-500" />
                      Color Spotlight
                    </h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg border border-emerald-200">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-emerald-500 rounded-full"></div>
                          <div>
                            <p className="font-medium text-sm">Emerald Green</p>
                            <p className="text-xs text-gray-600">Color of the week</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {['#10B981', '#F59E0B', '#8B5CF6', '#EF4444'].map((color, i) => (
                          <div key={i} className="aspect-square rounded-lg" style={{backgroundColor: color}}></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Celebrity Influence */}
                  <div>
                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      Celebrity Impact
                    </h4>
                    <div className="space-y-2">
                      {[
                        {name: 'Zendaya', item: 'Vintage Band Tee', impact: '+45%'},
                        {name: 'Harry Styles', item: 'Pearl Necklace', impact: '+38%'},
                        {name: 'Bella Hadid', item: 'Low-Rise Jeans', impact: '+29%'}
                      ].map((celeb, i) => (
                        <div key={i} className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                          <div>
                            <p className="text-sm font-medium">{celeb.name}</p>
                            <p className="text-xs text-gray-600">{celeb.item}</p>
                          </div>
                          <Badge className="bg-yellow-500 text-white text-xs">{celeb.impact}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Virtual Closet & Fashion Challenges */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Virtual Closet Management */}
            <Card className="bg-white border-2 border-black">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Package className="h-5 w-5 text-indigo-500" />
                    Virtual Closet
                  </CardTitle>
                  <Badge className="bg-indigo-100 text-indigo-700 text-xs">342 Items</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Closet Categories */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      {name: 'Tops', count: 87, icon: Shirt, color: 'bg-blue-500'},
                      {name: 'Bottoms', count: 45, icon: Package, color: 'bg-green-500'},
                      {name: 'Shoes', count: 32, icon: Shield, color: 'bg-purple-500'},
                      {name: 'Accessories', count: 178, icon: Watch, color: 'bg-pink-500'}
                    ].map((category, i) => (
                      <div key={i} className="text-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                        <div className={`${category.color} rounded-full p-2 w-8 h-8 mx-auto mb-2 flex items-center justify-center`}>
                          <category.icon className="h-4 w-4 text-white" />
                        </div>
                        <p className="text-xs font-medium">{category.name}</p>
                        <p className="text-xs text-gray-500">{category.count}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quick Outfit Generator */}
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-sm">Smart Outfit Generator</h4>
                      <Button size="sm" className="bg-indigo-500 hover:bg-indigo-600 text-white">
                        <Shuffle className="h-3 w-3 mr-1" />
                        Generate
                      </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white p-2 rounded text-center">
                        <div className="w-8 h-8 bg-gray-200 rounded mx-auto mb-1"></div>
                        <p className="text-xs text-gray-600">Silk Blouse</p>
                      </div>
                      <div className="bg-white p-2 rounded text-center">
                        <div className="w-8 h-8 bg-gray-200 rounded mx-auto mb-1"></div>
                        <p className="text-xs text-gray-600">High Waist Jeans</p>
                      </div>
                      <div className="bg-white p-2 rounded text-center">
                        <div className="w-8 h-8 bg-gray-200 rounded mx-auto mb-1"></div>
                        <p className="text-xs text-gray-600">Ankle Boots</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-black flex-1">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Item
                    </Button>
                    <Button size="sm" variant="outline" className="border-black flex-1">
                      <Search className="h-3 w-3 mr-1" />
                      Browse
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fashion Challenges */}
            <Card className="bg-white border-2 border-black">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    Active Challenges
                  </CardTitle>
                  <Badge className="bg-yellow-100 text-yellow-700 text-xs">3 Active</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Challenge List */}
                  {[
                    {
                      name: 'Sustainable Style Week',
                      description: 'Create 7 outfits using only eco-friendly pieces',
                      progress: 4,
                      total: 7,
                      reward: '500 ULTRA tokens',
                      color: 'bg-green-500',
                      deadline: '3 days left'
                    },
                    {
                      name: 'Vintage Revival',
                      description: 'Style modern looks with vintage accessories',
                      progress: 2,
                      total: 5,
                      reward: '300 ULTRA tokens',
                      color: 'bg-purple-500',
                      deadline: '1 week left'
                    },
                    {
                      name: 'Color Clash Master',
                      description: 'Create bold looks with unexpected color combinations',
                      progress: 1,
                      total: 3,
                      reward: '200 ULTRA tokens',
                      color: 'bg-pink-500',
                      deadline: '5 days left'
                    }
                  ].map((challenge, i) => (
                    <div key={i} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-sm">{challenge.name}</h4>
                          <p className="text-xs text-gray-600 mb-2">{challenge.description}</p>
                        </div>
                        <Badge className="bg-yellow-500 text-white text-xs">{challenge.reward}</Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-600">Progress: {challenge.progress}/{challenge.total}</span>
                          <span className="text-xs text-gray-500">{challenge.deadline}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`${challenge.color} h-2 rounded-full`} 
                            style={{width: `${(challenge.progress / challenge.total) * 100}%`}}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Join New Challenge */}
                  <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Join New Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fashion Discovery & Social Feed */}
          <div className="mt-6">
            <Card className="bg-white border-2 border-black">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Eye className="h-5 w-5 text-blue-500" />
                    Fashion Discovery Feed
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-black">
                      <Filter className="h-3 w-3 mr-1" />
                      Filter
                    </Button>
                    <Button size="sm" variant="outline" className="border-black">
                      <Bookmark className="h-3 w-3 mr-1" />
                      Saved
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      creator: '@fashionista_maya',
                      image: '/api/placeholder/200/250',
                      title: 'Layered Fall Look',
                      tags: ['Autumn', 'Layers', 'Casual'],
                      likes: 234,
                      saves: 45
                    },
                    {
                      creator: '@stylegenius',
                      image: '/api/placeholder/200/250',
                      title: 'Business Chic',
                      tags: ['Professional', 'Modern', 'Power'],
                      likes: 189,
                      saves: 67
                    },
                    {
                      creator: '@vintage_vibes',
                      image: '/api/placeholder/200/250',
                      title: 'Retro Romance',
                      tags: ['Vintage', 'Romantic', 'Soft'],
                      likes: 156,
                      saves: 32
                    },
                    {
                      creator: '@street_style_star',
                      image: '/api/placeholder/200/250',
                      title: 'Urban Edge',
                      tags: ['Streetwear', 'Bold', 'Urban'],
                      likes: 298,
                      saves: 78
                    }
                  ].map((look, i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-lg mb-3">
                        <img 
                          src={look.image} 
                          alt={look.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all">
                          <div className="absolute top-2 right-2 bg-white/90 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Bookmark className="h-3 w-3 text-gray-700" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-1">{look.title}</p>
                        <p className="text-xs text-gray-600 mb-2">{look.creator}</p>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {look.tags.map((tag, j) => (
                            <Badge key={j} className="bg-gray-100 text-gray-700 text-xs">{tag}</Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {look.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <Bookmark className="h-3 w-3" />
                              {look.saves}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div className="mt-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-8 bg-white border-2 border-black rounded-lg p-1.5 shadow-sm">
              <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <Video className="h-4 w-4 mr-1.5" />
                Posts
              </TabsTrigger>
              <TabsTrigger value="shop" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <ShoppingBag className="h-4 w-4 mr-1.5" />
                Shop
              </TabsTrigger>
              <TabsTrigger value="nfts" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <Sparkles className="h-4 w-4 mr-1.5" />
                NFTs
              </TabsTrigger>
              <TabsTrigger value="tokens" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <Coins className="h-4 w-4 mr-1.5" />
                Tokens
              </TabsTrigger>
              <TabsTrigger value="fundraisers" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <Target className="h-4 w-4 mr-1.5" />
                Fundraisers
              </TabsTrigger>
              <TabsTrigger value="challenges" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <Trophy className="h-4 w-4 mr-1.5" />
                Challenges
              </TabsTrigger>
              <TabsTrigger value="chat" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <MessageCircle className="h-4 w-4 mr-1.5" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="charity" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <HandHeart className="h-4 w-4 mr-1.5" />
                Charity
              </TabsTrigger>
            </TabsList>

            {/* Posts Tab */}
            <TabsContent value="posts">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <Card key={post.id} className="bg-white border-2 border-black hover:shadow-lg transition-all group">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img 
                          src={post.media[0]} 
                          alt="Post content"
                          className="w-full h-64 object-cover rounded-t-lg"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all rounded-t-lg" />
                        <div className="absolute top-3 right-3">
                          <div className="bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                            {post.type}
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="text-sm text-gray-800 mb-3 line-clamp-2">{post.content}</p>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              <span>{post.likes.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              <span>{post.comments}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Share2 className="h-4 w-4" />
                              <span>{post.shares}</span>
                            </div>
                          </div>
                          <span className="text-xs">{post.timestamp}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("post");
                    setShowCreateDialog(true);
                  }}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Post
                </Button>
              </div>
            </TabsContent>

            {/* Shop Tab */}
            <TabsContent value="shop">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {shopItems.map((item) => (
                  <Card key={item.id} className="bg-white border-2 border-black hover:shadow-lg transition-all group">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all rounded-t-lg" />
                        {item.onSale && (
                          <div className="absolute top-3 left-3">
                            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                              SALE
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-black mb-1">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {item.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">${item.originalPrice}</span>
                            )}
                            <span className="text-lg font-bold text-black">${item.price}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{item.rating}</span>
                          </div>
                        </div>
                        <Button className="w-full mt-3 bg-black hover:bg-gray-800 text-white" size="sm">
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("product");
                    setShowCreateDialog(true);
                  }}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Product
                </Button>
              </div>
            </TabsContent>

            {/* NFTs Tab */}
            <TabsContent value="nfts">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nfts.map((nft) => (
                  <Card key={nft.id} className="bg-white border-2 border-black hover:shadow-lg transition-all group">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img 
                          src={nft.image} 
                          alt={nft.name}
                          className="w-full h-64 object-cover rounded-t-lg"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-t-lg" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="bg-black/80 text-white p-3 rounded-lg">
                            <h3 className="font-semibold mb-1">{nft.name}</h3>
                            <p className="text-sm text-gray-200">Edition #{nft.edition}</p>
                          </div>
                        </div>
                        <div className="absolute top-3 right-3">
                          <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            NFT
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-sm text-gray-600">Current Price</p>
                            <p className="text-xl font-bold text-black">{nft.price} ETH</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Rarity</p>
                            <p className="text-sm font-medium text-purple-600">{nft.rarity}</p>
                          </div>
                        </div>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("nft");
                    setShowCreateDialog(true);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create NFT
                </Button>
              </div>
            </TabsContent>

            {/* Tokens Tab */}
            <TabsContent value="tokens">
              <div className="space-y-6">
                {/* Token Overview */}
                <Card className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-amber-500 text-white rounded-lg">
                        <Coins className="h-6 w-6" />
                      </div>
                      Emma Token (EMMA)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-amber-600 mb-2">$2.47</p>
                        <p className="text-sm text-gray-600">Current Price</p>
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="text-xs text-green-600 font-medium">+15.3%</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold text-amber-600 mb-2">50K</p>
                        <p className="text-sm text-gray-600">Total Supply</p>
                        <p className="text-xs text-gray-500 mt-1">25K in circulation</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold text-amber-600 mb-2">1,247</p>
                        <p className="text-sm text-gray-600">Holders</p>
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="text-xs text-green-600 font-medium">+8.2%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Token Utilities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gift className="h-5 w-5" />
                        Token Rewards
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">VIP Access</p>
                            <p className="text-sm text-gray-600">Exclusive content & events</p>
                          </div>
                          <div className="text-amber-600 font-bold">100 EMMA</div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">Private Chat</p>
                            <p className="text-sm text-gray-600">Direct messaging access</p>
                          </div>
                          <div className="text-amber-600 font-bold">250 EMMA</div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">Custom NFT</p>
                            <p className="text-sm text-gray-600">Personalized artwork</p>
                          </div>
                          <div className="text-amber-600 font-bold">500 EMMA</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wallet className="h-5 w-5" />
                        Token Distribution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Community Rewards</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                              <div className="w-16 h-2 bg-amber-500 rounded-full"></div>
                            </div>
                            <span className="text-sm font-medium">65%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Creator Reserve</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                              <div className="w-6 h-2 bg-blue-500 rounded-full"></div>
                            </div>
                            <span className="text-sm font-medium">25%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Partnerships</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            </div>
                            <span className="text-sm font-medium">10%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("token");
                    setShowCreateDialog(true);
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Manage Tokens
                </Button>
              </div>
            </TabsContent>

            {/* Fundraisers Tab */}
            <TabsContent value="fundraisers">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fundraisers.map((fundraiser) => (
                  <Card key={fundraiser.id} className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-bold mb-2">{fundraiser.title}</CardTitle>
                          <p className="text-sm text-gray-600">{fundraiser.description}</p>
                        </div>
                        <div className="p-2 bg-green-100 rounded-lg">
                          <Target className="h-5 w-5 text-green-600" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-600">Progress</span>
                            <span className="text-sm font-medium">{fundraiser.percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div 
                              className="bg-green-500 h-3 rounded-full transition-all duration-300"
                              style={{ width: `${fundraiser.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold text-green-600">${fundraiser.raised.toLocaleString()}</p>
                            <p className="text-xs text-gray-600">Raised</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-black">${fundraiser.goal.toLocaleString()}</p>
                            <p className="text-xs text-gray-600">Goal</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{fundraiser.backers} backers</span>
                          <span>{fundraiser.daysLeft} days left</span>
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white" size="sm">
                          Support Project
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("fundraiser");
                    setShowCreateDialog(true);
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Start Fundraiser
                </Button>
              </div>
            </TabsContent>

            {/* Challenges Tab */}
            <TabsContent value="challenges">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges.map((challenge) => (
                  <Card key={challenge.id} className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-bold">{challenge.title}</CardTitle>
                        <div className="p-2 bg-yellow-100 rounded-lg">
                          <Trophy className="h-5 w-5 text-yellow-600" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <p className="text-sm text-gray-600">{challenge.description}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-lg font-bold text-yellow-600">{challenge.reward}</p>
                            <p className="text-xs text-gray-600">Reward</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-black">{challenge.participants}</p>
                            <p className="text-xs text-gray-600">Participants</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-2">Ends in {challenge.timeLeft}</p>
                          <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white" size="sm">
                            Join Challenge
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("challenge");
                    setShowCreateDialog(true);
                  }}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Challenge
                </Button>
              </div>
            </TabsContent>

            {/* Chat Tab */}
            <TabsContent value="chat">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chat Rooms List */}
                <Card className="bg-white border-2 border-black lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Chat Rooms
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {chatRooms.map((room) => (
                        <div key={room.id} className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
                          <div>
                            <p className="font-medium">{room.name}</p>
                            <p className="text-sm text-gray-600">{room.members} members</p>
                          </div>
                          <div className="text-right">
                            <div className="w-3 h-3 bg-green-500 rounded-full mb-1"></div>
                            <p className="text-xs text-gray-500">{room.lastActive}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button 
                      onClick={() => {
                        setCreateType("chatroom");
                        setShowCreateDialog(true);
                      }}
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white" 
                      size="sm"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Room
                    </Button>
                  </CardContent>
                </Card>

                {/* Chat Interface */}
                <Card className="bg-white border-2 border-black lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold">Fashion Talk</p>
                          <p className="text-sm text-gray-600">234 members online</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="border-black">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 bg-gray-50 rounded-lg p-4 mb-4 overflow-y-auto">
                      <div className="space-y-4">
                        {/* Live Activity Banner */}
                        <div className="bg-green-100 border border-green-300 rounded-lg p-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium text-green-800">12 people are typing...</span>
                          </div>
                          <Badge className="bg-green-500 text-white">LIVE</Badge>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            M
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">Maya Chen</span>
                              <Badge variant="outline" className="text-xs">VIP Fan</Badge>
                              <span className="text-xs text-gray-500">2:30 PM</span>
                            </div>
                            <div className="bg-white p-3 rounded-lg border">
                              <p className="text-sm">Just got the new Jacquemus bag! The craftsmanship is incredible 😍</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-red-50">
                                  <Heart className="h-3 w-3 mr-1 text-red-500" />
                                  12
                                </Button>
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-blue-50">
                                  <MessageCircle className="h-3 w-3 mr-1 text-blue-500" />
                                  Reply
                                </Button>
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-yellow-50">
                                  <Star className="h-3 w-3 mr-1 text-yellow-500" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            A
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">Alex Rivera</span>
                              <Badge variant="outline" className="text-xs">Top Supporter</Badge>
                              <span className="text-xs text-gray-500">2:32 PM</span>
                            </div>
                            <div className="bg-white p-3 rounded-lg border">
                              <p className="text-sm">Which color did you get? I'm torn between the sage green and cream</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-red-50">
                                  <Heart className="h-3 w-3 mr-1 text-red-500" />
                                  8
                                </Button>
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-blue-50">
                                  <MessageCircle className="h-3 w-3 mr-1 text-blue-500" />
                                  Reply
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Voice Message */}
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            S
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">Sofia Martinez</span>
                              <Crown className="h-3 w-3 text-yellow-500" />
                              <span className="text-xs text-gray-500">2:35 PM</span>
                            </div>
                            <div className="bg-white p-3 rounded-lg border">
                              <div className="flex items-center gap-3">
                                <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-full">
                                  <Play className="h-3 w-3" />
                                </Button>
                                <div className="flex-1 bg-gray-200 rounded-full h-1">
                                  <div className="bg-blue-500 h-1 rounded-full w-1/3"></div>
                                </div>
                                <span className="text-xs text-gray-500">0:15</span>
                              </div>
                              <div className="flex items-center gap-2 mt-2">
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-red-50">
                                  <Heart className="h-3 w-3 mr-1 text-red-500" />
                                  24
                                </Button>
                                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs hover:bg-blue-50">
                                  <MessageCircle className="h-3 w-3 mr-1 text-blue-500" />
                                  Reply
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Poll Message */}
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            ET
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">Emma Thompson</span>
                              <Badge className="bg-purple-500 text-white text-xs">Creator</Badge>
                              <span className="text-xs text-gray-500">2:40 PM</span>
                            </div>
                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg border-2 border-purple-200">
                              <p className="text-sm font-medium mb-3">Quick poll: What's your favorite fall trend? 🍂</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between p-2 bg-white rounded hover:bg-gray-50 cursor-pointer">
                                  <span className="text-sm">Oversized blazers</span>
                                  <span className="text-xs text-gray-500">45%</span>
                                </div>
                                <div className="flex items-center justify-between p-2 bg-white rounded hover:bg-gray-50 cursor-pointer">
                                  <span className="text-sm">Chunky knits</span>
                                  <span className="text-xs text-gray-500">35%</span>
                                </div>
                                <div className="flex items-center justify-between p-2 bg-white rounded hover:bg-gray-50 cursor-pointer">
                                  <span className="text-sm">Statement boots</span>
                                  <span className="text-xs text-gray-500">20%</span>
                                </div>
                              </div>
                              <p className="text-xs text-gray-500 mt-2">89 votes • Poll ends in 2 hours</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Enhanced Chat Input */}
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Share your thoughts with the community..." 
                          className="flex-1 border-2 border-black focus:border-blue-500"
                        />
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Quick Actions Row */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="border-black">
                            <Camera className="h-3 w-3 mr-1" />
                            Photo
                          </Button>
                          <Button size="sm" variant="outline" className="border-black">
                            <Mic className="h-3 w-3 mr-1" />
                            Voice
                          </Button>
                          <Button size="sm" variant="outline" className="border-black">
                            <BarChart3 className="h-3 w-3 mr-1" />
                            Poll
                          </Button>
                          <Button size="sm" variant="outline" className="border-black">
                            <Gift className="h-3 w-3 mr-1" />
                            Gift
                          </Button>
                        </div>
                        
                        {/* Quick Emoji Reactions */}
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" className="hover:bg-red-50">
                            ❤️
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-yellow-50">
                            😍
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-blue-50">
                            🔥
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-green-50">
                            👏
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-purple-50">
                            ✨
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Charity Tab */}
            <TabsContent value="charity">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {charityInitiatives.map((charity) => (
                  <Card key={charity.id} className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-bold mb-2">{charity.title}</CardTitle>
                          <p className="text-sm text-gray-600">{charity.description}</p>
                        </div>
                        <div className="p-2 bg-pink-100 rounded-lg">
                          <HandHeart className="h-5 w-5 text-pink-600" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-600">Impact Progress</span>
                            <span className="text-sm font-medium">{charity.impactPercentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div 
                              className="bg-pink-500 h-3 rounded-full transition-all duration-300"
                              style={{ width: `${charity.impactPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold text-pink-600">{charity.peopleHelped}</p>
                            <p className="text-xs text-gray-600">People Helped</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-black">${charity.raised.toLocaleString()}</p>
                            <p className="text-xs text-gray-600">Raised</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-3">Category: {charity.category}</p>
                          <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white" size="sm">
                            Donate Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCreateType("charity");
                    setShowCreateDialog(true);
                  }}
                  className="bg-pink-600 hover:bg-pink-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Start Campaign
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Analytics Overview Section - Only visible to profile owner */}
        {isAuthenticated && user && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Performance Metrics */}
          <Card className="bg-white border-2 border-black hover:shadow-xl lg:col-span-2">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-black text-white rounded-lg">
                    <Activity className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold">Performance Analytics</span>
                </div>
                <Button onClick={handleExport} variant="outline" size="sm" className="border-black">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="text-3xl font-bold text-black">2.8M</p>
                  <p className="text-sm text-gray-600 mt-1">Total Views</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-green-600 font-medium">+12.5%</span>
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="text-3xl font-bold text-black">489K</p>
                  <p className="text-sm text-gray-600 mt-1">Engagements</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-green-600 font-medium">+24.7%</span>
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="text-3xl font-bold text-black">$124K</p>
                  <p className="text-sm text-gray-600 mt-1">Total Revenue</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-green-600 font-medium">+32.1%</span>
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="text-3xl font-bold text-black">94.2%</p>
                  <p className="text-sm text-gray-600 mt-1">Satisfaction</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <TrendingDown className="h-4 w-4 text-red-500" />
                    <span className="text-xs text-red-600 font-medium">-2.3%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Social Features */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center">
                <Radio className="h-5 w-5 mr-2 text-red-500" />
                Go Live & Engage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button onClick={handleGoLive} className="w-full justify-start bg-red-500 hover:bg-red-600 text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Start Live Stream
                </Button>
                <Button onClick={() => handleButtonClick("Create Poll")} variant="outline" className="w-full justify-start border-black">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Create Poll
                </Button>
                <Button onClick={() => handleButtonClick("Q&A Session")} variant="outline" className="w-full justify-start border-black">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Host Q&A
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button onClick={() => setShowCreateDialog(true)} className="w-full justify-start bg-black hover:bg-gray-800 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Content
                </Button>
                <Button onClick={() => setShowEditProfile(true)} variant="outline" className="w-full justify-start border-black">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button onClick={() => handleButtonClick("Settings")} variant="outline" className="w-full justify-start border-black">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Story Highlights */}
          <Card className="bg-white border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-yellow-500" />
                Story Highlights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 overflow-x-auto pb-2">
                <div className="flex-shrink-0 text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-black transition-colors">
                    <Plus className="h-6 w-6 text-gray-400" />
                  </div>
                  <p className="text-xs mt-1 text-gray-600">New</p>
                </div>
                {["Style Tips", "BTS", "Reviews", "Outfits"].map((highlight, index) => (
                  <div key={index} className="flex-shrink-0 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 p-0.5 cursor-pointer hover:scale-105 transition-transform">
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-purple-500" />
                      </div>
                    </div>
                    <p className="text-xs mt-1 text-gray-600">{highlight}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Real-time Engagement */}
          <Card className="bg-white border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center">
                <Activity className="h-5 w-5 mr-2 text-green-500" />
                Live Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                    <span className="text-sm font-medium">12 viewers online</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Live</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">New followers today</span>
                    <span className="font-bold text-green-600">+24</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Comments pending</span>
                    <span className="font-bold text-blue-600">8</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">DMs to respond</span>
                    <span className="font-bold text-purple-600">3</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full border-black" onClick={() => handleButtonClick("View Messages")}>
                  <Bell className="h-4 w-4 mr-2" />
                  Respond to Fans
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        )}
      </div>

      {/* Create Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Create New Content</DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-4">
            <div>
              <Label>Content Type</Label>
              <div className="flex gap-2 mt-2">
                <Button variant="outline" className="flex-1">
                  <Image className="h-4 w-4 mr-2" />
                  Photo
                </Button>
                <Button variant="outline" className="flex-1">
                  <Video className="h-4 w-4 mr-2" />
                  Video
                </Button>
                <Button variant="outline" className="flex-1">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Text
                </Button>
              </div>
            </div>
            <div>
              <Label>Content</Label>
              <Textarea
                placeholder="Share your thoughts..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button className="bg-black hover:bg-gray-800 text-white">
                Create
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Profile Dialog */}
      <Dialog open={showEditProfile} onOpenChange={setShowEditProfile}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-4">
            <div>
              <Label>Display Name</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="Enter your name" 
                defaultValue="Emma Thompson"
              />
            </div>
            <div>
              <Label>Bio</Label>
              <Textarea 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="Tell us about yourself..." 
                rows={4}
                defaultValue="Fashion Creator & Designer | NYC 🏙️ | Sustainable Fashion Advocate 🌱 | Shop my curated looks below 👇"
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="City, Country" 
                defaultValue="New York City"
              />
            </div>
            <div>
              <Label>Website</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="https://yourwebsite.com" 
                defaultValue="https://emma-thompson.com"
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowEditProfile(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Profile Updated",
                    description: "Your profile has been updated successfully.",
                  });
                  setShowEditProfile(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-black text-white py-16 mt-16">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">FashionSense</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                The ultimate platform for fashion creators to build their community, 
                monetize their content, and shape the future of style.
              </p>
              <div className="flex space-x-4">
                <Button size="icon" variant="ghost" className="text-white hover:bg-white/10">
                  <AtSign className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white hover:bg-white/10">
                  <MessageCircle className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white hover:bg-white/10">
                  <Video className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white hover:bg-white/10">
                  <Camera className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Creator Tools */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Creator Tools</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Content Studio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Revenue Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">NFT Marketplace</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Token Economy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Brand Partnerships</a></li>
              </ul>
            </div>

            {/* Community */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Community</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Fashion Challenges</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Creator Chat</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Style Forums</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Charity Initiatives</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events & Meetups</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Creator Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety & Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bug Reports</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 FashionSense. All rights reserved. Built with passion for fashion creators.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <span>English</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
