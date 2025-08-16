import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  User, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, Plus, Edit, Camera, Video, Image,
  Sparkles, TrendingUp, Star, Eye, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy, Send,
  Coffee, Shirt, Watch, Headphones, Palette, Package,
  Check, Circle, HandHeart, BarChart, BarChart3, Activity, Briefcase,
  Clock, Flame, BookOpen, Link2, ThumbsUp, Bell, MessageSquare, 
  ChevronUp, ChevronDown, PlayCircle, Radio, Megaphone, Mic,
  FileText, Hash, AtSign, AlertCircle, ArrowUpRight,
  Lightbulb, TrendingDown, Bookmark, Download, RefreshCw,
  Upload, X, Save, Diamond, Brain, Database, Lock,
  Gift, Banknote, CreditCard, Receipt, ShoppingCart, Store,
  Layers, Network, Server, Terminal, Code, Monitor,
  Gamepad2, Map, Navigation, Compass, MapPin, Route,
  Smartphone, Tablet, Laptop, Headset, Keyboard, Mouse,
  Wifi, Signal, Battery, Power, Plug, Cable,
  Archive, Folder, File, FilePlus,
  Cloud, CloudUpload, CloudDownload, HardDrive, ScanLine,
  Play, Grid, Share, Info, Scissors, Wand2, Music
} from "lucide-react";
import { motion } from "framer-motion";

export default function MyCreatorProfile() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [selectedTab, setSelectedTab] = useState("posts");
  const [showCreateStoryHighlight, setShowCreateStoryHighlight] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showTokenManager, setShowTokenManager] = useState(false);
  const [showContentStudio, setShowContentStudio] = useState(false);


  const [showNFTStudio, setShowNFTStudio] = useState(false);
  const [showCharityManager, setShowCharityManager] = useState(false);
  const [showLiveStudio, setShowLiveStudio] = useState(false);
  const [showGiftStore, setShowGiftStore] = useState(false);
  const [showCreateCampaign, setShowCreateCampaign] = useState(false);
  const [showDonateDialog, setShowDonateDialog] = useState(false);
  const [showGoLiveDialog, setShowGoLiveDialog] = useState(false);
  const [showScheduleStreamDialog, setShowScheduleStreamDialog] = useState(false);
  const [showUploadPhotoDialog, setShowUploadPhotoDialog] = useState(false);
  const [showUploadVideoDialog, setShowUploadVideoDialog] = useState(false);
  const [showCreateReelDialog, setShowCreateReelDialog] = useState(false);
  const [showEditProfileDialog, setShowEditProfileDialog] = useState(false);
  const [showAnalyticsDialog, setShowAnalyticsDialog] = useState(false);
  const [showRevenueDashboard, setShowRevenueDashboard] = useState(false);
  const [showAddProductDialog, setShowAddProductDialog] = useState(false);
  const [showInventoryDialog, setShowInventoryDialog] = useState(false);
  const [showTokenDetailsDialog, setShowTokenDetailsDialog] = useState(false);


  // Enhanced Story Highlights Creation with multi-phase workflow
  const handleCreateStoryHighlight = async () => {
    setShowCreateStoryHighlight(true);
    
    // Phase 1: Initializing Story Highlights Intelligence
    toast({
      title: "Initializing Story Intelligence",
      description: "Starting comprehensive story highlights creation system...",
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Content Analysis
      toast({
        title: "Content Analysis Processing",
        description: "Analyzing story content with quantum neural networks for optimal highlight creation...",
        duration: 2300,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Theme Intelligence Computing
      toast({
        title: "Theme Intelligence Computing",
        description: "Processing visual aesthetics and engagement patterns with advanced AI algorithms...",
        duration: 2500,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Audience Targeting Optimization
      toast({
        title: "Audience Intelligence Optimization",
        description: "Computing audience engagement predictions and viral potential with machine learning...",
        duration: 2700,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Engagement Prediction Analysis
      toast({
        title: "Engagement Prediction Analysis",
        description: "Analyzing performance metrics and social media trend compatibility with predictive modeling...",
        duration: 2900,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: Story Highlights Studio Ready
      toast({
        title: "Story Highlights Intelligence Studio Ready",
        description: "Advanced story highlights creation system activated with comprehensive AI optimization capabilities",
        duration: 3100,
      });
    }, 5500);
  };

  // Enhanced Edit Profile with AI-powered optimization
  const handleEditProfile = async () => {
    setShowEditProfile(true);
    
    toast({
      title: "Profile Intelligence Activating",
      description: "Initializing comprehensive creator profile optimization system...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Personal Branding Analysis",
        description: "Analyzing current profile metrics and engagement patterns with quantum neural networks...",
        duration: 2300,
      });
    }, 1200);

    setTimeout(() => {
      toast({
        title: "Content Strategy Optimization",
        description: "Computing optimal profile presentation and audience targeting strategies...",
        duration: 2500,
      });
    }, 2400);

    setTimeout(() => {
      toast({
        title: "Profile Editor Studio Ready",
        description: "Advanced profile editing system activated with AI-powered optimization capabilities",
        duration: 2700,
      });
    }, 3600);
  };

  // Advanced Analytics Dashboard
  const handleAnalytics = async () => {
    setShowAnalytics(true);
    
    toast({
      title: "Analytics Intelligence Initializing",
      description: "Activating comprehensive creator performance analytics system...",
      duration: 2000,
    });

    setTimeout(() => {
      toast({
        title: "Performance Data Processing",
        description: "Analyzing engagement metrics, revenue streams, and audience insights with machine learning...",
        duration: 2200,
      });
    }, 1300);

    setTimeout(() => {
      toast({
        title: "Predictive Analytics Computing",
        description: "Computing performance forecasts and optimization recommendations...",
        duration: 2400,
      });
    }, 2600);

    setTimeout(() => {
      toast({
        title: "Analytics Dashboard Ready",
        description: "Advanced analytics intelligence activated with real-time monitoring and predictive insights",
        duration: 2600,
      });
    }, 4000);
  };

  // Token Management System
  const handleTokenManager = async () => {
    setShowTokenManager(true);
    
    toast({
      title: "Token Intelligence Activating",
      description: "Initializing comprehensive creator token management and monetization system...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Blockchain Integration Processing",
        description: "Connecting to decentralized creator economy protocols with advanced security algorithms...",
        duration: 2300,
      });
    }, 1400);

    setTimeout(() => {
      toast({
        title: "Revenue Optimization Computing",
        description: "Analyzing token economics and creator monetization strategies with quantum financial modeling...",
        duration: 2500,
      });
    }, 2700);

    setTimeout(() => {
      toast({
        title: "Token Manager Studio Ready",
        description: "Advanced token management system activated with comprehensive creator economy features",
        duration: 2700,
      });
    }, 4200);
  };

  // Content Creation Studio
  const handleContentStudio = async () => {
    setShowContentStudio(true);
    
    toast({
      title: "Content Studio Intelligence",
      description: "Activating comprehensive AI-powered content creation and optimization platform...",
      duration: 2000,
    });

    setTimeout(() => {
      toast({
        title: "Creative AI Processing",
        description: "Initializing advanced content generation algorithms and visual optimization tools...",
        duration: 2200,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Trend Analysis Computing",
        description: "Processing viral content patterns and engagement optimization with machine learning...",
        duration: 2400,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Content Studio Ready",
        description: "Advanced content creation intelligence activated with comprehensive creative AI capabilities",
        duration: 2600,
      });
    }, 4300);
  };



  // Revenue Analytics (Integrated with Analytics Dashboard)
  const handleRevenueDashboard = async () => {
    toast({
      title: "Revenue Analytics Processing",
      description: "Accessing comprehensive creator monetization and financial analytics data...",
      duration: 2000,
    });

    setTimeout(() => {
      toast({
        title: "Financial Intelligence Ready",
        description: "Revenue analytics integrated into Analytics dashboard with complete financial overview",
        duration: 2200,
      });
    }, 1800);
  };

  // NFT Creation Studio
  const handleNFTStudio = async () => {
    setShowNFTStudio(true);
    
    toast({
      title: "NFT Studio Intelligence",
      description: "Activating advanced NFT creation and blockchain monetization platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Blockchain Integration",
        description: "Connecting to decentralized digital asset protocols with advanced cryptographic security...",
        duration: 2300,
      });
    }, 1800);

    setTimeout(() => {
      toast({
        title: "Digital Asset Optimization",
        description: "Processing NFT market dynamics and creator economy integration with blockchain analytics...",
        duration: 2500,
      });
    }, 3100);

    setTimeout(() => {
      toast({
        title: "NFT Studio Ready",
        description: "Advanced NFT creation intelligence activated with comprehensive blockchain monetization features",
        duration: 2700,
      });
    }, 4600);
  };



  const profile = {
    displayName: "Your Profile",
    username: "@yourprofile",
    bio: "Fashion creator and style influencer",
    profileImage: "/api/placeholder/150/150",
    tokenSymbol: "YP"
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 border-2 border-black border-t-transparent rounded-full mx-auto"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Enhanced Cover Image with Animated Elements */}
      <div className="relative h-96 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
        </div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        {/* Creator achievement badges */}
        <div className="absolute top-6 left-6 flex gap-2">
          <Badge className="bg-white/10 backdrop-blur-md text-white border border-white/20">
            <Crown className="h-3 w-3 mr-1" />
            Verified Creator
          </Badge>
          <Badge className="bg-white/10 backdrop-blur-md text-white border border-white/20">
            <Star className="h-3 w-3 mr-1" />
            Top 1% Earner
          </Badge>
        </div>
        
        {/* Action buttons */}
        <div className="absolute bottom-6 right-6 flex gap-2">
          <Button className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
            <Camera className="h-4 w-4 mr-2" />
            Change Cover
          </Button>
          <Button className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
            <Share className="h-4 w-4 mr-2" />
            Share Profile
          </Button>
        </div>
        
        {/* Live activity indicator */}
        <div className="absolute top-6 right-6">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-xs">Live</span>
          </div>
        </div>
      </div>

      {/* Profile Header */}
      <div className="container max-w-6xl mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <div className="relative group">
              <Avatar className="relative h-32 w-32 border-4 border-white shadow-lg">
                <AvatarImage src={profile.profileImage} />
                <AvatarFallback className="bg-black text-white text-xl font-semibold">YP</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-1 right-1 h-8 w-8 rounded-full bg-black text-white hover:bg-gray-800 shadow-md">
                <Camera className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold tracking-tight">{profile.displayName}</h1>
                <Verified className="h-6 w-6 text-black" />
                <Badge className="bg-black text-white px-3 py-1">{profile.tokenSymbol} Creator</Badge>
              </div>
              <p className="text-gray-600 mb-2">{profile.username}</p>
              <p className="text-gray-700 mb-4">{profile.bio}</p>
              
              <div className="flex gap-8">
                <div className="text-center group cursor-pointer">
                  <div className="text-2xl font-bold group-hover:text-blue-600 transition-colors">1.2M</div>
                  <div className="text-sm text-gray-600">Followers</div>
                  <div className="text-xs text-green-600">+12.3K this week</div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-2xl font-bold group-hover:text-purple-600 transition-colors">456</div>
                  <div className="text-sm text-gray-600">Following</div>
                  <div className="text-xs text-blue-600">+23 this week</div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-2xl font-bold group-hover:text-pink-600 transition-colors">890</div>
                  <div className="text-sm text-gray-600">Posts</div>
                  <div className="text-xs text-purple-600">+8 this week</div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-2xl font-bold group-hover:text-green-600 transition-colors">$24.8K</div>
                  <div className="text-sm text-gray-600">Monthly Revenue</div>
                  <div className="text-xs text-green-600">+18.2% growth</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <Button onClick={() => setShowEditProfileDialog(true)} className="bg-black text-white hover:bg-gray-800">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile & Settings
                </Button>
                <Button onClick={() => setShowAnalyticsDialog(true)} variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
                <Button onClick={handleTokenManager} variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
                  <Coins className="h-4 w-4 mr-2" />
                  Tokens
                </Button>
                <Button onClick={handleContentStudio} variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
                  <Video className="h-4 w-4 mr-2" />
                  Content Studio
                </Button>
                <Button onClick={handleRevenueDashboard} variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Revenue
                </Button>
                <Button onClick={handleNFTStudio} variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
                  <Diamond className="h-4 w-4 mr-2" />
                  NFT Studio
                </Button>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Story Highlights Section */}
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Story Highlights</h2>
            <Button 
              onClick={handleCreateStoryHighlight}
              size="sm" 
              className="bg-black text-white hover:bg-gray-800"
            >
              <Plus className="h-4 w-4 mr-2" />
              New
            </Button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Shirt className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600">Style Tips</p>
            </div>
            
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Camera className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600">Behind Scenes</p>
            </div>
            
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Star className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600">Reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Creator Intelligence Hub */}
      <div className="container max-w-6xl mx-auto px-4 pb-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-8 bg-white border-2 border-black">
            <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Camera className="h-4 w-4 mr-1" />
              Content
            </TabsTrigger>
            <TabsTrigger value="shop" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <ShoppingBag className="h-4 w-4 mr-1" />
              Shop
            </TabsTrigger>
            <TabsTrigger value="nfts" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Diamond className="h-4 w-4 mr-1" />
              NFTs
            </TabsTrigger>
            <TabsTrigger value="tokens" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Coins className="h-4 w-4 mr-1" />
              Tokens
            </TabsTrigger>
            <TabsTrigger value="charity" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Heart className="h-4 w-4 mr-1" />
              Charity
            </TabsTrigger>
            <TabsTrigger value="live" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Video className="h-4 w-4 mr-1" />
              Live
            </TabsTrigger>
            <TabsTrigger value="gifts" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Gift className="h-4 w-4 mr-1" />
              Gifts
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-1" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Content Gallery</h3>
                <div className="flex gap-2">
                  <Button onClick={() => setShowUploadPhotoDialog(true)} className="bg-blue-600 text-white hover:bg-blue-700">
                    <Camera className="h-4 w-4 mr-2" />
                    Upload Photo
                  </Button>
                  <Button onClick={() => setShowUploadVideoDialog(true)} className="bg-purple-600 text-white hover:bg-purple-700">
                    <Video className="h-4 w-4 mr-2" />
                    Upload Video
                  </Button>
                  <Button onClick={() => setShowCreateReelDialog(true)} className="bg-pink-600 text-white hover:bg-pink-700">
                    <Play className="h-4 w-4 mr-2" />
                    Create Reel
                  </Button>
                </div>
              </div>

              {/* Content Type Filter */}
              <div className="flex gap-2 border-b border-gray-200 pb-4">
                <Button variant="outline" size="sm" className="border-2 border-black">
                  <Grid className="h-4 w-4 mr-1" />
                  All Posts
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black">
                  <Camera className="h-4 w-4 mr-1" />
                  Photos
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black">
                  <Video className="h-4 w-4 mr-1" />
                  Videos
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black">
                  <Play className="h-4 w-4 mr-1" />
                  Reels
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Photo Posts */}
                {[1, 2, 3].map((post) => (
                  <Card key={`photo-${post}`} className="border-2 border-black overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 relative">
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-blue-500 text-white">Photo</Badge>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <p className="text-white text-sm font-medium">Fashion Look #{post}</p>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span className="text-sm">{Math.floor(Math.random() * 1000) + 100}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">{Math.floor(Math.random() * 50) + 5}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-600">2 hours ago</p>
                        <Button size="sm" className="bg-gray-600 text-white hover:bg-gray-700 h-6 px-2 text-xs">
                          <Info className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Video Posts */}
                {[1, 2].map((video) => (
                  <Card key={`video-${video}`} className="border-2 border-black overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-gradient-to-br from-green-100 to-blue-100 relative">
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-green-500 text-white">Video</Badge>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="h-12 w-12 text-white bg-black/50 rounded-full p-3" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <p className="text-white text-sm font-medium">Style Tutorial #{video}</p>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span className="text-sm">{Math.floor(Math.random() * 2000) + 500}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">{Math.floor(Math.random() * 5000) + 1000}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-600">5 hours ago • 2:34</p>
                        <Button size="sm" className="bg-gray-600 text-white hover:bg-gray-700 h-6 px-2 text-xs">
                          <Info className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Reel Posts */}
                {[1].map((reel) => (
                  <Card key={`reel-${reel}`} className="border-2 border-black overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[9/16] bg-gradient-to-br from-pink-100 to-orange-100 relative">
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-pink-500 text-white">Reel</Badge>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="h-12 w-12 text-white bg-black/50 rounded-full p-3" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <p className="text-white text-sm font-medium">OOTD Transition</p>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span className="text-sm">{Math.floor(Math.random() * 5000) + 1000}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Share className="h-4 w-4 text-green-500" />
                          <span className="text-sm">{Math.floor(Math.random() * 100) + 20}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-600">1 day ago • 15s</p>
                        <Button size="sm" className="bg-gray-600 text-white hover:bg-gray-700 h-6 px-2 text-xs">
                          <Info className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="shop" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Creator Shop</h3>
                <div className="flex gap-2">
                  <Button onClick={() => setShowAddProductDialog(true)} className="bg-green-600 text-white hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                  <Button onClick={() => setShowInventoryDialog(true)} className="bg-blue-600 text-white hover:bg-blue-700">
                    <Package className="h-4 w-4 mr-2" />
                    Manage Inventory
                  </Button>
                  <Button className="bg-purple-600 text-white hover:bg-purple-700">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Shop Analytics
                  </Button>
                </div>
              </div>

              {/* Shop Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Total Products</div>
                    <div className="text-2xl font-bold">24</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Orders Today</div>
                    <div className="text-2xl font-bold">12</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Revenue</div>
                    <div className="text-2xl font-bold">$2,450</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Conversion Rate</div>
                    <div className="text-2xl font-bold">3.2%</div>
                  </div>
                </Card>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((product) => (
                  <Card key={product} className="border-2 border-black overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative">
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-green-500 text-white">In Stock</Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/80 hover:bg-white">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h4 className="font-semibold mb-2">Fashion Item #{product}</h4>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">${Math.floor(Math.random() * 200) + 50}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm">4.{Math.floor(Math.random() * 9) + 1}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="nfts" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">NFT Collection</h3>
                <Button onClick={handleNFTStudio} className="bg-black text-white hover:bg-gray-800">
                  <Diamond className="h-4 w-4 mr-2" />
                  Create NFT
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((nft) => (
                  <Card key={nft} className="border-2 border-black overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 relative">
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-purple-500 text-white">NFT</Badge>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <p className="text-white text-sm font-medium">Digital Fashion #{nft}</p>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-bold">{(Math.random() * 5).toFixed(2)} ETH</span>
                        <Badge variant="outline" className="border-black">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Rare
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Exclusive digital fashion piece</p>
                      <Button className="w-full bg-black text-white hover:bg-gray-800">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Buy NFT
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tokens" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Creator Token Management</h3>
                <div className="flex gap-2">
                  <Button onClick={handleTokenManager} className="bg-black text-white hover:bg-gray-800">
                    <Coins className="h-4 w-4 mr-2" />
                    Manage Tokens
                  </Button>
                  <Button onClick={() => setShowTokenDetailsDialog(true)} className="bg-blue-600 text-white hover:bg-blue-700">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Token Analytics
                  </Button>
                  <Button className="bg-green-600 text-white hover:bg-green-700">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Stake Tokens
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="border-2 border-black p-6">
                  <div className="text-center space-y-3">
                    <Coins className="h-8 w-8 mx-auto text-yellow-500" />
                    <h4 className="font-semibold">YP Token Balance</h4>
                    <div className="text-2xl font-bold">12,450 YP</div>
                    <div className="text-sm text-gray-600">≈ $3,245 USD</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="text-center space-y-3">
                    <Wallet className="h-8 w-8 mx-auto text-blue-500" />
                    <h4 className="font-semibold">Staked Tokens</h4>
                    <div className="text-2xl font-bold">8,200 YP</div>
                    <div className="text-sm text-gray-600">Earning 12% APY</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="text-center space-y-3">
                    <TrendingUp className="h-8 w-8 mx-auto text-green-500" />
                    <h4 className="font-semibold">Monthly Rewards</h4>
                    <div className="text-2xl font-bold">1,890 YP</div>
                    <div className="text-sm text-gray-600">+24% vs last month</div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="charity" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Charity & Fundraising</h3>
                <div className="flex gap-2">
                  <Button onClick={() => setShowCreateCampaign(true)} className="bg-red-600 text-white hover:bg-red-700">
                    <Heart className="h-4 w-4 mr-2" />
                    Start Campaign
                  </Button>
                  <Button onClick={() => setShowDonateDialog(true)} className="bg-green-600 text-white hover:bg-green-700">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Donate
                  </Button>
                </div>
              </div>

              {/* Charity Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Total Raised</h4>
                      <Heart className="h-5 w-5 text-red-500" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">$12,850</div>
                    <div className="text-sm text-gray-600">Across 8 campaigns</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Active Campaigns</h4>
                      <Zap className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-sm text-gray-600">2 ending soon</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Supporters</h4>
                      <Users className="h-5 w-5 text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold">486</div>
                    <div className="text-sm text-gray-600">+23 this week</div>
                  </div>
                </Card>
              </div>

              {/* Active Campaigns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3].map((campaign) => (
                  <Card key={campaign} className="border-2 border-black p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Education for All #{campaign}</h4>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{Math.floor(Math.random() * 40) + 60}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{width: `${Math.floor(Math.random() * 40) + 60}%`}}></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">${Math.floor(Math.random() * 5000) + 2000}</span>
                        <span className="text-sm text-gray-600">Goal: $10,000</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="live" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Live Chat Room</h3>
                <div className="flex gap-2">
                  <Button onClick={() => setShowGoLiveDialog(true)} className="bg-red-600 text-white hover:bg-red-700">
                    <Video className="h-4 w-4 mr-2" />
                    Go Live
                  </Button>
                  <Button onClick={() => setShowScheduleStreamDialog(true)} className="bg-purple-600 text-white hover:bg-purple-700">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Stream
                  </Button>
                </div>
              </div>

              {/* Live Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Live Viewers</div>
                    <div className="text-2xl font-bold text-red-600">2,341</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Stream Time</div>
                    <div className="text-2xl font-bold">2h 15m</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Chat Messages</div>
                    <div className="text-2xl font-bold">1,856</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Gifts Received</div>
                    <div className="text-2xl font-bold">47</div>
                  </div>
                </Card>
              </div>

              {/* Live Chat Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="border-2 border-black">
                    <div className="aspect-video bg-gradient-to-br from-red-100 to-pink-100 relative flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <Video className="h-16 w-16 mx-auto text-gray-400" />
                        <div className="space-y-2">
                          <h4 className="text-lg font-semibold">Live Stream Preview</h4>
                          <p className="text-sm text-gray-600">Fashion Q&A Session</p>
                        </div>
                        <Badge className="bg-red-500 text-white">● LIVE</Badge>
                      </div>
                    </div>
                  </Card>
                </div>
                <div className="space-y-4">
                  <Card className="border-2 border-black p-4">
                    <h4 className="font-semibold mb-3">Live Chat</h4>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {[1, 2, 3, 4, 5].map((msg) => (
                        <div key={msg} className="flex items-start gap-2">
                          <div className="w-6 h-6 bg-gray-300 rounded-full flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium">User{msg}</div>
                            <div className="text-xs text-gray-600">Love your style! 💖</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                  <div className="flex gap-2">
                    <Input placeholder="Type a message..." className="flex-1 border-2 border-black" />
                    <Button size="icon" className="bg-black text-white">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="gifts" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Gifts & Rewards</h3>
                <div className="flex gap-2">
                  <Button className="bg-purple-600 text-white hover:bg-purple-700">
                    <Gift className="h-4 w-4 mr-2" />
                    Send Gift
                  </Button>
                  <Button className="bg-yellow-600 text-white hover:bg-yellow-700">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Gift Store
                  </Button>
                </div>
              </div>

              {/* Gift Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Gifts Received</div>
                    <div className="text-2xl font-bold">1,247</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Gift Value</div>
                    <div className="text-2xl font-bold">$3,890</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Top Supporter</div>
                    <div className="text-lg font-bold">@fashionlover</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">This Month</div>
                    <div className="text-2xl font-bold">89</div>
                  </div>
                </Card>
              </div>

              {/* Recent Gifts */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((gift) => (
                  <Card key={gift} className="border-2 border-black p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Gift className="h-5 w-5 text-purple-500" />
                          <span className="font-medium">Virtual Rose</span>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800">$5</Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        From: <span className="font-medium">@user{gift}</span>
                      </div>
                      <div className="text-xs text-gray-500">2 hours ago</div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Gift Store Preview */}
              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-semibold mb-4">Gift Store</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {['💖', '🌟', '🎁', '💎', '👑', '🔥'].map((emoji, index) => (
                    <Card key={index} className="border-2 border-black p-3 text-center hover:bg-gray-50 cursor-pointer">
                      <div className="text-2xl mb-1">{emoji}</div>
                      <div className="text-xs font-medium">${(index + 1) * 2}</div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Performance Analytics, Revenue & Collaborations</h3>
                <div className="flex gap-2">
                  <Button onClick={handleRevenueDashboard} className="bg-green-600 text-white hover:bg-green-700">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Revenue Dashboard
                  </Button>
                  <Button onClick={handleAnalytics} className="bg-black text-white hover:bg-gray-800">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analytics Dashboard
                  </Button>
                </div>
              </div>
              
              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Views</span>
                      <Eye className="h-4 w-4 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold">2.4M</div>
                    <div className="text-sm text-green-600">+18% this month</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Engagement</span>
                      <Heart className="h-4 w-4 text-red-500" />
                    </div>
                    <div className="text-2xl font-bold">8.2%</div>
                    <div className="text-sm text-green-600">+3.1% this month</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Collaborations</span>
                      <Users className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold">23</div>
                    <div className="text-sm text-green-600">+5 this month</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Revenue</span>
                      <DollarSign className="h-4 w-4 text-green-500" />
                    </div>
                    <div className="text-2xl font-bold">$45.2K</div>
                    <div className="text-sm text-green-600">+28% this month</div>
                  </div>
                </Card>
              </div>

              {/* Revenue Analytics - Backend Data Only */}
              <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  Revenue Analytics (Private Backend Data)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border border-green-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Product Sales</div>
                      <div className="text-xl font-bold">$18,450</div>
                      <div className="text-xs text-gray-500">156 products sold</div>
                    </div>
                  </Card>
                  <Card className="border border-green-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Token Rewards</div>
                      <div className="text-xl font-bold">$12,230</div>
                      <div className="text-xs text-gray-500">Creator tokens</div>
                    </div>
                  </Card>
                  <Card className="border border-green-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">NFT Sales</div>
                      <div className="text-xl font-bold">$14,520</div>
                      <div className="text-xs text-gray-500">23 NFTs sold</div>
                    </div>
                  </Card>
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border border-green-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Monthly Revenue</div>
                      <div className="text-xl font-bold">$45,200</div>
                      <div className="text-xs text-gray-500">+28% this month</div>
                    </div>
                  </Card>
                  <Card className="border border-green-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Revenue Growth</div>
                      <div className="text-xl font-bold">+156%</div>
                      <div className="text-xs text-gray-500">YoY growth rate</div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Collaboration Analytics - Backend Data Only */}
              <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  Collaboration Analytics (Private Backend Data)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border border-gray-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Active Partnerships</div>
                      <div className="text-xl font-bold">8</div>
                      <div className="text-xs text-gray-500">2 new this week</div>
                    </div>
                  </Card>
                  <Card className="border border-gray-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Pending Requests</div>
                      <div className="text-xl font-bold">12</div>
                      <div className="text-xs text-gray-500">4 high priority</div>
                    </div>
                  </Card>
                  <Card className="border border-gray-300 p-4">
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">Collaboration ROI</div>
                      <div className="text-xl font-bold">245%</div>
                      <div className="text-xs text-gray-500">+15% this quarter</div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Additional Analytics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-6">
                  <h4 className="font-semibold mb-4">Content Performance</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Post Reach</span>
                      <span className="font-medium">1.8M avg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Story Views</span>
                      <span className="font-medium">485K avg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Video Completion</span>
                      <span className="font-medium">78%</span>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <h4 className="font-semibold mb-4">Audience Insights</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Primary Age Group</span>
                      <span className="font-medium">25-34 (42%)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Top Location</span>
                      <span className="font-medium">United States</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Peak Activity</span>
                      <span className="font-medium">6-8 PM EST</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>






        </Tabs>
      </div>

      {/* Enhanced Story Highlights Creation Dialog */}
      <Dialog open={showCreateStoryHighlight} onOpenChange={setShowCreateStoryHighlight}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-500" />
              Create Story Highlight
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-6">
            <div>
              <Label className="font-medium">Highlight Title</Label>
              <Input
                placeholder="e.g., Style Tips, OOTD, Behind The Scenes"
                className="border-2 border-black focus:border-gray-600"
              />
            </div>
            
            <div>
              <Label className="font-medium">Category</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <Button variant="outline" size="sm" className="border-2 border-black">Style Tips</Button>
                <Button variant="outline" size="sm" className="border-2 border-black">OOTD</Button>
                <Button variant="outline" size="sm" className="border-2 border-black">Behind Scenes</Button>
              </div>
            </div>

            <div>
              <Label className="font-medium">Cover Photo</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Upload cover image</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateStoryHighlight(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Story Highlight Created",
                  description: "Your story highlight has been created successfully.",
                  duration: 3000,
                });
                setShowCreateStoryHighlight(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Create Highlight
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Edit Profile Dialog with Settings */}
      <Dialog open={showEditProfile} onOpenChange={setShowEditProfile}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Edit className="h-5 w-5 text-blue-500" />
              Edit Profile & Settings
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-8 mt-6">
            {/* Profile Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2">Profile Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Display Name</Label>
                  <Input
                    defaultValue={profile.displayName}
                    placeholder="Your display name"
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="font-medium">Username</Label>
                  <Input
                    defaultValue={profile.username}
                    placeholder="@username"
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label className="font-medium">Bio</Label>
                  <Input
                    defaultValue={profile.bio}
                    placeholder="Tell your story..."
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="font-medium">Location</Label>
                  <Input
                    placeholder="City, Country"
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="font-medium">Website</Label>
                  <Input
                    placeholder="https://yourwebsite.com"
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
              </div>
            </div>

            {/* Creator Token Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 flex items-center gap-2">
                <Coins className="h-5 w-5 text-yellow-500" />
                Creator Token Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Token Symbol</span>
                      <Input
                        defaultValue={profile.tokenSymbol}
                        className="w-20 text-center border border-gray-300"
                        maxLength={4}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Token Rewards</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Staking Program</span>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Auto-Staking</span>
                      <Badge className="bg-blue-100 text-blue-800">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Reward Notifications</span>
                      <Badge className="bg-green-100 text-green-800">On</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Token Vesting</span>
                      <Badge className="bg-gray-100 text-gray-800">12 months</Badge>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Privacy & Security Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                Privacy & Security Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Profile Visibility</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Public Profile</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Show Analytics</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Creator Mode</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Search Visibility</span>
                        <Badge className="bg-green-100 text-green-800">Public</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Data Privacy</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Contact Info</span>
                        <Badge className="bg-gray-100 text-gray-800">Private</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Revenue Data</span>
                        <Badge className="bg-gray-100 text-gray-800">Private</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Collaboration History</span>
                        <Badge className="bg-gray-100 text-gray-800">Private</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Token Transactions</span>
                        <Badge className="bg-gray-100 text-gray-800">Private</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Revenue Management Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                Revenue Management Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Revenue Tracking</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Auto Revenue Reports</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Monthly Statements</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Tax Document Generation</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Revenue Notifications</span>
                        <Badge className="bg-green-100 text-green-800">On</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Monetization Controls</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Product Sales</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>NFT Trading</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Token Rewards</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Commission Tracking</span>
                        <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 flex items-center gap-2">
                <Bell className="h-5 w-5 text-purple-500" />
                Notification Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Social Notifications</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span>New Followers</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Likes & Comments</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Mentions</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Revenue Notifications</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Sales Alerts</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Token Rewards</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Collaborations</span>
                        <Badge className="bg-blue-100 text-blue-800 text-xs">Weekly</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Platform Updates</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Feature Updates</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Security Alerts</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Marketing</span>
                        <Badge className="bg-gray-100 text-gray-800 text-xs">Off</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Collaboration Management - Private Backend */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-500" />
                Collaboration Management (Private)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Partnership Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Accept New Requests</span>
                        <Badge className="bg-green-100 text-green-800">Open</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Auto-Approval</span>
                        <Badge className="bg-gray-100 text-gray-800">Manual</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Partnership Tier</span>
                        <Badge className="bg-blue-100 text-blue-800">Premium</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Brand Collaboration</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Request Management</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Pending Requests</span>
                        <Badge className="bg-yellow-100 text-yellow-800">12</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Active Partnerships</span>
                        <Badge className="bg-green-100 text-green-800">8</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Response Time</span>
                        <Badge className="bg-blue-100 text-blue-800">24hrs</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Success Rate</span>
                        <Badge className="bg-green-100 text-green-800">94%</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Advanced Creator Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-gray-200 pb-2 flex items-center gap-2">
                <Crown className="h-5 w-5 text-yellow-600" />
                Advanced Creator Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Content Management</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Auto-Publishing</span>
                        <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Content Approval</span>
                        <Badge className="bg-green-100 text-green-800">Required</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>AI Content Assistant</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Analytics Tracking</span>
                        <Badge className="bg-green-100 text-green-800">Full</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Monetization Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Revenue Sharing</span>
                        <Badge className="bg-green-100 text-green-800">80/20</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>NFT Creation</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Brand Partnerships</span>
                        <Badge className="bg-green-100 text-green-800">Open</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Premium Content</span>
                        <Badge className="bg-blue-100 text-blue-800">Tier 3</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowEditProfile(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Profile Updated Successfully",
                  description: "Your profile and settings have been saved with advanced AI optimization.",
                  duration: 3000,
                });
                setShowEditProfile(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Campaign Dialog */}
      <Dialog open={showCreateCampaign} onOpenChange={setShowCreateCampaign}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              Start New Charity Campaign
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Campaign Basic Info */}
            <div className="space-y-4">
              <div>
                <Label className="font-medium">Campaign Name</Label>
                <Input
                  placeholder="e.g., Education for Underprivileged Children"
                  className="border-2 border-black focus:border-gray-600"
                />
              </div>
              
              <div>
                <Label className="font-medium">Description</Label>
                <Input
                  placeholder="Describe your campaign goals and impact..."
                  className="border-2 border-black focus:border-gray-600"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="font-medium">Goal Amount ($)</Label>
                  <Input
                    type="number"
                    placeholder="10000"
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
                <div>
                  <Label className="font-medium">End Date</Label>
                  <Input
                    type="date"
                    className="border-2 border-black focus:border-gray-600"
                  />
                </div>
              </div>
            </div>

            {/* Campaign Category */}
            <div>
              <Label className="font-medium">Category</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                <Button variant="outline" size="sm" className="border-2 border-black hover:bg-gray-100">
                  <BookOpen className="h-4 w-4 mr-1" />
                  Education
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black hover:bg-gray-100">
                  <Heart className="h-4 w-4 mr-1" />
                  Healthcare
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black hover:bg-gray-100">
                  <Globe className="h-4 w-4 mr-1" />
                  Environment
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black hover:bg-gray-100">
                  <Users className="h-4 w-4 mr-1" />
                  Community
                </Button>
              </div>
            </div>

            {/* Campaign Image */}
            <div>
              <Label className="font-medium">Campaign Image</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-sm text-gray-600 mb-2">Upload campaign cover image</p>
                <p className="text-xs text-gray-500">Recommended: 1200x600px, JPG or PNG</p>
                <Button variant="outline" className="mt-3 border-2 border-black">
                  <Image className="h-4 w-4 mr-2" />
                  Choose Image
                </Button>
              </div>
            </div>

            {/* Reward Tiers */}
            <div>
              <Label className="font-medium">Donation Tiers & Rewards</Label>
              <div className="space-y-3 mt-2">
                <Card className="border-2 border-gray-200 p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Input placeholder="$25" className="border border-gray-300" />
                    </div>
                    <div className="md:col-span-2">
                      <Input placeholder="Thank you message + social media shoutout" className="border border-gray-300" />
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-gray-200 p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Input placeholder="$100" className="border border-gray-300" />
                    </div>
                    <div className="md:col-span-2">
                      <Input placeholder="Personalized video message + exclusive content" className="border border-gray-300" />
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-gray-200 p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Input placeholder="$500" className="border border-gray-300" />
                    </div>
                    <div className="md:col-span-2">
                      <Input placeholder="1-on-1 virtual meet & greet + signed merchandise" className="border border-gray-300" />
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Campaign Settings */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-3">Campaign Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow anonymous donations</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Show donation progress publicly</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Send updates to donors</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateCampaign(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Campaign Created Successfully",
                  description: "Your charity campaign is now live and accepting donations.",
                  duration: 3000,
                });
                setShowCreateCampaign(false);
              }}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Heart className="h-4 w-4 mr-2" />
              Launch Campaign
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Donate Dialog */}
      <Dialog open={showDonateDialog} onOpenChange={setShowDonateDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-500" />
              Make a Donation
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Active Campaigns Selection */}
            <div>
              <Label className="font-medium">Select Campaign</Label>
              <div className="grid grid-cols-1 gap-3 mt-2">
                {[1, 2, 3].map((campaign) => (
                  <Card key={campaign} className="border-2 border-gray-200 p-4 cursor-pointer hover:border-green-500 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Education for All #{campaign}</h4>
                        <p className="text-sm text-gray-600">Goal: $10,000 • Progress: {Math.floor(Math.random() * 40) + 60}%</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Donation Amount */}
            <div>
              <Label className="font-medium">Donation Amount</Label>
              <div className="grid grid-cols-4 gap-2 mt-2">
                <Button variant="outline" className="border-2 border-black hover:bg-green-50">$25</Button>
                <Button variant="outline" className="border-2 border-black hover:bg-green-50">$50</Button>
                <Button variant="outline" className="border-2 border-black hover:bg-green-50">$100</Button>
                <Button variant="outline" className="border-2 border-black hover:bg-green-50">$250</Button>
              </div>
              <div className="mt-3">
                <Input
                  type="number"
                  placeholder="Custom amount"
                  className="border-2 border-black focus:border-green-600"
                />
              </div>
            </div>

            {/* Donation Message */}
            <div>
              <Label className="font-medium">Message (Optional)</Label>
              <Input
                placeholder="Leave an encouraging message for the campaign..."
                className="border-2 border-black focus:border-green-600"
              />
            </div>

            {/* Donor Information */}
            <div className="space-y-4">
              <Label className="font-medium">Donor Information</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    placeholder="Full Name"
                    className="border-2 border-black focus:border-green-600"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Email Address"
                    className="border-2 border-black focus:border-green-600"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <Label className="font-medium">Payment Method</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
                <Button variant="outline" className="border-2 border-black hover:bg-green-50 p-4">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Credit Card
                </Button>
                <Button variant="outline" className="border-2 border-black hover:bg-green-50 p-4">
                  <Wallet className="h-5 w-5 mr-2" />
                  PayPal
                </Button>
                <Button variant="outline" className="border-2 border-black hover:bg-green-50 p-4">
                  <Banknote className="h-5 w-5 mr-2" />
                  Bank Transfer
                </Button>
              </div>
            </div>

            {/* Donation Options */}
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <h4 className="font-semibold mb-3">Donation Options</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Make donation anonymous</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Yes</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Cover processing fees (3%)</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Yes</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Receive campaign updates</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Yes</Button>
                </div>
              </div>
            </div>

            {/* Reward Tier Info */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Gift className="h-4 w-4 text-purple-500" />
                Your Reward
              </h4>
              <p className="text-sm text-gray-600">
                For donations of $25+: Thank you message + social media shoutout
              </p>
              <p className="text-sm text-gray-600">
                For donations of $100+: Personalized video message + exclusive content
              </p>
              <p className="text-sm text-gray-600">
                For donations of $500+: 1-on-1 virtual meet & greet + signed merchandise
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowDonateDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Donation Successful",
                  description: "Thank you for your generous donation! You'll receive a confirmation email shortly.",
                  duration: 3000,
                });
                setShowDonateDialog(false);
              }}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Heart className="h-4 w-4 mr-2" />
              Complete Donation
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Go Live Dialog */}
      <Dialog open={showGoLiveDialog} onOpenChange={setShowGoLiveDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Video className="h-5 w-5 text-red-500" />
              Start Live Stream
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Stream Title & Description */}
            <div className="space-y-4">
              <div>
                <Label className="font-medium">Stream Title</Label>
                <Input
                  placeholder="e.g., Fashion Q&A Session - Ask Me Anything!"
                  className="border-2 border-black focus:border-red-600"
                />
              </div>
              
              <div>
                <Label className="font-medium">Stream Description</Label>
                <Input
                  placeholder="Describe what you'll be streaming about..."
                  className="border-2 border-black focus:border-red-600"
                />
              </div>
            </div>

            {/* Stream Category */}
            <div>
              <Label className="font-medium">Category</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                <Button variant="outline" className="border-2 border-black hover:bg-red-50">
                  <Shirt className="h-4 w-4 mr-1" />
                  Fashion
                </Button>
                <Button variant="outline" className="border-2 border-black hover:bg-red-50">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  Q&A
                </Button>
                <Button variant="outline" className="border-2 border-black hover:bg-red-50">
                  <Camera className="h-4 w-4 mr-1" />
                  OOTD
                </Button>
                <Button variant="outline" className="border-2 border-black hover:bg-red-50">
                  <Users className="h-4 w-4 mr-1" />
                  Hangout
                </Button>
              </div>
            </div>

            {/* Stream Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Video Quality</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-red-50 justify-start">
                    <Monitor className="h-4 w-4 mr-2" />
                    1080p HD (Recommended)
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Smartphone className="h-4 w-4 mr-2" />
                    720p HD
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Tablet className="h-4 w-4 mr-2" />
                    480p SD
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Stream Privacy</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-red-50 justify-start">
                    <Globe className="h-4 w-4 mr-2" />
                    Public Stream
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Followers Only
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Lock className="h-4 w-4 mr-2" />
                    Subscribers Only
                  </Button>
                </div>
              </div>
            </div>

            {/* Camera & Audio Setup */}
            <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Camera className="h-4 w-4 text-red-500" />
                Camera & Audio Setup
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Camera Source</Label>
                  <div className="border border-gray-300 rounded p-2 mt-1">
                    <div className="aspect-video bg-gray-100 rounded flex items-center justify-center">
                      <Camera className="h-8 w-8 text-gray-400" />
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2 border border-gray-300">
                    <Settings className="h-3 w-3 mr-1" />
                    Test Camera
                  </Button>
                </div>
                <div>
                  <Label className="text-sm font-medium">Audio Source</Label>
                  <div className="space-y-2 mt-1">
                    <Button variant="outline" className="w-full justify-start border border-gray-300">
                      <Mic className="h-4 w-4 mr-2" />
                      Default Microphone
                    </Button>
                    <Button variant="outline" size="sm" className="w-full border border-gray-300">
                      <Headphones className="h-3 w-3 mr-1" />
                      Test Audio
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stream Features */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-3">Stream Features</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Enable live chat</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow virtual gifts</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Save stream replay</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Subscriber notifications</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
              </div>
            </div>

            {/* Stream Schedule */}
            <div>
              <Label className="font-medium">Stream Duration (Optional)</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <Button variant="outline" className="border border-gray-300">30 min</Button>
                <Button variant="outline" className="border border-gray-300">1 hour</Button>
                <Button variant="outline" className="border border-gray-300">2 hours</Button>
              </div>
            </div>

            {/* Pre-stream Checklist */}
            <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                Pre-Stream Checklist
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Camera and audio tested</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Stream title and description set</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Good lighting and background</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Stable internet connection</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowGoLiveDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Stream Started Successfully",
                  description: "You're now live! Your audience can join your stream.",
                  duration: 3000,
                });
                setShowGoLiveDialog(false);
              }}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Video className="h-4 w-4 mr-2" />
              Start Live Stream
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Stream Dialog */}
      <Dialog open={showScheduleStreamDialog} onOpenChange={setShowScheduleStreamDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-purple-500" />
              Schedule Live Stream
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Stream Details */}
            <div className="space-y-4">
              <div>
                <Label className="font-medium">Stream Title</Label>
                <Input
                  placeholder="e.g., Fashion Week Preview - Join me at 8 PM!"
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
              
              <div>
                <Label className="font-medium">Stream Description</Label>
                <Input
                  placeholder="Describe what you'll be streaming about..."
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
            </div>

            {/* Date and Time Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Stream Date</Label>
                <Input
                  type="date"
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
              <div>
                <Label className="font-medium">Stream Time</Label>
                <Input
                  type="time"
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
            </div>

            {/* Time Zone */}
            <div>
              <Label className="font-medium">Time Zone</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
                <Button variant="outline" className="border-2 border-black hover:bg-purple-50 justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  EST (UTC-5)
                </Button>
                <Button variant="outline" className="border border-gray-300 justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  PST (UTC-8)
                </Button>
                <Button variant="outline" className="border border-gray-300 justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  GMT (UTC+0)
                </Button>
              </div>
            </div>

            {/* Stream Duration */}
            <div>
              <Label className="font-medium">Expected Duration</Label>
              <div className="grid grid-cols-4 gap-2 mt-2">
                <Button variant="outline" className="border-2 border-black hover:bg-purple-50">30 min</Button>
                <Button variant="outline" className="border border-gray-300">1 hour</Button>
                <Button variant="outline" className="border border-gray-300">2 hours</Button>
                <Button variant="outline" className="border border-gray-300">3+ hours</Button>
              </div>
            </div>

            {/* Category and Privacy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Category</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-purple-50">
                    <Shirt className="h-4 w-4 mr-1" />
                    Fashion
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Q&A
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Camera className="h-4 w-4 mr-1" />
                    OOTD
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Users className="h-4 w-4 mr-1" />
                    Hangout
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Stream Privacy</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-purple-50 justify-start">
                    <Globe className="h-4 w-4 mr-2" />
                    Public Stream
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Followers Only
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Lock className="h-4 w-4 mr-2" />
                    Subscribers Only
                  </Button>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Bell className="h-4 w-4 text-purple-500" />
                Notification Settings
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Notify followers 24 hours before</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Notify followers 1 hour before</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Send email reminders</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Push notifications</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
              </div>
            </div>

            {/* Stream Thumbnail */}
            <div>
              <Label className="font-medium">Stream Thumbnail (Optional)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mt-2">
                <Camera className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Upload custom thumbnail for your scheduled stream</p>
                <p className="text-xs text-gray-500 mt-1">Recommended: 1920x1080 (16:9 ratio)</p>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-3">Advanced Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Auto-start recording</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow virtual gifts during stream</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Enable chat moderation</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Send reminder 15 min before</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
              </div>
            </div>

            {/* Recurring Stream Options */}
            <div>
              <Label className="font-medium">Recurring Stream (Optional)</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                <Button variant="outline" className="border border-gray-300">One-time</Button>
                <Button variant="outline" className="border border-gray-300">Weekly</Button>
                <Button variant="outline" className="border border-gray-300">Bi-weekly</Button>
                <Button variant="outline" className="border border-gray-300">Monthly</Button>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowScheduleStreamDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Stream Scheduled Successfully",
                  description: "Your stream has been scheduled. Followers will be notified automatically.",
                  duration: 3000,
                });
                setShowScheduleStreamDialog(false);
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Stream
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Photo Dialog */}
      <Dialog open={showUploadPhotoDialog} onOpenChange={setShowUploadPhotoDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Camera className="h-5 w-5 text-blue-500" />
              Upload Photo Content
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Photo Upload Area */}
            <div>
              <Label className="font-medium">Select Photo</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mt-2 hover:border-blue-500 transition-colors">
                <Camera className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium mb-2">Drop your photo here or click to browse</p>
                <p className="text-sm text-gray-600 mb-4">Supports JPG, PNG, HEIC up to 10MB</p>
                <Button variant="outline" className="border-2 border-black">
                  <Upload className="h-4 w-4 mr-2" />
                  Choose File
                </Button>
              </div>
            </div>

            {/* Photo Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Photo Preview</Label>
                <div className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-300 mt-2 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Camera className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Photo preview will appear here</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="font-medium">Photo Caption</Label>
                  <textarea
                    placeholder="Write a caption for your photo..."
                    className="w-full h-24 p-3 border-2 border-black rounded-lg focus:border-blue-600 resize-none"
                  />
                </div>

                <div>
                  <Label className="font-medium">Add Tags</Label>
                  <Input
                    placeholder="#fashion #ootd #style"
                    className="border-2 border-black focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* Content Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Post Category</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-blue-50">
                    <Shirt className="h-4 w-4 mr-1" />
                    Fashion
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Camera className="h-4 w-4 mr-1" />
                    Lifestyle
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Star className="h-4 w-4 mr-1" />
                    OOTD
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Sparkles className="h-4 w-4 mr-1" />
                    Behind Scenes
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Visibility</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-blue-50 justify-start">
                    <Globe className="h-4 w-4 mr-2" />
                    Public - Everyone can see
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Followers Only
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Lock className="h-4 w-4 mr-2" />
                    Private - Subscribers Only
                  </Button>
                </div>
              </div>
            </div>

            {/* Photo Filters & Editing */}
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Palette className="h-4 w-4 text-blue-500" />
                Photo Enhancement
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button variant="outline" size="sm" className="border border-gray-300">Original</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Vintage</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">B&W</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Bright</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Warm</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Cool</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Dramatic</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Soft</Button>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-3">Advanced Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow comments</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Enable likes</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow shares</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Add location</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Optional</Button>
                </div>
              </div>
            </div>

            {/* Posting Options */}
            <div>
              <Label className="font-medium">Posting Schedule</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                <Button variant="outline" className="border-2 border-black hover:bg-blue-50">
                  <Clock className="h-4 w-4 mr-2" />
                  Post Now
                </Button>
                <Button variant="outline" className="border border-gray-300">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Later
                </Button>
                <Button variant="outline" className="border border-gray-300">
                  <FileText className="h-4 w-4 mr-2" />
                  Save as Draft
                </Button>
              </div>
            </div>

            {/* AI Content Suggestions */}
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-500" />
                AI Content Suggestions
              </h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">• Add trending hashtags: #WinterFashion2024 #StyleInspo</p>
                <p className="text-gray-700">• Best posting time: 6-8 PM for maximum engagement</p>
                <p className="text-gray-700">• Consider adding outfit details for better reach</p>
                <p className="text-gray-700">• Similar posts get 2.3x more engagement with location tags</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowUploadPhotoDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Photo Posted Successfully",
                  description: "Your photo has been uploaded and shared with your audience!",
                  duration: 3000,
                });
                setShowUploadPhotoDialog(false);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Camera className="h-4 w-4 mr-2" />
              Post Photo
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Video Dialog */}
      <Dialog open={showUploadVideoDialog} onOpenChange={setShowUploadVideoDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Video className="h-5 w-5 text-purple-500" />
              Upload Video Content
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Video Upload Area */}
            <div>
              <Label className="font-medium">Select Video</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mt-2 hover:border-purple-500 transition-colors">
                <Video className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium mb-2">Drop your video here or click to browse</p>
                <p className="text-sm text-gray-600 mb-4">Supports MP4, MOV, AVI up to 500MB • Max duration: 10 minutes</p>
                <Button variant="outline" className="border-2 border-black">
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Video File
                </Button>
              </div>
            </div>

            {/* Video Preview & Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Video Preview</Label>
                <div className="aspect-video bg-gray-100 rounded-lg border-2 border-gray-300 mt-2 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Video className="h-12 w-12 mx-auto mb-3" />
                    <p className="text-sm">Video preview will appear here</p>
                    <p className="text-xs text-gray-400 mt-1">Processing: 0%</p>
                  </div>
                </div>
                
                {/* Video Controls */}
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" size="sm" className="border border-gray-300 flex-1">
                    <Play className="h-3 w-3 mr-1" />
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" className="border border-gray-300 flex-1">
                    <Scissors className="h-3 w-3 mr-1" />
                    Trim
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="font-medium">Video Title</Label>
                  <Input
                    placeholder="Give your video a catchy title..."
                    className="border-2 border-black focus:border-purple-600"
                  />
                </div>

                <div>
                  <Label className="font-medium">Video Description</Label>
                  <textarea
                    placeholder="Describe your video content..."
                    className="w-full h-24 p-3 border-2 border-black rounded-lg focus:border-purple-600 resize-none"
                  />
                </div>

                <div>
                  <Label className="font-medium">Tags & Hashtags</Label>
                  <Input
                    placeholder="#fashion #tutorial #style #ootd"
                    className="border-2 border-black focus:border-purple-600"
                  />
                </div>
              </div>
            </div>

            {/* Video Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Video Category</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-purple-50">
                    <Shirt className="h-4 w-4 mr-1" />
                    Fashion
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Tutorial
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Star className="h-4 w-4 mr-1" />
                    OOTD
                  </Button>
                  <Button variant="outline" className="border border-gray-300">
                    <Sparkles className="h-4 w-4 mr-1" />
                    Behind Scenes
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Video Quality</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-purple-50 justify-start">
                    <Monitor className="h-4 w-4 mr-2" />
                    1080p HD (Recommended)
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Smartphone className="h-4 w-4 mr-2" />
                    720p HD
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Tablet className="h-4 w-4 mr-2" />
                    480p SD
                  </Button>
                </div>
              </div>
            </div>

            {/* Thumbnail Selection */}
            <div>
              <Label className="font-medium">Video Thumbnail</Label>
              <div className="grid grid-cols-4 gap-3 mt-2">
                {[1, 2, 3, 4].map((thumb) => (
                  <div key={thumb} className="aspect-video bg-gray-200 rounded border-2 border-gray-300 hover:border-purple-500 cursor-pointer flex items-center justify-center">
                    <Camera className="h-6 w-6 text-gray-400" />
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-2 border border-gray-300">
                <Upload className="h-3 w-3 mr-1" />
                Custom Thumbnail
              </Button>
            </div>

            {/* Video Enhancement */}
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Wand2 className="h-4 w-4 text-purple-500" />
                Video Enhancement
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button variant="outline" size="sm" className="border border-gray-300">Auto-Enhance</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Stabilization</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Color Correction</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Noise Reduction</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Brightness</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Contrast</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Saturation</Button>
                <Button variant="outline" size="sm" className="border border-gray-300">Filters</Button>
              </div>
            </div>

            {/* Privacy & Publishing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Privacy Settings</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-purple-50 justify-start">
                    <Globe className="h-4 w-4 mr-2" />
                    Public - Everyone can watch
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Followers Only
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Lock className="h-4 w-4 mr-2" />
                    Private - Subscribers Only
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Publishing Options</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-purple-50 justify-start">
                    <Clock className="h-4 w-4 mr-2" />
                    Publish Now
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Save as Draft
                  </Button>
                </div>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-3">Advanced Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow comments</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Enable likes</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow shares</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Generate captions automatically</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Enabled</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Age restriction (18+)</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Disabled</Button>
                </div>
              </div>
            </div>

            {/* AI Content Optimization */}
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-500" />
                AI Content Optimization
              </h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">• Optimal upload time: 7-9 PM for fashion content</p>
                <p className="text-gray-700">• Add trending sounds for 3x more reach</p>
                <p className="text-gray-700">• Fashion tutorials get 85% more engagement</p>
                <p className="text-gray-700">• Consider adding closed captions for accessibility</p>
                <p className="text-gray-700">• Video length 60-90 seconds performs best</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowUploadVideoDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Video Uploaded Successfully",
                  description: "Your video is processing and will be live shortly!",
                  duration: 3000,
                });
                setShowUploadVideoDialog(false);
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Video className="h-4 w-4 mr-2" />
              Upload Video
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Reel Dialog */}
      <Dialog open={showCreateReelDialog} onOpenChange={setShowCreateReelDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Play className="h-5 w-5 text-pink-500" />
              Create Reel Content
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Reel Upload or Record Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Upload Existing Video</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mt-2 hover:border-pink-500 transition-colors">
                  <Upload className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                  <p className="text-lg font-medium mb-2">Drop your video here</p>
                  <p className="text-sm text-gray-600 mb-3">MP4, MOV up to 100MB • 15-90 seconds</p>
                  <Button variant="outline" className="border-2 border-black">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Video
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Record New Reel</Label>
                <div className="border-2 border-dashed border-pink-300 rounded-lg p-6 text-center mt-2 hover:border-pink-500 transition-colors">
                  <Video className="h-10 w-10 mx-auto mb-3 text-pink-400" />
                  <p className="text-lg font-medium mb-2">Record with camera</p>
                  <p className="text-sm text-gray-600 mb-3">Use your device camera</p>
                  <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                    <Camera className="h-4 w-4 mr-2" />
                    Start Recording
                  </Button>
                </div>
              </div>
            </div>

            {/* Reel Preview & Editing */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Label className="font-medium">Reel Preview</Label>
                <div className="aspect-[9/16] bg-gray-100 rounded-lg border-2 border-gray-300 mt-2 flex items-center justify-center max-w-xs mx-auto">
                  <div className="text-center text-gray-500">
                    <Play className="h-16 w-16 mx-auto mb-4" />
                    <p className="text-sm">Reel preview</p>
                    <p className="text-xs text-gray-400 mt-1">0:00 / 0:15</p>
                  </div>
                </div>
                
                {/* Reel Controls */}
                <div className="mt-4 space-y-2">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border border-gray-300 flex-1">
                      <Play className="h-3 w-3 mr-1" />
                      Play
                    </Button>
                    <Button variant="outline" size="sm" className="border border-gray-300 flex-1">
                      <Scissors className="h-3 w-3 mr-1" />
                      Trim
                    </Button>
                  </div>
                  <Button variant="outline" size="sm" className="border border-gray-300 w-full">
                    <Wand2 className="h-3 w-3 mr-1" />
                    Effects
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                {/* Reel Details */}
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Reel Caption</Label>
                    <textarea
                      placeholder="Write a catchy caption for your reel..."
                      className="w-full h-20 p-3 border-2 border-black rounded-lg focus:border-pink-600 resize-none"
                    />
                  </div>

                  <div>
                    <Label className="font-medium">Hashtags & Music</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input
                        placeholder="#reels #fashion #ootd #trending"
                        className="border-2 border-black focus:border-pink-600"
                      />
                      <Button variant="outline" className="border-2 border-black hover:bg-pink-50">
                        <Music className="h-4 w-4 mr-2" />
                        Add Music
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Reel Style & Effects */}
                <div className="bg-pink-50 p-4 rounded-lg border-2 border-pink-200">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-pink-500" />
                    Reel Style & Effects
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Transition Effects</Label>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        <Button variant="outline" size="sm" className="border border-gray-300">Fade</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Slide</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Zoom</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Spin</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Flash</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Custom</Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Video Filters</Label>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        <Button variant="outline" size="sm" className="border border-gray-300">Original</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Vintage</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Warm</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Cool</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Bright</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Dramatic</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">B&W</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">Neon</Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Speed Controls</Label>
                      <div className="grid grid-cols-5 gap-2 mt-2">
                        <Button variant="outline" size="sm" className="border border-gray-300">0.5x</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">0.7x</Button>
                        <Button variant="outline" size="sm" className="border-2 border-black">1.0x</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">1.5x</Button>
                        <Button variant="outline" size="sm" className="border border-gray-300">2.0x</Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Type & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-medium">Reel Category</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <Button variant="outline" className="border-2 border-black hover:bg-pink-50">
                        <Shirt className="h-4 w-4 mr-1" />
                        Fashion
                      </Button>
                      <Button variant="outline" className="border border-gray-300">
                        <Star className="h-4 w-4 mr-1" />
                        OOTD
                      </Button>
                      <Button variant="outline" className="border border-gray-300">
                        <BookOpen className="h-4 w-4 mr-1" />
                        Tutorial
                      </Button>
                      <Button variant="outline" className="border border-gray-300">
                        <Camera className="h-4 w-4 mr-1" />
                        Transition
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Duration</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      <Button variant="outline" className="border-2 border-black hover:bg-pink-50">15s</Button>
                      <Button variant="outline" className="border border-gray-300">30s</Button>
                      <Button variant="outline" className="border border-gray-300">60s</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Reel Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Privacy & Audience</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-pink-50 justify-start">
                    <Globe className="h-4 w-4 mr-2" />
                    Public - Everyone can watch
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Followers Only
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Lock className="h-4 w-4 mr-2" />
                    Private - Subscribers Only
                  </Button>
                </div>
              </div>

              <div>
                <Label className="font-medium">Publishing Options</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  <Button variant="outline" className="border-2 border-black hover:bg-pink-50 justify-start">
                    <Clock className="h-4 w-4 mr-2" />
                    Share Now
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                  <Button variant="outline" className="border border-gray-300 justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Save as Draft
                  </Button>
                </div>
              </div>
            </div>

            {/* Reel Engagement Settings */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-semibold mb-3">Reel Engagement Settings</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow comments</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">On</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow likes</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">On</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Allow shares</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">On</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Remix enabled</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">On</Button>
                </div>
              </div>
            </div>

            {/* Music & Sound Selection */}
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Music className="h-4 w-4 text-blue-500" />
                Music & Sound
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded"></div>
                    <div>
                      <p className="font-medium text-sm">Trending Fashion Beat</p>
                      <p className="text-xs text-gray-600">Popular in Fashion • 2.3M uses</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-pink-600 hover:bg-pink-700 text-white">Use</Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" size="sm" className="border border-gray-300">Trending</Button>
                  <Button variant="outline" size="sm" className="border border-gray-300">Fashion</Button>
                  <Button variant="outline" size="sm" className="border border-gray-300">Upbeat</Button>
                  <Button variant="outline" size="sm" className="border border-gray-300">Upload Audio</Button>
                </div>
              </div>
            </div>

            {/* AI Content Optimization for Reels */}
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-500" />
                AI Reel Optimization
              </h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">• Peak engagement time: 6-9 PM for fashion reels</p>
                <p className="text-gray-700">• Use trending audio for 5x more discovery</p>
                <p className="text-gray-700">• OOTD transitions get 12x more engagement</p>
                <p className="text-gray-700">• Add captions for 40% better accessibility</p>
                <p className="text-gray-700">• 15-30 second reels perform best</p>
                <p className="text-gray-700">• Hook viewers in first 3 seconds</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateReelDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Reel Created Successfully",
                  description: "Your reel is processing and will be live soon!",
                  duration: 3000,
                });
                setShowCreateReelDialog(false);
              }}
              className="bg-pink-600 hover:bg-pink-700 text-white"
            >
              <Play className="h-4 w-4 mr-2" />
              Create Reel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Profile Editor Dialog */}
      <Dialog open={showEditProfileDialog} onOpenChange={setShowEditProfileDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <User className="h-5 w-5 text-blue-500" />
              Advanced Profile Editor
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="font-medium">Display Name</Label>
                <Input
                  defaultValue="YourProfile"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div>
                <Label className="font-medium">Username</Label>
                <Input
                  defaultValue="@yourprofile"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="font-medium">Bio</Label>
                <textarea
                  defaultValue="Fashion creator and style influencer"
                  className="w-full h-20 p-3 border-2 border-black rounded-lg focus:border-blue-600 resize-none"
                />
              </div>
              <div>
                <Label className="font-medium">Website</Label>
                <Input
                  placeholder="https://yourwebsite.com"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div>
                <Label className="font-medium">Location</Label>
                <Input
                  placeholder="Los Angeles, CA"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-semibold mb-3">Profile Privacy Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Public Profile</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">On</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span>Show Revenue Stats</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Private</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span>Contact Information</span>
                  <Button variant="outline" size="sm" className="border border-gray-300">Followers Only</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowEditProfileDialog(false)} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Profile Updated",
                  description: "Your profile has been updated successfully!",
                  duration: 3000,
                });
                setShowEditProfileDialog(false);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Advanced Analytics Dialog */}
      <Dialog open={showAnalyticsDialog} onOpenChange={setShowAnalyticsDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-500" />
              Creator Analytics Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4">
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">Total Views</div>
                  <div className="text-2xl font-bold text-blue-600">2.4M</div>
                  <div className="text-xs text-green-600">+23.4% this month</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">Engagement Rate</div>
                  <div className="text-2xl font-bold text-purple-600">8.7%</div>
                  <div className="text-xs text-green-600">+1.2% vs avg</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">Revenue</div>
                  <div className="text-2xl font-bold text-green-600">$24.8K</div>
                  <div className="text-xs text-green-600">+18.2% growth</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">Token Value</div>
                  <div className="text-2xl font-bold text-yellow-600">$3.24</div>
                  <div className="text-xs text-green-600">+5.8% 24h</div>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h4 className="font-semibold mb-4">Content Performance</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Photos</span>
                    <span className="font-medium">4.2K avg views</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Videos</span>
                    <span className="font-medium">8.7K avg views</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Reels</span>
                    <span className="font-medium">15.3K avg views</span>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h4 className="font-semibold mb-4">Audience Demographics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>18-24 years</span>
                    <span className="font-medium">34%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>25-34 years</span>
                    <span className="font-medium">42%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>35+ years</span>
                    <span className="font-medium">24%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowAnalyticsDialog(false)} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Export Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={showAddProductDialog} onOpenChange={setShowAddProductDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Plus className="h-5 w-5 text-green-500" />
              Add New Product
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="font-medium">Product Name</Label>
                <Input
                  placeholder="Enter product name"
                  className="border-2 border-black focus:border-green-600"
                />
              </div>
              <div>
                <Label className="font-medium">Price</Label>
                <Input
                  placeholder="$0.00"
                  className="border-2 border-black focus:border-green-600"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="font-medium">Description</Label>
                <textarea
                  placeholder="Product description..."
                  className="w-full h-20 p-3 border-2 border-black rounded-lg focus:border-green-600 resize-none"
                />
              </div>
              <div>
                <Label className="font-medium">Category</Label>
                <Button variant="outline" className="w-full border-2 border-black justify-start">
                  Select Category
                </Button>
              </div>
              <div>
                <Label className="font-medium">Stock Quantity</Label>
                <Input
                  placeholder="0"
                  type="number"
                  className="border-2 border-black focus:border-green-600"
                />
              </div>
            </div>

            <div>
              <Label className="font-medium">Product Images</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mt-2">
                <Upload className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                <p className="text-lg font-medium mb-2">Upload product images</p>
                <p className="text-sm text-gray-600">PNG, JPG up to 10MB each</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowAddProductDialog(false)} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Product Added",
                  description: "Your product has been added to your shop!",
                  duration: 3000,
                });
                setShowAddProductDialog(false);
              }}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Add Product
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Details Dialog */}
      <Dialog open={showTokenDetailsDialog} onOpenChange={setShowTokenDetailsDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Coins className="h-5 w-5 text-yellow-500" />
              Token Analytics & Management
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-2 border-black p-6 text-center">
                <Coins className="h-8 w-8 mx-auto text-yellow-500 mb-3" />
                <div className="text-2xl font-bold">$3.24</div>
                <div className="text-sm text-gray-600">Current Price</div>
                <div className="text-xs text-green-600 mt-1">+5.8% 24h</div>
              </Card>
              <Card className="border-2 border-black p-6 text-center">
                <TrendingUp className="h-8 w-8 mx-auto text-green-500 mb-3" />
                <div className="text-2xl font-bold">$42.8K</div>
                <div className="text-sm text-gray-600">Market Cap</div>
                <div className="text-xs text-green-600 mt-1">+12.4% 7d</div>
              </Card>
              <Card className="border-2 border-black p-6 text-center">
                <Users className="h-8 w-8 mx-auto text-blue-500 mb-3" />
                <div className="text-2xl font-bold">1,847</div>
                <div className="text-sm text-gray-600">Token Holders</div>
                <div className="text-xs text-green-600 mt-1">+156 this week</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h4 className="font-semibold mb-4">Recent Transactions</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Token Purchase</span>
                    <span className="font-medium text-green-600">+1,250 YP</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Staking Reward</span>
                    <span className="font-medium text-blue-600">+89 YP</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Creator Bonus</span>
                    <span className="font-medium text-purple-600">+234 YP</span>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h4 className="font-semibold mb-4">Staking Options</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>30 Days</span>
                    <span className="font-medium text-green-600">8% APY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>90 Days</span>
                    <span className="font-medium text-green-600">12% APY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>1 Year</span>
                    <span className="font-medium text-green-600">18% APY</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowTokenDetailsDialog(false)} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
              Manage Tokens
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}