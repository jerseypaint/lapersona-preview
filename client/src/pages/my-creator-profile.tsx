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
  Check, Circle, HandHeart, BarChart, Activity, Briefcase,
  Clock, Flame, BookOpen, Link2, ThumbsUp, Bell, 
  ChevronUp, ChevronDown, PlayCircle, Radio, Megaphone,
  FileText, Hash, AtSign, AlertCircle, ArrowUpRight,
  Lightbulb, TrendingDown, Bookmark, Download, RefreshCw,
  ChevronLeft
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

  const nfts = [
    { id: 1, name: "Genesis Collection #001", price: "2.5 ETH", image: "/api/placeholder/300/300", rarity: "Legendary" },
    { id: 2, name: "Fashion Week Pass", price: "1.0 ETH", image: "/api/placeholder/300/300", rarity: "Epic" },
    { id: 3, name: "VIP Access Token", price: "0.8 ETH", image: "/api/placeholder/300/300", rarity: "Rare" }
  ];

  const fundraisers = [
    { id: 1, title: "Sustainable Fashion Fund", goal: "$50,000", raised: "$32,450", progress: 65, backers: 234 },
    { id: 2, title: "Fashion Tech Innovation", goal: "$100,000", raised: "$78,900", progress: 79, backers: 456 }
  ];

  const challenges = [
    { id: 1, title: "Style Challenge #WeekendVibes", participants: 3421, prize: "$1,000", deadline: "3 days" },
    { id: 2, title: "Eco Fashion Contest", participants: 1892, prize: "$2,500", deadline: "1 week" }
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
        </div>

        {/* Content Section */}
        <div className="mt-6">
          <div className="text-center py-16">
            <h3 className="text-2xl font-bold mb-4">Welcome to Your Creator Profile</h3>
            <p className="text-gray-600 mb-6">Your simplified creator dashboard with focus on analytics and insights.</p>
            <Button 
              onClick={() => setShowCreateDialog(true)}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Content
            </Button>
          </div>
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
                <Button onClick={handleButtonClick} variant="outline" className="w-full justify-start border-black">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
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
    </div>
  );
}
