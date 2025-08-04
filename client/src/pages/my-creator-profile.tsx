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

            {/* Tab Content */}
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
                      </div>
                      <div className="p-4">
                        <p className="text-gray-700 text-sm mb-3 line-clamp-3">{post.content}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {post.likes.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="h-3 w-3" />
                              {post.comments}
                            </span>
                            <span className="flex items-center gap-1">
                              <Share2 className="h-3 w-3" />
                              {post.shares}
                            </span>
                          </div>
                          <span>{post.timestamp}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="shop">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Card key={product.id} className="bg-white border-2 border-black hover:shadow-lg transition-all group">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-2 right-2 bg-black text-white">{product.sales} sold</Badge>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-sm mb-2">{product.name}</h3>
                        <p className="text-lg font-bold">{product.price}</p>
                        <Button className="w-full mt-3 bg-black hover:bg-gray-800 text-white" size="sm">
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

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
                        <Badge className="absolute top-2 left-2 bg-purple-600 text-white">{nft.rarity}</Badge>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2">{nft.name}</h3>
                        <p className="text-lg font-bold mb-3">{nft.price}</p>
                        <Button className="w-full bg-black hover:bg-gray-800 text-white" size="sm">
                          Place Bid
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tokens">
              <div className="space-y-6">
                <Card className="bg-white border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Coins className="h-6 w-6" />
                      Token Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <div className="text-3xl font-bold">{profile.tokenSymbol}</div>
                        <div className="text-sm text-gray-600 mt-1">Current Price</div>
                        <div className="text-xl font-semibold mt-2">$2.34</div>
                      </div>
                      <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <div className="text-3xl font-bold">{profile.holders}</div>
                        <div className="text-sm text-gray-600 mt-1">Token Holders</div>
                        <div className="text-green-600 text-sm mt-2">+12% this week</div>
                      </div>
                      <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <div className="text-3xl font-bold">{profile.marketCap}</div>
                        <div className="text-sm text-gray-600 mt-1">Market Cap</div>
                        <div className="text-green-600 text-sm mt-2">+24% this month</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="fundraisers">
              <div className="space-y-6">
                {fundraisers.map((fundraiser) => (
                  <Card key={fundraiser.id} className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold mb-2">{fundraiser.title}</h3>
                          <p className="text-gray-600 text-sm">{fundraiser.backers} backers</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">{fundraiser.progress}% funded</Badge>
                      </div>
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span>Raised: {fundraiser.raised}</span>
                          <span>Goal: {fundraiser.goal}</span>
                        </div>
                        <Progress value={fundraiser.progress} className="h-2" />
                      </div>
                      <Button className="w-full bg-black hover:bg-gray-800 text-white">
                        Support Campaign
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="challenges">
              <div className="space-y-6">
                {challenges.map((challenge) => (
                  <Card key={challenge.id} className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold mb-2">{challenge.title}</h3>
                          <p className="text-gray-600 text-sm">{challenge.participants} participants</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">{challenge.prize}</div>
                          <div className="text-xs text-gray-500">Prize Pool</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-sm text-gray-600">Ends in {challenge.deadline}</span>
                        <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                      </div>
                      <Button className="w-full bg-black hover:bg-gray-800 text-white">
                        Join Challenge
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="chat">
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <MessageCircle className="h-6 w-6" />
                    Creator Chat Rooms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <MessageCircle className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No active chat rooms</h3>
                    <p className="text-gray-600 mb-4">Create your first chat room to connect with your community</p>
                    <Button 
                      onClick={() => {
                        setCreateType("chatroom");
                        setShowCreateDialog(true);
                      }}
                      className="bg-black hover:bg-gray-800 text-white"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Chat Room
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="charity">
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <HandHeart className="h-6 w-6" />
                    Charity Initiatives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <HandHeart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Start making a difference</h3>
                    <p className="text-gray-600 mb-4">Launch charity campaigns and help causes you care about</p>
                    <Button 
                      onClick={() => {
                        setCreateType("charity");
                        setShowCreateDialog(true);
                      }}
                      className="bg-black hover:bg-gray-800 text-white"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Start Campaign
                    </Button>
                  </div>
                </CardContent>
              </Card>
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
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600">Audience Growth</span>
                    <span className="text-sm font-bold">+45.3K this month</span>
                  </div>
                  <Progress value={78} className="h-2 bg-gray-200" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600">Content Performance</span>
                    <span className="text-sm font-bold">Top 10% Creator</span>
                  </div>
                  <Progress value={92} className="h-2 bg-gray-200" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="bg-white border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-black text-white rounded-lg">
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold">Recent Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
                  <div className="p-2 bg-yellow-500 text-white rounded-full">
                    <Crown className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Fashion Icon Status</p>
                    <p className="text-xs text-gray-600">Reached 125K followers</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                  <div className="p-2 bg-purple-500 text-white rounded-full">
                    <Star className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Top Seller</p>
                    <p className="text-xs text-gray-600">$50K+ in sales this month</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                  <div className="p-2 bg-blue-500 text-white rounded-full">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Trending Creator</p>
                    <p className="text-xs text-gray-600">Featured 5 days in a row</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                  <div className="p-2 bg-green-500 text-white rounded-full">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Community Leader</p>
                    <p className="text-xs text-gray-600">10K+ active community members</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Brand Partnerships & Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Brand Partnerships */}
          <Card className="bg-white border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-black text-white rounded-lg">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold">Brand Partnerships</span>
                </div>
                <Button onClick={handleNewDeal} variant="outline" size="sm" className="border-black">
                  <Plus className="h-4 w-4 mr-2" />
                  New Deal
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-black rounded-lg flex items-center justify-center text-white font-bold">
                      G
                    </div>
                    <div>
                      <p className="font-semibold">Gucci</p>
                      <p className="text-sm text-gray-600">Fashion Campaign</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">$25,000</p>
                    <p className="text-xs text-gray-500">Active</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-gray-800 rounded-lg flex items-center justify-center text-white font-bold">
                      N
                    </div>
                    <div>
                      <p className="font-semibold">Nike</p>
                      <p className="text-sm text-gray-600">Streetwear Collection</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">$18,500</p>
                    <p className="text-xs text-gray-500">Active</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold">
                      Z
                    </div>
                    <div>
                      <p className="font-semibold">Zara</p>
                      <p className="text-sm text-gray-600">Summer Collection</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-600">$12,000</p>
                    <p className="text-xs text-gray-500">Pending</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="bg-white border-2 border-black hover:shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-black text-white rounded-lg">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold">Upcoming Events</span>
                </div>
                <Button onClick={handleScheduleEvent} variant="outline" size="sm" className="border-black">
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Radio className="h-4 w-4 text-red-600 animate-pulse" />
                      <Badge className="bg-red-600 text-white">Live Soon</Badge>
                    </div>
                    <span className="text-sm text-gray-600">Today 8PM</span>
                  </div>
                  <h4 className="font-semibold mb-1">Fashion Q&A Live Stream</h4>
                  <p className="text-sm text-gray-600">Answer fan questions about style tips</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-sm flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span className="font-medium">2.3K waiting</span>
                    </span>
                    <Button onClick={handleGoLive} size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      <PlayCircle className="h-4 w-4 mr-1" />
                      Go Live
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className="bg-blue-100 text-blue-700">Workshop</Badge>
                    <span className="text-sm text-gray-600">Tomorrow 3PM</span>
                  </div>
                  <h4 className="font-semibold mb-1">Style Masterclass</h4>
                  <p className="text-sm text-gray-600">Teaching personal styling basics</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">156 registered</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className="bg-purple-100 text-purple-700">Collab</Badge>
                    <span className="text-sm text-gray-600">Friday 5PM</span>
                  </div>
                  <h4 className="font-semibold mb-1">Designer Meetup</h4>
                  <p className="text-sm text-gray-600">Networking with fashion designers</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Video className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Virtual Event</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        )}

        {/* Main Content Tabs */}
        <div className="mt-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="bg-white border-2 border-black shadow-sm rounded-lg p-1 w-full justify-start overflow-x-auto">
              <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Image className="h-4 w-4 mr-2" />
                Posts
              </TabsTrigger>
              <TabsTrigger value="shop" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Shop
              </TabsTrigger>
              <TabsTrigger value="nfts" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Package className="h-4 w-4 mr-2" />
                NFTs
              </TabsTrigger>
              <TabsTrigger value="tokens" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Coins className="h-4 w-4 mr-2" />
                Tokens
              </TabsTrigger>
              <TabsTrigger value="fundraisers" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Target className="h-4 w-4 mr-2" />
                Fundraisers
              </TabsTrigger>
              <TabsTrigger value="challenges" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Trophy className="h-4 w-4 mr-2" />
                Challenges
              </TabsTrigger>
              <TabsTrigger value="chat" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat Rooms
              </TabsTrigger>
              <TabsTrigger value="rewards" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Gift className="h-4 w-4 mr-2" />
                Rewards
              </TabsTrigger>
              <TabsTrigger value="charity" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Heart className="h-4 w-4 mr-2" />
                Charity
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <BarChart className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="calendar" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Calendar className="h-4 w-4 mr-2" />
                Calendar
              </TabsTrigger>
              <TabsTrigger value="tools" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md px-4 py-2.5 rounded-md font-medium transition-all">
                <Settings className="h-4 w-4 mr-2" />
                Tools
              </TabsTrigger>
            </TabsList>

            {/* Posts Tab */}
            <TabsContent value="posts" className="mt-6">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Your Posts</h2>
                  <p className="text-gray-600">Share your fashion journey with your audience</p>
                </div>
                <Button onClick={() => { setCreateType("post"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Post
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <Card className="bg-white border-2 border-black hover:shadow-xl group overflow-hidden">
                      <div className="relative">
                        <img src={post.media[0]} alt="Post" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <Button size="icon" className="h-8 w-8 bg-white/90 backdrop-blur-sm text-black hover:bg-white rounded-full shadow-md">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <p className="text-gray-800 mb-4 line-clamp-2">{post.content}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex gap-4">
                            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors group">
                              <Heart className="h-5 w-5 group-hover:fill-current" />
                              <span className="font-medium">{post.likes.toLocaleString()}</span>
                            </button>
                            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors">
                              <MessageCircle className="h-5 w-5" />
                              <span className="font-medium">{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors">
                              <Share2 className="h-5 w-5" />
                              <span className="font-medium">{post.shares}</span>
                            </button>
                          </div>
                          <span className="text-sm text-gray-500">{post.timestamp}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Shop Tab */}
            <TabsContent value="shop" className="mt-6">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Your Shop</h2>
                  <p className="text-gray-600">Showcase and sell your exclusive fashion items</p>
                </div>
                <Button onClick={() => { setCreateType("product"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-2 border-black hover:shadow-xl group overflow-hidden">
                    <div className="relative">
                      <img src={product.image} alt={product.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <Badge className="absolute top-3 left-3 bg-black text-white">Best Seller</Badge>
                      <Button size="icon" className="absolute top-3 right-3 h-8 w-8 bg-white/90 backdrop-blur-sm text-black hover:bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-2xl font-bold text-black">{product.price}</span>
                        <div className="flex items-center gap-1 text-gray-600">
                          <ShoppingBag className="h-4 w-4" />
                          <span className="text-sm font-medium">{product.sales} sold</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1 bg-black hover:bg-gray-800 text-white font-medium">
                          View Details
                        </Button>
                        <Button variant="outline" size="icon" className="border-black text-black hover:bg-gray-50">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* NFTs Tab */}
          <TabsContent value="nfts" className="mt-6">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Your NFT Collection</h2>
                <p className="text-gray-600">Digital fashion collectibles and exclusive assets</p>
              </div>
              <Button onClick={() => { setCreateType("nft"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                <Plus className="h-4 w-4 mr-2" />
                Create NFT
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nfts.map((nft) => (
                <motion.div key={nft.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-2 border-black hover:shadow-xl group overflow-hidden">
                    <div className="relative">
                      <img src={nft.image} alt={nft.name} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Badge className={`absolute top-4 right-4 ${
                        nft.rarity === "Legendary" ? "bg-yellow-500 text-black" :
                        nft.rarity === "Epic" ? "bg-purple-600 text-white" : "bg-blue-600 text-white"
                      } font-medium px-3 py-1`}>
                      {nft.rarity}
                    </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-xl mb-3">{nft.name}</h3>
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Current Price</p>
                          <span className="text-2xl font-bold text-black">{nft.price}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 mb-1">Floor Price</p>
                          <span className="text-lg font-semibold">1.8 ETH</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1 bg-black hover:bg-gray-800 text-white font-medium">
                          View Details
                        </Button>
                        <Button variant="outline" size="icon" className="border-black text-black hover:bg-gray-50">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Tokens Tab */}
          <TabsContent value="tokens" className="mt-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Token Management</h2>
              <p className="text-gray-600">Manage your creator tokens and view analytics</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border-2 border-black hover:shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Coins className="h-5 w-5" />
                    </div>
                    Your Creator Token
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-600">Token Symbol</span>
                      <span className="font-bold text-xl">{profile.tokenSymbol}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-600">Current Price</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xl">$0.42</span>
                        <Badge className="bg-green-100 text-green-700">+12.5%</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-600">Market Cap</span>
                      <span className="font-bold text-xl">{profile.marketCap}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-600">Total Holders</span>
                      <span className="font-bold text-xl">{profile.holders.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-600">24h Volume</span>
                      <span className="font-bold text-xl">$124,345</span>
                    </div>
                    <Button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition-all">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black hover:shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Gift className="h-5 w-5" />
                    </div>
                    Token Rewards Program
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    <div className="p-5 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
                      <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <Crown className="h-5 w-5 text-yellow-600" />
                        Holder Benefits
                      </h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <Shield className="h-4 w-4 text-black mt-0.5" />
                          <span className="text-gray-700">Exclusive content access</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Zap className="h-4 w-4 text-black mt-0.5" />
                          <span className="text-gray-700">Early product drops</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <MessageCircle className="h-4 w-4 text-black mt-0.5" />
                          <span className="text-gray-700">VIP chat room access</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Users className="h-4 w-4 text-black mt-0.5" />
                          <span className="text-gray-700">Voting rights on decisions</span>
                        </li>
                      </ul>
                    </div>
                    <Button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition-all">
                      <Settings className="h-4 w-4 mr-2" />
                      Manage Rewards
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Fundraisers Tab */}
          <TabsContent value="fundraisers" className="mt-6">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Your Fundraisers</h2>
                <p className="text-gray-600">Support meaningful causes and community projects</p>
              </div>
              <Button onClick={() => { setCreateType("fundraiser"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                <Plus className="h-4 w-4 mr-2" />
                Start Fundraiser
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fundraisers.map((fundraiser) => (
                <motion.div key={fundraiser.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-2 border-black hover:shadow-xl group">
                    <CardContent className="p-7">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-xl font-bold flex-1">{fundraiser.title}</h3>
                        <Badge className="bg-green-100 text-green-700 ml-2">Active</Badge>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600 font-medium">Raised</span>
                            <span className="font-bold text-lg text-black">{fundraiser.raised}</span>
                          </div>
                          <Progress value={fundraiser.progress} className="h-3 bg-gray-100" />
                          <div className="flex justify-between text-sm mt-2">
                            <span className="text-gray-500">Goal: {fundraiser.goal}</span>
                            <span className="text-gray-500">{fundraiser.progress}% complete</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-500" />
                            <span className="text-sm font-medium">{fundraiser.backers} backers</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-500" />
                            <span className="text-sm text-gray-600">7 days left</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-5">
                        <Button className="flex-1 bg-black hover:bg-gray-800 text-white font-medium">
                          View Details
                        </Button>
                        <Button variant="outline" className="flex-1 border-black text-black hover:bg-gray-50">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="mt-6">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Your Challenges</h2>
                <p className="text-gray-600">Engage your community with exciting competitions</p>
              </div>
              <Button onClick={() => { setCreateType("challenge"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                <Plus className="h-4 w-4 mr-2" />
                Launch Challenge
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((challenge) => (
                <motion.div key={challenge.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <Card className="bg-white border-2 border-black hover:shadow-xl group">
                    <CardContent className="p-7">
                      <div className="flex items-start justify-between mb-5">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2">{challenge.title}</h3>
                          <div className="flex items-center gap-2">
                            <Trophy className="h-5 w-5 text-yellow-500" />
                            <p className="text-gray-700 font-medium">Prize Pool: {challenge.prize}</p>
                          </div>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg">
                          <Trophy className="h-8 w-8 text-yellow-600" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-gray-600" />
                              <span className="text-sm font-medium">Participants</span>
                            </div>
                            <span className="font-bold text-lg">{challenge.participants.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-600" />
                              <span className="text-sm font-medium">Time Left</span>
                            </div>
                            <Badge className="bg-red-100 text-red-700">{challenge.deadline}</Badge>
                          </div>
                        </div>
                        <Button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition-all">
                          View Submissions
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Chat Rooms Tab */}
          <TabsContent value="chat" className="mt-6">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Your Chat Rooms</h2>
                <p className="text-gray-600">Connect with your community in real-time conversations</p>
              </div>
              <Button onClick={() => { setCreateType("chatroom"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
                <Plus className="h-4 w-4 mr-2" />
                Create Room
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">VIP Lounge</h3>
                      <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-3">Premium</Badge>
                    </div>
                    <p className="text-gray-600 mb-5">Exclusive chat for token holders</p>
                    <div className="space-y-3 mb-5">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-gray-600" />
                          <span className="font-medium">Members</span>
                        </span>
                        <span className="font-bold">234</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="flex items-center gap-2 text-sm">
                          <MessageCircle className="h-4 w-4 text-green-600" />
                          <span className="font-medium">Online Now</span>
                        </span>
                        <span className="font-bold text-green-600">89</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-2.5 rounded-lg">
                      Enter Room
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">Fashion Talk</h3>
                      <Badge className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-3">Public</Badge>
                    </div>
                    <p className="text-gray-600 mb-5">Open discussion about fashion trends</p>
                    <div className="space-y-3 mb-5">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-gray-600" />
                          <span className="font-medium">Members</span>
                        </span>
                        <span className="font-bold">1.2k</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="flex items-center gap-2 text-sm">
                          <MessageCircle className="h-4 w-4 text-green-600" />
                          <span className="font-medium">Online Now</span>
                        </span>
                        <span className="font-bold text-green-600">342</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-2.5 rounded-lg">
                      Enter Room
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">Style Q&A</h3>
                      <Badge className="bg-gradient-to-r from-green-500 to-green-700 text-white px-3 animate-pulse">Live</Badge>
                    </div>
                    <p className="text-gray-600 mb-5">Weekly live styling sessions</p>
                    <div className="space-y-3 mb-5">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-gray-600" />
                          <span className="font-medium">Members</span>
                        </span>
                        <span className="font-bold">567</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="flex items-center gap-2 text-sm">
                          <Circle className="h-3 w-3 text-red-600 animate-pulse" />
                          <span className="font-medium text-red-600">Live Now!</span>
                        </span>
                        <span className="font-bold text-red-600">Recording</span>
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium py-2.5 rounded-lg">
                      Join Live
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="mt-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Reward Programs</h2>
              <p className="text-gray-600">Manage loyalty rewards and milestone achievements</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg">
                        <Gift className="h-7 w-7 text-black" />
                      </div>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-3">Follower Milestones</h3>
                    <p className="text-gray-600 mb-5">Unlock exclusive content at follower milestones</p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">10K followers</span>
                        <span className="text-green-600 font-bold flex items-center gap-1">
                          <Check className="h-4 w-4" />
                          Unlocked
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">50K followers</span>
                        <span className="text-green-600 font-bold flex items-center gap-1">
                          <Check className="h-4 w-4" />
                          Unlocked
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">100K followers</span>
                        <span className="text-green-600 font-bold flex items-center gap-1">
                          <Check className="h-4 w-4" />
                          Unlocked
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">250K followers</span>
                        <div className="flex items-center gap-2">
                          <Progress value={50} className="w-20 h-2" />
                          <span className="text-gray-500 text-sm">50%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg">
                        <Coins className="h-7 w-7 text-black" />
                      </div>
                      <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-3">Token Holder Benefits</h3>
                    <p className="text-gray-600 mb-5">Special perks for STYLE token holders</p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Star className="h-5 w-5 text-yellow-600" />
                        <span className="font-medium">Early access to drops</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Shield className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">VIP chat access</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Zap className="h-5 w-5 text-purple-600" />
                        <span className="font-medium">Exclusive NFT airdrops</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Crown className="h-5 w-5 text-orange-600" />
                        <span className="font-medium">Governance voting rights</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg">
                        <Trophy className="h-7 w-7 text-yellow-700" />
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">Active</Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-3">Challenge Winners</h3>
                    <p className="text-gray-600 mb-5">Rewards for challenge participants</p>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Style Challenge #23</span>
                          <span className="text-green-700 font-bold text-lg">$500</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Trophy className="h-4 w-4 text-yellow-600" />
                          <p className="text-sm text-gray-700">1st Place Winner</p>
                        </div>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Eco Fashion Week</span>
                          <span className="text-blue-700 font-bold text-lg">$250</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-blue-600" />
                          <p className="text-sm text-gray-700">2nd Place Winner</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Charity Tab */}
          <TabsContent value="charity" className="mt-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold mb-2">Charity Initiatives</h2>
                <p className="text-gray-600">Supporting causes through fashion and community</p>
              </div>
              <Button onClick={() => { setCreateType("charity"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white font-medium py-2.5 px-5 rounded-lg">
                <Plus className="h-4 w-4 mr-2" />
                Start Campaign
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-7">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-4 bg-gradient-to-br from-red-100 to-red-200 rounded-full">
                        <Heart className="h-8 w-8 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl">Fashion for Good</h3>
                        <p className="text-gray-600">Supporting sustainable fashion education</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Total Raised</span>
                        <span className="font-bold text-2xl text-green-600">$15,234</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-bold">76%</span>
                        </div>
                        <Progress value={76} className="h-3 bg-gray-200" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold">$20K</p>
                          <p className="text-sm text-gray-600">Goal</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold">234</p>
                          <p className="text-sm text-gray-600">Donors</p>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full mt-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium py-3 rounded-lg">
                      <HandHeart className="h-5 w-5 mr-2" />
                      Donate Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
                <Card className="bg-white border-2 border-black hover:shadow-xl group">
                  <CardContent className="p-7">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full">
                        <Globe className="h-8 w-8 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl">Clean Ocean Initiative</h3>
                        <p className="text-gray-600">Removing plastic from fashion supply chain</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Total Raised</span>
                        <span className="font-bold text-2xl text-green-600">$8,456</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-bold">42%</span>
                        </div>
                        <Progress value={42} className="h-3 bg-gray-200" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold">$20K</p>
                          <p className="text-sm text-gray-600">Goal</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold">156</p>
                          <p className="text-sm text-gray-600">Donors</p>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-3 rounded-lg">
                      <HandHeart className="h-5 w-5 mr-2" />
                      Donate Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="mt-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Detailed Analytics</h2>
              <p className="text-gray-600">Deep insights into your performance and revenue</p>
            </div>
            
            {/* Revenue Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white border-2 border-black hover:shadow-xl lg:col-span-2">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <DollarSign className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold">Revenue Breakdown</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <ShoppingBag className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-semibold">Product Sales</p>
                          <p className="text-sm text-gray-600">Direct sales from your shop</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-2xl">$58,234</p>
                        <p className="text-sm text-green-600">+32% from last month</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Briefcase className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-semibold">Brand Partnerships</p>
                          <p className="text-sm text-gray-600">Sponsored content & campaigns</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-2xl">$43,500</p>
                        <p className="text-sm text-blue-600">+18% from last month</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Coins className="h-5 w-5 text-purple-600" />
                        <div>
                          <p className="font-semibold">Token Rewards</p>
                          <p className="text-sm text-gray-600">Creator token transactions</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-2xl">$12,456</p>
                        <p className="text-sm text-purple-600">+45% from last month</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Gift className="h-5 w-5 text-yellow-600" />
                        <div>
                          <p className="font-semibold">Fan Support</p>
                          <p className="text-sm text-gray-600">Tips, donations & subscriptions</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-2xl">$10,044</p>
                        <p className="text-sm text-yellow-600">+12% from last month</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Engagement Metrics */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Activity className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold">Engagement Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-600">Avg. Engagement Rate</span>
                        <span className="font-bold text-lg">12.8%</span>
                      </div>
                      <Progress value={85} className="h-2 bg-gray-200" />
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-600">Content Reach</span>
                        <span className="font-bold text-lg">2.8M</span>
                      </div>
                      <Progress value={92} className="h-2 bg-gray-200" />
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-600">Save Rate</span>
                        <span className="font-bold text-lg">18.5%</span>
                      </div>
                      <Progress value={75} className="h-2 bg-gray-200" />
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-600">Share Rate</span>
                        <span className="font-bold text-lg">8.2%</span>
                      </div>
                      <Progress value={68} className="h-2 bg-gray-200" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Performing Content */}
            <Card className="bg-white border-2 border-black hover:shadow-xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Flame className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold">Top Performing Content</span>
                  </div>
                  <Button variant="outline" size="sm" className="border-black">
                    View All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { type: "Post", title: "Summer Style Guide", views: "456K", engagement: "15.2%" },
                    { type: "Product", title: "Vintage Leather Jacket", views: "234K", engagement: "22.8%" },
                    { type: "NFT", title: "Exclusive Fashion Drop", views: "189K", engagement: "18.9%" }
                  ].map((item, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <Badge className="mb-2 bg-black text-white">{item.type}</Badge>
                      <h4 className="font-semibold mb-2">{item.title}</h4>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Views: {item.views}</span>
                        <span className="font-medium text-green-600">{item.engagement}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Calendar Tab */}
          <TabsContent value="calendar" className="mt-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Content Calendar</h2>
              <p className="text-gray-600">Plan and schedule your content strategy</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Calendar Overview */}
              <div className="lg:col-span-3">
                <Card className="bg-white border-2 border-black hover:shadow-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-xl font-bold">November 2024</span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-black">
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-black">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2">
                      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div key={day} className="text-center font-medium text-sm text-gray-600 py-2">
                          {day}
                        </div>
                      ))}
                      {Array.from({ length: 30 }, (_, i) => i + 1).map(date => (
                        <div key={date} className={`
                          p-3 border rounded-lg text-center cursor-pointer transition-all
                          ${date === 15 ? 'border-2 border-black bg-black text-white' : 'border-gray-200 hover:border-black'}
                          ${[8, 12, 18, 22, 25].includes(date) ? 'bg-gray-100' : ''}
                        `}>
                          <span className="text-sm font-medium">{date}</span>
                          {[8, 12, 18, 22, 25].includes(date) && (
                            <div className="mt-1">
                              <div className="w-1 h-1 bg-green-500 rounded-full mx-auto"></div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Scheduled Content */}
              <div>
                <Card className="bg-white border-2 border-black hover:shadow-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg font-bold">Today's Schedule</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between mb-1">
                          <Badge className="bg-blue-600 text-white text-xs">10:00 AM</Badge>
                          <Image className="h-4 w-4 text-blue-600" />
                        </div>
                        <p className="font-medium text-sm">Morning Style Post</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                        <div className="flex items-center justify-between mb-1">
                          <Badge className="bg-green-600 text-white text-xs">2:00 PM</Badge>
                          <ShoppingBag className="h-4 w-4 text-green-600" />
                        </div>
                        <p className="font-medium text-sm">New Product Launch</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                        <div className="flex items-center justify-between mb-1">
                          <Badge className="bg-purple-600 text-white text-xs">6:00 PM</Badge>
                          <Video className="h-4 w-4 text-purple-600" />
                        </div>
                        <p className="font-medium text-sm">Live Styling Session</p>
                      </div>
                      <Button onClick={handleScheduleEvent} className="w-full bg-black hover:bg-gray-800 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Schedule Content
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Tools Tab */}
          <TabsContent value="tools" className="mt-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Creator Tools</h2>
              <p className="text-gray-600">Essential tools to enhance your content and grow your brand</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Content Tools */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Camera className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold">Content Creation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button onClick={() => handleButtonClick("AI Content Ideas")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Lightbulb className="h-4 w-4 mr-2" />
                      AI Content Ideas
                    </Button>
                    <Button onClick={() => handleButtonClick("Caption Generator")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <FileText className="h-4 w-4 mr-2" />
                      Caption Generator
                    </Button>
                    <Button onClick={() => handleButtonClick("Hashtag Research")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Hash className="h-4 w-4 mr-2" />
                      Hashtag Research
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Analytics Tools */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <BarChart className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold">Analytics & Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button onClick={() => handleButtonClick("Trend Analysis")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Trend Analysis
                    </Button>
                    <Button onClick={() => handleButtonClick("Audience Insights")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Users className="h-4 w-4 mr-2" />
                      Audience Insights
                    </Button>
                    <Button onClick={() => handleButtonClick("Competitor Analysis")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Eye className="h-4 w-4 mr-2" />
                      Competitor Analysis
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Engagement Tools */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold">Fan Engagement</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button onClick={() => handleButtonClick("Auto-Reply Templates")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Bell className="h-4 w-4 mr-2" />
                      Auto-Reply Templates
                    </Button>
                    <Button onClick={() => handleButtonClick("Announcement Maker")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Megaphone className="h-4 w-4 mr-2" />
                      Announcement Maker
                    </Button>
                    <Button onClick={() => handleButtonClick("Giveaway Manager")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Gift className="h-4 w-4 mr-2" />
                      Giveaway Manager
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Monetization Tools */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <DollarSign className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold">Monetization</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button onClick={() => handleButtonClick("Affiliate Link Manager")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Link2 className="h-4 w-4 mr-2" />
                      Affiliate Link Manager
                    </Button>
                    <Button onClick={() => handleButtonClick("Brand Deal Calculator")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Brand Deal Calculator
                    </Button>
                    <Button onClick={() => handleButtonClick("Token Price Optimizer")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Coins className="h-4 w-4 mr-2" />
                      Token Price Optimizer
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Growth Tools */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Rocket className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold">Growth & Reach</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button onClick={() => handleButtonClick("Best Time to Post")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Clock className="h-4 w-4 mr-2" />
                      Best Time to Post
                    </Button>
                    <Button onClick={() => handleButtonClick("Collaboration Finder")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <AtSign className="h-4 w-4 mr-2" />
                      Collaboration Finder
                    </Button>
                    <Button onClick={() => handleButtonClick("Content Recycler")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Content Recycler
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Support Tools */}
              <Card className="bg-white border-2 border-black hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-lg">
                      <Shield className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold">Support & Safety</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button onClick={() => handleButtonClick("Content Guidelines")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Content Guidelines
                    </Button>
                    <Button onClick={() => handleButtonClick("Creator Resources")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Creator Resources
                    </Button>
                    <Button onClick={() => handleButtonClick("Mental Health Support")} variant="outline" className="w-full justify-start border-gray-200 hover:border-black">
                      <Heart className="h-4 w-4 mr-2" />
                      Mental Health Support
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Create Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {createType === "post" && "Create New Post"}
              {createType === "product" && "Add New Product"}
              {createType === "nft" && "Create NFT"}
              {createType === "fundraiser" && "Start Fundraiser"}
              {createType === "challenge" && "Launch Challenge"}
              {createType === "chatroom" && "Create Chat Room"}
              {createType === "charity" && "Start Charity Campaign"}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-4">
            {createType === "post" && (
              <>
                <div>
                  <Label>Post Type</Label>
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
              </>
            )}

            {createType === "product" && (
              <>
                <div>
                  <Label>Product Name</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="Enter product name" />
                </div>
                <div>
                  <Label>Price</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="$0.00" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea className="bg-white border-2 border-black text-black mt-2" placeholder="Describe your product..." rows={3} />
                </div>
              </>
            )}

            {createType === "nft" && (
              <>
                <div>
                  <Label>NFT Name</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="Enter NFT name" />
                </div>
                <div>
                  <Label>Price (ETH)</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="0.00 ETH" />
                </div>
                <div>
                  <Label>Rarity</Label>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" className="flex-1">Common</Button>
                    <Button variant="outline" className="flex-1">Rare</Button>
                    <Button variant="outline" className="flex-1">Epic</Button>
                    <Button variant="outline" className="flex-1">Legendary</Button>
                  </div>
                </div>
              </>
            )}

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
                    description: "Your profile has been successfully updated.",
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

      {/* Settings Dialog */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Settings</DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Notifications</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-notif">Email Notifications</Label>
                  <input type="checkbox" id="email-notif" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="push-notif">Push Notifications</Label>
                  <input type="checkbox" id="push-notif" defaultChecked className="w-4 h-4" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Privacy</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="public-profile">Public Profile</Label>
                  <input type="checkbox" id="public-profile" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-analytics">Show Analytics</Label>
                  <input type="checkbox" id="show-analytics" className="w-4 h-4" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Monetization</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="token-sale">Enable Token Sales</Label>
                  <input type="checkbox" id="token-sale" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="affiliate-links">Show Affiliate Links</Label>
                  <input type="checkbox" id="affiliate-links" defaultChecked className="w-4 h-4" />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowSettings(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Settings Saved",
                    description: "Your settings have been updated successfully.",
                  });
                  setShowSettings(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                Save Settings
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}