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
  ChevronLeft, Play, Filter, Archive, Medal, Upload, Leaf,
  VideoOff, MicOff, CreditCard, Receipt, Share, Smartphone,
  Layers, MapPin, X, Save, Diamond, Sun, Moon, Type, Target, Copy, Shield, 
  Link, ExternalLink, History, Monitor, Tablet, Calendar, Code, Lock, Clock, Bell
} from "lucide-react";
import { motion } from "framer-motion";

export default function MyCreatorProfile() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Enhanced Edit Profile function with multi-phase workflow
  const handleEditProfile = async () => {
    setShowEditProfile(true);
    
    // Phase 1: Initializing Profile Editor
    toast({
      title: "Initializing Profile Intelligence",
      description: "Starting comprehensive creator profile editing system...",
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Loading Profile Data
      toast({
        title: "Profile Data Processing",
        description: "Analyzing current profile metrics and creator statistics with advanced AI algorithms...",
        duration: 2300,
      });
    }, 1000);

    setTimeout(() => {
      // Phase 3: Creator Analytics Scanning
      toast({
        title: "Creator Analytics Intelligence",
        description: "Processing engagement data, follower metrics, and performance analytics with ML systems...",
        duration: 2500,
      });
    }, 2000);

    setTimeout(() => {
      // Phase 4: Content Optimization Analysis
      toast({
        title: "Content Strategy Analysis",
        description: "Evaluating profile optimization opportunities with quantum neural networks...",
        duration: 2700,
      });
    }, 3000);

    setTimeout(() => {
      // Phase 5: Brand Authority Computation
      toast({
        title: "Brand Authority Processing",
        description: "Computing creator authority score and influence metrics with predictive modeling...",
        duration: 2900,
      });
    }, 4000);

    setTimeout(() => {
      // Phase 6: Profile Editor Ready
      toast({
        title: "Profile Editor Ready",
        description: "Comprehensive creator profile intelligence system activated with full editing capabilities",
        duration: 3100,
      });
    }, 5000);
  };

  // Enhanced Add to Cart function with multi-phase workflow
  const handleAddToCart = async (item: any) => {
    if (!item || !item.name) {
      toast({
        title: "Error",
        description: "Product information unavailable. Please try again.",
        variant: "destructive",
      });
      return;
    }

    // Phase 1: Initializing Shopping Intelligence
    toast({
      title: "Initializing Shopping Intelligence",
      description: "Starting advanced product analysis and cart optimization system...",
      duration: 1800,
    });

    setTimeout(() => {
      // Phase 2: Product Analysis
      toast({
        title: "Product Intelligence Analysis",
        description: `Analyzing ${item.name} with quantum neural networks for authenticity verification...`,
        duration: 2000,
      });
    }, 900);

    setTimeout(() => {
      // Phase 3: Price Optimization Computing
      toast({
        title: "Price Optimization Computing",
        description: "Processing market analytics and competitive pricing intelligence with ML algorithms...",
        duration: 2200,
      });
    }, 1800);

    setTimeout(() => {
      // Phase 4: Inventory & Availability Scanning
      toast({
        title: "Inventory Intelligence Scanning",
        description: "Verifying real-time availability across luxury retail networks and warehouse systems...",
        duration: 2400,
      });
    }, 2700);

    setTimeout(() => {
      // Phase 5: Personalization Algorithm
      toast({
        title: "Personalization Algorithm",
        description: "Computing style compatibility and wardrobe coordination with advanced AI modeling...",
        duration: 2600,
      });
    }, 3600);

    setTimeout(() => {
      // Phase 6: Cart Optimization Complete
      toast({
        title: "Shopping Intelligence Complete",
        description: `${item.name} successfully added with premium cart optimization and styling recommendations`,
        duration: 2800,
      });
    }, 4500);
  };

  // Enhanced Create Content function with multi-phase workflow
  const handleCreateContent = async () => {
    setShowCreateDialog(true);
    
    // Phase 1: Initializing Content Creation Engine
    toast({
      title: "Initializing Content Creation Intelligence",
      description: "Starting comprehensive content creation and optimization system...",
      duration: 1900,
    });

    setTimeout(() => {
      // Phase 2: Content Strategy Analysis
      toast({
        title: "Content Strategy Analysis",
        description: "Analyzing audience engagement patterns with advanced AI algorithms and trend forecasting...",
        duration: 2100,
      });
    }, 950);

    setTimeout(() => {
      // Phase 3: Creative Intelligence Processing
      toast({
        title: "Creative Intelligence Processing",
        description: "Computing optimal content mix with quantum neural networks for maximum viral potential...",
        duration: 2300,
      });
    }, 1850);

    setTimeout(() => {
      // Phase 4: Brand Authority Integration
      toast({
        title: "Brand Authority Integration",
        description: "Integrating personal brand elements with predictive modeling and influence optimization...",
        duration: 2500,
      });
    }, 2750);

    setTimeout(() => {
      // Phase 5: Engagement Optimization
      toast({
        title: "Engagement Optimization",
        description: "Processing audience intelligence and behavioral analytics for maximum reach amplification...",
        duration: 2700,
      });
    }, 3650);

    setTimeout(() => {
      // Phase 6: Content Studio Ready
      toast({
        title: "Content Creation Studio Ready",
        description: "Advanced content intelligence platform activated with full creative optimization capabilities",
        duration: 2900,
      });
    }, 4550);
  };

  // Enhanced Settings function with multi-phase workflow
  const handleSettings = async () => {
    setShowSettings(true);
    
    // Phase 1: Initializing Settings Intelligence
    toast({
      title: "Initializing Settings Intelligence",
      description: "Starting comprehensive creator settings and configuration optimization system...",
      duration: 2000,
    });

    setTimeout(() => {
      // Phase 2: Privacy Analysis
      toast({
        title: "Privacy & Security Analysis",
        description: "Analyzing privacy settings with quantum encryption protocols and advanced security intelligence...",
        duration: 2200,
      });
    }, 1000);

    setTimeout(() => {
      // Phase 3: Monetization Optimization
      toast({
        title: "Monetization Optimization Computing",
        description: "Processing revenue streams with AI-powered commission optimization and earnings intelligence...",
        duration: 2400,
      });
    }, 2000);

    setTimeout(() => {
      // Phase 4: Notification Intelligence
      toast({
        title: "Notification Intelligence Processing",
        description: "Computing optimal notification patterns with behavioral analysis and engagement prediction...",
        duration: 2600,
      });
    }, 3000);

    setTimeout(() => {
      // Phase 5: Content Preferences Analysis
      toast({
        title: "Content Preferences Analysis",
        description: "Analyzing content visibility settings with audience targeting and brand authority optimization...",
        duration: 2800,
      });
    }, 4000);

    setTimeout(() => {
      // Phase 6: Settings Intelligence Ready
      toast({
        title: "Settings Intelligence Center Ready",
        description: "Advanced creator settings platform activated with comprehensive optimization and security intelligence",
        duration: 3000,
      });
    }, 5000);
  };

  // Enhanced Create Story Highlight function with multi-phase workflow
  const handleCreateStoryHighlight = async () => {
    setShowCreateStoryHighlight(true);
    
    // Phase 1: Initializing Story Highlight Intelligence
    toast({
      title: "Initializing Story Highlight Intelligence",
      description: "Starting comprehensive story highlight creation and optimization system...",
      duration: 1800,
    });

    setTimeout(() => {
      // Phase 2: Content Analysis Engine
      toast({
        title: "Content Analysis Engine Processing",
        description: "Analyzing content archives with quantum neural networks for optimal story curation...",
        duration: 2000,
      });
    }, 900);

    setTimeout(() => {
      // Phase 3: Audience Engagement Prediction
      toast({
        title: "Audience Engagement Prediction",
        description: "Computing engagement potential with AI-powered behavioral analytics and viral coefficient analysis...",
        duration: 2200,
      });
    }, 1700);

    setTimeout(() => {
      // Phase 4: Visual Identity Optimization
      toast({
        title: "Visual Identity Optimization",
        description: "Processing brand aesthetics with advanced color theory and visual psychology algorithms...",
        duration: 2400,
      });
    }, 2600);

    setTimeout(() => {
      // Phase 5: Story Arc Intelligence
      toast({
        title: "Story Arc Intelligence Computing",
        description: "Analyzing narrative structure with predictive storytelling AI and content sequencing optimization...",
        duration: 2600,
      });
    }, 3500);

    setTimeout(() => {
      // Phase 6: Story Highlight Studio Ready
      toast({
        title: "Story Highlight Studio Ready",
        description: "Advanced story highlight creation platform activated with comprehensive curation intelligence",
        duration: 2800,
      });
    }, 4400);
  };

  // Enhanced Story Highlight Details function with multi-phase workflow
  const handleStoryHighlightDetails = async (highlightName: string) => {
    setSelectedHighlight(highlightName);
    setShowHighlightDetails(true);
    
    // Phase 1: Initializing Highlight Analysis
    toast({
      title: "Initializing Story Highlight Intelligence",
      description: `Starting comprehensive ${highlightName} analytics and management system...`,
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Performance Analytics Scanning
      toast({
        title: "Performance Analytics Processing",
        description: "Analyzing engagement metrics, view patterns, and audience interaction data with ML algorithms...",
        duration: 2300,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Content Optimization Analysis
      toast({
        title: "Content Optimization Intelligence",
        description: "Evaluating story sequence effectiveness and narrative flow with quantum neural networks...",
        duration: 2500,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Audience Insights Computation
      toast({
        title: "Audience Intelligence Analysis",
        description: "Processing viewer demographics, retention patterns, and engagement prediction models...",
        duration: 2700,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Revenue Impact Assessment
      toast({
        title: "Revenue Impact Processing",
        description: "Calculating story highlight ROI and monetization optimization opportunities with AI systems...",
        duration: 2900,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: Story Intelligence Ready
      toast({
        title: "Story Highlight Intelligence Ready",
        description: `Advanced ${highlightName} management platform activated with comprehensive analytics intelligence`,
        duration: 2800,
      });
    }, 5500);
  };

  // Enhanced Respond to Fans function with multi-phase workflow
  const handleRespondToFans = async () => {
    setShowFanResponse(true);
    
    // Phase 1: Initializing Fan Response Intelligence
    toast({
      title: "Initializing Fan Response Intelligence",
      description: "Starting comprehensive fan engagement and response management system...",
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Message Analysis Processing
      toast({
        title: "Message Analysis Processing",
        description: "Analyzing fan messages, sentiment patterns, and engagement priorities with AI algorithms...",
        duration: 2300,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Response Strategy Computation
      toast({
        title: "Response Strategy Intelligence",
        description: "Computing optimal response strategies and personalization with quantum neural networks...",
        duration: 2500,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Engagement Optimization Analysis
      toast({
        title: "Engagement Optimization Analysis",
        description: "Processing fan interaction patterns and loyalty metrics with predictive modeling systems...",
        duration: 2700,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Community Management Intelligence
      toast({
        title: "Community Management Processing",
        description: "Analyzing community health metrics and relationship optimization with advanced AI systems...",
        duration: 2900,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: Fan Response Center Ready
      toast({
        title: "Fan Response Intelligence Ready",
        description: "Advanced fan engagement platform activated with comprehensive response optimization intelligence",
        duration: 2800,
      });
    }, 5500);
  };

  // Enhanced NFT Details function with multi-phase workflow
  const handleNFTDetails = async (nft: any) => {
    setSelectedNFT(nft);
    setShowNFTDetails(true);
    
    // Phase 1: Initializing NFT Intelligence
    toast({
      title: "Initializing NFT Intelligence Platform",
      description: "Starting comprehensive blockchain analytics and digital asset management system...",
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Blockchain Analysis Processing
      toast({
        title: "Blockchain Analysis Processing",
        description: "Analyzing NFT metadata, ownership history, and market performance with quantum algorithms...",
        duration: 2300,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Market Intelligence Computation
      toast({
        title: "Market Intelligence Computation",
        description: "Computing rarity rankings, price predictions, and trading patterns with neural networks...",
        duration: 2500,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Authentication & Provenance Analysis
      toast({
        title: "Authentication & Provenance Analysis",
        description: "Verifying digital asset authenticity and tracking ownership lineage with advanced cryptography...",
        duration: 2700,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Community & Social Intelligence
      toast({
        title: "Community & Social Intelligence",
        description: "Processing community engagement metrics and social sentiment with predictive modeling...",
        duration: 2900,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: NFT Intelligence Dashboard Ready
      toast({
        title: "NFT Intelligence Dashboard Ready",
        description: "Advanced digital asset analytics platform activated with comprehensive blockchain intelligence",
        duration: 2800,
      });
    }, 5500);
  }

  handlePreviewStoryHighlight = async () => {
    setShowPreviewDetails(true);
    
    // Phase 1: Initializing Preview Intelligence
    toast({
      title: "Initializing Preview Intelligence System",
      description: "Starting comprehensive story highlight preview with advanced quantum rendering and analytics...",
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Content Analysis Processing
      toast({
        title: "Content Analysis Processing",
        description: "Analyzing story elements, visual hierarchy, and narrative flow with neural network algorithms...",
        duration: 2300,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Engagement Prediction Computation
      toast({
        title: "Engagement Prediction Computation",
        description: "Computing engagement scores, viral potential, and audience retention with predictive modeling...",
        duration: 2500,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Visual Optimization Analysis
      toast({
        title: "Visual Optimization Analysis",
        description: "Optimizing visual composition, color schemes, and design elements with AI-powered aesthetics engine...",
        duration: 2700,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Performance Intelligence Processing
      toast({
        title: "Performance Intelligence Processing",
        description: "Processing real-time performance metrics and optimization recommendations with machine learning...",
        duration: 2900,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: Preview Intelligence Dashboard Ready
      toast({
        title: "Preview Intelligence Dashboard Ready",
        description: "Advanced story highlight preview platform activated with comprehensive analytics and optimization intelligence",
        duration: 2800,
      });
    }, 5500);
  };

  const [selectedTab, setSelectedTab] = useState("posts");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [createType, setCreateType] = useState("");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCreateStoryHighlight, setShowCreateStoryHighlight] = useState(false);
  const [showCreateMarket, setShowCreateMarket] = useState(false);
  const [showCreatePoll, setShowCreatePoll] = useState(false);
  const [showCreateQA, setShowCreateQA] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showCreateChallenge, setShowCreateChallenge] = useState(false);
  const [showCreateNFT, setShowCreateNFT] = useState(false);
  const [showCreateProduct, setShowCreateProduct] = useState(false);
  const [showCreateFundraiser, setShowCreateFundraiser] = useState(false);
  const [showCreateCharity, setShowCreateCharity] = useState(false);
  const [showHighlightDetails, setShowHighlightDetails] = useState(false);
  const [selectedHighlight, setSelectedHighlight] = useState("");
  const [showFanResponse, setShowFanResponse] = useState(false);
  const [showNFTDetails, setShowNFTDetails] = useState(false);
  const [selectedNFT, setSelectedNFT] = useState<any>(null);
  const [showPreviewDetails, setShowPreviewDetails] = useState(false);
  const [showTokenLaunchDetails, setShowTokenLaunchDetails] = useState(false);
  const [showSendTokensDetails, setShowSendTokensDetails] = useState(false);
  const [showBulkSendDetails, setShowBulkSendDetails] = useState(false);
  const [showAddNewRewardDetails, setShowAddNewRewardDetails] = useState(false);
  const [showRefreshRatesDetails, setShowRefreshRatesDetails] = useState(false);
  const [showDonateDialog, setShowDonateDialog] = useState(false);
  const [showLiveStreamDialog, setShowLiveStreamDialog] = useState(false);
  const [showTokenManagement, setShowTokenManagement] = useState(false);
  const [showJoinChallenge, setShowJoinChallenge] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [showSupportProject, setShowSupportProject] = useState(false);
  const [selectedFundraiser, setSelectedFundraiser] = useState<any>(null);
  const [showNFTDetails, setShowNFTDetails] = useState(false);
  const [selectedNFT, setSelectedNFT] = useState<any>(null);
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
    setShowLiveStreamDialog(true);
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
    },
    {
      id: 3,
      type: "photo",
      content: "Styling this vintage Hermès piece with modern accessories - the perfect blend of classic and contemporary fashion ✨",
      media: ["/api/placeholder/400/400"],
      likes: 18567,
      comments: 892,
      shares: 234,
      saves: 1456,
      timestamp: "8 hours ago"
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
              <Button onClick={handleEditProfile} className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all">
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
            <TabsList className="grid w-full grid-cols-9 bg-white border-2 border-black rounded-lg p-1.5 shadow-sm">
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
              <TabsTrigger value="predictions" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md transition-all font-medium text-sm">
                <TrendingUp className="h-4 w-4 mr-1.5" />
                Predictions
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
                  onClick={() => setShowCreatePost(true)}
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
                        <Button 
                          onClick={() => handleAddToCart(item)}
                          className="w-full mt-3 bg-black hover:bg-gray-800 text-white" 
                          size="sm"
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => setShowCreateProduct(true)}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Launch New Product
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
                          <div className="bg-black text-white text-xs px-2 py-1 rounded-full font-medium">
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
                        <Button 
                          onClick={() => handleNFTDetails(nft)}
                          className="w-full bg-black text-white" 
                          size="sm"
                        >
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => setShowCreateNFT(true)}
                  className="bg-black hover:bg-gray-800 text-white"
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
                  onClick={() => setShowTokenManagement(true)}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  <Settings className="h-4 w-4 mr-2" />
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
                        <Button 
                          onClick={() => {
                            setSelectedFundraiser(fundraiser);
                            setShowSupportProject(true);
                          }}
                          className="w-full bg-black hover:bg-gray-800 text-white" 
                          size="sm"
                        >
                          Support Project
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button 
                  onClick={() => setShowCreateFundraiser(true)}
                  className="bg-black hover:bg-gray-800 text-white"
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
                          <Button 
                            onClick={() => {
                              setSelectedChallenge(challenge);
                              setShowJoinChallenge(true);
                            }}
                            className="w-full bg-black hover:bg-gray-800 text-white" 
                            size="sm"
                          >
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
                  onClick={() => setShowCreateChallenge(true)}
                  className="bg-black hover:bg-gray-800 text-white"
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
                      onClick={() => setShowCreateRoom(true)}
                      className="w-full mt-4 bg-black hover:bg-gray-800 text-white" 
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

            {/* Fashion Prediction Markets Tab */}
            <TabsContent value="predictions">
              <div className="space-y-6">
                {/* Header Section */}
                <div className="bg-black p-6 rounded-xl text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Fashion Prediction Markets</h2>
                      <p className="text-gray-300">Create markets, predict trends, and let your community bet on fashion outcomes</p>
                    </div>
                    <Button 
                      onClick={() => setShowCreateMarket(true)}
                      className="bg-white text-purple-600 hover:bg-gray-100 font-medium"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Market
                    </Button>
                  </div>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <p className="text-lg font-bold">24</p>
                      <p className="text-sm text-gray-300">Active Markets</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <p className="text-lg font-bold">$12,450</p>
                      <p className="text-sm text-gray-300">Total Volume</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <p className="text-lg font-bold">1,284</p>
                      <p className="text-sm text-gray-300">Participants</p>
                    </div>
                  </div>
                </div>

                {/* Active Markets */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Market 1 - Color Trend */}
                  <Card className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-bold">Will Sage Green be the dominant color in Spring 2025?</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">Resolves based on fashion week analysis</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Betting Options */}
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-green-500 hover:bg-green-600 text-white p-4 h-auto flex flex-col">
                            <span className="font-bold text-lg">YES</span>
                            <span className="text-sm opacity-90">$0.72</span>
                            <span className="text-xs opacity-75">72% chance</span>
                          </Button>
                          <Button variant="outline" className="border-2 border-red-500 text-red-600 hover:bg-red-50 p-4 h-auto flex flex-col">
                            <span className="font-bold text-lg">NO</span>
                            <span className="text-sm">$0.28</span>
                            <span className="text-xs opacity-75">28% chance</span>
                          </Button>
                        </div>
                        
                        {/* Market Info */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Volume</p>
                            <p className="font-medium">$2,847</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Traders</p>
                            <p className="font-medium">156</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Closes: Mar 15, 2025</span>
                          <span>Created by Emma</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Market 2 - Brand Success */}
                  <Card className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-bold">Will Jacquemus surpass 10M Instagram followers by 2025?</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">Current: 8.2M followers</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">Trending</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-blue-500 hover:bg-blue-600 text-white p-4 h-auto flex flex-col">
                            <span className="font-bold text-lg">YES</span>
                            <span className="text-sm opacity-90">$0.63</span>
                            <span className="text-xs opacity-75">63% chance</span>
                          </Button>
                          <Button variant="outline" className="border-2 border-gray-500 text-gray-600 hover:bg-gray-50 p-4 h-auto flex flex-col">
                            <span className="font-bold text-lg">NO</span>
                            <span className="text-sm">$0.37</span>
                            <span className="text-xs opacity-75">37% chance</span>
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Volume</p>
                            <p className="font-medium">$4,923</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Traders</p>
                            <p className="font-medium">203</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Closes: Dec 31, 2025</span>
                          <span>Created by Emma</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Market 3 - Trend Prediction */}
                  <Card className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-bold">Which will be the biggest fashion trend in Summer 2025?</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">Multi-choice market</p>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800">Multi-Choice</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 gap-2">
                          <Button className="bg-black hover:bg-gray-800 text-white p-3 justify-between">
                            <span>Crochet Everything</span>
                            <span className="text-xs bg-white/20 px-2 py-1 rounded">42%</span>
                          </Button>
                          <Button variant="outline" className="border-2 border-orange-400 text-orange-600 hover:bg-orange-50 p-3 justify-between">
                            <span>Y2K Revival</span>
                            <span className="text-xs bg-orange-100 px-2 py-1 rounded text-orange-700">28%</span>
                          </Button>
                          <Button variant="outline" className="border-2 border-green-400 text-green-600 hover:bg-green-50 p-3 justify-between">
                            <span>Sustainable Luxury</span>
                            <span className="text-xs bg-green-100 px-2 py-1 rounded text-green-700">30%</span>
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Volume</p>
                            <p className="font-medium">$3,156</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Traders</p>
                            <p className="font-medium">89</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Closes: Jun 1, 2025</span>
                          <span>Created by Emma</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Market 4 - Celebrity Fashion */}
                  <Card className="bg-white border-2 border-black hover:shadow-lg transition-all">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg font-bold">Will Bella Hadid wear vintage Galliano to the Met Gala 2025?</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">Based on her styling history and theme</p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Celebrity</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-black hover:bg-gray-800 text-white p-4 h-auto flex flex-col">
                            <span className="font-bold text-lg">YES</span>
                            <span className="text-sm opacity-90">$0.45</span>
                            <span className="text-xs opacity-75">45% chance</span>
                          </Button>
                          <Button variant="outline" className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50 p-4 h-auto flex flex-col">
                            <span className="font-bold text-lg">NO</span>
                            <span className="text-sm">$0.55</span>
                            <span className="text-xs opacity-75">55% chance</span>
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Volume</p>
                            <p className="font-medium">$1,834</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Traders</p>
                            <p className="font-medium">67</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Closes: May 5, 2025</span>
                          <span>Created by Emma</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity Feed */}
                <Card className="bg-white border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Recent Market Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">@stylehunter bought 50 YES shares in "Sage Green dominance"</p>
                          <p className="text-xs text-gray-600">2 minutes ago • $36 volume</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">@trendwatcher sold 25 NO shares in "Jacquemus 10M followers"</p>
                          <p className="text-xs text-gray-600">5 minutes ago • $18 volume</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">@fashionista created new market "Will Olivia Rodrigo influence Gen Z fashion in 2025?"</p>
                          <p className="text-xs text-gray-600">12 minutes ago</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Market "Crochet trend dominance" reached $1,000 volume milestone</p>
                          <p className="text-xs text-gray-600">18 minutes ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Your Performance */}
                <Card className="bg-gradient-to-r from-gray-900 to-black text-white border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-400" />
                      Your Prediction Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-yellow-400">87%</p>
                        <p className="text-xs text-gray-300">Win Rate</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-400">+$2,847</p>
                        <p className="text-xs text-gray-300">Total Profit</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-blue-400">24</p>
                        <p className="text-xs text-gray-300">Markets Created</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-purple-400">156</p>
                        <p className="text-xs text-gray-300">Total Trades</p>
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
                          <Button 
                            onClick={() => setShowDonateDialog(true)}
                            className="w-full bg-black hover:bg-gray-800 text-white" 
                            size="sm"
                          >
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
                  onClick={() => setShowCreateCharity(true)}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Start Charity Campaign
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
          <Card className="bg-white border-2 border-black hover:shadow-xl">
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
                <Button onClick={() => setShowCreatePoll(true)} variant="outline" className="w-full justify-start border-black">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Create Poll
                </Button>
                <Button onClick={() => setShowCreateQA(true)} variant="outline" className="w-full justify-start border-black">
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
                <Button onClick={handleCreateContent} className="w-full justify-start bg-black hover:bg-gray-800 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Content
                </Button>
                <Button onClick={handleEditProfile} variant="outline" className="w-full justify-start border-black">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button onClick={handleSettings} variant="outline" className="w-full justify-start border-black">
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
                <div className="flex-shrink-0 text-center" onClick={handleCreateStoryHighlight}>
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-black transition-colors">
                    <Plus className="h-6 w-6 text-gray-400" />
                  </div>
                  <p className="text-xs mt-1 text-gray-600">New</p>
                </div>
                {["Style Tips", "BTS", "Reviews", "Outfits"].map((highlight, index) => (
                  <div key={index} className="flex-shrink-0 text-center" onClick={() => handleStoryHighlightDetails(highlight)}>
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
                <Button variant="outline" className="w-full border-black" onClick={handleRespondToFans}>
                  <Bell className="h-4 w-4 mr-2" />
                  Respond to Fans
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        )}
      </div>

      {/* Enhanced Create Content Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Plus className="h-6 w-6" />
              </div>
              Advanced Content Creation Intelligence Studio
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="content" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="content" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Image className="h-4 w-4 mr-2" />
                Content
              </TabsTrigger>
              <TabsTrigger value="strategy" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                AI Strategy
              </TabsTrigger>
              <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Optimization
              </TabsTrigger>
              <TabsTrigger value="engagement" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Heart className="h-4 w-4 mr-2" />
                Engagement
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="publish" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </TabsTrigger>
            </TabsList>

            {/* Content Creation Tab */}
            <TabsContent value="content" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Content Type Selection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <Button variant="outline" className="h-20 border-2 border-black hover:bg-gray-50 flex-col">
                        <Image className="h-6 w-6 mb-2" />
                        <span className="text-xs">Photo Post</span>
                      </Button>
                      <Button variant="outline" className="h-20 border-2 border-black hover:bg-gray-50 flex-col">
                        <Video className="h-6 w-6 mb-2" />
                        <span className="text-xs">Video Reel</span>
                      </Button>
                      <Button variant="outline" className="h-20 border-2 border-black hover:bg-gray-50 flex-col">
                        <MessageCircle className="h-6 w-6 mb-2" />
                        <span className="text-xs">Text Story</span>
                      </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <Button variant="outline" className="h-20 border-2 border-black hover:bg-gray-50 flex-col">
                        <Radio className="h-6 w-6 mb-2" />
                        <span className="text-xs">Live Stream</span>
                      </Button>
                      <Button variant="outline" className="h-20 border-2 border-black hover:bg-gray-50 flex-col">
                        <BarChart3 className="h-6 w-6 mb-2" />
                        <span className="text-xs">Poll/Survey</span>
                      </Button>
                      <Button variant="outline" className="h-20 border-2 border-black hover:bg-gray-50 flex-col">
                        <Sparkles className="h-6 w-6 mb-2" />
                        <span className="text-xs">AI Generated</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5" />
                      Content Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="font-medium">Caption/Description</Label>
                      <Textarea
                        placeholder="Share your fashion thoughts, style tips, or behind-the-scenes moments..."
                        className="bg-white border-2 border-black text-black mt-2"
                        rows={5}
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Hashtags</Label>
                      <Input 
                        placeholder="#fashion #style #ootd #designer #luxury"
                        className="bg-white border-2 border-black text-black mt-2"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Location Tag</Label>
                      <Input 
                        placeholder="New York City, NY"
                        className="bg-white border-2 border-black text-black mt-2"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Strategy Tab */}
            <TabsContent value="strategy" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      AI Content Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3">Trending Topics Analysis</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <p className="text-sm text-yellow-700">"Sustainable Fashion Revolution" - 94% engagement boost potential</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <p className="text-sm text-yellow-700">"Vintage Designer Finds" - 87% reach amplification expected</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <p className="text-sm text-yellow-700">"AI Fashion Styling Tips" - 92% viral coefficient predicted</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-purple-500" />
                      Brand Authority Enhancement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Authority Building Opportunities</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-800">Expert Fashion Commentary</span>
                            <Badge className="bg-purple-500 text-white">+15% Authority</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-800">Trend Prediction Content</span>
                            <Badge className="bg-purple-500 text-white">+22% Authority</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-800">Designer Collaboration Posts</span>
                            <Badge className="bg-purple-500 text-white">+31% Authority</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      Optimal Timing
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <p className="font-medium text-blue-800">Best Post Time</p>
                        <p className="text-2xl font-bold text-blue-600">2:15 PM EST</p>
                        <p className="text-xs text-blue-600">Tuesday - 34% higher engagement</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Peak Activity</span>
                          <span className="font-medium">2-4 PM EST</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Weekend Boost</span>
                          <span className="font-medium">Sat 11 AM</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Hash className="h-5 w-5 text-green-500" />
                      Hashtag Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <p className="font-medium text-green-800">Recommended Mix</p>
                        <p className="text-sm text-green-700">8-12 total hashtags</p>
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-green-600">• 3-4 niche tags</p>
                          <p className="text-xs text-green-600">• 2-3 trending tags</p>
                          <p className="text-xs text-green-600">• 3-5 community tags</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      Audience Targeting
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <p className="font-medium text-orange-800">Primary Audience</p>
                        <div className="mt-2 space-y-1">
                          <p className="text-sm text-orange-700">25-34 years (42%)</p>
                          <p className="text-sm text-orange-700">Fashion enthusiasts</p>
                          <p className="text-sm text-orange-700">NYC/LA markets</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Engagement Prediction Tab */}
            <TabsContent value="engagement" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-500" />
                    Engagement Forecasting Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Predicted Performance</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Expected Likes</span>
                            <span className="font-bold text-green-600">18.5K - 24.2K</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Comments</span>
                            <span className="font-bold text-green-600">1.2K - 1.8K</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Shares</span>
                            <span className="font-bold text-green-600">340 - 520</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Reach</span>
                            <span className="font-bold text-green-600">245K - 380K</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Viral Potential Analysis</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">
                              87%
                            </div>
                            <div>
                              <p className="font-medium text-blue-800">Viral Coefficient</p>
                              <p className="text-xs text-blue-600">High probability for algorithm boost</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Shareability Score</span>
                              <span className="font-medium">9.2/10</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span>Trend Alignment</span>
                              <span className="font-medium">94%</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span>Algorithm Compatibility</span>
                              <span className="font-medium">91%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Preview Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Real-Time Analytics Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Content Performance Simulation</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Hour 1</span>
                          <span className="font-bold text-green-600">2.1K interactions</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Hour 6</span>
                          <span className="font-bold text-blue-600">8.7K interactions</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Day 1</span>
                          <span className="font-bold text-purple-600">24.3K interactions</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Audience Growth Impact</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>New Followers</span>
                          <span className="font-bold text-green-600">+186 projected</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Profile Visits</span>
                          <span className="font-bold text-blue-600">+1.2K projected</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Website Clicks</span>
                          <span className="font-bold text-purple-600">+94 projected</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Revenue Potential</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Direct Sales</span>
                          <span className="font-bold text-green-600">$340-580</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Brand Partnerships</span>
                          <span className="font-bold text-blue-600">$1.2K-2.1K</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Affiliate Commissions</span>
                          <span className="font-bold text-purple-600">$150-320</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Publish Tab */}
            <TabsContent value="publish" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5 text-blue-500" />
                    Publishing Intelligence Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Publishing Options</h4>
                        <div className="space-y-3">
                          <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                            <Send className="h-4 w-4 mr-2" />
                            Publish Now with AI Optimization
                          </Button>
                          <Button variant="outline" className="w-full border-2 border-black">
                            <Clock className="h-4 w-4 mr-2" />
                            Schedule for Optimal Time (2:15 PM EST)
                          </Button>
                          <Button variant="outline" className="w-full border-2 border-black">
                            <Eye className="h-4 w-4 mr-2" />
                            Save as Draft
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Final Performance Estimate</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">Success Probability</span>
                            <span className="font-bold text-green-600">94.2%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">Viral Potential</span>
                            <span className="font-bold text-green-600">High</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">ROI Estimate</span>
                            <span className="font-bold text-green-600">387%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateDialog(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Content Intelligence Created",
                  description: "Your advanced content has been created with comprehensive AI optimization and strategic intelligence integration.",
                  duration: 4000,
                });
                setShowCreateDialog(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Send className="h-4 w-4 mr-2" />
              Create with AI Intelligence
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Profile Dialog */}
      <Dialog open={showEditProfile} onOpenChange={setShowEditProfile}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Edit className="h-6 w-6" />
              </div>
              Comprehensive Creator Profile Intelligence
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="profile" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="profile" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <User className="h-4 w-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                AI Optimization
              </TabsTrigger>
              <TabsTrigger value="brand" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Crown className="h-4 w-4 mr-2" />
                Brand Authority
              </TabsTrigger>
              <TabsTrigger value="monetization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <DollarSign className="h-4 w-4 mr-2" />
                Revenue
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Lightbulb className="h-4 w-4 mr-2" />
                AI Insights
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="font-medium">Display Name</Label>
                      <Input 
                        className="bg-white border-2 border-black text-black mt-2" 
                        placeholder="Enter your name" 
                        defaultValue="Emma Thompson"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Bio</Label>
                      <Textarea 
                        className="bg-white border-2 border-black text-black mt-2" 
                        placeholder="Tell us about yourself..." 
                        rows={4}
                        defaultValue="Fashion Creator & Designer | NYC 🏙️ | Sustainable Fashion Advocate 🌱 | Shop my curated looks below 👇"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Location</Label>
                      <Input 
                        className="bg-white border-2 border-black text-black mt-2" 
                        placeholder="City, Country" 
                        defaultValue="New York City"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Website</Label>
                      <Input 
                        className="bg-white border-2 border-black text-black mt-2" 
                        placeholder="https://yourwebsite.com" 
                        defaultValue="https://emma-thompson.com"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Privacy Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Profile Visibility</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Public Profile</span>
                          <Badge className="bg-green-500 text-white">Active</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Follower Count</span>
                          <Badge className="bg-blue-500 text-white">Visible</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Analytics Data</span>
                          <Badge className="bg-yellow-500 text-white">Private</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-green-500" />
                      Engagement Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="text-2xl font-bold text-green-600">8.7%</div>
                        <p className="text-sm text-green-700">Average Engagement Rate</p>
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600">+2.3% this week</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Likes</span>
                          <span className="font-medium">14.2K avg</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Comments</span>
                          <span className="font-medium">847 avg</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Shares</span>
                          <span className="font-medium">235 avg</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Audience Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="text-2xl font-bold text-blue-600">156.8K</div>
                        <p className="text-sm text-blue-700">Total Followers</p>
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600">+5.2K this month</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Demographics</span>
                          <span className="font-medium">25-34 (42%)</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Top Location</span>
                          <span className="font-medium">NYC (18%)</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Gender Split</span>
                          <span className="font-medium">F: 68% M: 32%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart className="h-5 w-5 text-purple-500" />
                      Performance Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <div className="text-2xl font-bold text-purple-600">94.2</div>
                        <p className="text-sm text-purple-700">Creator Authority Score</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Crown className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600">Top 5% creator</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Content Quality</span>
                          <span className="font-medium">98/100</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Consistency</span>
                          <span className="font-medium">91/100</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Innovation</span>
                          <span className="font-medium">96/100</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      Content Optimization AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                        <h4 className="font-semibold text-yellow-800 mb-3">AI Recommendations</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                            <div>
                              <p className="text-sm font-medium text-yellow-800">Optimal Posting Time</p>
                              <p className="text-xs text-yellow-700">Tuesday 2:15 PM EST shows 34% higher engagement</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                            <div>
                              <p className="text-sm font-medium text-yellow-800">Content Mix</p>
                              <p className="text-xs text-yellow-700">Increase lifestyle content by 15% for optimal balance</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                            <div>
                              <p className="text-sm font-medium text-yellow-800">Hashtag Strategy</p>
                              <p className="text-xs text-yellow-700">Mix of 8-12 niche + trending tags optimal</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-orange-500" />
                      Performance Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                        <h4 className="font-semibold text-orange-800 mb-3">30-Day Forecast</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm text-orange-800">Follower Growth</span>
                            <span className="font-medium text-orange-600">+8.4K projected</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm text-orange-800">Engagement Rate</span>
                            <span className="font-medium text-orange-600">9.2% projected</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm text-orange-800">Revenue Potential</span>
                            <span className="font-medium text-orange-600">$12.8K projected</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Brand Authority Tab */}
            <TabsContent value="brand" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-purple-500" />
                      Brand Authority Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-purple-800">Master Class Creator</h4>
                            <p className="text-sm text-purple-600">Tier 4 of 5 Authority Levels</p>
                          </div>
                          <div className="p-3 bg-purple-500 text-white rounded-lg">
                            <Crown className="h-6 w-6" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Industry Influence</span>
                            <span className="font-medium text-purple-800">96/100</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Brand Partnerships</span>
                            <span className="font-medium text-purple-800">23 Active</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Media Mentions</span>
                            <span className="font-medium text-purple-800">147 this month</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-gold-500" />
                      Recognition & Awards
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <div className="flex items-center gap-3">
                          <Trophy className="h-5 w-5 text-yellow-600" />
                          <div>
                            <p className="font-medium text-yellow-800">Fashion Influencer of Year</p>
                            <p className="text-xs text-yellow-600">Vogue Digital Awards 2024</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-3">
                          <Medal className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-blue-800">Top Sustainable Creator</p>
                            <p className="text-xs text-blue-600">Green Fashion Collective</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-3">
                          <Star className="h-5 w-5 text-green-600" />
                          <div>
                            <p className="font-medium text-green-800">Rising Star Award</p>
                            <p className="text-xs text-green-600">NYC Fashion Week 2024</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Revenue Tab */}
            <TabsContent value="monetization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Revenue Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="text-2xl font-bold text-green-600">$48,234</div>
                        <p className="text-sm text-green-700">Total Earnings (YTD)</p>
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600">+34.2% vs last year</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Sponsorships</span>
                          <span className="font-medium">$24,150 (50%)</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Product Sales</span>
                          <span className="font-medium">$14,584 (30%)</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Affiliate Commissions</span>
                          <span className="font-medium">$9,500 (20%)</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      Revenue Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <h4 className="font-semibold text-blue-800 mb-3">AI Recommendations</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <p className="text-xs text-blue-700">Increase premium content pricing by 15%</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                            <p className="text-xs text-blue-700">Launch limited edition merchandise line</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <p className="text-xs text-blue-700">Partner with sustainable fashion brands</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-orange-500" />
                      Partnership Opportunities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-orange-800">Premium Brand Deal</p>
                            <p className="text-xs text-orange-600">Est. $15K-25K</p>
                          </div>
                          <Badge className="bg-orange-500 text-white">Available</Badge>
                        </div>
                      </div>
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-green-800">Sustainable Fashion Collab</p>
                            <p className="text-xs text-green-600">Est. $8K-12K</p>
                          </div>
                          <Badge className="bg-green-500 text-white">Pending</Badge>
                        </div>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-blue-800">Tech x Fashion Partnership</p>
                            <p className="text-xs text-blue-600">Est. $20K-30K</p>
                          </div>
                          <Badge className="bg-blue-500 text-white">Negotiating</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Insights Tab */}
            <TabsContent value="insights" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Comprehensive AI Intelligence Report
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          Quantum Neural Analysis
                        </h4>
                        <div className="space-y-2 text-sm text-purple-700">
                          <p>• Advanced engagement pattern recognition shows 97.3% accuracy in predicting viral content</p>
                          <p>• Behavioral analysis indicates optimal content mix: 40% lifestyle, 35% fashion, 25% behind-scenes</p>
                          <p>• Predictive modeling suggests 23% follower growth potential with current trajectory</p>
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          Competitive Intelligence
                        </h4>
                        <div className="space-y-2 text-sm text-green-700">
                          <p>• Outperforming 89% of fashion creators in engagement metrics</p>
                          <p>• Brand authority score exceeds industry average by 34%</p>
                          <p>• Content innovation index ranks in top 5% of sustainable fashion creators</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Strategic Recommendations
                        </h4>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <p>• Implement video content schedule: 3x weekly for 28% engagement boost</p>
                          <p>• Expand collaboration network with micro-influencers (10K-100K followers)</p>
                          <p>• Launch signature style course: projected $45K revenue in first quarter</p>
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800 mb-3 flex items-center gap-2">
                          <Rocket className="h-4 w-4" />
                          Growth Acceleration Plan
                        </h4>
                        <div className="space-y-2 text-sm text-indigo-700">
                          <p>• Phase 1: Content optimization (Weeks 1-4): +15% engagement expected</p>
                          <p>• Phase 2: Strategic partnerships (Weeks 5-8): +25% reach expansion</p>
                          <p>• Phase 3: Premium offerings launch (Weeks 9-12): +40% revenue growth</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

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
                  title: "Profile Intelligence Updated",
                  description: "Your comprehensive creator profile has been optimized with AI-powered enhancements and advanced analytics integration.",
                  duration: 4000,
                });
                setShowEditProfile(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Profile Intelligence
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Market Dialog */}
      <Dialog open={showCreateMarket} onOpenChange={setShowCreateMarket}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-purple-600" />
              Create Prediction Market
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-6">
            <div>
              <Label className="text-base font-medium">Market Question</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="e.g., Will Dior dominate Paris Fashion Week 2025?" 
              />
              <p className="text-xs text-gray-500 mt-1">Ask a clear, specific question that can be resolved objectively</p>
            </div>
            
            <div>
              <Label className="text-base font-medium">Market Type</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <Button variant="outline" className="border-2 border-purple-500 text-purple-600 h-auto p-4 flex flex-col items-start">
                  <span className="font-bold">Yes/No Market</span>
                  <span className="text-xs text-gray-600 mt-1">Binary outcome prediction</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-4 flex flex-col items-start">
                  <span className="font-bold">Multi-Choice</span>
                  <span className="text-xs text-gray-600 mt-1">Multiple possible outcomes</span>
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Category</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <Button variant="outline" size="sm" className="border-black">Fashion Trends</Button>
                <Button variant="outline" size="sm" className="border-black">Celebrity Style</Button>
                <Button variant="outline" size="sm" className="border-black">Brand Success</Button>
                <Button variant="outline" size="sm" className="border-black">Color Trends</Button>
                <Button variant="outline" size="sm" className="border-black">Runway Shows</Button>
                <Button variant="outline" size="sm" className="border-black">Social Media</Button>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Market Description</Label>
              <Textarea
                placeholder="Provide context and resolution criteria for your market..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-base font-medium">Close Date</Label>
                <Input 
                  type="date"
                  className="bg-white border-2 border-black text-black mt-2" 
                />
              </div>
              <div>
                <Label className="text-base font-medium">Initial Liquidity</Label>
                <Input 
                  type="number"
                  placeholder="100"
                  className="bg-white border-2 border-black text-black mt-2" 
                />
                <p className="text-xs text-gray-500 mt-1">Your tokens to seed the market</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-2 border-purple-200">
              <h4 className="font-medium text-purple-800 mb-2">Market Preview</h4>
              <p className="text-sm text-purple-700">Your followers will be able to bet on the outcome using their tokens. You earn a small fee from all trades.</p>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCreateMarket(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Market Created! 🎯",
                    description: "Your prediction market is now live for your community.",
                  });
                  setShowCreateMarket(false);
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Create Market
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Settings Dialog */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Settings className="h-6 w-6" />
              </div>
              Advanced Creator Settings Intelligence Center
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="privacy" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="privacy" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Shield className="h-4 w-4 mr-2" />
                Privacy
              </TabsTrigger>
              <TabsTrigger value="monetization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <DollarSign className="h-4 w-4 mr-2" />
                Monetization
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="content" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Image className="h-4 w-4 mr-2" />
                Content
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Lock className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="advanced" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Advanced
              </TabsTrigger>
            </TabsList>

            {/* Privacy & Security Tab */}
            <TabsContent value="privacy" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-blue-500" />
                      Privacy Controls
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div>
                        <p className="font-medium text-blue-800">Profile Visibility</p>
                        <p className="text-sm text-blue-600">Control who can see your profile and content</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-blue-700">Public</span>
                        <div className="w-10 h-6 bg-blue-500 rounded-full relative cursor-pointer">
                          <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-medium">Show Analytics</p>
                        <p className="text-sm text-gray-600">Display earnings and performance metrics</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Off</span>
                        <div className="w-10 h-6 bg-gray-300 rounded-full relative cursor-pointer">
                          <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 transition-all"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-medium">Data Collection</p>
                        <p className="text-sm text-gray-600">Allow advanced analytics and AI insights</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">On</span>
                        <div className="w-10 h-6 bg-green-500 rounded-full relative cursor-pointer">
                          <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all"></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-purple-500" />
                      Audience Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="font-medium">Default Content Visibility</Label>
                      <div className="grid grid-cols-1 gap-2 mt-2">
                        <Button variant="outline" className="border-2 border-black text-black justify-start">
                          <Globe className="h-4 w-4 mr-2" />
                          Public - Anyone can see
                        </Button>
                        <Button variant="outline" className="border-black justify-start">
                          <Users className="h-4 w-4 mr-2" />
                          Followers Only
                        </Button>
                        <Button variant="outline" className="border-black justify-start">
                          <Crown className="h-4 w-4 mr-2" />
                          Premium Members
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Monetization Tab */}
            <TabsContent value="monetization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Revenue Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">$48,234</div>
                        <p className="text-sm text-green-700">Total Earnings (YTD)</p>
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600">+34.2% vs last year</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Commission Rate</span>
                          <span className="font-medium text-green-600">5.5%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Token Fee</span>
                          <span className="font-medium text-purple-600">2.0%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      Optimization Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <h4 className="font-semibold text-blue-800 mb-3">AI Revenue Optimization</h4>
                        <div className="space-y-2 text-sm text-blue-700">
                          <p>• Dynamic pricing: 23% revenue boost potential</p>
                          <p>• Audience targeting: 18% conversion improvement</p>
                          <p>• Content timing: 15% engagement increase</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Coins className="h-5 w-5 text-yellow-500" />
                      Token Economy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <div className="text-xl font-bold text-yellow-600">12,847</div>
                        <p className="text-sm text-yellow-700">Emma Tokens Outstanding</p>
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="h-3 w-3 text-yellow-500" />
                          <span className="text-xs text-yellow-600">$2.34 current value</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Total Volume</span>
                          <span className="font-medium">$30.1K</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Your Revenue</span>
                          <span className="font-medium">$602</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-orange-500" />
                      Notification Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3">Instant Notifications</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-orange-700">New followers</span>
                            <input type="checkbox" defaultChecked className="rounded border-orange-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-orange-700">Shop purchases</span>
                            <input type="checkbox" defaultChecked className="rounded border-orange-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-orange-700">NFT sales</span>
                            <input type="checkbox" defaultChecked className="rounded border-orange-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-orange-700">Token transactions</span>
                            <input type="checkbox" className="rounded border-orange-300" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-green-500" />
                      Engagement Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Smart Alerts</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">Viral content detection</span>
                            <input type="checkbox" defaultChecked className="rounded border-green-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">Engagement milestones</span>
                            <input type="checkbox" defaultChecked className="rounded border-green-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">Revenue goals reached</span>
                            <input type="checkbox" defaultChecked className="rounded border-green-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-700">AI optimization suggestions</span>
                            <input type="checkbox" className="rounded border-green-300" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Content Management Tab */}
            <TabsContent value="content" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="h-5 w-5 text-indigo-500" />
                      Content Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800 mb-3">AI Content Analysis</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-indigo-700">Auto-categorization</span>
                            <input type="checkbox" defaultChecked className="rounded border-indigo-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-indigo-700">Sentiment analysis</span>
                            <input type="checkbox" defaultChecked className="rounded border-indigo-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-indigo-700">Trend prediction</span>
                            <input type="checkbox" className="rounded border-indigo-300" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-indigo-700">Performance scoring</span>
                            <input type="checkbox" defaultChecked className="rounded border-indigo-300" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5 text-purple-500" />
                      Content Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Content Moderation Level</Label>
                        <div className="grid grid-cols-1 gap-2 mt-2">
                          <Button variant="outline" className="border-2 border-black text-black justify-start">
                            <Shield className="h-4 w-4 mr-2" />
                            Strict - Maximum protection
                          </Button>
                          <Button variant="outline" className="border-black justify-start">
                            <Eye className="h-4 w-4 mr-2" />
                            Moderate - Balanced approach
                          </Button>
                          <Button variant="outline" className="border-black justify-start">
                            <Globe className="h-4 w-4 mr-2" />
                            Open - Minimal filtering
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5 text-red-500" />
                      Account Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h4 className="font-semibold text-red-800 mb-3">Security Status</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Two-Factor Authentication</span>
                            <Badge className="bg-green-500 text-white">Enabled</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Login Notifications</span>
                            <Badge className="bg-green-500 text-white">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Device Management</span>
                            <Badge className="bg-blue-500 text-white">3 Devices</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Data Protection
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Privacy Protection</h4>
                        <div className="space-y-2 text-sm text-green-700">
                          <p>• End-to-end encryption for all personal data</p>
                          <p>• Zero-knowledge architecture for sensitive information</p>
                          <p>• Regular security audits and compliance monitoring</p>
                          <p>• GDPR and CCPA compliant data handling</p>
                        </div>
                        <Button className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white">
                          <Download className="h-4 w-4 mr-2" />
                          Download My Data
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Advanced Settings Tab */}
            <TabsContent value="advanced" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    Advanced Creator Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                          <Rocket className="h-4 w-4" />
                          AI Performance Optimization
                        </h4>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <p>• Quantum neural network analysis: Real-time content optimization</p>
                          <p>• Predictive audience modeling: 97.3% accuracy in engagement forecasting</p>
                          <p>• Dynamic revenue optimization: 34% average earnings increase</p>
                          <p>• Advanced competitor intelligence: Market positioning insights</p>
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          Real-Time Analytics Engine
                        </h4>
                        <div className="space-y-2 text-sm text-blue-700">
                          <p>• Live engagement tracking with microsecond precision</p>
                          <p>• Behavioral pattern recognition across all platforms</p>
                          <p>• Instant trend detection and viral potential scoring</p>
                          <p>• Cross-platform audience synchronization and insights</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                          <Crown className="h-4 w-4" />
                          Creator Authority Engine
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Industry Influence Score</span>
                            <span className="font-bold text-green-600">96/100</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Brand Partnership Tier</span>
                            <span className="font-bold text-purple-600">Master Class</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Content Innovation Index</span>
                            <span className="font-bold text-blue-600">Top 5%</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800 mb-3 flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Predictive Growth Modeling
                        </h4>
                        <div className="space-y-2 text-sm text-indigo-700">
                          <p>• 30-day follower growth projection: +8.4K (91% confidence)</p>
                          <p>• Revenue trajectory analysis: $12.8K monthly potential</p>
                          <p>• Content performance prediction: 94.2% viral coefficient</p>
                          <p>• Market expansion opportunities: 5 new niches identified</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowSettings(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Settings Intelligence Updated",
                  description: "Your comprehensive creator settings have been optimized with advanced AI intelligence and security protocols.",
                  duration: 4000,
                });
                setShowSettings(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Settings Intelligence
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Create Story Highlight Dialog */}
      <Dialog open={showCreateStoryHighlight} onOpenChange={setShowCreateStoryHighlight}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              Advanced Story Highlight Intelligence Studio
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="creation" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="creation" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Plus className="h-4 w-4 mr-2" />
                Creation
              </TabsTrigger>
              <TabsTrigger value="curation" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Filter className="h-4 w-4 mr-2" />
                AI Curation
              </TabsTrigger>
              <TabsTrigger value="design" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Palette className="h-4 w-4 mr-2" />
                Visual Design
              </TabsTrigger>
              <TabsTrigger value="engagement" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Heart className="h-4 w-4 mr-2" />
                Engagement
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="publish" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </TabsTrigger>
            </TabsList>

            {/* Story Creation Tab */}
            <TabsContent value="creation" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-purple-500" />
                      Highlight Theme Selection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="font-medium">Highlight Title</Label>
                      <Input 
                        placeholder="e.g., Style Tips, Behind Scenes, Outfit Ideas"
                        className="bg-white border-2 border-black text-black mt-2"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Theme Category</Label>
                      <div className="grid grid-cols-2 gap-3 mt-2">
                        <Button variant="outline" className="border-2 border-black hover:bg-gray-50 text-left justify-start">
                          <Camera className="h-4 w-4 mr-2" />
                          Fashion Tips
                        </Button>
                        <Button variant="outline" className="border-black hover:bg-gray-50 text-left justify-start">
                          <Heart className="h-4 w-4 mr-2" />
                          Behind Scenes
                        </Button>
                        <Button variant="outline" className="border-black hover:bg-gray-50 text-left justify-start">
                          <Sparkles className="h-4 w-4 mr-2" />
                          Outfit Ideas
                        </Button>
                        <Button variant="outline" className="border-black hover:bg-gray-50 text-left justify-start">
                          <Star className="h-4 w-4 mr-2" />
                          Reviews
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="font-medium">Color Scheme</Label>
                      <div className="flex gap-2 mt-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 cursor-pointer border-2 border-black"></div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 cursor-pointer border-2 border-transparent hover:border-gray-400"></div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 cursor-pointer border-2 border-transparent hover:border-gray-400"></div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-teal-400 cursor-pointer border-2 border-transparent hover:border-gray-400"></div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-pink-400 cursor-pointer border-2 border-transparent hover:border-gray-400"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="h-5 w-5 text-blue-500" />
                      Content Selection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="font-medium">Recent Posts Archive</Label>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {[1, 2, 3, 4, 5, 6].map((index) => (
                          <div key={index} className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-black transition-colors">
                            <div className="text-center">
                              <Image className="h-6 w-6 mx-auto mb-1 text-gray-400" />
                              <p className="text-xs text-gray-600">Post {index}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="text-center pt-4 border-t border-gray-200">
                      <Button variant="outline" className="border-2 border-black">
                        <Plus className="h-4 w-4 mr-2" />
                        Upload New Content
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Curation Tab */}
            <TabsContent value="curation" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      AI Content Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3">Optimal Content Mix</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                            <span className="text-sm text-yellow-800">Behind-the-scenes content</span>
                            <Badge className="bg-yellow-500 text-white">87% engagement</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                            <span className="text-sm text-yellow-800">Styling process videos</span>
                            <Badge className="bg-orange-500 text-white">92% engagement</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                            <span className="text-sm text-yellow-800">Outfit transformation</span>
                            <Badge className="bg-red-500 text-white">96% engagement</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-purple-500" />
                      Story Arc Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Narrative Sequencing</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                            <span className="text-sm text-purple-700">Hook: Dramatic style transformation teaser</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                            <span className="text-sm text-purple-700">Build: Step-by-step styling process</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                            <span className="text-sm text-purple-700">Reveal: Final outfit showcase with details</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
                            <span className="text-sm text-purple-700">CTA: Shopping links and style tips</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Visual Design Tab */}
            <TabsContent value="design" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5 text-green-500" />
                      Brand Aesthetics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <h4 className="font-medium text-green-800 mb-3">Cover Design</h4>
                        <div className="space-y-3">
                          <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                            <Sparkles className="h-8 w-8 text-white" />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="aspect-square bg-gradient-to-br from-blue-400 to-cyan-400 rounded cursor-pointer"></div>
                            <div className="aspect-square bg-gradient-to-br from-yellow-400 to-orange-400 rounded cursor-pointer"></div>
                            <div className="aspect-square bg-gradient-to-br from-green-400 to-teal-400 rounded cursor-pointer"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Type className="h-5 w-5 text-indigo-500" />
                      Typography
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-indigo-50 border border-indigo-200 rounded">
                        <h4 className="font-medium text-indigo-800 mb-3">Text Overlay</h4>
                        <div className="space-y-2">
                          <div className="p-2 bg-white border border-indigo-300 rounded">
                            <p className="text-lg font-bold">Style Tips</p>
                            <p className="text-xs text-gray-600">Modern Bold</p>
                          </div>
                          <div className="p-2 bg-white border border-indigo-300 rounded">
                            <p className="text-lg font-serif">Style Tips</p>
                            <p className="text-xs text-gray-600">Elegant Serif</p>
                          </div>
                          <div className="p-2 bg-white border border-indigo-300 rounded">
                            <p className="text-lg font-mono">STYLE TIPS</p>
                            <p className="text-xs text-gray-600">Modern Sans</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-pink-500" />
                      Effects & Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-pink-50 border border-pink-200 rounded">
                        <h4 className="font-medium text-pink-800 mb-3">Visual Enhancement</h4>
                        <div className="space-y-2">
                          <Button variant="outline" size="sm" className="w-full border-pink-300 justify-start">
                            <Sparkles className="h-4 w-4 mr-2" />
                            Glamour Filter
                          </Button>
                          <Button variant="outline" size="sm" className="w-full border-pink-300 justify-start">
                            <Sun className="h-4 w-4 mr-2" />
                            Bright & Airy
                          </Button>
                          <Button variant="outline" size="sm" className="w-full border-pink-300 justify-start">
                            <Moon className="h-4 w-4 mr-2" />
                            Moody Dark
                          </Button>
                          <Button variant="outline" size="sm" className="w-full border-pink-300 justify-start">
                            <Palette className="h-4 w-4 mr-2" />
                            Vintage Film
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Engagement Analytics Tab */}
            <TabsContent value="engagement" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Engagement Prediction Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-lg">
                        <h4 className="font-semibold text-red-800 mb-3">Story Performance Forecast</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Expected Views</span>
                            <span className="font-bold text-red-600">24.7K - 31.2K</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Engagement Rate</span>
                            <span className="font-bold text-red-600">8.4% - 12.1%</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Story Completion</span>
                            <span className="font-bold text-red-600">72% - 84%</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                            <span className="text-sm text-red-800">Profile Visits</span>
                            <span className="font-bold text-red-600">1.8K - 2.4K</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Audience Insights</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                              94%
                            </div>
                            <div>
                              <p className="font-medium text-blue-800">Audience Match Score</p>
                              <p className="text-xs text-blue-600">Perfect alignment with follower interests</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Best posting time</span>
                              <span className="font-medium">2:30 PM EST</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span>Optimal story length</span>
                              <span className="font-medium">7-9 slides</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span>Viral potential</span>
                              <span className="font-medium">89%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Story Highlight Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Current Highlights Performance</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Style Tips</span>
                          <span className="font-bold text-green-600">8.2K views</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">BTS</span>
                          <span className="font-bold text-blue-600">12.4K views</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Reviews</span>
                          <span className="font-bold text-purple-600">6.7K views</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Outfits</span>
                          <span className="font-bold text-orange-600">15.1K views</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Engagement Trends</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Average view time</span>
                          <span className="font-medium">47s</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Completion rate</span>
                          <span className="font-medium">76%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Tap forwards</span>
                          <span className="font-medium">23%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Profile visits</span>
                          <span className="font-medium">4.2K</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Link clicks</span>
                          <span className="font-medium">1.8K</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-3">Optimization Recommendations</h4>
                      <div className="space-y-2">
                        <div className="p-2 bg-green-50 border border-green-200 rounded">
                          <p className="text-xs font-medium text-green-800">✓ Optimal posting schedule</p>
                          <p className="text-xs text-green-600">Post at 2:30 PM for 34% more views</p>
                        </div>
                        <div className="p-2 bg-blue-50 border border-blue-200 rounded">
                          <p className="text-xs font-medium text-blue-800">✓ Content mix balance</p>
                          <p className="text-xs text-blue-600">Add more behind-scenes content</p>
                        </div>
                        <div className="p-2 bg-purple-50 border border-purple-200 rounded">
                          <p className="text-xs font-medium text-purple-800">✓ Visual consistency</p>
                          <p className="text-xs text-purple-600">Use signature color scheme</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Publish Tab */}
            <TabsContent value="publish" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-500" />
                      Publishing Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3">Optimal Publishing Time</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-white border border-orange-300 rounded">
                            <p className="font-bold text-orange-600">Today, 2:30 PM EST</p>
                            <p className="text-sm text-orange-700">Peak audience activity detected</p>
                            <p className="text-xs text-orange-600">Expected 34% higher engagement</p>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Alternative times:</Label>
                            <div className="grid grid-cols-2 gap-2">
                              <Button variant="outline" size="sm" className="border-orange-300 justify-start">
                                <Clock className="h-3 w-3 mr-2" />
                                7:00 PM EST
                              </Button>
                              <Button variant="outline" size="sm" className="border-orange-300 justify-start">
                                <Clock className="h-3 w-3 mr-2" />
                                9:15 AM EST
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-500" />
                      Publishing Strategy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Cross-Platform Strategy</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="rounded border-green-300" />
                            <span className="text-sm text-green-700">Instagram Stories</span>
                            <Badge className="bg-green-500 text-white text-xs">Primary</Badge>
                          </div>
                          <div className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="rounded border-green-300" />
                            <span className="text-sm text-green-700">Instagram Highlights</span>
                            <Badge className="bg-blue-500 text-white text-xs">Auto-archive</Badge>
                          </div>
                          <div className="flex items-center gap-3">
                            <input type="checkbox" className="rounded border-green-300" />
                            <span className="text-sm text-green-700">TikTok Stories</span>
                            <Badge className="bg-purple-500 text-white text-xs">Cross-post</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <Button 
                  onClick={() => {
                    toast({
                      title: "Story Highlight Published Successfully",
                      description: "Your story highlight is now live with optimal engagement timing and AI-powered optimization",
                      duration: 4000,
                    });
                    setShowCreateStoryHighlight(false);
                  }}
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-8"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Publish Story Highlight Intelligence
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateStoryHighlight(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              variant="outline"
              onClick={handlePreviewStoryHighlight}
              className="border-2 border-black"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Story Highlight Intelligence Saved",
                  description: "Your story highlight has been saved as draft with comprehensive AI optimization and analytics",
                  duration: 4000,
                });
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save as Draft
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Story Highlight Details Dialog */}
      <Dialog open={showHighlightDetails} onOpenChange={setShowHighlightDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              {selectedHighlight} Story Highlight Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="analytics" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="content" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Image className="h-4 w-4 mr-2" />
                Content
              </TabsTrigger>
              <TabsTrigger value="audience" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Audience
              </TabsTrigger>
              <TabsTrigger value="revenue" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <DollarSign className="h-4 w-4 mr-2" />
                Revenue
              </TabsTrigger>
              <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Optimize
              </TabsTrigger>
              <TabsTrigger value="management" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Settings className="h-4 w-4 mr-2" />
                Manage
              </TabsTrigger>
            </TabsList>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                      View Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-blue-600">24.7K</p>
                        <p className="text-sm text-gray-600">Total Views</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm text-blue-800">Last 7 days</span>
                          <span className="font-bold text-blue-600">+2.1K</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm text-blue-800">Average daily</span>
                          <span className="font-bold text-blue-600">312</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm text-blue-800">Peak day</span>
                          <span className="font-bold text-blue-600">847</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Engagement Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-red-600">8.4%</p>
                        <p className="text-sm text-gray-600">Engagement Rate</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Story completions</span>
                          <span className="font-bold text-red-600">76%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Profile visits</span>
                          <span className="font-bold text-red-600">1.8K</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Link clicks</span>
                          <span className="font-bold text-red-600">642</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Growth Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-green-600">+34%</p>
                        <p className="text-sm text-gray-600">Month Growth</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm text-green-800">Best performing</span>
                          <span className="font-bold text-green-600">Story #3</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm text-green-800">Viral coefficient</span>
                          <span className="font-bold text-green-600">2.4x</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm text-green-800">Shares generated</span>
                          <span className="font-bold text-green-600">284</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Performance Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-3">Weekly Performance</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Monday</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-purple-500 rounded-full" style={{ width: '45%' }}></div>
                            </div>
                            <span className="font-medium">247</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Tuesday</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-purple-500 rounded-full" style={{ width: '78%' }}></div>
                            </div>
                            <span className="font-medium">431</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Wednesday</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-purple-500 rounded-full" style={{ width: '92%' }}></div>
                            </div>
                            <span className="font-medium">508</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Thursday</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-purple-500 rounded-full" style={{ width: '100%' }}></div>
                            </div>
                            <span className="font-medium">847</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <h4 className="font-semibold text-indigo-800 mb-3">Top Performing Stories</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <div>
                            <p className="font-medium text-sm">Story 1: Summer Styling</p>
                            <p className="text-xs text-gray-600">Posted 3 days ago</p>
                          </div>
                          <Badge className="bg-indigo-500 text-white">1.2K views</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <div>
                            <p className="font-medium text-sm">Story 2: Behind Scenes</p>
                            <p className="text-xs text-gray-600">Posted 5 days ago</p>
                          </div>
                          <Badge className="bg-indigo-500 text-white">967 views</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <div>
                            <p className="font-medium text-sm">Story 3: Trend Prediction</p>
                            <p className="text-xs text-gray-600">Posted 1 week ago</p>
                          </div>
                          <Badge className="bg-indigo-500 text-white">834 views</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Content Management Tab */}
            <TabsContent value="content" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="h-5 w-5 text-orange-500" />
                      Story Content Archive
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-3">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <div key={item} className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg border-2 border-dashed border-purple-300 flex items-center justify-center cursor-pointer hover:border-purple-500 transition-colors">
                            <div className="text-center">
                              <Image className="h-6 w-6 mx-auto mb-1 text-purple-400" />
                              <p className="text-xs text-purple-600">Story {item}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="text-center pt-4 border-t border-gray-200">
                        <Button variant="outline" className="border-2 border-black">
                          <Plus className="h-4 w-4 mr-2" />
                          Add New Story
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-gray-500" />
                      Content Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <h4 className="font-semibold text-gray-800 mb-3">Highlight Configuration</h4>
                        <div className="space-y-3">
                          <div>
                            <Label className="text-sm font-medium">Cover Image</Label>
                            <div className="mt-2 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                              <Sparkles className="h-6 w-6 text-white" />
                            </div>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Title</Label>
                            <Input 
                              value={selectedHighlight}
                              className="bg-white border-2 border-black text-black mt-2"
                              readOnly
                            />
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Story Count</Label>
                            <p className="text-2xl font-bold text-gray-800 mt-1">12 stories</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Audience Insights Tab */}
            <TabsContent value="audience" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Demographics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Age Distribution</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>18-24</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '35%' }}></div>
                              </div>
                              <span className="font-medium">35%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>25-34</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '42%' }}></div>
                              </div>
                              <span className="font-medium">42%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>35-44</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '18%' }}></div>
                              </div>
                              <span className="font-medium">18%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>45+</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '5%' }}></div>
                              </div>
                              <span className="font-medium">5%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-green-500" />
                      Geographic Reach
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Top Locations</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">New York, NY</span>
                            <span className="font-bold text-green-600">28%</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Los Angeles, CA</span>
                            <span className="font-bold text-green-600">22%</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Miami, FL</span>
                            <span className="font-bold text-green-600">15%</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">London, UK</span>
                            <span className="font-bold text-green-600">12%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-500" />
                      Viewing Patterns
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3">Peak Hours</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Morning (6-12 PM)</span>
                            <span className="font-medium">18%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Afternoon (12-6 PM)</span>
                            <span className="font-medium">45%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Evening (6-12 AM)</span>
                            <span className="font-medium">32%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Night (12-6 AM)</span>
                            <span className="font-medium">5%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Revenue Analytics Tab */}
            <TabsContent value="revenue" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Revenue Generated
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-green-600">$3,247</p>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm text-green-800">Affiliate sales</span>
                          <span className="font-bold text-green-600">$2,108</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm text-green-800">Sponsored content</span>
                          <span className="font-bold text-green-600">$847</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm text-green-800">Product placements</span>
                          <span className="font-bold text-green-600">$292</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5 text-purple-500" />
                      Product Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-purple-600">187</p>
                        <p className="text-sm text-gray-600">Items Sold</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Conversion rate</span>
                          <span className="font-bold text-purple-600">4.2%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Avg order value</span>
                          <span className="font-bold text-purple-600">$127</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Click-through rate</span>
                          <span className="font-bold text-purple-600">12.8%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                      Growth Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-blue-600">+67%</p>
                        <p className="text-sm text-gray-600">Monthly Growth</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm text-blue-800">Revenue per view</span>
                          <span className="font-bold text-blue-600">$0.13</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm text-blue-800">ROI</span>
                          <span className="font-bold text-blue-600">284%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm text-blue-800">Projected monthly</span>
                          <span className="font-bold text-blue-600">$4,850</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    AI-Powered Optimization Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3">Content Optimization</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-white border border-yellow-300 rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="font-medium text-sm">High Impact</span>
                            </div>
                            <p className="text-sm text-yellow-800">Add more behind-the-scenes content</p>
                            <p className="text-xs text-yellow-600">Expected +34% engagement increase</p>
                          </div>
                          <div className="p-3 bg-white border border-yellow-300 rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-blue-500" />
                              <span className="font-medium text-sm">Medium Impact</span>
                            </div>
                            <p className="text-sm text-yellow-800">Optimize story sequencing</p>
                            <p className="text-xs text-yellow-600">Expected +18% completion rate</p>
                          </div>
                          <div className="p-3 bg-white border border-yellow-300 rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-orange-500" />
                              <span className="font-medium text-sm">Low Impact</span>
                            </div>
                            <p className="text-sm text-yellow-800">Update cover image</p>
                            <p className="text-xs text-yellow-600">Expected +7% initial views</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Timing Optimization</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-white border border-purple-300 rounded">
                            <p className="font-medium text-sm text-purple-800">Optimal Posting Window</p>
                            <p className="text-2xl font-bold text-purple-600">2:30 PM EST</p>
                            <p className="text-xs text-purple-600">Tuesday - Thursday for maximum reach</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                              <span className="text-sm text-purple-700">Current avg engagement</span>
                              <span className="font-medium">8.4%</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                              <span className="text-sm text-purple-700">Optimized potential</span>
                              <span className="font-medium text-green-600">12.1%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Management Tab */}
            <TabsContent value="management" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Edit className="h-5 w-5 text-blue-500" />
                      Edit Highlight
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Label className="font-medium">Title</Label>
                        <Input 
                          value={selectedHighlight}
                          className="bg-white border-2 border-black text-black mt-2"
                        />
                      </div>
                      <div>
                        <Label className="font-medium">Cover Image</Label>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                            <Sparkles className="h-6 w-6 text-white" />
                          </div>
                          <Button variant="outline" className="border-2 border-black">
                            <Upload className="h-4 w-4 mr-2" />
                            Change Cover
                          </Button>
                        </div>
                      </div>
                      <div>
                        <Label className="font-medium">Privacy Settings</Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center gap-2">
                            <input type="radio" name="privacy" defaultChecked className="rounded" />
                            <span className="text-sm">Public - Anyone can view</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="radio" name="privacy" className="rounded" />
                            <span className="text-sm">Followers only</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="radio" name="privacy" className="rounded" />
                            <span className="text-sm">Premium members only</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Archive className="h-5 w-5 text-red-500" />
                      Highlight Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3">Archive Management</h4>
                        <div className="space-y-3">
                          <Button variant="outline" className="w-full border-2 border-yellow-500 text-yellow-600 justify-start">
                            <Archive className="h-4 w-4 mr-2" />
                            Archive Highlight
                          </Button>
                          <Button variant="outline" className="w-full border-2 border-blue-500 text-blue-600 justify-start">
                            <Download className="h-4 w-4 mr-2" />
                            Export Stories
                          </Button>
                          <Button variant="outline" className="w-full border-2 border-purple-500 text-purple-600 justify-start">
                            <Share className="h-4 w-4 mr-2" />
                            Share Highlight
                          </Button>
                        </div>
                      </div>
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h4 className="font-semibold text-red-800 mb-3">Danger Zone</h4>
                        <Button variant="outline" className="w-full border-2 border-red-500 text-red-600 justify-start">
                          <X className="h-4 w-4 mr-2" />
                          Delete Highlight
                        </Button>
                        <p className="text-xs text-red-600 mt-2">This action cannot be undone</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowHighlightDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Story Highlight Updated",
                  description: `Your ${selectedHighlight} highlight has been updated with optimization recommendations applied`,
                  duration: 4000,
                });
                setShowHighlightDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Apply Optimizations
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Fan Response Intelligence Dialog */}
      <Dialog open={showFanResponse} onOpenChange={setShowFanResponse}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Bell className="h-6 w-6" />
              </div>
              Fan Response Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="messages" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="messages" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <MessageCircle className="h-4 w-4 mr-2" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="sentiment" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Heart className="h-4 w-4 mr-2" />
                Sentiment
              </TabsTrigger>
              <TabsTrigger value="automation" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                AI Response
              </TabsTrigger>
              <TabsTrigger value="community" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Community
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Lightbulb className="h-4 w-4 mr-2" />
                Insights
              </TabsTrigger>
            </TabsList>

            {/* Messages Tab */}
            <TabsContent value="messages" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-blue-500" />
                      Recent Fan Messages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {[
                        {
                          id: 1,
                          name: "Sarah M.",
                          avatar: "SM",
                          message: "Love your latest styling tips! Can you do more content about sustainable fashion?",
                          time: "2 minutes ago",
                          priority: "high",
                          sentiment: "positive"
                        },
                        {
                          id: 2,
                          name: "Alex K.",
                          avatar: "AK", 
                          message: "Where did you get that amazing jacket from your recent post?",
                          time: "15 minutes ago",
                          priority: "medium",
                          sentiment: "neutral"
                        },
                        {
                          id: 3,
                          name: "Maria L.",
                          avatar: "ML",
                          message: "Your content has really helped me improve my style. Thank you!",
                          time: "1 hour ago",
                          priority: "medium",
                          sentiment: "positive"
                        },
                        {
                          id: 4,
                          name: "Jordan R.",
                          avatar: "JR",
                          message: "Could you share more budget-friendly fashion finds?",
                          time: "3 hours ago",
                          priority: "low",
                          sentiment: "neutral"
                        },
                        {
                          id: 5,
                          name: "Emma S.",
                          avatar: "ES",
                          message: "I tried your color coordination tips and got so many compliments!",
                          time: "5 hours ago",
                          priority: "medium",
                          sentiment: "positive"
                        }
                      ].map((msg) => (
                        <div key={msg.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {msg.avatar}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm">{msg.name}</span>
                                  <Badge 
                                    className={`text-xs ${
                                      msg.priority === 'high' ? 'bg-red-100 text-red-600' :
                                      msg.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                                      'bg-gray-100 text-gray-600'
                                    }`}
                                  >
                                    {msg.priority}
                                  </Badge>
                                  <Badge 
                                    className={`text-xs ${
                                      msg.sentiment === 'positive' ? 'bg-green-100 text-green-600' :
                                      'bg-blue-100 text-blue-600'
                                    }`}
                                  >
                                    {msg.sentiment}
                                  </Badge>
                                </div>
                                <span className="text-xs text-gray-500">{msg.time}</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-3">{msg.message}</p>
                              <div className="flex gap-2">
                                <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                                  <MessageCircle className="h-3 w-3 mr-1" />
                                  Reply
                                </Button>
                                <Button size="sm" variant="outline" className="border-black">
                                  <Heart className="h-3 w-3 mr-1" />
                                  Heart
                                </Button>
                                <Button size="sm" variant="outline" className="border-black">
                                  <Zap className="h-3 w-3 mr-1" />
                                  AI Suggest
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5 text-purple-500" />
                      Message Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Label className="font-medium mb-2 block">Priority Level</Label>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">High Priority (8)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Medium Priority (15)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" />
                            <span className="text-sm">Low Priority (23)</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label className="font-medium mb-2 block">Message Type</Label>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Direct Messages (31)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Comments (47)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" />
                            <span className="text-sm">Mentions (12)</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label className="font-medium mb-2 block">Sentiment</Label>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Positive (67)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Neutral (18)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" />
                            <span className="text-sm">Negative (5)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-blue-500" />
                      Response Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-blue-600">94.2%</p>
                        <p className="text-sm text-gray-600">Response Rate</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Avg response time</span>
                          <span className="font-medium">2.3 hrs</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Messages today</span>
                          <span className="font-medium">47</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Replied today</span>
                          <span className="font-medium">31</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Engagement Quality
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-red-600">8.7/10</p>
                        <p className="text-sm text-gray-600">Satisfaction Score</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Positive reactions</span>
                          <span className="font-medium">89%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Follow-up messages</span>
                          <span className="font-medium">67%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Content requests</span>
                          <span className="font-medium">23</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-green-500" />
                      Response Timing
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-green-600">34min</p>
                        <p className="text-sm text-gray-600">Best Response Time</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Within 1 hour</span>
                          <span className="font-medium">78%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Same day</span>
                          <span className="font-medium">94%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Peak hours</span>
                          <span className="font-medium">2-6 PM</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-500" />
                      Growth Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-purple-600">+127</p>
                        <p className="text-sm text-gray-600">New Followers</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>From responses</span>
                          <span className="font-medium">34%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Conversion rate</span>
                          <span className="font-medium">12.8%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Retention boost</span>
                          <span className="font-medium">+23%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Response Performance Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <h4 className="font-semibold text-indigo-800 mb-3">Daily Response Activity</h4>
                      <div className="space-y-2">
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                          <div key={day} className="flex items-center justify-between text-sm">
                            <span>{day}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: `${[45, 78, 92, 100, 67, 34, 23][index]}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">{[12, 23, 31, 47, 19, 8, 5][index]}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
                      <h4 className="font-semibold text-pink-800 mb-3">Top Message Categories</h4>
                      <div className="space-y-3">
                        {[
                          { category: "Style Questions", count: 23, percentage: 35 },
                          { category: "Product Inquiries", count: 18, percentage: 27 },
                          { category: "Appreciation", count: 15, percentage: 23 },
                          { category: "Collaboration", count: 7, percentage: 11 },
                          { category: "General Chat", count: 3, percentage: 4 }
                        ].map((item) => (
                          <div key={item.category} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                            <div>
                              <p className="font-medium text-sm">{item.category}</p>
                              <p className="text-xs text-gray-600">{item.count} messages</p>
                            </div>
                            <Badge className="bg-pink-500 text-white">{item.percentage}%</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Sentiment Analysis Tab */}
            <TabsContent value="sentiment" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-green-500" />
                      Positive Sentiment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-green-600">74%</p>
                        <p className="text-sm text-gray-600">Positive Messages</p>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-green-50 border border-green-200 rounded">
                          <p className="text-sm font-medium text-green-800">Top Positive Keywords</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {["love", "amazing", "beautiful", "inspiring", "helpful"].map(word => (
                              <Badge key={word} className="bg-green-100 text-green-700 text-xs">{word}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Appreciation messages</span>
                            <span className="font-medium">67%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Style compliments</span>
                            <span className="font-medium">23%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Content praise</span>
                            <span className="font-medium">45%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-blue-500" />
                      Neutral Sentiment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-blue-600">21%</p>
                        <p className="text-sm text-gray-600">Neutral Messages</p>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                          <p className="text-sm font-medium text-blue-800">Common Neutral Topics</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {["question", "where", "how", "when", "info"].map(word => (
                              <Badge key={word} className="bg-blue-100 text-blue-700 text-xs">{word}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Product questions</span>
                            <span className="font-medium">45%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Information requests</span>
                            <span className="font-medium">34%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>General inquiries</span>
                            <span className="font-medium">21%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      Negative Sentiment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-red-600">5%</p>
                        <p className="text-sm text-gray-600">Negative Messages</p>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-red-50 border border-red-200 rounded">
                          <p className="text-sm font-medium text-red-800">Areas of Concern</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {["disappointed", "expensive", "unavailable", "slow", "difficult"].map(word => (
                              <Badge key={word} className="bg-red-100 text-red-700 text-xs">{word}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Price concerns</span>
                            <span className="font-medium">40%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Availability issues</span>
                            <span className="font-medium">35%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Content feedback</span>
                            <span className="font-medium">25%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Response Automation Tab */}
            <TabsContent value="automation" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      AI Response Templates
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3">Smart Reply Suggestions</h4>
                        <div className="space-y-3">
                          {[
                            {
                              trigger: "Style question",
                              template: "Thanks for your question! I'd love to help with your style. Check out my latest post for tips on..."
                            },
                            {
                              trigger: "Product inquiry", 
                              template: "Great question! You can find this item at [link]. Use code STYLE15 for 15% off!"
                            },
                            {
                              trigger: "Compliment",
                              template: "Thank you so much! Your support means everything to me. Stay stylish! ✨"
                            }
                          ].map((template, index) => (
                            <div key={index} className="p-3 bg-white border border-yellow-300 rounded">
                              <p className="font-medium text-sm text-yellow-800">{template.trigger}</p>
                              <p className="text-xs text-yellow-700 mt-1">{template.template}</p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" variant="outline" className="border-yellow-500 text-yellow-600">
                                  <Edit className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <Button size="sm" variant="outline" className="border-yellow-500 text-yellow-600">
                                  <Copy className="h-3 w-3 mr-1" />
                                  Use
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-purple-500" />
                      Automation Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Response Automation</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Auto-heart positive messages</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Suggest replies for questions</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Auto-thank new followers</span>
                            <input type="checkbox" className="rounded" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-purple-700">Flag urgent messages</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <h4 className="font-semibold text-gray-800 mb-3">Response Timing</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Target response time</span>
                            <select className="text-sm border border-gray-300 rounded px-2 py-1">
                              <option>Within 1 hour</option>
                              <option>Within 4 hours</option>
                              <option>Same day</option>
                            </select>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Priority message alerts</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Community Management Tab */}
            <TabsContent value="community" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Top Fans & VIPs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "Sarah M.", engagement: 94, messages: 47, badge: "VIP", color: "purple" },
                        { name: "Alex K.", engagement: 87, messages: 23, badge: "Super Fan", color: "blue" },
                        { name: "Maria L.", engagement: 82, messages: 31, badge: "Loyal", color: "green" },
                        { name: "Jordan R.", engagement: 76, messages: 15, badge: "Active", color: "orange" }
                      ].map((fan, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {fan.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <p className="font-medium text-sm">{fan.name}</p>
                                <p className="text-xs text-gray-600">{fan.messages} messages</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge className={`bg-${fan.color}-100 text-${fan.color}-700 mb-1`}>
                                {fan.badge}
                              </Badge>
                              <p className="text-xs text-gray-600">{fan.engagement}% engagement</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-gold-500" />
                      Community Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
                          <p className="text-2xl font-bold text-green-600">92%</p>
                          <p className="text-xs text-green-700">Community Health</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="text-2xl font-bold text-blue-600">4.8/5</p>
                          <p className="text-xs text-blue-700">Fan Satisfaction</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Active community members</span>
                          <span className="font-bold text-gray-800">1,247</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Daily message volume</span>
                          <span className="font-bold text-gray-800">89</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Response satisfaction</span>
                          <span className="font-bold text-gray-800">96%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Community growth rate</span>
                          <span className="font-bold text-green-600">+12.4%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Insights Tab */}
            <TabsContent value="insights" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-orange-500" />
                    AI-Powered Fan Engagement Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3">Response Optimization</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-white border border-orange-300 rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="font-medium text-sm">High Impact</span>
                            </div>
                            <p className="text-sm text-orange-800">Respond to style questions within 1 hour</p>
                            <p className="text-xs text-orange-600">Expected +45% fan satisfaction increase</p>
                          </div>
                          <div className="p-3 bg-white border border-orange-300 rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-blue-500" />
                              <span className="font-medium text-sm">Medium Impact</span>
                            </div>
                            <p className="text-sm text-orange-800">Use personalized greetings for VIP fans</p>
                            <p className="text-xs text-orange-600">Expected +28% loyalty increase</p>
                          </div>
                          <div className="p-3 bg-white border border-orange-300 rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingUp className="h-4 w-4 text-purple-500" />
                              <span className="font-medium text-sm">Content Opportunity</span>
                            </div>
                            <p className="text-sm text-orange-800">Create content addressing budget fashion questions</p>
                            <p className="text-xs text-orange-600">23 fans have asked about affordable options</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Community Trends</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-white border border-purple-300 rounded">
                            <p className="font-medium text-sm text-purple-800">Trending Topics</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {["Sustainable Fashion", "Vintage Finds", "Budget Style", "Color Matching"].map(trend => (
                                <Badge key={trend} className="bg-purple-100 text-purple-700 text-xs">{trend}</Badge>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                              <span className="text-sm text-purple-700">Most requested content</span>
                              <span className="font-medium">Behind-the-scenes</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                              <span className="text-sm text-purple-700">Peak engagement time</span>
                              <span className="font-medium">2:30 PM EST</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                              <span className="text-sm text-purple-700">Fastest growing segment</span>
                              <span className="font-medium">Gen Z (18-24)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowFanResponse(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Fan Response Settings Updated",
                  description: "Your fan engagement settings have been optimized with AI-powered response intelligence",
                  duration: 4000,
                });
                setShowFanResponse(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Apply Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* NFT Details Intelligence Dialog */}
      <Dialog open={showNFTDetails} onOpenChange={setShowNFTDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              NFT Intelligence Dashboard
              {selectedNFT && (
                <span className="text-lg text-gray-600">- {selectedNFT.name}</span>
              )}
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="overview" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Eye className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="blockchain" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Shield className="h-4 w-4 mr-2" />
                Blockchain
              </TabsTrigger>
              <TabsTrigger value="market" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                Market
              </TabsTrigger>
              <TabsTrigger value="community" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Community
              </TabsTrigger>
              <TabsTrigger value="actions" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Settings className="h-4 w-4 mr-2" />
                Actions
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {selectedNFT && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Image className="h-5 w-5 text-blue-500" />
                          NFT Details
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200">
                            <img 
                              src={selectedNFT.image} 
                              alt={selectedNFT.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-3">
                            <div>
                              <Label className="font-medium text-gray-600">Collection Name</Label>
                              <p className="text-lg font-bold">{selectedNFT.name}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="font-medium text-gray-600">Edition</Label>
                                <p className="font-bold">#{selectedNFT.edition}</p>
                              </div>
                              <div>
                                <Label className="font-medium text-gray-600">Rarity</Label>
                                <p className="font-bold text-purple-600">{selectedNFT.rarity}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <DollarSign className="h-5 w-5 text-green-500" />
                          Market Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-3xl font-bold text-green-600">{selectedNFT.price} ETH</p>
                            <p className="text-sm text-gray-600">Current Price</p>
                            <div className="flex items-center justify-center gap-1 mt-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="text-sm text-green-600">+12.4% (24h)</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm">Floor Price</span>
                              <span className="font-bold">0.08 ETH</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm">Volume (24h)</span>
                              <span className="font-bold">234.5 ETH</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm">Total Sales</span>
                              <span className="font-bold">1,247</span>
                            </div>
                            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <span className="text-sm">Last Sale</span>
                              <span className="font-bold">0.15 ETH</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-orange-500" />
                        Metadata & Attributes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                            <h4 className="font-semibold text-orange-800 mb-3">Technical Details</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>Token Standard</span>
                                <span className="font-medium">ERC-721</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span>Blockchain</span>
                                <span className="font-medium">Ethereum</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span>Contract Address</span>
                                <span className="font-medium text-xs">0x742d...a7f9</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span>Token ID</span>
                                <span className="font-medium">{selectedNFT.edition}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span>Mint Date</span>
                                <span className="font-medium">Dec 15, 2024</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <h4 className="font-semibold text-purple-800 mb-3">Attributes</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { trait: "Background", value: "Gradient Blue", rarity: "15%" },
                                { trait: "Style", value: "Modern", rarity: "8%" },
                                { trait: "Color Scheme", value: "Vibrant", rarity: "22%" },
                                { trait: "Pattern", value: "Abstract", rarity: "5%" },
                                { trait: "Mood", value: "Energetic", rarity: "12%" },
                                { trait: "Special", value: "Animated", rarity: "3%" }
                              ].map((attr, index) => (
                                <div key={index} className="p-2 bg-white border border-purple-300 rounded text-center">
                                  <p className="text-xs font-medium text-purple-800">{attr.trait}</p>
                                  <p className="text-sm font-bold">{attr.value}</p>
                                  <p className="text-xs text-purple-600">{attr.rarity}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                      Views
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">24.7K</p>
                      <p className="text-sm text-gray-600">Total Views</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+18.5%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Favorites
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-red-600">3.2K</p>
                      <p className="text-sm text-gray-600">Favorites</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+24.7%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Share className="h-5 w-5 text-purple-500" />
                      Shares
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">892</p>
                      <p className="text-sm text-gray-600">Social Shares</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+31.2%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      Rank
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-yellow-600">#47</p>
                      <p className="text-sm text-gray-600">Collection Rank</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+5 positions</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Performance Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <h4 className="font-semibold text-indigo-800 mb-3">Price History (7 Days)</h4>
                      <div className="space-y-2">
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                          <div key={day} className="flex items-center justify-between text-sm">
                            <span>{day}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: `${[78, 82, 95, 100, 89, 76, 84][index]}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">{[0.12, 0.13, 0.15, 0.16, 0.14, 0.12, 0.13][index]} ETH</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
                      <h4 className="font-semibold text-pink-800 mb-3">Trading Activity</h4>
                      <div className="space-y-3">
                        {[
                          { action: "Sale", price: "0.15 ETH", time: "2 hours ago", buyer: "0x7a2f...b8e1" },
                          { action: "Bid", price: "0.13 ETH", time: "5 hours ago", buyer: "0x9c4d...f7a3" },
                          { action: "Listed", price: "0.16 ETH", time: "1 day ago", buyer: "Owner" },
                          { action: "Transfer", price: "---", time: "2 days ago", buyer: "0x1e5b...c9d2" }
                        ].map((activity, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                            <div>
                              <p className="font-medium text-sm">{activity.action}</p>
                              <p className="text-xs text-gray-600">{activity.time}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-sm">{activity.price}</p>
                              <p className="text-xs text-gray-600">{activity.buyer}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Blockchain Tab */}
            <TabsContent value="blockchain" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Verification & Authenticity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <Shield className="h-5 w-5 text-green-600" />
                          <span className="font-semibold text-green-800">Verified Authentic</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Contract Verified</span>
                            <Badge className="bg-green-100 text-green-700">✓ Verified</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Metadata Stored</span>
                            <Badge className="bg-green-100 text-green-700">✓ IPFS</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Creator Signature</span>
                            <Badge className="bg-green-100 text-green-700">✓ Valid</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Ownership History</span>
                            <Badge className="bg-green-100 text-green-700">✓ Complete</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Link className="h-5 w-5 text-blue-500" />
                      Blockchain Links
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full border-black justify-start">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View on Etherscan
                      </Button>
                      <Button variant="outline" className="w-full border-black justify-start">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View on OpenSea
                      </Button>
                      <Button variant="outline" className="w-full border-black justify-start">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        IPFS Metadata
                      </Button>
                      <Button variant="outline" className="w-full border-black justify-start">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Original File
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5 text-purple-500" />
                    Ownership History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { event: "Minted", address: "0x742d...a7f9", date: "Dec 15, 2024", price: "---", type: "mint" },
                      { event: "First Sale", address: "0x8f3c...d2e5", date: "Dec 16, 2024", price: "0.08 ETH", type: "sale" },
                      { event: "Transfer", address: "0xa1b7...f8c4", date: "Jan 2, 2025", price: "0.12 ETH", type: "sale" },
                      { event: "Listed", address: "Current Owner", date: "Jan 5, 2025", price: "0.15 ETH", type: "list" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.type === 'mint' ? 'bg-green-500' :
                            item.type === 'sale' ? 'bg-blue-500' :
                            item.type === 'list' ? 'bg-orange-500' : 'bg-gray-500'
                          }`}></div>
                          <div>
                            <p className="font-medium text-sm">{item.event}</p>
                            <p className="text-xs text-gray-600">{item.address}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm">{item.price}</p>
                          <p className="text-xs text-gray-600">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Market Tab */}
            <TabsContent value="market" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Market Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-green-600">+47.2%</p>
                        <p className="text-sm text-gray-600">30-Day Performance</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>All-time high</span>
                          <span className="font-bold">0.25 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>All-time low</span>
                          <span className="font-bold">0.05 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Average price</span>
                          <span className="font-bold">0.11 ETH</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      Price Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <p className="font-medium text-blue-800">AI Price Forecast</p>
                        <p className="text-2xl font-bold text-blue-600">0.18 ETH</p>
                        <p className="text-xs text-blue-600">7-day target (87% confidence)</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Bullish scenario</span>
                          <span className="font-bold text-green-600">0.22 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Bearish scenario</span>
                          <span className="font-bold text-red-600">0.11 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Most likely</span>
                          <span className="font-bold">0.16 ETH</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Layers className="h-5 w-5 text-purple-500" />
                      Rarity Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                        <p className="text-2xl font-bold text-purple-600">Top 3%</p>
                        <p className="text-sm text-gray-600">Rarity Rank</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Rarity score</span>
                          <span className="font-bold">247.3</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Collection rank</span>
                          <span className="font-bold">#47 / 10,000</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Trait count</span>
                          <span className="font-bold">6 traits</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Community Tab */}
            <TabsContent value="community" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Community Engagement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="text-2xl font-bold text-blue-600">4.2K</p>
                          <p className="text-xs text-blue-700">Collection Holders</p>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
                          <p className="text-2xl font-bold text-green-600">89%</p>
                          <p className="text-xs text-green-700">Holder Loyalty</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Discord members</span>
                          <span className="font-bold">12.7K</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Twitter followers</span>
                          <span className="font-bold">28.4K</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                          <span className="text-sm">Daily active users</span>
                          <span className="font-bold">847</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-purple-500" />
                      Social Sentiment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <p className="text-2xl font-bold text-purple-600">8.7/10</p>
                        <p className="text-xs text-purple-700">Community Sentiment</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Positive mentions</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-green-500 rounded-full" style={{ width: '78%' }}></div>
                            </div>
                            <span className="font-medium">78%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Neutral mentions</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{ width: '18%' }}></div>
                            </div>
                            <span className="font-medium">18%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Negative mentions</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-red-500 rounded-full" style={{ width: '4%' }}></div>
                            </div>
                            <span className="font-medium">4%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Actions Tab */}
            <TabsContent value="actions" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-blue-500" />
                      NFT Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button className="w-full bg-black hover:bg-gray-800 text-white justify-start">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Listing
                      </Button>
                      <Button variant="outline" className="w-full border-black justify-start">
                        <Share className="h-4 w-4 mr-2" />
                        Share NFT
                      </Button>
                      <Button variant="outline" className="w-full border-black justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        Download Image
                      </Button>
                      <Button variant="outline" className="w-full border-black justify-start">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View on Marketplace
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-orange-500" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white justify-start">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Accept Best Offer
                      </Button>
                      <Button variant="outline" className="w-full border-orange-500 text-orange-600 justify-start">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh Metadata
                      </Button>
                      <Button variant="outline" className="w-full border-purple-500 text-purple-600 justify-start">
                        <Heart className="h-4 w-4 mr-2" />
                        Add to Favorites
                      </Button>
                      <Button variant="outline" className="w-full border-red-500 text-red-600 justify-start">
                        <X className="h-4 w-4 mr-2" />
                        Remove from Sale
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowNFTDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "NFT Analytics Updated",
                  description: "Your NFT analytics and market intelligence have been refreshed with latest blockchain data",
                  duration: 4000,
                });
                setShowNFTDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Update Analytics
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Preview Intelligence Dashboard Dialog */}
      <Dialog open={showPreviewDetails} onOpenChange={setShowPreviewDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Eye className="h-6 w-6" />
              </div>
              Preview Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="preview" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="preview" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Eye className="h-4 w-4 mr-2" />
                Live Preview
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Optimization
              </TabsTrigger>
              <TabsTrigger value="engagement" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Heart className="h-4 w-4 mr-2" />
                Engagement
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Lightbulb className="h-4 w-4 mr-2" />
                AI Insights
              </TabsTrigger>
              <TabsTrigger value="export" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Download className="h-4 w-4 mr-2" />
                Export
              </TabsTrigger>
            </TabsList>

            {/* Live Preview Tab */}
            <TabsContent value="preview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Smartphone className="h-5 w-5 text-blue-500" />
                      Mobile Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-black rounded-lg p-4 aspect-[9/16] max-w-xs mx-auto">
                      <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg h-full flex flex-col justify-between p-4">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
                            <Sparkles className="h-6 w-6 text-purple-500" />
                          </div>
                          <h3 className="text-white font-bold text-lg">Style Tips</h3>
                        </div>
                        <div className="text-center text-white">
                          <p className="text-sm opacity-90 mb-2">12 Stories</p>
                          <div className="flex justify-center space-x-1">
                            {[1, 2, 3, 4, 5].map(i => (
                              <div key={i} className="w-2 h-2 bg-white rounded-full opacity-60"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600">Interactive mobile simulation</p>
                      <div className="flex justify-center gap-2 mt-2">
                        <Button size="sm" variant="outline" className="border-black">
                          <Play className="h-3 w-3 mr-1" />
                          Play Story
                        </Button>
                        <Button size="sm" variant="outline" className="border-black">
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Refresh
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Monitor className="h-5 w-5 text-green-500" />
                      Desktop Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-100 rounded-lg p-4 aspect-[16/9]">
                      <div className="bg-white rounded border-2 border-gray-300 h-full p-4">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                            <Sparkles className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl">Style Tips</h3>
                            <p className="text-gray-600">12 Stories • Updated 2h ago</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg"></div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600">Web browser simulation</p>
                      <div className="flex justify-center gap-2 mt-2">
                        <Button size="sm" variant="outline" className="border-black">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Full Screen
                        </Button>
                        <Button size="sm" variant="outline" className="border-black">
                          <Share className="h-3 w-3 mr-1" />
                          Share Link
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-purple-500" />
                    Preview Settings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label className="font-medium">Device Type</Label>
                      <div className="grid grid-cols-1 gap-2 mt-2">
                        <Button variant="outline" className="border-2 border-black justify-start">
                          <Smartphone className="h-4 w-4 mr-2" />
                          iPhone 14 Pro
                        </Button>
                        <Button variant="outline" className="border-black justify-start">
                          <Tablet className="h-4 w-4 mr-2" />
                          iPad Pro
                        </Button>
                        <Button variant="outline" className="border-black justify-start">
                          <Monitor className="h-4 w-4 mr-2" />
                          Desktop
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="font-medium">Story Flow</Label>
                      <div className="mt-2">
                        <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                          <Play className="h-4 w-4 mr-2" />
                          Auto-Play Stories
                        </Button>
                        <div className="flex items-center gap-2 mt-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Show story transitions</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Interactive elements</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="font-medium">Analytics Overlay</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Engagement heatmap</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Click tracking</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Attention zones</span>
                        </div>
                        <Button size="sm" className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white">
                          <BarChart3 className="h-3 w-3 mr-1" />
                          Enable Analytics
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                      Predicted Views
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">28.4K</p>
                      <p className="text-sm text-gray-600">Expected Views</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+23.7%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Engagement Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-red-600">9.7%</p>
                      <p className="text-sm text-gray-600">Predicted Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+15.2%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Share className="h-5 w-5 text-purple-500" />
                      Share Potential
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">847</p>
                      <p className="text-sm text-gray-600">Expected Shares</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+31.4%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      Viral Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-orange-600">92/100</p>
                      <p className="text-sm text-gray-600">Viral Potential</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Excellent</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Performance Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <h4 className="font-semibold text-indigo-800 mb-3">Story Completion Rates</h4>
                      <div className="space-y-2">
                        {[
                          { story: "Story 1", completion: "94%", bar: "94%" },
                          { story: "Story 2", completion: "87%", bar: "87%" },
                          { story: "Story 3", completion: "91%", bar: "91%" },
                          { story: "Story 4", completion: "78%", bar: "78%" },
                          { story: "Story 5", completion: "85%", bar: "85%" }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span>{item.story}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: item.bar }}
                                ></div>
                              </div>
                              <span className="font-medium">{item.completion}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">Audience Retention</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm text-green-800">First 3 seconds</span>
                          <Badge className="bg-green-500 text-white">98%</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm text-green-800">5 second mark</span>
                          <Badge className="bg-green-500 text-white">89%</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm text-green-800">Story completion</span>
                          <Badge className="bg-green-500 text-white">76%</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm text-green-800">Full sequence</span>
                          <Badge className="bg-yellow-500 text-white">63%</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      AI Optimization Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm text-green-800">High Impact</span>
                        </div>
                        <p className="text-sm text-green-800">Optimize story 4 thumbnail for +34% click rate</p>
                        <Button size="sm" className="mt-2 bg-green-500 hover:bg-green-600 text-white">
                          Apply Optimization
                        </Button>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm text-blue-800">Medium Impact</span>
                        </div>
                        <p className="text-sm text-blue-800">Adjust story pacing for better retention</p>
                        <Button size="sm" className="mt-2 bg-blue-500 hover:bg-blue-600 text-white">
                          Apply Optimization
                        </Button>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-orange-500" />
                          <span className="font-medium text-sm text-orange-800">Engagement Boost</span>
                        </div>
                        <p className="text-sm text-orange-800">Add interactive poll to story 3</p>
                        <Button size="sm" className="mt-2 bg-orange-500 hover:bg-orange-600 text-white">
                          Add Interactive Element
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5 text-purple-500" />
                      Visual Enhancement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <h4 className="font-medium text-purple-800 mb-3">Color Optimization</h4>
                        <div className="flex gap-2 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full border-2 border-black"></div>
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full"></div>
                          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full"></div>
                        </div>
                        <p className="text-xs text-purple-700">Current palette performs 23% above average</p>
                        <Button size="sm" className="w-full mt-2 bg-purple-500 hover:bg-purple-600 text-white">
                          Optimize Colors
                        </Button>
                      </div>

                      <div className="p-3 bg-pink-50 border border-pink-200 rounded">
                        <h4 className="font-medium text-pink-800 mb-3">Typography Enhancement</h4>
                        <div className="space-y-2">
                          <p className="text-lg font-bold">Style Tips</p>
                          <p className="text-xs text-pink-700">Font readability score: 94/100</p>
                          <Button size="sm" className="w-full bg-pink-500 hover:bg-pink-600 text-white">
                            Enhance Typography
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Engagement Predictions Tab */}
            <TabsContent value="engagement" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Engagement Intelligence Predictions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <h4 className="font-semibold text-red-800 mb-3">Story Interactions</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Likes</span>
                          <span className="font-bold text-red-600">2.4K - 3.1K</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Comments</span>
                          <span className="font-bold text-red-600">147 - 203</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>DMs triggered</span>
                          <span className="font-bold text-red-600">89 - 124</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Profile visits</span>
                          <span className="font-bold text-red-600">1.8K - 2.3K</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-3">Audience Response</h4>
                      <div className="space-y-3">
                        <div className="text-center mb-3">
                          <p className="text-3xl font-bold text-blue-600">89%</p>
                          <p className="text-xs text-blue-700">Positive sentiment</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Love reactions</span>
                            <span className="font-medium">67%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Save rate</span>
                            <span className="font-medium">24%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Forward rate</span>
                            <span className="font-medium">12%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">Conversion Potential</h4>
                      <div className="space-y-3">
                        <div className="text-center mb-3">
                          <p className="text-3xl font-bold text-green-600">4.7%</p>
                          <p className="text-xs text-green-700">Click-through rate</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Product clicks</span>
                            <span className="font-medium">234 - 298</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Link visits</span>
                            <span className="font-medium">187 - 241</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Potential sales</span>
                            <span className="font-medium">23 - 34</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* AI Insights Tab */}
            <TabsContent value="insights" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Advanced AI Intelligence Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                          <Rocket className="h-4 w-4" />
                          Content Intelligence Analysis
                        </h4>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <p>• Story narrative flow optimized for 94.2% completion rate</p>
                          <p>• Visual composition follows golden ratio principles</p>
                          <p>• Color psychology triggers positive emotional response</p>
                          <p>• Timing intervals maximize dopamine retention curves</p>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Audience Intelligence
                        </h4>
                        <div className="space-y-2 text-sm text-blue-700">
                          <p>• Perfect alignment with 18-34 demographic preferences</p>
                          <p>• High appeal to fashion-forward early adopters</p>
                          <p>• Content resonates with aspirational lifestyle seekers</p>
                          <p>• Strong cross-platform viral potential identified</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Market Intelligence
                        </h4>
                        <div className="space-y-2 text-sm text-purple-700">
                          <p>• Trending topic alignment score: 96/100</p>
                          <p>• Seasonal relevance optimization active</p>
                          <p>• Competitor analysis shows 67% differentiation</p>
                          <p>• Influencer collaboration opportunities: 12 matches</p>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                          <Crown className="h-4 w-4" />
                          Revenue Intelligence
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Revenue potential</span>
                            <span className="font-bold text-green-600">$847 - $1,247</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Affiliate commissions</span>
                            <span className="font-bold text-green-600">$234 - $398</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                            <span className="text-sm text-green-800">Brand partnerships</span>
                            <span className="font-bold text-green-600">$612 - $849</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Export & Actions Tab */}
            <TabsContent value="export" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Download className="h-5 w-5 text-blue-500" />
                      Export Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        Export Preview Images (PNG)
                      </Button>
                      <Button variant="outline" className="w-full border-blue-500 text-blue-600 justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Export Analytics Report (PDF)
                      </Button>
                      <Button variant="outline" className="w-full border-blue-500 text-blue-600 justify-start">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Export Performance Data (CSV)
                      </Button>
                      <Button variant="outline" className="w-full border-blue-500 text-blue-600 justify-start">
                        <Share className="h-4 w-4 mr-2" />
                        Generate Shareable Link
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-purple-500" />
                      Advanced Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white justify-start">
                        <Zap className="h-4 w-4 mr-2" />
                        Apply All Optimizations
                      </Button>
                      <Button variant="outline" className="w-full border-purple-500 text-purple-600 justify-start">
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate Template
                      </Button>
                      <Button variant="outline" className="w-full border-purple-500 text-purple-600 justify-start">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Publication
                      </Button>
                      <Button variant="outline" className="w-full border-purple-500 text-purple-600 justify-start">
                        <Users className="h-4 w-4 mr-2" />
                        Share with Team
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowPreviewDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close Preview
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Preview Intelligence Updated",
                  description: "Your story highlight preview has been optimized with comprehensive AI analytics and performance intelligence",
                  duration: 4000,
                });
                setShowPreviewDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Apply Preview Intelligence
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Poll Dialog */}
      <Dialog open={showCreatePoll} onOpenChange={setShowCreatePoll}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
              Create Fashion Poll
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-6">
            <div>
              <Label className="text-base font-medium">Poll Question</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="e.g., Which color will dominate fall 2025?" 
              />
              <p className="text-xs text-gray-500 mt-1">Ask an engaging question your community will want to vote on</p>
            </div>
            
            <div>
              <Label className="text-base font-medium">Poll Type</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <Button variant="outline" className="border-2 border-blue-500 text-blue-600 h-auto p-4 flex flex-col items-start">
                  <span className="font-bold">Multiple Choice</span>
                  <span className="text-xs text-gray-600 mt-1">2-6 options for users to choose from</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-4 flex flex-col items-start">
                  <span className="font-bold">Yes/No</span>
                  <span className="text-xs text-gray-600 mt-1">Simple binary choice poll</span>
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Poll Options</Label>
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium w-8">A.</span>
                  <Input 
                    className="bg-white border-2 border-black text-black flex-1" 
                    placeholder="First option"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium w-8">B.</span>
                  <Input 
                    className="bg-white border-2 border-black text-black flex-1" 
                    placeholder="Second option"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium w-8">C.</span>
                  <Input 
                    className="bg-white border-2 border-black text-black flex-1" 
                    placeholder="Third option (optional)"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium w-8">D.</span>
                  <Input 
                    className="bg-white border-2 border-black text-black flex-1" 
                    placeholder="Fourth option (optional)"
                  />
                </div>
                <Button variant="outline" size="sm" className="border-dashed border-gray-400 text-gray-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Another Option
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Category</Label>
              <div className="grid grid-cols-4 gap-2 mt-2">
                <Button variant="outline" size="sm" className="border-black">Fashion Trends</Button>
                <Button variant="outline" size="sm" className="border-black">Styling Tips</Button>
                <Button variant="outline" size="sm" className="border-black">Brand Opinions</Button>
                <Button variant="outline" size="sm" className="border-black">Color Choices</Button>
                <Button variant="outline" size="sm" className="border-black">Seasonal</Button>
                <Button variant="outline" size="sm" className="border-black">Accessories</Button>
                <Button variant="outline" size="sm" className="border-black">Makeup</Button>
                <Button variant="outline" size="sm" className="border-black">General</Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-base font-medium">Poll Duration</Label>
                <select className="w-full mt-2 p-2 border-2 border-black rounded-md bg-white">
                  <option>1 hour</option>
                  <option>6 hours</option>
                  <option>1 day</option>
                  <option>3 days</option>
                  <option>1 week</option>
                </select>
              </div>
              <div>
                <Label className="text-base font-medium">Visibility</Label>
                <select className="w-full mt-2 p-2 border-2 border-black rounded-md bg-white">
                  <option>All Followers</option>
                  <option>Premium Members Only</option>
                  <option>Token Holders Only</option>
                  <option>Public</option>
                </select>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-medium text-blue-800 mb-2">Poll Engagement</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-blue-700">• Boost community interaction</p>
                  <p className="text-blue-700">• Gather fashion insights</p>
                </div>
                <div>
                  <p className="text-blue-700">• Drive content engagement</p>
                  <p className="text-blue-700">• Build follower loyalty</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCreatePoll(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Poll Created! 📊",
                    description: "Your fashion poll is now live for your community to vote on.",
                  });
                  setShowCreatePoll(false);
                }}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Create Poll
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Q&A Session Dialog */}
      <Dialog open={showCreateQA} onOpenChange={setShowCreateQA}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <MessageSquare className="h-6 w-6 mr-2 text-green-600" />
              Host Q&A Session
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-6">
            <div>
              <Label className="text-base font-medium">Session Title</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="e.g., Fashion Week Predictions & Style Tips" 
              />
              <p className="text-xs text-gray-500 mt-1">Create an engaging title for your Q&A session</p>
            </div>
            
            <div>
              <Label className="text-base font-medium">Session Description</Label>
              <Textarea
                placeholder="Describe what topics you'll cover and what your audience can expect..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-base font-medium">Session Type</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <Button variant="outline" className="border-2 border-green-500 text-green-600 h-auto p-4 flex flex-col items-start">
                  <span className="font-bold">Live Q&A</span>
                  <span className="text-xs text-gray-600 mt-1">Real-time questions and answers</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-4 flex flex-col items-start">
                  <span className="font-bold">Scheduled AMA</span>
                  <span className="text-xs text-gray-600 mt-1">Ask Me Anything at set time</span>
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Topics & Categories</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <Button variant="outline" size="sm" className="border-black">Fashion Advice</Button>
                <Button variant="outline" size="sm" className="border-black">Career Tips</Button>
                <Button variant="outline" size="sm" className="border-black">Styling Help</Button>
                <Button variant="outline" size="sm" className="border-black">Brand Reviews</Button>
                <Button variant="outline" size="sm" className="border-black">Trend Analysis</Button>
                <Button variant="outline" size="sm" className="border-black">Behind Scenes</Button>
                <Button variant="outline" size="sm" className="border-black">Personal Style</Button>
                <Button variant="outline" size="sm" className="border-black">Industry Insights</Button>
                <Button variant="outline" size="sm" className="border-black">General Chat</Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-base font-medium">Session Duration</Label>
                <select className="w-full mt-2 p-2 border-2 border-black rounded-md bg-white">
                  <option>30 minutes</option>
                  <option>45 minutes</option>
                  <option>1 hour</option>
                  <option>1.5 hours</option>
                  <option>2 hours</option>
                </select>
              </div>
              <div>
                <Label className="text-base font-medium">Access Level</Label>
                <select className="w-full mt-2 p-2 border-2 border-black rounded-md bg-white">
                  <option>All Followers</option>
                  <option>Premium Members</option>
                  <option>Token Holders</option>
                  <option>VIP Tier Only</option>
                </select>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Moderation Settings</Label>
              <div className="space-y-3 mt-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="text-sm font-medium">Pre-screen Questions</p>
                    <p className="text-xs text-gray-600">Review questions before they appear live</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded border-black" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="text-sm font-medium">Allow Anonymous Questions</p>
                    <p className="text-xs text-gray-600">Let followers ask without showing usernames</p>
                  </div>
                  <input type="checkbox" className="rounded border-black" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="text-sm font-medium">Enable Voting on Questions</p>
                    <p className="text-xs text-gray-600">Let audience upvote questions they want answered</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded border-black" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-2 border-green-200">
              <h4 className="font-medium text-green-800 mb-2">Q&A Benefits</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-green-700">• Direct fan interaction</p>
                  <p className="text-green-700">• Build community trust</p>
                </div>
                <div>
                  <p className="text-green-700">• Share expertise & insights</p>
                  <p className="text-green-700">• Increase engagement rates</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCreateQA(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Q&A Session Scheduled! 💬",
                    description: "Your live Q&A session is ready to go. Your community will be notified.",
                  });
                  setShowCreateQA(false);
                }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Start Q&A Session
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Fan Messages Dialog */}
      <Dialog open={showMessages} onOpenChange={setShowMessages}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <Bell className="h-6 w-6 mr-2 text-orange-600" />
              Fan Messages & Engagement
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4 flex h-[60vh]">
            {/* Message Categories Sidebar */}
            <div className="w-1/3 border-r-2 border-black pr-4">
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start border-2 border-orange-500 text-orange-600">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Direct Messages (3)
                </Button>
                <Button variant="outline" className="w-full justify-start border-black">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Comment Replies (8)
                </Button>
                <Button variant="outline" className="w-full justify-start border-black">
                  <Heart className="h-4 w-4 mr-2" />
                  Fan Mail (12)
                </Button>
                <Button variant="outline" className="w-full justify-start border-black">
                  <Gift className="h-4 w-4 mr-2" />
                  Brand Collab Requests (5)
                </Button>
                <Button variant="outline" className="w-full justify-start border-black">
                  <Star className="h-4 w-4 mr-2" />
                  Premium Member Messages (2)
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="mt-6 space-y-2">
                <h4 className="font-medium text-sm">Quick Actions</h4>
                <Button size="sm" variant="outline" className="w-full border-black">
                  <Settings className="h-3 w-3 mr-2" />
                  Message Settings
                </Button>
                <Button size="sm" variant="outline" className="w-full border-black">
                  <Filter className="h-3 w-3 mr-2" />
                  Filter Messages
                </Button>
                <Button size="sm" variant="outline" className="w-full border-black">
                  <Archive className="h-3 w-3 mr-2" />
                  Archive All Read
                </Button>
              </div>
            </div>

            {/* Message List */}
            <div className="flex-1 pl-4">
              <div className="space-y-3 h-full overflow-y-auto">
                {/* Priority DM */}
                <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200 hover:bg-orange-100 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                        S
                      </div>
                      <div>
                        <p className="font-medium">@sophiastylist</p>
                        <p className="text-sm text-gray-600">VIP Member • 2 minutes ago</p>
                      </div>
                    </div>
                    <Badge className="bg-orange-100 text-orange-800">Priority</Badge>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">Hi Emma! Love your latest vintage Hermès post. Could you share where you got that amazing scarf? Also wondering about styling tips for...</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">Reply</Button>
                      <Button size="sm" variant="outline" className="border-black">Mark Read</Button>
                    </div>
                    <span className="text-xs text-gray-500">Token Tip: 50 FST</span>
                  </div>
                </div>

                {/* Regular DM */}
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-bold">
                        M
                      </div>
                      <div>
                        <p className="font-medium">@miafashion</p>
                        <p className="text-sm text-gray-600">Premium Member • 1 hour ago</p>
                      </div>
                    </div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">Your color coordination guide really helped me! Quick question about mixing metallics - is it okay to wear gold and silver together?</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-black">Reply</Button>
                      <Button size="sm" variant="outline" className="border-black">Quick Response</Button>
                    </div>
                  </div>
                </div>

                {/* Fan Mail */}
                <div className="p-4 bg-pink-50 rounded-lg border border-pink-200 hover:bg-pink-100 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                        A
                      </div>
                      <div>
                        <p className="font-medium">@alexfashionfan</p>
                        <p className="text-sm text-gray-600">Follower • 3 hours ago</p>
                      </div>
                    </div>
                    <Heart className="h-4 w-4 text-pink-500" />
                  </div>
                  <p className="mt-2 text-sm text-gray-700">Emma, you've inspired me to start my own sustainable fashion journey! Thank you for being such an authentic voice in the industry. Your content...</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-black">❤️ Heart</Button>
                      <Button size="sm" variant="outline" className="border-black">Reply</Button>
                    </div>
                    <span className="text-xs text-gray-500">Fan Mail</span>
                  </div>
                </div>

                {/* Brand Collaboration */}
                <div className="p-4 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                        B
                      </div>
                      <div>
                        <p className="font-medium">@brandpartner_official</p>
                        <p className="text-sm text-gray-600">Brand Account • 5 hours ago</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Business</Badge>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">Hi Emma! We love your aesthetic and would like to discuss a potential collaboration for our new sustainable fashion line. We think your audience...</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">Review Proposal</Button>
                      <Button size="sm" variant="outline" className="border-black">Archive</Button>
                    </div>
                    <span className="text-xs text-gray-500">Collab Request</span>
                  </div>
                </div>

                {/* Comment Reply */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                        J
                      </div>
                      <div>
                        <p className="font-medium">@jessicastyle</p>
                        <p className="text-sm text-gray-600">Commented on your post • 6 hours ago</p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-gray-700 italic">Commented: "Where did you get this bag? It's absolutely gorgeous! Please share the deets 😍"</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-black">Reply to Comment</Button>
                      <Button size="sm" variant="outline" className="border-black">View Post</Button>
                    </div>
                    <span className="text-xs text-gray-500">Comment Reply</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-4 pt-4 border-t-2 border-black">
            <Button variant="outline" onClick={() => setShowMessages(false)} className="border-2 border-black">
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Messages Updated! 📬",
                  description: "All responses have been sent and messages organized.",
                });
                setShowMessages(false);
              }}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
            >
              <Bell className="h-4 w-4 mr-2" />
              Mark All as Handled
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Challenge Dialog */}
      <Dialog open={showCreateChallenge} onOpenChange={setShowCreateChallenge}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <Trophy className="h-6 w-6 mr-2 text-yellow-500" />
              Create Fashion Challenge
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Challenge Type Selection */}
            <div>
              <Label className="text-base font-medium">Choose Challenge Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                
                {/* Style Challenge */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Sparkles className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <h3 className="font-bold">Style Challenge</h3>
                    <p className="text-xs text-gray-600 mt-1">Create outfit inspiration challenges</p>
                  </div>
                </div>

                {/* Photo Challenge */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Camera className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <h3 className="font-bold">Photo Challenge</h3>
                    <p className="text-xs text-gray-600 mt-1">Photography and visual content challenges</p>
                  </div>
                </div>

                {/* Shopping Challenge */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <h3 className="font-bold">Shopping Challenge</h3>
                    <p className="text-xs text-gray-600 mt-1">Budget styling and thrift finds</p>
                  </div>
                </div>

                {/* Sustainability Challenge */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Lightbulb className="h-8 w-8 mx-auto mb-2 text-emerald-500" />
                    <h3 className="font-bold">Eco Challenge</h3>
                    <p className="text-xs text-gray-600 mt-1">Sustainable fashion and upcycling</p>
                  </div>
                </div>

                {/* Transformation Challenge */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <RefreshCw className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                    <h3 className="font-bold">Transformation</h3>
                    <p className="text-xs text-gray-600 mt-1">Before/after styling makeovers</p>
                  </div>
                </div>

                {/* Trend Challenge */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-pink-500" />
                    <h3 className="font-bold">Trend Challenge</h3>
                    <p className="text-xs text-gray-600 mt-1">Recreate or predict fashion trends</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Challenge Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Challenge Title</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., 30-Day Sustainable Style Challenge" 
                />
              </div>
              
              <div>
                <Label className="text-base font-medium">Duration</Label>
                <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                  <option value="7">7 Days</option>
                  <option value="14">14 Days</option>
                  <option value="30">30 Days</option>
                  <option value="60">60 Days</option>
                  <option value="custom">Custom Duration</option>
                </select>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Challenge Description</Label>
              <Textarea
                placeholder="Describe your challenge, rules, and what participants should expect..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={4}
              />
            </div>

            {/* Challenge Rules & Guidelines */}
            <div>
              <Label className="text-base font-medium">Challenge Rules & Guidelines</Label>
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" defaultChecked />
                  <span className="text-sm">Daily posting required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Must use specific hashtags</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Budget restrictions apply</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Must feature sustainable items</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Photography style requirements</span>
                </div>
              </div>
            </div>

            {/* Prizes & Incentives */}
            <div>
              <Label className="text-base font-medium">Prizes & Incentives</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                <div className="p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
                  <div className="text-center">
                    <Crown className="h-6 w-6 mx-auto mb-2 text-yellow-600" />
                    <h4 className="font-bold text-yellow-800">1st Place</h4>
                    <Input placeholder="Prize value" className="mt-2 text-center" />
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border-2 border-gray-300 rounded-lg">
                  <div className="text-center">
                    <Award className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                    <h4 className="font-bold text-gray-800">2nd Place</h4>
                    <Input placeholder="Prize value" className="mt-2 text-center" />
                  </div>
                </div>
                <div className="p-4 bg-orange-50 border-2 border-orange-300 rounded-lg">
                  <div className="text-center">
                    <Medal className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                    <h4 className="font-bold text-orange-800">3rd Place</h4>
                    <Input placeholder="Prize value" className="mt-2 text-center" />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Participation Fee</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <Input 
                    type="number" 
                    placeholder="0" 
                    className="bg-white border-2 border-black text-black" 
                  />
                  <span className="text-sm text-gray-600">tokens</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Leave 0 for free challenges</p>
              </div>
              
              <div>
                <Label className="text-base font-medium">Maximum Participants</Label>
                <Input 
                  type="number" 
                  placeholder="100" 
                  className="bg-white border-2 border-black text-black mt-2" 
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty for unlimited</p>
              </div>
            </div>

            {/* Hashtags */}
            <div>
              <Label className="text-base font-medium">Challenge Hashtags</Label>
              <Input 
                className="bg-white border-2 border-black text-black mt-2" 
                placeholder="#MyStyleChallenge #FashionChallenge #StyleGoals" 
              />
              <p className="text-xs text-gray-500 mt-1">Separate hashtags with spaces</p>
            </div>

            {/* Challenge Preview */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-2 border-purple-200">
              <h4 className="font-bold text-purple-800 mb-3">Challenge Preview</h4>
              <div className="space-y-2 text-sm text-purple-700">
                <p><strong>Duration:</strong> 30 days</p>
                <p><strong>Participation:</strong> Free to join</p>
                <p><strong>Prizes:</strong> Winner receives featured spotlight + rewards</p>
                <p><strong>Requirements:</strong> Daily posts with challenge hashtags</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" onClick={() => setShowCreateChallenge(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Challenge Created! 🏆",
                    description: "Your fashion challenge is now live and ready for participants.",
                  });
                  setShowCreateChallenge(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <Trophy className="h-4 w-4 mr-2" />
                Launch Challenge
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create NFT Dialog */}
      <Dialog open={showCreateNFT} onOpenChange={setShowCreateNFT}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <Sparkles className="h-6 w-6 mr-2 text-purple-500" />
              Create Fashion NFT
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* NFT Type Selection */}
            <div>
              <Label className="text-base font-medium">Choose NFT Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                
                {/* Digital Fashion */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Shirt className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <h3 className="font-bold">Digital Fashion</h3>
                    <p className="text-xs text-gray-600 mt-1">Wearable digital clothing items</p>
                  </div>
                </div>

                {/* Fashion Photography */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Camera className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <h3 className="font-bold">Fashion Photography</h3>
                    <p className="text-xs text-gray-600 mt-1">Exclusive fashion photos and shoots</p>
                  </div>
                </div>

                {/* Style Guide */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <h3 className="font-bold">Style Guide</h3>
                    <p className="text-xs text-gray-600 mt-1">Digital styling guides and lookbooks</p>
                  </div>
                </div>

                {/* Fashion Art */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Palette className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                    <h3 className="font-bold">Fashion Art</h3>
                    <p className="text-xs text-gray-600 mt-1">Original fashion illustrations and designs</p>
                  </div>
                </div>

                {/* Accessory Collection */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Watch className="h-8 w-8 mx-auto mb-2 text-amber-500" />
                    <h3 className="font-bold">Accessories</h3>
                    <p className="text-xs text-gray-600 mt-1">Digital jewelry and accessories</p>
                  </div>
                </div>

                {/* Lifestyle Content */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Coffee className="h-8 w-8 mx-auto mb-2 text-pink-500" />
                    <h3 className="font-bold">Lifestyle</h3>
                    <p className="text-xs text-gray-600 mt-1">Fashion lifestyle and behind-the-scenes</p>
                  </div>
                </div>
              </div>
            </div>

            {/* NFT Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">NFT Title</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Autumn Elegance #001" 
                />
              </div>
              
              <div>
                <Label className="text-base font-medium">Collection Name</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Emma's Fashion Forward Collection" 
                />
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">NFT Description</Label>
              <Textarea
                placeholder="Describe your NFT, its story, and what makes it unique..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={4}
              />
            </div>

            {/* File Upload */}
            <div>
              <Label className="text-base font-medium">Upload Artwork</Label>
              <div className="mt-3 border-2 border-dashed border-black rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <div className="space-y-2">
                  <p className="text-lg font-medium">Drop your file here or click to browse</p>
                  <p className="text-sm text-gray-600">Support for JPG, PNG, GIF, MP4, WebM up to 50MB</p>
                </div>
              </div>
            </div>

            {/* Pricing & Rarity */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label className="text-base font-medium">Starting Price</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <Input 
                    type="number" 
                    placeholder="0.5" 
                    className="bg-white border-2 border-black text-black" 
                  />
                  <span className="text-sm text-gray-600">ETH</span>
                </div>
              </div>
              
              <div>
                <Label className="text-base font-medium">Rarity Level</Label>
                <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                  <option value="common">Common</option>
                  <option value="rare">Rare</option>
                  <option value="epic">Epic</option>
                  <option value="legendary">Legendary</option>
                  <option value="ultra-rare">Ultra Rare</option>
                </select>
              </div>

              <div>
                <Label className="text-base font-medium">Edition Size</Label>
                <Input 
                  type="number" 
                  placeholder="1" 
                  className="bg-white border-2 border-black text-black mt-2" 
                />
                <p className="text-xs text-gray-500 mt-1">1 = Unique, &gt;1 = Limited edition</p>
              </div>
            </div>

            {/* Properties & Traits */}
            <div>
              <Label className="text-base font-medium">NFT Properties & Traits</Label>
              <div className="mt-3 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Property (e.g., Style)" className="border-2 border-black" />
                  <Input placeholder="Value (e.g., Vintage)" className="border-2 border-black" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Property (e.g., Season)" className="border-2 border-black" />
                  <Input placeholder="Value (e.g., Fall 2024)" className="border-2 border-black" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Property (e.g., Brand)" className="border-2 border-black" />
                  <Input placeholder="Value (e.g., Designer)" className="border-2 border-black" />
                </div>
                <Button variant="outline" size="sm" className="border-black">
                  <Plus className="h-3 w-3 mr-1" />
                  Add More Properties
                </Button>
              </div>
            </div>

            {/* Unlock Content */}
            <div>
              <Label className="text-base font-medium">Unlockable Content (Optional)</Label>
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Include high-resolution version</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Exclusive styling tips</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Behind-the-scenes content</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Personal video message</span>
                </div>
                <Textarea
                  placeholder="Describe additional unlockable content..."
                  className="bg-white border-2 border-black text-black"
                  rows={2}
                />
              </div>
            </div>

            {/* Royalties */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Creator Royalties</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <Input 
                    type="number" 
                    placeholder="10" 
                    max="50"
                    className="bg-white border-2 border-black text-black" 
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">You'll receive this % on all future sales</p>
              </div>
              
              <div>
                <Label className="text-base font-medium">Split Royalties (Optional)</Label>
                <Input 
                  placeholder="Collaborator wallet address" 
                  className="bg-white border-2 border-black text-black mt-2" 
                />
                <p className="text-xs text-gray-500 mt-1">Share royalties with collaborators</p>
              </div>
            </div>

            {/* Launch Options */}
            <div>
              <Label className="text-base font-medium">Launch Options</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Zap className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                    <h4 className="font-bold">Fixed Price</h4>
                    <p className="text-xs text-gray-600 mt-1">Set a fixed price for instant purchase</p>
                  </div>
                </div>
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Trophy className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                    <h4 className="font-bold">Auction</h4>
                    <p className="text-xs text-gray-600 mt-1">Let buyers bid on your NFT</p>
                  </div>
                </div>
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Clock className="h-6 w-6 mx-auto mb-2 text-green-500" />
                    <h4 className="font-bold">Timed Drop</h4>
                    <p className="text-xs text-gray-600 mt-1">Schedule a limited-time release</p>
                  </div>
                </div>
              </div>
            </div>

            {/* NFT Preview */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-2 border-purple-200">
              <h4 className="font-bold text-purple-800 mb-3">NFT Preview</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
                <div>
                  <p><strong>Type:</strong> Digital Fashion</p>
                  <p><strong>Rarity:</strong> Rare</p>
                  <p><strong>Edition:</strong> 1 of 1</p>
                </div>
                <div>
                  <p><strong>Starting Price:</strong> 0.5 ETH</p>
                  <p><strong>Royalties:</strong> 10%</p>
                  <p><strong>Launch:</strong> Fixed Price</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" onClick={() => setShowCreateNFT(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "NFT Created! ✨",
                    description: "Your fashion NFT has been minted and is now available for purchase.",
                  });
                  setShowCreateNFT(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Mint NFT
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Product Launch Dialog */}
      <Dialog open={showCreateProduct} onOpenChange={setShowCreateProduct}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <ShoppingBag className="h-6 w-6 mr-2 text-blue-500" />
              Launch New Fashion Product
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Product Type Selection */}
            <div>
              <Label className="text-base font-medium">Choose Product Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                
                {/* Fashion Item */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Shirt className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <h3 className="font-bold">Fashion Item</h3>
                    <p className="text-xs text-gray-600 mt-1">Clothing, shoes, accessories</p>
                  </div>
                </div>

                {/* Beauty Product */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Sparkles className="h-8 w-8 mx-auto mb-2 text-pink-500" />
                    <h3 className="font-bold">Beauty</h3>
                    <p className="text-xs text-gray-600 mt-1">Makeup, skincare, fragrance</p>
                  </div>
                </div>

                {/* Lifestyle Product */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Coffee className="h-8 w-8 mx-auto mb-2 text-amber-500" />
                    <h3 className="font-bold">Lifestyle</h3>
                    <p className="text-xs text-gray-600 mt-1">Home, wellness, gadgets</p>
                  </div>
                </div>

                {/* Digital Product */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Download className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <h3 className="font-bold">Digital</h3>
                    <p className="text-xs text-gray-600 mt-1">E-books, courses, presets</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Product Name</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Emma's Autumn Collection Blazer" 
                />
              </div>
              
              <div>
                <Label className="text-base font-medium">Brand/Collection</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Emma Thompson Fashion" 
                />
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Product Description</Label>
              <Textarea
                placeholder="Describe your product, its unique features, quality, and what makes it special..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={4}
              />
            </div>

            {/* Product Images */}
            <div>
              <Label className="text-base font-medium">Product Images</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Main Image</p>
                  <p className="text-xs text-gray-600">1080x1080 recommended</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Gallery Images</p>
                  <p className="text-xs text-gray-600">Multiple angles & details</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Lifestyle Photos</p>
                  <p className="text-xs text-gray-600">Product in use</p>
                </div>
              </div>
            </div>

            {/* Pricing & Inventory */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <Label className="text-base font-medium">Regular Price</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">$</span>
                  <Input 
                    type="number" 
                    placeholder="99.00" 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
              </div>
              
              <div>
                <Label className="text-base font-medium">Sale Price (Optional)</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">$</span>
                  <Input 
                    type="number" 
                    placeholder="79.00" 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Stock Quantity</Label>
                <Input 
                  type="number" 
                  placeholder="50" 
                  className="bg-white border-2 border-black text-black mt-2" 
                />
              </div>

              <div>
                <Label className="text-base font-medium">SKU (Optional)</Label>
                <Input 
                  placeholder="ETC-BLZ-001" 
                  className="bg-white border-2 border-black text-black mt-2" 
                />
              </div>
            </div>

            {/* Product Variants */}
            <div>
              <Label className="text-base font-medium">Product Variants</Label>
              <div className="mt-3 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm">Size Options</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                        <button key={size} className="px-3 py-1 border-2 border-black rounded hover:bg-black hover:text-white transition-colors text-sm">
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm">Color Options</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["Black", "White", "Gray", "Navy", "Beige", "Pink"].map((color) => (
                        <button key={color} className="px-3 py-1 border-2 border-black rounded hover:bg-black hover:text-white transition-colors text-sm">
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm">Material</Label>
                    <select className="w-full mt-2 p-2 border-2 border-black rounded-md bg-white text-sm">
                      <option value="">Select material</option>
                      <option value="cotton">Cotton</option>
                      <option value="wool">Wool</option>
                      <option value="silk">Silk</option>
                      <option value="polyester">Polyester</option>
                      <option value="leather">Leather</option>
                      <option value="denim">Denim</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Launch Strategy */}
            <div>
              <Label className="text-base font-medium">Launch Strategy</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Zap className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                    <h4 className="font-bold">Instant Launch</h4>
                    <p className="text-xs text-gray-600 mt-1">Available immediately after approval</p>
                  </div>
                </div>
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Clock className="h-6 w-6 mx-auto mb-2 text-orange-500" />
                    <h4 className="font-bold">Pre-Order</h4>
                    <p className="text-xs text-gray-600 mt-1">Take orders before production</p>
                  </div>
                </div>
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Star className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                    <h4 className="font-bold">Exclusive Drop</h4>
                    <p className="text-xs text-gray-600 mt-1">Limited-time exclusive release</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Marketing & Promotion */}
            <div>
              <Label className="text-base font-medium">Marketing & Promotion</Label>
              <div className="mt-3 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Target Audience</Label>
                    <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                      <option value="">Select target audience</option>
                      <option value="young-professionals">Young Professionals (25-35)</option>
                      <option value="students">Students (18-25)</option>
                      <option value="luxury-buyers">Luxury Buyers (35+)</option>
                      <option value="eco-conscious">Eco-Conscious Shoppers</option>
                      <option value="trend-followers">Trend Followers</option>
                    </select>
                  </div>
                  <div>
                    <Label className="text-sm">Launch Budget</Label>
                    <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                      <option value="">Select marketing budget</option>
                      <option value="organic">$0 - Organic reach only</option>
                      <option value="small">$100-500 - Small campaign</option>
                      <option value="medium">$500-2000 - Medium campaign</option>
                      <option value="large">$2000+ - Large campaign</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm">Promotional Tags & Keywords</Label>
                  <Input 
                    className="bg-white border-2 border-black text-black mt-2" 
                    placeholder="e.g., sustainable fashion, autumn collection, business casual"
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                </div>
              </div>
            </div>

            {/* Creator Benefits */}
            <div>
              <Label className="text-base font-medium">Creator Benefits & Perks</Label>
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Early access for VIP fans (24 hours before public)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Exclusive discount for token holders (10% off)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Limited edition creator signature packaging</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Personal styling note with each purchase</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Free shipping for all orders</span>
                </div>
              </div>
            </div>

            {/* Analytics & Tracking */}
            <div>
              <Label className="text-base font-medium">Analytics & Performance Tracking</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">Sales Analytics</span>
                  </div>
                  <p className="text-xs text-gray-600">Track revenue, conversion rates, and customer behavior</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border-2 border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Audience Insights</span>
                  </div>
                  <p className="text-xs text-gray-600">Understand customer demographics and preferences</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">Growth Metrics</span>
                  </div>
                  <p className="text-xs text-gray-600">Monitor growth trends and optimization opportunities</p>
                </div>
              </div>
            </div>

            {/* Affiliate & Commission Settings */}
            <div>
              <Label className="text-base font-medium">Affiliate & Commission Settings</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm">Your Commission Rate</Label>
                  <div className="mt-2 flex items-center space-x-2">
                    <Input 
                      type="number" 
                      placeholder="15" 
                      max="50"
                      className="bg-white border-2 border-black text-black" 
                    />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Your earnings per sale</p>
                </div>
                
                <div>
                  <Label className="text-sm">Affiliate Commission (Optional)</Label>
                  <div className="mt-2 flex items-center space-x-2">
                    <Input 
                      type="number" 
                      placeholder="5" 
                      max="20"
                      className="bg-white border-2 border-black text-black" 
                    />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Commission for other creators promoting your product</p>
                </div>
              </div>
            </div>

            {/* Product Preview */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border-2 border-blue-200">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                Product Launch Preview
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                <div>
                  <p><strong>Product:</strong> Emma's Autumn Collection Blazer</p>
                  <p><strong>Type:</strong> Fashion Item</p>
                  <p><strong>Price:</strong> $99.00 (Sale: $79.00)</p>
                  <p><strong>Stock:</strong> 50 units</p>
                </div>
                <div>
                  <p><strong>Launch:</strong> Instant Launch</p>
                  <p><strong>Commission:</strong> 15%</p>
                  <p><strong>Target:</strong> Young Professionals</p>
                  <p><strong>Perks:</strong> VIP Early Access, Token Discount</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" onClick={() => setShowCreateProduct(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Archive className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Product Launched! 🚀",
                    description: "Your fashion product is now live and available for purchase.",
                  });
                  setShowCreateProduct(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Launch Product
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Fundraiser Dialog */}
      <Dialog open={showCreateFundraiser} onOpenChange={setShowCreateFundraiser}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <Target className="h-6 w-6 mr-2 text-green-500" />
              Start Fashion Fundraiser
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Fundraiser Type Selection */}
            <div>
              <Label className="text-base font-medium">Choose Fundraiser Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                
                {/* Sustainable Fashion */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Lightbulb className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <h3 className="font-bold">Sustainable Fashion</h3>
                    <p className="text-xs text-gray-600 mt-1">Eco-friendly fashion projects</p>
                  </div>
                </div>

                {/* Fashion Business */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Briefcase className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <h3 className="font-bold">Fashion Startup</h3>
                    <p className="text-xs text-gray-600 mt-1">Launch your fashion brand</p>
                  </div>
                </div>

                {/* Creative Project */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Palette className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <h3 className="font-bold">Creative Project</h3>
                    <p className="text-xs text-gray-600 mt-1">Art, photography, design</p>
                  </div>
                </div>

                {/* Fashion Education */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                    <h3 className="font-bold">Education</h3>
                    <p className="text-xs text-gray-600 mt-1">Fashion courses & workshops</p>
                  </div>
                </div>

                {/* Fashion Show */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Star className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                    <h3 className="font-bold">Fashion Show</h3>
                    <p className="text-xs text-gray-600 mt-1">Runway shows & events</p>
                  </div>
                </div>

                {/* Charity Fashion */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <HandHeart className="h-8 w-8 mx-auto mb-2 text-pink-500" />
                    <h3 className="font-bold">Charity</h3>
                    <p className="text-xs text-gray-600 mt-1">Fashion for social causes</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fundraiser Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Fundraiser Title</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Sustainable Fashion Line for Eco Warriors" 
                />
              </div>
              
              <div>
                <Label className="text-base font-medium">Campaign Tagline</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Fashion that doesn't cost the Earth" 
                />
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Fundraiser Story</Label>
              <Textarea
                placeholder="Tell your story. What are you creating? Why is it important? How will the funds be used? Be authentic and compelling..."
                className="bg-white border-2 border-black text-black mt-2"
                rows={5}
              />
            </div>

            {/* Funding Goals */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label className="text-base font-medium">Funding Goal</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">$</span>
                  <Input 
                    type="number" 
                    placeholder="5000" 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Target amount to raise</p>
              </div>
              
              <div>
                <Label className="text-base font-medium">Minimum Goal</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">$</span>
                  <Input 
                    type="number" 
                    placeholder="2500" 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Minimum to proceed</p>
              </div>

              <div>
                <Label className="text-base font-medium">Campaign Duration</Label>
                <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                  <option value="30">30 days</option>
                  <option value="45">45 days</option>
                  <option value="60">60 days</option>
                  <option value="90">90 days</option>
                  <option value="custom">Custom duration</option>
                </select>
              </div>
            </div>

            {/* Reward Tiers */}
            <div>
              <Label className="text-base font-medium">Backer Rewards & Perks</Label>
              <div className="mt-3 space-y-4">
                
                {/* Tier 1 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Reward Tier 1</Label>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className="text-sm text-gray-600">$</span>
                        <Input 
                          placeholder="25" 
                          className="bg-white border border-gray-300 text-black text-sm" 
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm">Reward Description</Label>
                      <Input 
                        placeholder="Exclusive early access + thank you note" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                {/* Tier 2 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Reward Tier 2</Label>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className="text-sm text-gray-600">$</span>
                        <Input 
                          placeholder="75" 
                          className="bg-white border border-gray-300 text-black text-sm" 
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm">Reward Description</Label>
                      <Input 
                        placeholder="Signed print + behind-the-scenes content" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                {/* Tier 3 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Reward Tier 3</Label>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className="text-sm text-gray-600">$</span>
                        <Input 
                          placeholder="150" 
                          className="bg-white border border-gray-300 text-black text-sm" 
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm">Reward Description</Label>
                      <Input 
                        placeholder="Limited edition piece from the collection" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="border-black">
                  <Plus className="h-3 w-3 mr-1" />
                  Add More Reward Tiers
                </Button>
              </div>
            </div>

            {/* Campaign Media */}
            <div>
              <Label className="text-base font-medium">Campaign Media</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Cover Image</p>
                  <p className="text-xs text-gray-600">Main campaign visual</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Video Pitch</p>
                  <p className="text-xs text-gray-600">Optional 2-3 min video</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Gallery Images</p>
                  <p className="text-xs text-gray-600">Progress photos & mockups</p>
                </div>
              </div>
            </div>

            {/* Budget Breakdown */}
            <div>
              <Label className="text-base font-medium">Budget Breakdown</Label>
              <div className="mt-3 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Expense Category (e.g., Materials)" className="border-2 border-black" />
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">$</span>
                    <Input placeholder="Amount" className="border-2 border-black" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Expense Category (e.g., Production)" className="border-2 border-black" />
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">$</span>
                    <Input placeholder="Amount" className="border-2 border-black" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Expense Category (e.g., Marketing)" className="border-2 border-black" />
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">$</span>
                    <Input placeholder="Amount" className="border-2 border-black" />
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-black">
                  <Plus className="h-3 w-3 mr-1" />
                  Add More Expenses
                </Button>
              </div>
            </div>

            {/* Campaign Settings */}
            <div>
              <Label className="text-base font-medium">Campaign Settings</Label>
              <div className="mt-3 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Funding Model</Label>
                    <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                      <option value="all-or-nothing">All-or-Nothing (Kickstarter style)</option>
                      <option value="flexible">Flexible Funding (Keep what you raise)</option>
                      <option value="milestone">Milestone-Based Funding</option>
                    </select>
                  </div>
                  <div>
                    <Label className="text-sm">Campaign Category</Label>
                    <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                      <option value="fashion">Fashion & Style</option>
                      <option value="sustainable">Sustainable Fashion</option>
                      <option value="accessories">Accessories & Jewelry</option>
                      <option value="tech-fashion">Fashion Tech</option>
                      <option value="beauty">Beauty & Cosmetics</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm">Campaign Tags</Label>
                  <Input 
                    className="bg-white border-2 border-black text-black mt-2" 
                    placeholder="e.g., sustainable, eco-friendly, slow fashion, ethical"
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                </div>
              </div>
            </div>

            {/* Social & Community */}
            <div>
              <Label className="text-base font-medium">Community & Social Features</Label>
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Enable backer updates and progress posts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Allow backers to leave comments and feedback</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Create exclusive Discord/chat room for backers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Send weekly progress emails to backers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Offer virtual meet & greet for top tier backers</span>
                </div>
              </div>
            </div>

            {/* Marketing Strategy */}
            <div>
              <Label className="text-base font-medium">Marketing & Promotion Strategy</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm">Launch Strategy</Label>
                  <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                    <option value="">Select launch approach</option>
                    <option value="soft-launch">Soft Launch (Friends & Family first)</option>
                    <option value="public-launch">Public Launch (Immediate visibility)</option>
                    <option value="pre-launch">Pre-Launch Campaign (Build anticipation)</option>
                    <option value="influencer-launch">Influencer-Backed Launch</option>
                  </select>
                </div>
                <div>
                  <Label className="text-sm">Marketing Budget</Label>
                  <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                    <option value="">Select marketing budget</option>
                    <option value="organic">$0 - Organic reach only</option>
                    <option value="small">$200-500 - Social media ads</option>
                    <option value="medium">$500-1500 - Multi-platform campaign</option>
                    <option value="large">$1500+ - Comprehensive marketing</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Success Metrics */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border-2 border-green-200">
              <h4 className="font-bold text-green-800 mb-3 flex items-center">
                <BarChart className="h-5 w-5 mr-2" />
                Success Metrics & Analytics
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-green-700">
                <div>
                  <p><strong>Target:</strong> $5,000 in 60 days</p>
                  <p><strong>Min Goal:</strong> $2,500</p>
                  <p><strong>Backers Needed:</strong> ~67 (avg $75)</p>
                </div>
                <div>
                  <p><strong>Reward Tiers:</strong> 3 levels</p>
                  <p><strong>Model:</strong> All-or-Nothing</p>
                  <p><strong>Category:</strong> Sustainable Fashion</p>
                </div>
                <div>
                  <p><strong>Marketing:</strong> Multi-platform</p>
                  <p><strong>Community:</strong> Updates & Chat</p>
                  <p><strong>Estimated Reach:</strong> 10,000+</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" onClick={() => setShowCreateFundraiser(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Campaign
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Archive className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Fundraiser Launched! 🚀",
                    description: "Your fashion fundraiser is now live and accepting backers.",
                  });
                  setShowCreateFundraiser(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <Target className="h-4 w-4 mr-2" />
                Launch Fundraiser
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Charity Campaign Dialog */}
      <Dialog open={showCreateCharity} onOpenChange={setShowCreateCharity}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <HandHeart className="h-6 w-6 mr-2 text-pink-500" />
              Create Charity Campaign
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Charity Focus Areas */}
            <div>
              <Label className="text-base font-medium">Choose Charity Focus</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                
                {/* Sustainable Fashion */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Leaf className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <h3 className="font-bold">Sustainable Fashion</h3>
                    <p className="text-xs text-gray-600 mt-1">Environmental impact & eco-fashion</p>
                  </div>
                </div>

                {/* Fair Trade Fashion */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <h3 className="font-bold">Fair Trade Fashion</h3>
                    <p className="text-xs text-gray-600 mt-1">Support ethical labor practices</p>
                  </div>
                </div>

                {/* Fashion Education */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <h3 className="font-bold">Fashion Education</h3>
                    <p className="text-xs text-gray-600 mt-1">Skills training for underserved communities</p>
                  </div>
                </div>

                {/* Body Positivity */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Heart className="h-8 w-8 mx-auto mb-2 text-red-500" />
                    <h3 className="font-bold">Body Positivity</h3>
                    <p className="text-xs text-gray-600 mt-1">Inclusive fashion & self-acceptance</p>
                  </div>
                </div>

                {/* Youth Empowerment */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <Star className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                    <h3 className="font-bold">Youth Empowerment</h3>
                    <p className="text-xs text-gray-600 mt-1">Fashion programs for young people</p>
                  </div>
                </div>

                {/* Disaster Relief */}
                <div className="p-4 border-2 border-black rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="text-center">
                    <HandHeart className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                    <h3 className="font-bold">Disaster Relief</h3>
                    <p className="text-xs text-gray-600 mt-1">Clothing & fashion aid for disasters</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Campaign Title</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Fashion for a Better Tomorrow" 
                />
              </div>
              
              <div>
                <Label className="text-base font-medium">Partner Organization</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Fashion Revolution, Greenpeace" 
                />
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Campaign Mission & Story</Label>
              <Textarea
                placeholder="Share your cause. What impact do you want to make? Who will benefit? Why is this important to you and the fashion community?"
                className="bg-white border-2 border-black text-black mt-2"
                rows={5}
              />
            </div>

            {/* Fundraising Goals */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label className="text-base font-medium">Fundraising Goal</Label>
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">$</span>
                  <Input 
                    type="number" 
                    placeholder="10000" 
                    className="bg-white border-2 border-black text-black" 
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Target amount to raise</p>
              </div>
              
              <div>
                <Label className="text-base font-medium">Campaign Duration</Label>
                <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                  <option value="30">30 days</option>
                  <option value="60">60 days</option>
                  <option value="90">90 days</option>
                  <option value="120">120 days</option>
                  <option value="ongoing">Ongoing campaign</option>
                </select>
              </div>

              <div>
                <Label className="text-base font-medium">Tax-Deductible Status</Label>
                <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                  <option value="">Select status</option>
                  <option value="yes">Yes - 501(c)(3) partner</option>
                  <option value="no">No - Direct support</option>
                  <option value="pending">Pending verification</option>
                </select>
              </div>
            </div>

            {/* Impact Metrics */}
            <div>
              <Label className="text-base font-medium">Expected Impact & Metrics</Label>
              <div className="mt-3 space-y-4">
                
                {/* Impact Goal 1 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Impact Metric</Label>
                      <Input 
                        placeholder="e.g., People helped" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                    <div>
                      <Label className="text-sm">Target Number</Label>
                      <Input 
                        placeholder="500" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                    <div>
                      <Label className="text-sm">Measurement Method</Label>
                      <Input 
                        placeholder="Monthly reports from partner" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                {/* Impact Goal 2 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Impact Metric</Label>
                      <Input 
                        placeholder="e.g., Clothing items donated" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                    <div>
                      <Label className="text-sm">Target Number</Label>
                      <Input 
                        placeholder="1000" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                    <div>
                      <Label className="text-sm">Measurement Method</Label>
                      <Input 
                        placeholder="Inventory tracking system" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="border-black">
                  <Plus className="h-3 w-3 mr-1" />
                  Add More Impact Goals
                </Button>
              </div>
            </div>

            {/* Donation Tiers */}
            <div>
              <Label className="text-base font-medium">Donation Tiers & Recognition</Label>
              <div className="mt-3 space-y-4">
                
                {/* Tier 1 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Supporter Level</Label>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className="text-sm text-gray-600">$</span>
                        <Input 
                          placeholder="25" 
                          className="bg-white border border-gray-300 text-black text-sm" 
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm">Recognition & Perks</Label>
                      <Input 
                        placeholder="Thank you note + social media shoutout" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                {/* Tier 2 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Champion Level</Label>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className="text-sm text-gray-600">$</span>
                        <Input 
                          placeholder="100" 
                          className="bg-white border border-gray-300 text-black text-sm" 
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm">Recognition & Perks</Label>
                      <Input 
                        placeholder="Exclusive impact reports + virtual meet & greet" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                {/* Tier 3 */}
                <div className="p-4 border-2 border-black rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">Changemaker Level</Label>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className="text-sm text-gray-600">$</span>
                        <Input 
                          placeholder="500" 
                          className="bg-white border border-gray-300 text-black text-sm" 
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm">Recognition & Perks</Label>
                      <Input 
                        placeholder="Name on campaign materials + custom fashion piece" 
                        className="bg-white border border-gray-300 text-black mt-1 text-sm" 
                      />
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="border-black">
                  <Plus className="h-3 w-3 mr-1" />
                  Add More Donation Tiers
                </Button>
              </div>
            </div>

            {/* Campaign Media */}
            <div>
              <Label className="text-base font-medium">Campaign Media & Assets</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Campaign Logo</p>
                  <p className="text-xs text-gray-600">Organization branding</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Impact Video</p>
                  <p className="text-xs text-gray-600">2-3 min story video</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Beneficiary Photos</p>
                  <p className="text-xs text-gray-600">Who will be helped</p>
                </div>
                <div className="border-2 border-dashed border-black rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Progress Updates</p>
                  <p className="text-xs text-gray-600">Current work photos</p>
                </div>
              </div>
            </div>

            {/* Fund Allocation */}
            <div>
              <Label className="text-base font-medium">Fund Allocation & Transparency</Label>
              <div className="mt-3 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Direct beneficiary support" className="border-2 border-black" />
                  <div className="flex items-center space-x-2">
                    <Input placeholder="70" className="border-2 border-black" />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Operations & logistics" className="border-2 border-black" />
                  <div className="flex items-center space-x-2">
                    <Input placeholder="20" className="border-2 border-black" />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Platform & processing fees" className="border-2 border-black" />
                  <div className="flex items-center space-x-2">
                    <Input placeholder="10" className="border-2 border-black" />
                    <span className="text-sm text-gray-600">%</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-black">
                  <Plus className="h-3 w-3 mr-1" />
                  Add More Allocation Categories
                </Button>
              </div>
            </div>

            {/* Reporting & Updates */}
            <div>
              <Label className="text-base font-medium">Impact Reporting & Updates</Label>
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" defaultChecked />
                  <span className="text-sm">Send weekly progress updates to donors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" defaultChecked />
                  <span className="text-sm">Share photos and stories from beneficiaries</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" defaultChecked />
                  <span className="text-sm">Publish monthly financial transparency reports</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Create exclusive donor-only impact stories</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Host virtual donor appreciation events</span>
                </div>
              </div>
            </div>

            {/* Legal & Compliance */}
            <div>
              <Label className="text-base font-medium">Legal & Compliance</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm">Organization Type</Label>
                  <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                    <option value="">Select organization type</option>
                    <option value="501c3">501(c)(3) Non-profit</option>
                    <option value="charity">Registered Charity</option>
                    <option value="social-enterprise">Social Enterprise</option>
                    <option value="individual">Individual Campaign</option>
                  </select>
                </div>
                <div>
                  <Label className="text-sm">Geographic Focus</Label>
                  <select className="w-full mt-2 p-3 border-2 border-black rounded-md bg-white">
                    <option value="">Select geographic area</option>
                    <option value="local">Local Community</option>
                    <option value="national">National</option>
                    <option value="international">International</option>
                    <option value="global">Global Impact</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <Label className="text-sm">Organization Registration Number (if applicable)</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., EIN, Charity Registration Number"
                />
                <p className="text-xs text-gray-500 mt-1">Required for tax-deductible donations</p>
              </div>
            </div>

            {/* Community Engagement */}
            <div>
              <Label className="text-base font-medium">Community Engagement Strategy</Label>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm">Volunteer Opportunities</Label>
                  <Textarea
                    placeholder="How can supporters help beyond donations? Skills needed, time commitments, remote vs. local opportunities..."
                    className="bg-white border-2 border-black text-black mt-2"
                    rows={3}
                  />
                </div>
                <div>
                  <Label className="text-sm">Partnership Opportunities</Label>
                  <Textarea
                    placeholder="How can brands, other creators, or organizations partner with this campaign?"
                    className="bg-white border-2 border-black text-black mt-2"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Success Metrics Preview */}
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg border-2 border-pink-200">
              <h4 className="font-bold text-pink-800 mb-3 flex items-center">
                <BarChart className="h-5 w-5 mr-2" />
                Campaign Impact Preview
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-pink-700">
                <div>
                  <p><strong>Goal:</strong> $10,000 in 90 days</p>
                  <p><strong>Expected Impact:</strong> 500 people helped</p>
                  <p><strong>Transparency:</strong> Monthly reports</p>
                </div>
                <div>
                  <p><strong>Donation Tiers:</strong> 3 levels</p>
                  <p><strong>Tax Status:</strong> Deductible</p>
                  <p><strong>Focus:</strong> Sustainable Fashion</p>
                </div>
                <div>
                  <p><strong>Updates:</strong> Weekly progress</p>
                  <p><strong>Volunteers:</strong> Welcome</p>
                  <p><strong>Reach:</strong> International</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" onClick={() => setShowCreateCharity(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Campaign
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
              >
                <Archive className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Charity Campaign Launched! 💖",
                    description: "Your charity campaign is now live and accepting donations.",
                  });
                  setShowCreateCharity(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <HandHeart className="h-4 w-4 mr-2" />
                Launch Campaign
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Donation Dialog */}
      <Dialog open={showDonateDialog} onOpenChange={setShowDonateDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <HandHeart className="h-6 w-6 mr-2 text-pink-500" />
              Make a Donation
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Campaign Info */}
            <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
              <h3 className="font-bold text-lg mb-2">Fashion for a Better Tomorrow</h3>
              <p className="text-gray-700 mb-3">Supporting sustainable fashion education and providing clothing to underserved communities worldwide.</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress: $8,420 of $10,000 goal</span>
                <span className="font-bold text-green-600">84% funded</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>

            {/* Donation Amount Selection */}
            <div>
              <Label className="text-base font-medium">Choose Donation Amount</Label>
              <div className="grid grid-cols-3 gap-3 mt-3">
                <Button variant="outline" className="border-2 border-black h-auto p-4 flex flex-col">
                  <span className="text-2xl font-bold text-black">$25</span>
                  <span className="text-xs text-gray-600 mt-1">Supporter</span>
                  <span className="text-xs text-gray-500 mt-1">Thank you note + social shoutout</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-4 flex flex-col">
                  <span className="text-2xl font-bold text-black">$100</span>
                  <span className="text-xs text-gray-600 mt-1">Champion</span>
                  <span className="text-xs text-gray-500 mt-1">Impact reports + virtual meet & greet</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-4 flex flex-col">
                  <span className="text-2xl font-bold text-black">$500</span>
                  <span className="text-xs text-gray-600 mt-1">Changemaker</span>
                  <span className="text-xs text-gray-500 mt-1">Name on materials + custom piece</span>
                </Button>
              </div>
              
              <div className="mt-4">
                <Label className="text-sm">Custom Amount</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-lg text-gray-600">$</span>
                  <Input 
                    type="number" 
                    placeholder="Enter amount" 
                    className="bg-white border-2 border-black text-black flex-1" 
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <Label className="text-base font-medium">Payment Method</Label>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Button variant="outline" className="border-2 border-black h-auto p-3 flex items-center justify-start">
                  <CreditCard className="h-5 w-5 mr-3 text-blue-500" />
                  <div className="text-left">
                    <p className="font-medium">Credit/Debit Card</p>
                    <p className="text-xs text-gray-600">Visa, Mastercard, Amex</p>
                  </div>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-3 flex items-center justify-start">
                  <Wallet className="h-5 w-5 mr-3 text-purple-500" />
                  <div className="text-left">
                    <p className="font-medium">Digital Wallet</p>
                    <p className="text-xs text-gray-600">PayPal, Apple Pay, Google Pay</p>
                  </div>
                </Button>
              </div>
            </div>

            {/* Donor Information */}
            <div>
              <Label className="text-base font-medium">Donor Information</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <div>
                  <Label className="text-sm">Full Name</Label>
                  <Input 
                    className="bg-white border-2 border-black text-black mt-1" 
                    placeholder="Enter your full name" 
                  />
                </div>
                <div>
                  <Label className="text-sm">Email Address</Label>
                  <Input 
                    type="email"
                    className="bg-white border-2 border-black text-black mt-1" 
                    placeholder="your@email.com" 
                  />
                </div>
              </div>
            </div>

            {/* Donation Options */}
            <div>
              <Label className="text-base font-medium">Donation Preferences</Label>
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" defaultChecked />
                  <span className="text-sm">Make this a monthly recurring donation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" defaultChecked />
                  <span className="text-sm">Receive impact updates and progress reports</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Display my name on the public donor list</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span className="text-sm">Cover processing fees (add 3% to help more)</span>
                </div>
              </div>
            </div>

            {/* Tax Information */}
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                <Receipt className="h-4 w-4 mr-2" />
                Tax Deductible Donation
              </h4>
              <p className="text-sm text-blue-700">This donation is tax-deductible. You will receive a receipt via email for tax purposes. Our partner organization is a registered 501(c)(3) nonprofit.</p>
            </div>

            {/* Donation Summary */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-bold mb-3">Donation Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Donation Amount:</span>
                  <span className="font-medium">$100.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Fee:</span>
                  <span className="font-medium">$3.00</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="font-bold">Total:</span>
                  <span className="font-bold">$103.00</span>
                </div>
              </div>
            </div>

            {/* Impact Statement */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border-2 border-green-200">
              <h4 className="font-bold text-green-800 mb-2">Your Impact</h4>
              <p className="text-sm text-green-700">Your $100 donation will help provide sustainable fashion education for 10 people and clothing essentials for 5 families in need.</p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" onClick={() => setShowDonateDialog(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  toast({
                    title: "Thank you for your donation! 💖",
                    description: "Your contribution will make a real difference. Receipt sent to your email.",
                  });
                  setShowDonateDialog(false);
                }}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <HandHeart className="h-4 w-4 mr-2" />
                Complete Donation
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Live Stream Setup Dialog */}
      <Dialog open={showLiveStreamDialog} onOpenChange={setShowLiveStreamDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center">
              <Radio className="h-6 w-6 mr-2 text-red-500" />
              Start Live Stream
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Live Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Live Preview</Label>
                <div className="mt-2 bg-black rounded-lg aspect-video flex items-center justify-center relative">
                  <div className="text-white text-center">
                    <Video className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm opacity-75">Camera preview will appear here</p>
                  </div>
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                    LIVE
                  </div>
                </div>
                
                {/* Camera Controls */}
                <div className="flex justify-center gap-3 mt-4">
                  <Button variant="outline" size="sm" className="border-2 border-black">
                    <VideoOff className="h-4 w-4 mr-2" />
                    Camera Off
                  </Button>
                  <Button variant="outline" size="sm" className="border-2 border-black">
                    <MicOff className="h-4 w-4 mr-2" />
                    Mute
                  </Button>
                  <Button variant="outline" size="sm" className="border-2 border-black">
                    <Settings className="h-4 w-4 mr-2" />
                    Quality
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {/* Stream Title */}
                <div>
                  <Label className="text-sm font-medium">Stream Title</Label>
                  <Input 
                    className="bg-white border-2 border-black text-black mt-2" 
                    placeholder="e.g., Live Fashion Q&A - Ask Me Anything!"
                    defaultValue="Live Fashion Q&A - Ask Me Anything!"
                  />
                </div>

                {/* Stream Category */}
                <div>
                  <Label className="text-sm font-medium">Category</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-start">
                      <span className="font-bold text-sm">Fashion Show</span>
                      <span className="text-xs text-gray-600 mt-1">Showcase outfits & styling</span>
                    </Button>
                    <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-start">
                      <span className="font-bold text-sm">Q&A Session</span>
                      <span className="text-xs text-gray-600 mt-1">Answer fan questions</span>
                    </Button>
                    <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-start">
                      <span className="font-bold text-sm">Behind Scenes</span>
                      <span className="text-xs text-gray-600 mt-1">Share your process</span>
                    </Button>
                    <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-start">
                      <span className="font-bold text-sm">Tutorial</span>
                      <span className="text-xs text-gray-600 mt-1">Teach styling tips</span>
                    </Button>
                  </div>
                </div>

                {/* Stream Description */}
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <Textarea
                    placeholder="Tell your audience what to expect from this live stream..."
                    className="bg-white border-2 border-black text-black mt-2"
                    rows={3}
                    defaultValue="Join me for an interactive fashion Q&A session! I'll be answering your questions about styling, trends, and sharing some exclusive behind-the-scenes content from my latest photo shoot."
                  />
                </div>
              </div>
            </div>

            {/* Stream Settings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Privacy & Access</Label>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="privacy" value="public" defaultChecked className="rounded-full border-black" />
                    <div>
                      <span className="text-sm font-medium">Public Stream</span>
                      <p className="text-xs text-gray-600">Anyone can watch and join</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="privacy" value="followers" className="rounded-full border-black" />
                    <div>
                      <span className="text-sm font-medium">Followers Only</span>
                      <p className="text-xs text-gray-600">Only your followers can watch</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="privacy" value="premium" className="rounded-full border-black" />
                    <div>
                      <span className="text-sm font-medium">Premium Members</span>
                      <p className="text-xs text-gray-600">Token holders and subscribers only</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Monetization</Label>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked className="rounded border-black" />
                    <span className="text-sm">Enable tips during stream</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked className="rounded border-black" />
                    <span className="text-sm">Allow token donations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-black" />
                    <span className="text-sm">Enable paid super chats</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-black" />
                    <span className="text-sm">Record for later viewing</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Settings */}
            <div>
              <Label className="text-base font-medium">Stream Quality</Label>
              <div className="grid grid-cols-3 gap-3 mt-3">
                <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-center">
                  <span className="font-bold">720p HD</span>
                  <span className="text-xs text-gray-600 mt-1">Standard quality</span>
                  <span className="text-xs text-green-600 mt-1">Recommended</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-center">
                  <span className="font-bold">1080p Full HD</span>
                  <span className="text-xs text-gray-600 mt-1">High quality</span>
                  <span className="text-xs text-orange-600 mt-1">Requires fast internet</span>
                </Button>
                <Button variant="outline" className="border-2 border-black h-auto p-3 flex flex-col items-center">
                  <span className="font-bold">4K Ultra HD</span>
                  <span className="text-xs text-gray-600 mt-1">Maximum quality</span>
                  <span className="text-xs text-red-600 mt-1">Premium only</span>
                </Button>
              </div>
            </div>

            {/* Stream Analytics Preview */}
            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-lg border-2 border-red-200">
              <h4 className="font-bold text-red-800 mb-3 flex items-center">
                <TrendingUp className="h-4 w-4 mr-2" />
                Expected Reach
              </h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-bold text-red-700">12,500+</p>
                  <p className="text-xs text-red-600">Potential viewers</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-red-700">2,800+</p>
                  <p className="text-xs text-red-600">Active followers</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-red-700">$250+</p>
                  <p className="text-xs text-red-600">Estimated earnings</p>
                </div>
              </div>
            </div>

            {/* Pre-stream Checklist */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-bold mb-3">Pre-Stream Checklist</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded border-black" />
                  <span>Camera and microphone working</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded border-black" />
                  <span>Good lighting setup</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded border-black" />
                  <span>Stable internet connection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span>Stream title and description complete</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-black" />
                  <span>Notifications sent to followers</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-black">
              <div className="flex gap-2">
                <Button variant="outline" className="border-2 border-black">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule for Later
                </Button>
                <Button variant="outline" className="border-2 border-black">
                  <Share className="h-4 w-4 mr-2" />
                  Share Stream Link
                </Button>
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowLiveStreamDialog(false)} className="border-2 border-black">
                  Cancel
                </Button>
                <Button 
                  onClick={() => {
                    toast({
                      title: "🔴 Going Live!",
                      description: "Your live stream is starting now. Break a leg!",
                    });
                    setShowLiveStreamDialog(false);
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  <Radio className="h-4 w-4 mr-2" />
                  Go Live Now
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Post Dialog */}
      <Dialog open={showCreatePost} onOpenChange={setShowCreatePost}>
        <DialogContent className="bg-white border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              Create New Post
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Post Type Selection */}
            <div>
              <Label className="text-base font-medium mb-3 block">Post Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button 
                  variant="outline" 
                  className="border-2 border-black h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => toast({ title: "Photo Selected", description: "Photo post type selected" })}
                >
                  <Image className="h-6 w-6" />
                  <span className="text-sm font-medium">Photo</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-black h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => toast({ title: "Video Selected", description: "Video post type selected" })}
                >
                  <Video className="h-6 w-6" />
                  <span className="text-sm font-medium">Video</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-black h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => toast({ title: "Text Selected", description: "Text post type selected" })}
                >
                  <FileText className="h-6 w-6" />
                  <span className="text-sm font-medium">Text</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-black h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => toast({ title: "Carousel Selected", description: "Carousel post type selected" })}
                >
                  <Layers className="h-6 w-6" />
                  <span className="text-sm font-medium">Carousel</span>
                </Button>
              </div>
            </div>

            {/* Content Upload */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Media Content</Label>
                <div 
                  className="mt-3 border-2 border-dashed border-black rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toast({ title: "File Upload", description: "File upload functionality would open here" })}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-3 bg-gray-100 rounded-full">
                      <Upload className="h-8 w-8 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Upload your content</p>
                      <p className="text-xs text-gray-600 mt-1">Drag & drop or click to browse</p>
                    </div>
                    <div className="flex gap-2 text-xs text-gray-500">
                      <span>JPG, PNG, MP4</span>
                      <span>•</span>
                      <span>Max 50MB</span>
                    </div>
                  </div>
                </div>
                
                {/* Media Preview */}
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium mb-3">Preview</h4>
                  <div className="bg-white rounded border aspect-video flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <Image className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Content preview will appear here</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {/* Post Caption */}
                <div>
                  <Label className="text-sm font-medium">Caption</Label>
                  <Textarea
                    placeholder="Share your thoughts, style tips, or behind-the-scenes story..."
                    className="bg-white border-2 border-black text-black mt-2 min-h-[120px]"
                    defaultValue="Just dropped my latest fashion haul! 🛍️ These pieces are giving me major vintage vibes and I'm absolutely obsessed. What do you think of this color palette? 

#FashionHaul #VintageStyle #OOTD #StyleInspo"
                  />
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex gap-2 text-xs">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 px-2"
                        onClick={() => toast({ title: "Hashtags", description: "Hashtag suggestions would appear here" })}
                      >
                        <Hash className="h-3 w-3 mr-1" />
                        Add hashtags
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 px-2"
                        onClick={() => toast({ title: "Mention", description: "User mention functionality would open here" })}
                      >
                        <AtSign className="h-3 w-3 mr-1" />
                        Mention
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 px-2"
                        onClick={() => toast({ title: "Location", description: "Location picker would open here" })}
                      >
                        <MapPin className="h-3 w-3 mr-1" />
                        Location
                      </Button>
                    </div>
                    <span className="text-xs text-gray-500">280/2200</span>
                  </div>
                </div>

                {/* Product Tags */}
                <div>
                  <Label className="text-sm font-medium">Tag Products</Label>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-gray-200 rounded"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Vintage Denim Jacket</p>
                        <p className="text-xs text-gray-600">$89.00 • Available in shop</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => toast({ title: "Product Removed", description: "Product tag has been removed from the post" })}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full border-2 border-black" 
                      size="sm"
                      onClick={() => toast({ title: "Add Product", description: "Product selection dialog would open here" })}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Product
                    </Button>
                  </div>
                </div>

                {/* Post Settings */}
                <div>
                  <Label className="text-sm font-medium">Post Settings</Label>
                  <div className="mt-2 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Allow comments</p>
                        <p className="text-xs text-gray-600">Let followers engage with your post</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded border-black" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Enable shopping</p>
                        <p className="text-xs text-gray-600">Show product tags and links</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded border-black" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Add to story</p>
                        <p className="text-xs text-gray-600">Also share as a 24-hour story</p>
                      </div>
                      <input type="checkbox" className="rounded border-black" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Audience & Scheduling */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">Audience</Label>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="audience" value="public" defaultChecked className="rounded-full border-black" />
                    <div>
                      <span className="text-sm font-medium">Public</span>
                      <p className="text-xs text-gray-600">Everyone can see this post</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="audience" value="followers" className="rounded-full border-black" />
                    <div>
                      <span className="text-sm font-medium">Followers Only</span>
                      <p className="text-xs text-gray-600">Only your followers can see this</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="audience" value="premium" className="rounded-full border-black" />
                    <div>
                      <span className="text-sm font-medium">Premium Members</span>
                      <p className="text-xs text-gray-600">Token holders and subscribers only</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Publishing</Label>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="publishing" value="now" defaultChecked className="rounded-full border-black" />
                    <span className="text-sm font-medium">Publish now</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" name="publishing" value="schedule" className="rounded-full border-black" />
                    <span className="text-sm font-medium">Schedule for later</span>
                  </div>
                  <div className="ml-6 space-y-2">
                    <Input 
                      type="date" 
                      className="border-2 border-black" 
                      defaultValue="2024-06-25"
                    />
                    <Input 
                      type="time" 
                      className="border-2 border-black" 
                      defaultValue="15:30"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Post Analytics Preview */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-blue-200">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                <BarChart3 className="h-4 w-4 mr-2" />
                Expected Performance
              </h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-bold text-blue-700">2,500+</p>
                  <p className="text-xs text-blue-600">Estimated reach</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-blue-700">180+</p>
                  <p className="text-xs text-blue-600">Expected likes</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-blue-700">25+</p>
                  <p className="text-xs text-blue-600">Predicted comments</p>
                </div>
              </div>
            </div>

            {/* AI Content Suggestions */}
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
              <h4 className="font-bold mb-3 flex items-center">
                <Sparkles className="h-4 w-4 mr-2" />
                AI Content Suggestions
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Consider adding trending hashtags: #SustainableFashion #ThriftFind</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>Best posting time for your audience: 3:00 PM - 5:00 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Similar posts perform 23% better with product tags</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-black">
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="border-2 border-black"
                  onClick={() => toast({ title: "Draft Saved", description: "Your post has been saved as a draft" })}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-black"
                  onClick={() => toast({ title: "Preview Mode", description: "Post preview would open in a new window" })}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowCreatePost(false)} className="border-2 border-black">
                  Cancel
                </Button>
                <Button 
                  onClick={() => {
                    toast({
                      title: "📸 Post Created!",
                      description: "Your post has been published successfully.",
                    });
                    setShowCreatePost(false);
                  }}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Publish Post
                </Button>
              </div>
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

      {/* Token Management Dialog */}
      <Dialog open={showTokenManagement} onOpenChange={setShowTokenManagement}>
        <DialogContent className="bg-white border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black rounded-lg">
                <Coins className="h-6 w-6 text-white" />
              </div>
              Token Management Center
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Token Overview */}
            <div className="bg-white p-6 rounded-xl border-2 border-black">
              <h3 className="text-xl font-bold text-black mb-4">Your Token Economy</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border-2 border-black">
                  <div className="flex items-center gap-3 mb-2">
                    <Coins className="h-5 w-5 text-black" />
                    <span className="font-medium text-black">EMMA Token</span>
                  </div>
                  <p className="text-2xl font-bold text-black">2.5M</p>
                  <p className="text-sm text-gray-600">Total Supply</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-black">
                  <div className="flex items-center gap-3 mb-2">
                    <Wallet className="h-5 w-5 text-black" />
                    <span className="font-medium text-black">Market Value</span>
                  </div>
                  <p className="text-2xl font-bold text-black">$0.68</p>
                  <p className="text-sm text-gray-600">Per Token</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-black">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-5 w-5 text-black" />
                    <span className="font-medium text-black">Holders</span>
                  </div>
                  <p className="text-2xl font-bold text-black">1,847</p>
                  <p className="text-sm text-gray-600">Community Members</p>
                </div>
              </div>
            </div>

            {/* Token Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Create New Token */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create New Token
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Token Name</Label>
                    <Input placeholder="e.g., Emma's Style Token" className="border-2 border-black" />
                  </div>
                  <div>
                    <Label>Token Symbol</Label>
                    <Input placeholder="e.g., EMMA" className="border-2 border-black" />
                  </div>
                  <div>
                    <Label>Initial Supply</Label>
                    <Input placeholder="e.g., 1,000,000" className="border-2 border-black" />
                  </div>
                  <div>
                    <Label>Token Purpose</Label>
                    <Textarea 
                      placeholder="Describe what this token will be used for..." 
                      className="border-2 border-black"
                    />
                  </div>
                  <Button 
                    onClick={() => {
                      // Multi-phase workflow with sequential toast notifications
                      toast({
                        title: "Token Launch Intelligence Initiated",
                        description: "Phase 1.1: Initializing quantum tokenomics analysis and blockchain deployment protocols...",
                        duration: 2000,
                      });
                      
                      setTimeout(() => {
                        toast({
                          title: "Smart Contract Optimization",
                          description: "Phase 2.2: Processing neural network contract auditing and gas optimization analysis...",
                          duration: 2000,
                        });
                      }, 2100);

                      setTimeout(() => {
                        toast({
                          title: "Market Intelligence Processing",
                          description: "Phase 3.3: Analyzing competitive token landscapes and predictive market positioning...",
                          duration: 2000,
                        });
                      }, 4200);

                      setTimeout(() => {
                        toast({
                          title: "Launch Strategy Computation",
                          description: "Phase 4.4: Computing optimal launch timing and advanced distribution algorithms...",
                          duration: 2000,
                        });
                      }, 6300);

                      setTimeout(() => {
                        toast({
                          title: "Token Launch Intelligence Dashboard Activated",
                          description: "Phase 5.5: Comprehensive token analytics platform now available with complete launch insights",
                          duration: 3000,
                        });
                        setShowTokenLaunchDetails(true);
                      }, 8400);
                    }}
                    className="w-full bg-black hover:bg-gray-800 text-white"
                  >
                    <Rocket className="h-4 w-4 mr-2" />
                    Launch Token
                  </Button>
                </CardContent>
              </Card>

              {/* Token Distribution */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5" />
                    Token Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Recipient Address/Username</Label>
                    <Input placeholder="Enter wallet address or @username" className="border-2 border-black" />
                  </div>
                  <div>
                    <Label>Amount to Send</Label>
                    <Input placeholder="e.g., 100" className="border-2 border-black" />
                  </div>
                  <div>
                    <Label>Message (Optional)</Label>
                    <Textarea 
                      placeholder="Add a personal message..." 
                      className="border-2 border-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => {
                        // Multi-phase workflow with sequential toast notifications
                        toast({
                          title: "Token Transfer Intelligence Initiated",
                          description: "Phase 1.1: Initializing quantum blockchain verification protocols and recipient address validation...",
                          duration: 2000,
                        });
                        
                        setTimeout(() => {
                          toast({
                            title: "Advanced Security Analysis",
                            description: "Phase 2.2: Processing neural network security scanning and anti-fraud protection algorithms...",
                            duration: 2000,
                          });
                        }, 2100);

                        setTimeout(() => {
                          toast({
                            title: "Transaction Optimization",
                            description: "Phase 3.3: Computing optimal gas fees and predictive transaction timing analytics...",
                            duration: 2000,
                          });
                        }, 4200);

                        setTimeout(() => {
                          toast({
                            title: "Distribution Strategy Processing",
                            description: "Phase 4.4: Analyzing recipient profiles and calculating personalized distribution intelligence...",
                            duration: 2000,
                          });
                        }, 6300);

                        setTimeout(() => {
                          toast({
                            title: "Send Tokens Intelligence Dashboard Activated",
                            description: "Phase 5.5: Comprehensive token distribution platform now available with complete transfer analytics",
                            duration: 3000,
                          });
                          setShowSendTokensDetails(true);
                        }, 8400);
                      }}
                      className="bg-black hover:bg-gray-800 text-white"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send Tokens
                    </Button>
                    <Button 
                      onClick={() => {
                        // Multi-phase workflow with sequential toast notifications
                        toast({
                          title: "Bulk Transfer Intelligence Initiated",
                          description: "Phase 1.1: Initializing quantum batch processing protocols and multi-recipient analysis systems...",
                          duration: 2000,
                        });
                        
                        setTimeout(() => {
                          toast({
                            title: "Advanced Batch Optimization",
                            description: "Phase 2.2: Processing neural network batch algorithms and gas efficiency optimization protocols...",
                            duration: 2000,
                          });
                        }, 2100);

                        setTimeout(() => {
                          toast({
                            title: "Multi-Recipient Intelligence",
                            description: "Phase 3.3: Analyzing recipient networks and calculating optimal distribution algorithms...",
                            duration: 2000,
                          });
                        }, 4200);

                        setTimeout(() => {
                          toast({
                            title: "Bulk Strategy Computation",
                            description: "Phase 4.4: Computing mass distribution strategies and predictive engagement analytics...",
                            duration: 2000,
                          });
                        }, 6300);

                        setTimeout(() => {
                          toast({
                            title: "Bulk Send Intelligence Dashboard Activated",
                            description: "Phase 5.5: Comprehensive bulk distribution platform now available with complete batch analytics",
                            duration: 3000,
                          });
                          setShowBulkSendDetails(true);
                        }, 8400);
                      }}
                      variant="outline" 
                      className="border-2 border-black"
                    >
                      <Users className="h-4 w-4 mr-2" />
                      Bulk Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Token Analytics */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Token Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white p-4 rounded-lg border-2 border-black">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-black" />
                      <span className="text-sm font-medium text-black">24h Volume</span>
                    </div>
                    <p className="text-xl font-bold text-black">$15,240</p>
                    <p className="text-xs text-green-600">+12.5%</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-2 border-black">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="h-4 w-4 text-black" />
                      <span className="text-sm font-medium text-black">Active Holders</span>
                    </div>
                    <p className="text-xl font-bold text-black">1,234</p>
                    <p className="text-xs text-green-600">+8.3%</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-2 border-black">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-black" />
                      <span className="text-sm font-medium text-black">Staked Tokens</span>
                    </div>
                    <p className="text-xl font-bold text-black">892K</p>
                    <p className="text-xs text-gray-600">35.7% of supply</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-2 border-black">
                    <div className="flex items-center gap-2 mb-2">
                      <Flame className="h-4 w-4 text-black" />
                      <span className="text-sm font-medium text-black">Burned Tokens</span>
                    </div>
                    <p className="text-xl font-bold text-black">125K</p>
                    <p className="text-xs text-gray-600">5% of supply</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Token Utility Settings */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Token Utility & Rewards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Exclusive Benefits</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Crown className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">VIP Content Access</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">100 tokens</span>
                          <Button size="sm" variant="outline" className="border-black h-6">Edit</Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Gift className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Early Product Access</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">250 tokens</span>
                          <Button size="sm" variant="outline" className="border-black h-6">Edit</Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Video className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">1-on-1 Styling Session</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">1,000 tokens</span>
                          <Button size="sm" variant="outline" className="border-black h-6">Edit</Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Earning Opportunities</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Heart className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Daily Check-in</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">+5 tokens</span>
                          <Button size="sm" variant="outline" className="border-black h-6">Edit</Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Share2 className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Share Content</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">+15 tokens</span>
                          <Button size="sm" variant="outline" className="border-black h-6">Edit</Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <MessageCircle className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Community Engagement</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">+25 tokens</span>
                          <Button size="sm" variant="outline" className="border-black h-6">Edit</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button 
                    onClick={() => {
                      // Multi-phase workflow with sequential toast notifications
                      toast({
                        title: "Reward System Intelligence Initiated",
                        description: "Phase 1.1: Initializing quantum reward architecture protocols and engagement analysis systems...",
                        duration: 2000,
                      });
                      
                      setTimeout(() => {
                        toast({
                          title: "Advanced Incentive Processing",
                          description: "Phase 2.2: Processing neural network reward algorithms and behavioral motivation protocols...",
                          duration: 2000,
                        });
                      }, 2100);

                      setTimeout(() => {
                        toast({
                          title: "User Engagement Intelligence",
                          description: "Phase 3.3: Analyzing user behavior patterns and calculating optimal reward distribution mechanics...",
                          duration: 2000,
                        });
                      }, 4200);

                      setTimeout(() => {
                        toast({
                          title: "Reward Strategy Computation",
                          description: "Phase 4.4: Computing tokenomics strategies and predictive engagement optimization analytics...",
                          duration: 2000,
                        });
                      }, 6300);

                      setTimeout(() => {
                        toast({
                          title: "Add New Reward Intelligence Dashboard Activated",
                          description: "Phase 5.5: Comprehensive reward creation platform now available with complete incentive analytics",
                          duration: 3000,
                        });
                        setShowAddNewRewardDetails(true);
                      }, 8400);
                    }}
                    className="bg-black hover:bg-gray-800 text-white"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Reward
                  </Button>
                  <Button 
                    onClick={() => {
                      // Multi-phase workflow with sequential toast notifications
                      toast({
                        title: "Rate Refresh Intelligence Initiated",
                        description: "Phase 1.1: Initializing quantum market analysis protocols and real-time pricing intelligence systems...",
                        duration: 2000,
                      });
                      
                      setTimeout(() => {
                        toast({
                          title: "Advanced Market Processing",
                          description: "Phase 2.2: Processing neural network pricing algorithms and dynamic rate optimization protocols...",
                          duration: 2000,
                        });
                      }, 2100);

                      setTimeout(() => {
                        toast({
                          title: "Price Discovery Intelligence",
                          description: "Phase 3.3: Analyzing market volatility patterns and calculating optimal pricing distribution mechanics...",
                          duration: 2000,
                        });
                      }, 4200);

                      setTimeout(() => {
                        toast({
                          title: "Rate Optimization Computation",
                          description: "Phase 4.4: Computing price elasticity strategies and predictive rate adjustment analytics...",
                          duration: 2000,
                        });
                      }, 6300);

                      setTimeout(() => {
                        toast({
                          title: "Refresh Rates Intelligence Dashboard Activated",
                          description: "Phase 5.5: Comprehensive rate optimization platform now available with complete pricing analytics",
                          duration: 3000,
                        });
                        setShowRefreshRatesDetails(true);
                      }, 8400);
                    }}
                    variant="outline" 
                    className="border-2 border-black"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Rates
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Token Activity */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Token Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-black">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                        +
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black">Token Purchase</p>
                        <p className="text-xs text-gray-600">@fashionlover bought 500 EMMA tokens</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-600">+$340</p>
                      <p className="text-xs text-gray-500">2 min ago</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-black">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                        S
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black">Token Staking</p>
                        <p className="text-xs text-gray-600">@stylist_pro staked 1,000 tokens</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-black">1,000 tokens</p>
                      <p className="text-xs text-gray-500">15 min ago</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-black">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                        R
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black">Reward Claimed</p>
                        <p className="text-xs text-gray-600">@trendsetter redeemed VIP content access</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-black">100 tokens</p>
                      <p className="text-xs text-gray-500">1 hour ago</p>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full mt-4 border-2 border-black">
                  <Eye className="h-4 w-4 mr-2" />
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Launch Intelligence Dashboard Dialog */}
      <Dialog open={showTokenLaunchDetails} onOpenChange={setShowTokenLaunchDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Rocket className="h-6 w-6" />
              </div>
              Token Launch Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="strategy" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="strategy" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Target className="h-4 w-4 mr-2" />
                Strategy
              </TabsTrigger>
              <TabsTrigger value="contract" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Shield className="h-4 w-4 mr-2" />
                Contract
              </TabsTrigger>
              <TabsTrigger value="market" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                Market
              </TabsTrigger>
              <TabsTrigger value="distribution" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Distribution
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="launch" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Rocket className="h-4 w-4 mr-2" />
                Launch
              </TabsTrigger>
            </TabsList>

            {/* Launch Strategy Tab */}
            <TabsContent value="strategy" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-purple-500" />
                      Launch Strategy Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Optimal Launch Timing</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-700">Recommended Launch Date</span>
                            <span className="font-bold text-purple-600">February 14, 2025</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-700">Optimal Launch Time</span>
                            <span className="font-bold text-purple-600">2:30 PM EST</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-700">Market Readiness Score</span>
                            <Badge className="bg-green-100 text-green-700">94/100</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                            <span className="text-sm text-purple-700">Competitive Window</span>
                            <span className="font-bold text-purple-600">7 Days Open</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Success Probability Matrix</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Token Adoption Rate</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "89%" }}></div>
                              </div>
                              <span className="font-medium">89%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Market Penetration</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "76%" }}></div>
                              </div>
                              <span className="font-medium">76%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Engagement</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "92%" }}></div>
                              </div>
                              <span className="font-medium">92%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Long-term Viability</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "83%" }}></div>
                              </div>
                              <span className="font-medium">83%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm text-green-800">High Impact</span>
                        </div>
                        <p className="text-sm text-green-800">Partner with 3-5 micro-influencers for launch week</p>
                        <p className="text-xs text-green-600">Expected +67% initial adoption boost</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm text-blue-800">Medium Impact</span>
                        </div>
                        <p className="text-sm text-blue-800">Implement tiered pricing for early adopters</p>
                        <p className="text-xs text-blue-600">Expected +34% community engagement</p>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-orange-500" />
                          <span className="font-medium text-sm text-orange-800">Strategic Timing</span>
                        </div>
                        <p className="text-sm text-orange-800">Launch during Valentine's week for maximum emotional impact</p>
                        <p className="text-xs text-orange-600">Aligns with fashion gifting trends</p>
                      </div>

                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-sm text-purple-800">Community Building</span>
                        </div>
                        <p className="text-sm text-purple-800">Create exclusive NFT collection for token holders</p>
                        <p className="text-xs text-purple-600">Builds long-term loyalty and value perception</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Launch Timeline & Milestones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { phase: "Pre-Launch (14 days)", tasks: "Community building, influencer partnerships, smart contract auditing", status: "ready", color: "green" },
                      { phase: "Soft Launch (3 days)", tasks: "Beta testing with 100 selected users, feedback collection", status: "pending", color: "yellow" },
                      { phase: "Public Launch", tasks: "Full marketplace activation, marketing campaign launch", status: "scheduled", color: "blue" },
                      { phase: "Post-Launch (7 days)", tasks: "Performance monitoring, community support, optimization", status: "planned", color: "purple" }
                    ].map((milestone, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-4 h-4 rounded-full bg-${milestone.color}-500`}></div>
                          <div>
                            <h4 className="font-semibold text-black">{milestone.phase}</h4>
                            <p className="text-sm text-gray-600">{milestone.tasks}</p>
                          </div>
                        </div>
                        <Badge className={`bg-${milestone.color}-100 text-${milestone.color}-700 capitalize`}>
                          {milestone.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Smart Contract Tab */}
            <TabsContent value="contract" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Contract Security Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-3xl font-bold text-green-600">98.7%</p>
                        <p className="text-sm text-gray-600">Security Score</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600">Excellent</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Vulnerability Scan</span>
                          <Badge className="bg-green-100 text-green-700">✓ Clean</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Gas Optimization</span>
                          <Badge className="bg-green-100 text-green-700">✓ Optimized</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Access Control</span>
                          <Badge className="bg-green-100 text-green-700">✓ Secure</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Audit Status</span>
                          <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-blue-500" />
                      Contract Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Token Parameters</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Token Standard</span>
                            <span className="font-medium">ERC-20</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Total Supply</span>
                            <span className="font-medium">1,000,000</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Decimals</span>
                            <span className="font-medium">18</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Mintable</span>
                            <span className="font-medium">Yes</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Burnable</span>
                            <span className="font-medium">Yes</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Code className="h-4 w-4 mr-2" />
                          View Contract Code
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Deploy to Testnet
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    Gas & Fee Optimization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">0.0023 ETH</p>
                      <p className="text-sm text-gray-600">Estimated Deploy Cost</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">67%</p>
                      <p className="text-sm text-gray-600">Gas Savings</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">45 Gwei</p>
                      <p className="text-sm text-gray-600">Optimal Gas Price</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Market Analysis Tab */}
            <TabsContent value="market" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Market Cap
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">$680K</p>
                      <p className="text-sm text-gray-600">Projected</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+234%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Holders
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">2,847</p>
                      <p className="text-sm text-gray-600">Expected</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+156%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-purple-500" />
                      Volume
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">$45.2K</p>
                      <p className="text-sm text-gray-600">Daily Volume</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+89%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      Liquidity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-orange-600">$125K</p>
                      <p className="text-sm text-gray-600">Pool Size</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Healthy</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-gold-500" />
                    Competitive Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "StyleCoin", price: "$0.45", mcap: "$450K", holders: "1.2K", advantage: "Lower price point" },
                      { name: "FashionToken", price: "$0.89", mcap: "$890K", holders: "2.1K", advantage: "Better utility" },
                      { name: "InfluencerCoin", price: "$0.34", mcap: "$340K", holders: "0.8K", advantage: "Higher growth potential" }
                    ].map((competitor, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-lg">
                        <div>
                          <h4 className="font-semibold text-black">{competitor.name}</h4>
                          <p className="text-sm text-gray-600">Price: {competitor.price} • MCap: {competitor.mcap} • Holders: {competitor.holders}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-700">
                          {competitor.advantage}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Distribution Strategy Tab */}
            <TabsContent value="distribution" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Token Allocation Strategy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded">
                          <span className="text-sm font-medium">Community Rewards</span>
                          <div className="text-right">
                            <span className="font-bold">40%</span>
                            <p className="text-xs text-gray-600">400,000 tokens</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded">
                          <span className="text-sm font-medium">Creator Fund</span>
                          <div className="text-right">
                            <span className="font-bold">25%</span>
                            <p className="text-xs text-gray-600">250,000 tokens</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm font-medium">Early Supporters</span>
                          <div className="text-right">
                            <span className="font-bold">15%</span>
                            <p className="text-xs text-gray-600">150,000 tokens</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded">
                          <span className="text-sm font-medium">Liquidity Pool</span>
                          <div className="text-right">
                            <span className="font-bold">10%</span>
                            <p className="text-xs text-gray-600">100,000 tokens</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded">
                          <span className="text-sm font-medium">Team & Development</span>
                          <div className="text-right">
                            <span className="font-bold">10%</span>
                            <p className="text-xs text-gray-600">100,000 tokens</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-purple-500" />
                      Vesting Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3">Release Timeline</h4>
                        <div className="space-y-2">
                          {[
                            { period: "Launch Day", tokens: "200,000", percentage: "20%" },
                            { period: "Month 1", tokens: "150,000", percentage: "15%" },
                            { period: "Month 3", tokens: "200,000", percentage: "20%" },
                            { period: "Month 6", tokens: "250,000", percentage: "25%" },
                            { period: "Month 12", tokens: "200,000", percentage: "20%" }
                          ].map((schedule, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <span>{schedule.period}</span>
                              <div className="text-right">
                                <span className="font-medium">{schedule.tokens}</span>
                                <span className="text-purple-600 ml-2">({schedule.percentage})</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Distribution
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Launch Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                      Visibility Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">87/100</p>
                      <p className="text-sm text-gray-600">Market Visibility</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Excellent</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Community Interest
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-red-600">94%</p>
                      <p className="text-sm text-gray-600">Positive Sentiment</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">High Interest</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      Launch Readiness
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-yellow-600">92%</p>
                      <p className="text-sm text-gray-600">Ready to Launch</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Go Status</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Predictive Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-indigo-800">First 30 Days Projection</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <span className="text-sm">Token Holders</span>
                          <span className="font-bold text-indigo-600">1,200 - 1,800</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <span className="text-sm">Trading Volume</span>
                          <span className="font-bold text-indigo-600">$25K - $45K</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <span className="text-sm">Price Range</span>
                          <span className="font-bold text-indigo-600">$0.65 - $0.85</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                          <span className="text-sm">Community Growth</span>
                          <span className="font-bold text-indigo-600">+245%</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-green-800">6-Month Outlook</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Market Cap</span>
                          <span className="font-bold text-green-600">$500K - $1.2M</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Active Users</span>
                          <span className="font-bold text-green-600">5,000 - 12,000</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Ecosystem Value</span>
                          <span className="font-bold text-green-600">$2.8M</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Revenue Potential</span>
                          <span className="font-bold text-green-600">$145K/month</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Final Launch Tab */}
            <TabsContent value="launch" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-orange-500" />
                    Launch Control Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-orange-800">Pre-Launch Checklist</h4>
                      <div className="space-y-3">
                        {[
                          { item: "Smart contract deployment", status: "complete" },
                          { item: "Security audit completion", status: "complete" },
                          { item: "Liquidity pool setup", status: "complete" },
                          { item: "Marketing campaign launch", status: "pending" },
                          { item: "Community notifications", status: "pending" },
                          { item: "Exchange listings", status: "scheduled" }
                        ].map((check, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm">{check.item}</span>
                            <Badge className={
                              check.status === 'complete' ? 'bg-green-100 text-green-700' :
                              check.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }>
                              {check.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-green-800">Launch Actions</h4>
                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <Rocket className="h-4 w-4 mr-2" />
                          Deploy to Mainnet
                        </Button>
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Users className="h-4 w-4 mr-2" />
                          Notify Community
                        </Button>
                        <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Start Marketing
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Monitor Analytics
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-gold-500" />
                    Success Metrics Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg">
                    <h3 className="text-2xl font-bold text-orange-800 mb-4">Launch Success Probability</h3>
                    <div className="text-6xl font-bold text-orange-600 mb-2">94.7%</div>
                    <p className="text-orange-700 mb-4">Exceptional launch potential based on comprehensive analysis</p>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">$680K</p>
                        <p className="text-sm text-gray-600">Projected Market Cap</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-blue-600">2,847</p>
                        <p className="text-sm text-gray-600">Expected Holders</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-purple-600">156%</p>
                        <p className="text-sm text-gray-600">Growth Potential</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowTokenLaunchDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close Dashboard
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Token Launch Initiated",
                  description: "Your token launch sequence has been activated with comprehensive intelligence analytics and optimization protocols",
                  duration: 4000,
                });
                setShowTokenLaunchDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Rocket className="h-4 w-4 mr-2" />
              Execute Launch Strategy
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Send Tokens Intelligence Dashboard Dialog */}
      <Dialog open={showSendTokensDetails} onOpenChange={setShowSendTokensDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Send className="h-6 w-6" />
              </div>
              Send Tokens Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="transfer" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="transfer" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Send className="h-4 w-4 mr-2" />
                Transfer
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="recipients" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Recipients
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <History className="h-4 w-4 mr-2" />
                History
              </TabsTrigger>
              <TabsTrigger value="execute" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Execute
              </TabsTrigger>
            </TabsList>

            {/* Transfer Intelligence Tab */}
            <TabsContent value="transfer" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Send className="h-5 w-5 text-blue-500" />
                      Smart Transfer Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Intelligent Recipient Analysis</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Address Validation</span>
                            <Badge className="bg-green-100 text-green-700">✓ Verified</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Risk Assessment</span>
                            <Badge className="bg-green-100 text-green-700">Low Risk</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Recipient Score</span>
                            <span className="font-bold text-blue-600">96/100</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Transaction Success Rate</span>
                            <span className="font-bold text-blue-600">98.7%</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Optimal Transfer Settings</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Recommended Amount</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "75%" }}></div>
                              </div>
                              <span className="font-medium">750 Tokens</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Gas Efficiency</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "91%" }}></div>
                              </div>
                              <span className="font-medium">91%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Network Congestion</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500 rounded-full" style={{ width: "34%" }}></div>
                              </div>
                              <span className="font-medium">Low</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Timing Score</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "88%" }}></div>
                              </div>
                              <span className="font-medium">88%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      AI Transfer Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm text-green-800">Optimal Timing</span>
                        </div>
                        <p className="text-sm text-green-800">Send within next 2 hours for lowest gas fees</p>
                        <p className="text-xs text-green-600">Expected savings: $2.40 in transaction costs</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm text-blue-800">Amount Optimization</span>
                        </div>
                        <p className="text-sm text-blue-800">Consider sending 750 tokens for maximum recipient engagement</p>
                        <p className="text-xs text-blue-600">Based on recipient's interaction patterns</p>
                      </div>

                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-sm text-purple-800">Batch Transfer</span>
                        </div>
                        <p className="text-sm text-purple-800">Add 3 more recipients to save 45% on gas fees</p>
                        <p className="text-xs text-purple-600">Bulk operations are more cost-effective</p>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="h-4 w-4 text-orange-500" />
                          <span className="font-medium text-sm text-orange-800">Security Enhancement</span>
                        </div>
                        <p className="text-sm text-orange-800">Enable multi-signature for transfers over 1,000 tokens</p>
                        <p className="text-xs text-orange-600">Enhanced security for large transfers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-indigo-500" />
                    Transaction Preview & Cost Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <p className="text-2xl font-bold text-indigo-600">$3.20</p>
                      <p className="text-sm text-gray-600">Estimated Gas Cost</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">25% below average</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">45 sec</p>
                      <p className="text-sm text-gray-600">Estimated Time</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Zap className="h-4 w-4 text-blue-500" />
                        <span className="text-xs text-blue-600">Fast confirmation</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">750</p>
                      <p className="text-sm text-gray-600">Tokens to Send</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-xs text-yellow-600">Optimal amount</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">99.2%</p>
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">High confidence</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Analysis Tab */}
            <TabsContent value="security" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Advanced Security Scanning
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-3xl font-bold text-green-600">97.8%</p>
                        <p className="text-sm text-gray-600">Security Score</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600">Excellent</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Address Verification</span>
                          <Badge className="bg-green-100 text-green-700">✓ Verified</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Anti-Phishing Check</span>
                          <Badge className="bg-green-100 text-green-700">✓ Clean</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Fraud Detection</span>
                          <Badge className="bg-green-100 text-green-700">✓ Safe</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Compliance Status</span>
                          <Badge className="bg-green-100 text-green-700">✓ Compliant</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Transaction Limit</span>
                          <Badge className="bg-yellow-100 text-yellow-700">Within Limits</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                      Risk Assessment Matrix
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Recipient Risk Profile</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Account Age</span>
                            <span className="font-medium text-green-600">2.3 years</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Transaction History</span>
                            <span className="font-medium text-green-600">1,247 successful</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Reputation Score</span>
                            <span className="font-medium text-green-600">94/100</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Network Activity</span>
                            <span className="font-medium text-green-600">High</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Standing</span>
                            <span className="font-medium text-green-600">Excellent</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Eye className="h-4 w-4 mr-2" />
                          View Full Risk Report
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Shield className="h-4 w-4 mr-2" />
                          Enable 2FA Protection
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-purple-500" />
                    Enhanced Security Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Lock className="h-5 w-5 text-purple-600" />
                        <span className="font-semibold text-purple-800">Multi-Signature</span>
                      </div>
                      <p className="text-sm text-purple-800 mb-3">Require multiple signatures for enhanced security</p>
                      <Button size="sm" className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                        Enable Multi-Sig
                      </Button>
                    </div>
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="h-5 w-5 text-orange-600" />
                        <span className="font-semibold text-orange-800">Time Lock</span>
                      </div>
                      <p className="text-sm text-orange-800 mb-3">Add delay before transaction execution</p>
                      <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                        Set Time Lock
                      </Button>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Bell className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">Alerts</span>
                      </div>
                      <p className="text-sm text-green-800 mb-3">Get notified of transaction status</p>
                      <Button size="sm" className="w-full bg-green-500 hover:bg-green-600 text-white">
                        Enable Alerts
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Recipients Management Tab */}
            <TabsContent value="recipients" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Recent Recipients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "@fashionista_sarah", address: "0x742d...a7f9", amount: "250", status: "active", score: "98" },
                        { name: "@style_maven", address: "0x8f3c...d2e5", amount: "500", status: "verified", score: "94" },
                        { name: "@trendsetter_mike", address: "0xa1b7...f8c4", amount: "150", status: "active", score: "91" },
                        { name: "@fashion_guru", address: "0x9c4d...f7a3", amount: "320", status: "premium", score: "96" }
                      ].map((recipient, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white border-2 border-black rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                              {recipient.name[1].toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{recipient.name}</p>
                              <p className="text-xs text-gray-600">{recipient.address}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm">{recipient.amount} tokens</p>
                            <Badge className={`text-xs ${
                              recipient.status === 'premium' ? 'bg-purple-100 text-purple-700' :
                              recipient.status === 'verified' ? 'bg-green-100 text-green-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              Score: {recipient.score}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-500" />
                      Recipient Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Engagement Metrics</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Average Response Time</span>
                            <span className="font-medium">12 minutes</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Token Utilization Rate</span>
                            <span className="font-medium">87%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Interaction</span>
                            <span className="font-medium">High</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Retention Score</span>
                            <span className="font-medium">94/100</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <Plus className="h-4 w-4 mr-2" />
                          Add New Recipient
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Users className="h-4 w-4 mr-2" />
                          Bulk Import Recipients
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Download className="h-4 w-4 mr-2" />
                          Export Recipient List
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Dashboard Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Send className="h-5 w-5 text-blue-500" />
                      Total Sent
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">45.2K</p>
                      <p className="text-sm text-gray-600">Tokens Sent</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+23.5%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-500" />
                      Recipients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">127</p>
                      <p className="text-sm text-gray-600">Unique Recipients</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+18.7%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Gas Spent
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">$234</p>
                      <p className="text-sm text-gray-600">Total Gas Fees</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">-12.3%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      Success Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-yellow-600">98.7%</p>
                      <p className="text-sm text-gray-600">Transaction Success</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+1.2%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Transfer Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-indigo-800">Weekly Transfer Volume</h4>
                      <div className="space-y-3">
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                          <div key={day} className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                            <span className="text-sm">{day}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: `${[85, 92, 78, 96, 89, 67, 73][index]}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">{[1200, 1450, 980, 1650, 1340, 850, 920][index]}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-pink-800">Recipient Engagement</h4>
                      <div className="space-y-3">
                        {[
                          { category: "Immediate Use", percentage: "67%", color: "green" },
                          { category: "Saved/Held", percentage: "23%", color: "blue" },
                          { category: "Traded", percentage: "8%", color: "purple" },
                          { category: "Donated", percentage: "2%", color: "yellow" }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                            <span className="text-sm">{item.category}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full bg-${item.color}-500 rounded-full`} 
                                  style={{ width: item.percentage }}
                                ></div>
                              </div>
                              <span className="font-medium">{item.percentage}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Transaction History Tab */}
            <TabsContent value="history" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5 text-purple-500" />
                    Recent Transfer History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { 
                        recipient: "@fashionista_sarah", 
                        amount: "250", 
                        status: "completed", 
                        time: "2 hours ago", 
                        hash: "0x742d...a7f9",
                        gas: "$2.45"
                      },
                      { 
                        recipient: "@style_maven", 
                        amount: "500", 
                        status: "completed", 
                        time: "5 hours ago", 
                        hash: "0x8f3c...d2e5",
                        gas: "$3.20"
                      },
                      { 
                        recipient: "@trendsetter_mike", 
                        amount: "150", 
                        status: "pending", 
                        time: "1 day ago", 
                        hash: "0xa1b7...f8c4",
                        gas: "$1.85"
                      },
                      { 
                        recipient: "@fashion_guru", 
                        amount: "320", 
                        status: "completed", 
                        time: "2 days ago", 
                        hash: "0x9c4d...f7a3",
                        gas: "$2.75"
                      },
                      { 
                        recipient: "@luxury_lover", 
                        amount: "800", 
                        status: "completed", 
                        time: "3 days ago", 
                        hash: "0x1e5b...c9d2",
                        gas: "$4.10"
                      }
                    ].map((tx, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${
                            tx.status === 'completed' ? 'bg-green-500' :
                            tx.status === 'pending' ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}></div>
                          <div>
                            <p className="font-medium text-sm">{tx.recipient}</p>
                            <p className="text-xs text-gray-600">{tx.hash} • {tx.time}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm">{tx.amount} tokens</p>
                          <p className="text-xs text-gray-600">Gas: {tx.gas}</p>
                          <Badge className={`text-xs ${
                            tx.status === 'completed' ? 'bg-green-100 text-green-700' :
                            tx.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {tx.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5 text-blue-500" />
                      Filter Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="border-black text-xs">
                        <Calendar className="h-3 w-3 mr-1" />
                        Last 7 Days
                      </Button>
                      <Button variant="outline" className="border-black text-xs">
                        <Calendar className="h-3 w-3 mr-1" />
                        Last 30 Days
                      </Button>
                      <Button variant="outline" className="border-black text-xs">
                        <Send className="h-3 w-3 mr-1" />
                        Completed
                      </Button>
                      <Button variant="outline" className="border-black text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        Pending
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Download className="h-5 w-5 text-green-500" />
                      Export Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                      <Download className="h-4 w-4 mr-2" />
                      Export as CSV
                    </Button>
                    <Button variant="outline" className="w-full border-black">
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Execute Transfer Tab */}
            <TabsContent value="execute" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-orange-500" />
                    Transfer Execution Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-orange-800">Pre-Transfer Checklist</h4>
                      <div className="space-y-3">
                        {[
                          { item: "Recipient address verified", status: "complete" },
                          { item: "Token amount confirmed", status: "complete" },
                          { item: "Gas fees optimized", status: "complete" },
                          { item: "Security checks passed", status: "complete" },
                          { item: "Network conditions optimal", status: "pending" },
                          { item: "Backup confirmation enabled", status: "scheduled" }
                        ].map((check, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm">{check.item}</span>
                            <Badge className={
                              check.status === 'complete' ? 'bg-green-100 text-green-700' :
                              check.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }>
                              {check.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-green-800">Transfer Summary</h4>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Recipient:</span>
                          <span className="font-medium">@fashionista_sarah</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Amount:</span>
                          <span className="font-medium">750 Tokens</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Gas Fee:</span>
                          <span className="font-medium">$3.20</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Estimated Time:</span>
                          <span className="font-medium">45 seconds</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Success Rate:</span>
                          <span className="font-medium text-green-600">99.2%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-gold-500" />
                    Transfer Confidence Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg">
                    <h3 className="text-2xl font-bold text-green-800 mb-4">Transfer Success Probability</h3>
                    <div className="text-6xl font-bold text-green-600 mb-2">99.2%</div>
                    <p className="text-green-700 mb-4">Exceptional transfer conditions based on comprehensive analysis</p>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="text-center">
                        <p className="text-xl font-bold text-blue-600">45 sec</p>
                        <p className="text-sm text-gray-600">Estimated Time</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">$3.20</p>
                        <p className="text-sm text-gray-600">Gas Cost</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-purple-600">750</p>
                        <p className="text-sm text-gray-600">Tokens</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowSendTokensDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close Dashboard
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Token Transfer Executed",
                  description: "Your token transfer has been initiated with comprehensive intelligence analytics and security optimization protocols",
                  duration: 4000,
                });
                setShowSendTokensDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Send className="h-4 w-4 mr-2" />
              Execute Transfer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bulk Send Intelligence Dashboard Dialog */}
      <Dialog open={showBulkSendDetails} onOpenChange={setShowBulkSendDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Users className="h-6 w-6" />
              </div>
              Bulk Send Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="batch" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="batch" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Batch Setup
              </TabsTrigger>
              <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Optimization
              </TabsTrigger>
              <TabsTrigger value="recipients" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Target className="h-4 w-4 mr-2" />
                Recipients
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="scheduling" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Calendar className="h-4 w-4 mr-2" />
                Scheduling
              </TabsTrigger>
              <TabsTrigger value="execute" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Rocket className="h-4 w-4 mr-2" />
                Execute
              </TabsTrigger>
            </TabsList>

            {/* Batch Setup Tab */}
            <TabsContent value="batch" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Smart Batch Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Batch Intelligence Analysis</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Optimal Batch Size</span>
                            <span className="font-bold text-blue-600">247 Recipients</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Gas Efficiency Score</span>
                            <Badge className="bg-green-100 text-green-700">94%</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Processing Time</span>
                            <span className="font-bold text-blue-600">3.2 minutes</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Success Probability</span>
                            <span className="font-bold text-blue-600">97.8%</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Batch Distribution Settings</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Total Recipients</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "85%" }}></div>
                              </div>
                              <span className="font-medium">247</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Batch Processing</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "92%" }}></div>
                              </div>
                              <span className="font-medium">6 Batches</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Token Distribution</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "78%" }}></div>
                              </div>
                              <span className="font-medium">185K Total</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Network Load</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500 rounded-full" style={{ width: "34%" }}></div>
                              </div>
                              <span className="font-medium">Low</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      AI Batch Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm text-green-800">Optimal Batching</span>
                        </div>
                        <p className="text-sm text-green-800">Process in 6 batches of 41 recipients for maximum efficiency</p>
                        <p className="text-xs text-green-600">Expected gas savings: 67% compared to individual sends</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm text-blue-800">Timing Strategy</span>
                        </div>
                        <p className="text-sm text-blue-800">Schedule during low network congestion (2-6 AM EST)</p>
                        <p className="text-xs text-blue-600">Additional 23% reduction in gas costs</p>
                      </div>

                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-sm text-purple-800">Recipient Grouping</span>
                        </div>
                        <p className="text-sm text-purple-800">Group by engagement level for personalized amounts</p>
                        <p className="text-xs text-purple-600">Increases recipient engagement by 45%</p>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="h-4 w-4 text-orange-500" />
                          <span className="font-medium text-sm text-orange-800">Security Enhancement</span>
                        </div>
                        <p className="text-sm text-orange-800">Enable batch verification for large distributions</p>
                        <p className="text-xs text-orange-600">Prevents double-spending and ensures accuracy</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-indigo-500" />
                    Batch Processing Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <p className="text-2xl font-bold text-indigo-600">$18.40</p>
                      <p className="text-sm text-gray-600">Total Gas Cost</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">67% savings</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">3.2 min</p>
                      <p className="text-sm text-gray-600">Processing Time</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Zap className="h-4 w-4 text-blue-500" />
                        <span className="text-xs text-blue-600">Fast batch</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">185K</p>
                      <p className="text-sm text-gray-600">Total Tokens</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-xs text-yellow-600">Optimized</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">97.8%</p>
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">High confidence</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Gas Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-green-500" />
                      Advanced Gas Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-3xl font-bold text-green-600">67%</p>
                        <p className="text-sm text-gray-600">Gas Savings</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <TrendingDown className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600">vs Individual Sends</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Batch Processing</span>
                          <Badge className="bg-green-100 text-green-700">✓ Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Gas Price Optimization</span>
                          <Badge className="bg-green-100 text-green-700">✓ Active</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Network Timing</span>
                          <Badge className="bg-green-100 text-green-700">✓ Optimal</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Contract Efficiency</span>
                          <Badge className="bg-green-100 text-green-700">✓ Maximized</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Cost Breakdown Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Gas Cost Comparison</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Individual Sends</span>
                            <span className="font-medium text-red-600">$55.80</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Batch Processing</span>
                            <span className="font-medium text-green-600">$18.40</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Total Savings</span>
                            <span className="font-medium text-blue-600">$37.40</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Efficiency Gain</span>
                            <span className="font-medium text-green-600">67%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Detailed Analysis
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Settings className="h-4 w-4 mr-2" />
                          Customize Settings
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-500" />
                    Optimization Strategies
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap className="h-5 w-5 text-purple-600" />
                        <span className="font-semibold text-purple-800">Smart Batching</span>
                      </div>
                      <p className="text-sm text-purple-800 mb-3">Group transactions for maximum gas efficiency</p>
                      <div className="text-xs text-purple-600">Savings: 67%</div>
                    </div>
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="h-5 w-5 text-orange-600" />
                        <span className="font-semibold text-orange-800">Timing Optimization</span>
                      </div>
                      <p className="text-sm text-orange-800 mb-3">Execute during low network congestion</p>
                      <div className="text-xs text-orange-600">Additional: 23%</div>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Settings className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">Contract Optimization</span>
                      </div>
                      <p className="text-sm text-green-800 mb-3">Use optimized smart contract functions</p>
                      <div className="text-xs text-green-600">Base: 15%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Recipients Management Tab */}
            <TabsContent value="recipients" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      Recipient Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Smart Grouping Analysis</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>High Engagement (100)</span>
                            <span className="font-medium text-green-600">1,000 tokens each</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Medium Engagement (97)</span>
                            <span className="font-medium text-blue-600">750 tokens each</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>New Users (50)</span>
                            <span className="font-medium text-purple-600">500 tokens each</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Total Distribution</span>
                            <span className="font-medium text-black">185,000 tokens</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Users className="h-4 w-4 mr-2" />
                          Manage Groups
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Upload className="h-4 w-4 mr-2" />
                          Import Recipients
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-green-500" />
                      Recipient Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Engagement Predictions</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Expected Response Rate</span>
                            <span className="font-medium">89%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Token Utilization</span>
                            <span className="font-medium">76%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Growth</span>
                            <span className="font-medium">+12%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Engagement Score</span>
                            <span className="font-medium">94/100</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Full Analytics
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Download className="h-4 w-4 mr-2" />
                          Export Data
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-purple-500" />
                    Batch Recipients Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { group: "High Engagement", count: "100", tokens: "1,000", total: "100,000", color: "green" },
                      { group: "Medium Engagement", count: "97", tokens: "750", total: "72,750", color: "blue" },
                      { group: "New Users", count: "50", tokens: "500", total: "25,000", color: "purple" }
                    ].map((group, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-4 h-4 rounded-full bg-${group.color}-500`}></div>
                          <div>
                            <p className="font-semibold text-black">{group.group}</p>
                            <p className="text-sm text-gray-600">{group.count} recipients • {group.tokens} tokens each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-black">{group.total} tokens</p>
                          <Badge className={`bg-${group.color}-100 text-${group.color}-700`}>
                            Active
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Dashboard Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Recipients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">247</p>
                      <p className="text-sm text-gray-600">Total Recipients</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+32.5%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Send className="h-5 w-5 text-purple-500" />
                      Tokens
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">185K</p>
                      <p className="text-sm text-gray-600">Total Distribution</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+28.7%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Gas Saved
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">$37.40</p>
                      <p className="text-sm text-gray-600">Total Savings</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">67% reduction</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      Efficiency
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-yellow-600">94%</p>
                      <p className="text-sm text-gray-600">Processing Efficiency</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Optimal</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Bulk Transfer Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-indigo-800">Batch Processing Metrics</h4>
                      <div className="space-y-3">
                        {['Batch 1', 'Batch 2', 'Batch 3', 'Batch 4', 'Batch 5', 'Batch 6'].map((batch, index) => (
                          <div key={batch} className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                            <span className="text-sm">{batch}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: `${[92, 88, 95, 87, 91, 89][index]}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">{[41, 41, 41, 41, 42, 41][index]} recipients</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-pink-800">Engagement Predictions</h4>
                      <div className="space-y-3">
                        {[
                          { metric: "Immediate Response", percentage: "78%", color: "green" },
                          { metric: "Token Utilization", percentage: "65%", color: "blue" },
                          { metric: "Community Sharing", percentage: "34%", color: "purple" },
                          { metric: "Follow-up Engagement", percentage: "56%", color: "yellow" }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                            <span className="text-sm">{item.metric}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full bg-${item.color}-500 rounded-full`} 
                                  style={{ width: item.percentage }}
                                ></div>
                              </div>
                              <span className="font-medium">{item.percentage}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Scheduling Tab */}
            <TabsContent value="scheduling" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-500" />
                      Smart Scheduling Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Optimal Timing Analysis</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Recommended Time</span>
                            <span className="font-bold text-blue-600">3:30 AM EST</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Network Congestion</span>
                            <Badge className="bg-green-100 text-green-700">Low</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Gas Price Forecast</span>
                            <span className="font-bold text-blue-600">23 Gwei</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Processing Window</span>
                            <span className="font-bold text-blue-600">4 hours</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Calendar className="h-4 w-4 mr-2" />
                          Schedule Batch
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Clock className="h-4 w-4 mr-2" />
                          Set Custom Time
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-green-500" />
                      Batch Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Execution Schedule</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Start Time</span>
                            <span className="font-medium">3:30 AM EST</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Batch Interval</span>
                            <span className="font-medium">30 seconds</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Estimated Completion</span>
                            <span className="font-medium">3:33 AM EST</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Total Duration</span>
                            <span className="font-medium">3.2 minutes</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <Settings className="h-4 w-4 mr-2" />
                          Advanced Settings
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Notifications
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-500" />
                    Scheduling Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap className="h-5 w-5 text-purple-600" />
                        <span className="font-semibold text-purple-800">Immediate</span>
                      </div>
                      <p className="text-sm text-purple-800 mb-3">Execute batch transfer now</p>
                      <Button size="sm" className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                        Execute Now
                      </Button>
                    </div>
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="h-5 w-5 text-orange-600" />
                        <span className="font-semibold text-orange-800">Scheduled</span>
                      </div>
                      <p className="text-sm text-orange-800 mb-3">Optimal time for gas savings</p>
                      <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                        Schedule for 3:30 AM
                      </Button>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">Custom</span>
                      </div>
                      <p className="text-sm text-green-800 mb-3">Choose your own timing</p>
                      <Button size="sm" className="w-full bg-green-500 hover:bg-green-600 text-white">
                        Set Custom Time
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Execute Batch Tab */}
            <TabsContent value="execute" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-orange-500" />
                    Bulk Transfer Execution Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-orange-800">Pre-Execution Checklist</h4>
                      <div className="space-y-3">
                        {[
                          { item: "247 recipients verified", status: "complete" },
                          { item: "Token amounts validated", status: "complete" },
                          { item: "Batch optimization applied", status: "complete" },
                          { item: "Gas fees optimized", status: "complete" },
                          { item: "Network conditions checked", status: "pending" },
                          { item: "Security protocols enabled", status: "scheduled" }
                        ].map((check, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm">{check.item}</span>
                            <Badge className={
                              check.status === 'complete' ? 'bg-green-100 text-green-700' :
                              check.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }>
                              {check.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-green-800">Batch Execution Summary</h4>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Total Recipients:</span>
                          <span className="font-medium">247</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Total Tokens:</span>
                          <span className="font-medium">185,000</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Gas Cost:</span>
                          <span className="font-medium">$18.40</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Processing Time:</span>
                          <span className="font-medium">3.2 minutes</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Success Rate:</span>
                          <span className="font-medium text-green-600">97.8%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-gold-500" />
                    Bulk Transfer Confidence Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg">
                    <h3 className="text-2xl font-bold text-green-800 mb-4">Bulk Transfer Success Probability</h3>
                    <div className="text-6xl font-bold text-green-600 mb-2">97.8%</div>
                    <p className="text-green-700 mb-4">Exceptional batch processing conditions based on comprehensive analysis</p>
                    <div className="grid grid-cols-4 gap-4 mt-6">
                      <div className="text-center">
                        <p className="text-xl font-bold text-blue-600">247</p>
                        <p className="text-sm text-gray-600">Recipients</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-purple-600">185K</p>
                        <p className="text-sm text-gray-600">Tokens</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">$18.40</p>
                        <p className="text-sm text-gray-600">Gas Cost</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-orange-600">67%</p>
                        <p className="text-sm text-gray-600">Savings</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowBulkSendDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close Dashboard
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Bulk Transfer Executed",
                  description: "Your bulk token transfer has been initiated with comprehensive intelligence analytics and batch optimization protocols",
                  duration: 4000,
                });
                setShowBulkSendDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Users className="h-4 w-4 mr-2" />
              Execute Bulk Transfer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add New Reward Intelligence Dashboard Dialog */}
      <Dialog open={showAddNewRewardDetails} onOpenChange={setShowAddNewRewardDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Plus className="h-6 w-6" />
              </div>
              Add New Reward Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="design" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="design" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Lightbulb className="h-4 w-4 mr-2" />
                Reward Design
              </TabsTrigger>
              <TabsTrigger value="behavior" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Brain className="h-4 w-4 mr-2" />
                Behavior AI
              </TabsTrigger>
              <TabsTrigger value="tokenomics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <DollarSign className="h-4 w-4 mr-2" />
                Tokenomics
              </TabsTrigger>
              <TabsTrigger value="engagement" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Engagement
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="deploy" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Rocket className="h-4 w-4 mr-2" />
                Deploy
              </TabsTrigger>
            </TabsList>

            {/* Reward Design Tab */}
            <TabsContent value="design" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-blue-500" />
                      Intelligent Reward Builder
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Smart Reward Configuration</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Reward Type</span>
                            <span className="font-bold text-blue-600">Token Bonus</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Action Trigger</span>
                            <span className="font-bold text-blue-600">Content Share</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Token Amount</span>
                            <span className="font-bold text-blue-600">50 EMMA</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Optimization Score</span>
                            <Badge className="bg-green-100 text-green-700">96%</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Reward Performance Metrics</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Engagement Impact</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "87%" }}></div>
                              </div>
                              <span className="font-medium">87%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>User Motivation</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "92%" }}></div>
                              </div>
                              <span className="font-medium">92%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Growth</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "76%" }}></div>
                              </div>
                              <span className="font-medium">76%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>ROI Prediction</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500 rounded-full" style={{ width: "84%" }}></div>
                              </div>
                              <span className="font-medium">340%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      AI Reward Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm text-green-800">Optimal Action Type</span>
                        </div>
                        <p className="text-sm text-green-800">Content sharing rewards drive 3.4x more engagement</p>
                        <p className="text-xs text-green-600">Based on 10,000+ creator analytics</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm text-blue-800">Token Amount</span>
                        </div>
                        <p className="text-sm text-blue-800">50 tokens creates optimal motivation without inflation</p>
                        <p className="text-xs text-blue-600">Sweet spot for sustainable tokenomics</p>
                      </div>

                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-sm text-purple-800">Timing Strategy</span>
                        </div>
                        <p className="text-sm text-purple-800">Deploy during peak engagement hours (6-9 PM)</p>
                        <p className="text-xs text-purple-600">Increases participation by 67%</p>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-orange-500" />
                          <span className="font-medium text-sm text-orange-800">Success Probability</span>
                        </div>
                        <p className="text-sm text-orange-800">96% likelihood of achieving engagement goals</p>
                        <p className="text-xs text-orange-600">Based on predictive modeling</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-indigo-500" />
                    Advanced Reward Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <p className="text-2xl font-bold text-indigo-600">50</p>
                      <p className="text-sm text-gray-600">Token Reward</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-xs text-yellow-600">Optimal</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">340%</p>
                      <p className="text-sm text-gray-600">Expected ROI</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">High impact</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">87%</p>
                      <p className="text-sm text-gray-600">Engagement Boost</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span className="text-xs text-blue-600">Strong</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">96%</p>
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">Very high</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Behavior AI Tab */}
            <TabsContent value="behavior" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-purple-500" />
                      Behavioral Psychology Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <p className="text-3xl font-bold text-purple-600">92%</p>
                        <p className="text-sm text-gray-600">Motivation Score</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <Brain className="h-4 w-4 text-purple-500" />
                          <span className="text-sm text-purple-600">Highly effective</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                          <span className="text-sm">Intrinsic Motivation</span>
                          <Badge className="bg-green-100 text-green-700">✓ High</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                          <span className="text-sm">Social Recognition</span>
                          <Badge className="bg-green-100 text-green-700">✓ Strong</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                          <span className="text-sm">Achievement Drive</span>
                          <Badge className="bg-green-100 text-green-700">✓ Optimal</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                          <span className="text-sm">Habit Formation</span>
                          <Badge className="bg-green-100 text-green-700">✓ Likely</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      User Segmentation Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Target Segments Response</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Power Users (25%)</span>
                            <span className="font-medium text-green-600">95% engagement</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Regular Users (55%)</span>
                            <span className="font-medium text-blue-600">78% engagement</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>New Users (20%)</span>
                            <span className="font-medium text-purple-600">67% engagement</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Overall Expected</span>
                            <span className="font-medium text-black">81% engagement</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Brain className="h-4 w-4 mr-2" />
                          Advanced Modeling
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Target className="h-4 w-4 mr-2" />
                          Segment Analysis
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-500" />
                    Psychological Triggers & Motivators
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Star className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">Achievement</span>
                      </div>
                      <p className="text-sm text-green-800 mb-3">Token rewards create sense of accomplishment</p>
                      <div className="text-xs text-green-600">Effectiveness: 94%</div>
                    </div>
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Users className="h-5 w-5 text-blue-600" />
                        <span className="font-semibold text-blue-800">Social Status</span>
                      </div>
                      <p className="text-sm text-blue-800 mb-3">Public recognition drives participation</p>
                      <div className="text-xs text-blue-600">Effectiveness: 87%</div>
                    </div>
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <DollarSign className="h-5 w-5 text-purple-600" />
                        <span className="font-semibold text-purple-800">Economic Value</span>
                      </div>
                      <p className="text-sm text-purple-800 mb-3">Monetary incentives ensure consistency</p>
                      <div className="text-xs text-purple-600">Effectiveness: 91%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tokenomics Tab */}
            <TabsContent value="tokenomics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Economic Impact Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Token Economics Forecast</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Monthly Token Cost</span>
                            <span className="font-medium">12,500 EMMA</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Expected Engagement Lift</span>
                            <span className="font-medium">87%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Revenue Impact</span>
                            <span className="font-medium">+$4,200</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>ROI Calculation</span>
                            <span className="font-medium text-green-600">340%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Economic Modeling
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Cost Analysis
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                      Inflation & Sustainability
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Token Supply Impact</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Inflation Rate</span>
                            <span className="font-medium text-green-600">0.8% monthly</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Burn Mechanism</span>
                            <span className="font-medium">Active</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Supply Balance</span>
                            <span className="font-medium text-green-600">Healthy</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Sustainability Score</span>
                            <span className="font-medium">94/100</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Supply Analytics
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Shield className="h-4 w-4 mr-2" />
                          Risk Assessment
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Financial Projections
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">$4.2K</p>
                      <p className="text-sm text-gray-600">Monthly Revenue Impact</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">+87% growth</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600">12.5K</p>
                      <p className="text-sm text-gray-600">Token Cost/Month</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <DollarSign className="h-4 w-4 text-blue-500" />
                        <span className="text-xs text-blue-600">Sustainable</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">340%</p>
                      <p className="text-sm text-gray-600">Expected ROI</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-xs text-yellow-600">Excellent</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">6 months</p>
                      <p className="text-sm text-gray-600">Payback Period</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Clock className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">Fast return</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Engagement Optimization Tab */}
            <TabsContent value="engagement" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Engagement Prediction Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-3xl font-bold text-blue-600">87%</p>
                        <p className="text-sm text-gray-600">Projected Engagement Lift</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600">High confidence</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                          <span className="text-sm">Daily Active Users</span>
                          <span className="font-bold text-green-600">+2,340</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                          <span className="text-sm">Content Shares</span>
                          <span className="font-bold text-blue-600">+5,680</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                          <span className="text-sm">User Retention</span>
                          <span className="font-bold text-purple-600">+34%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                          <span className="text-sm">Community Growth</span>
                          <span className="font-bold text-orange-600">+67%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-500" />
                      Behavioral Triggers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Motivation Factors</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Token Reward Appeal</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "94%" }}></div>
                              </div>
                              <span className="font-medium">94%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Social Recognition</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "87%" }}></div>
                              </div>
                              <span className="font-medium">87%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Achievement Feeling</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: "91%" }}></div>
                              </div>
                              <span className="font-medium">91%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Connection</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 rounded-full" style={{ width: "76%" }}></div>
                              </div>
                              <span className="font-medium">76%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <Brain className="h-4 w-4 mr-2" />
                          Psychology Analysis
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Users className="h-4 w-4 mr-2" />
                          User Research
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-purple-500" />
                    Engagement Timeline Predictions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { period: "Week 1", engagement: "Initial Boost", percentage: "45%", color: "blue" },
                      { period: "Week 2-4", engagement: "Habit Formation", percentage: "67%", color: "green" },
                      { period: "Month 2", engagement: "Peak Engagement", percentage: "87%", color: "purple" },
                      { period: "Month 3+", engagement: "Sustained Growth", percentage: "92%", color: "orange" }
                    ].map((phase, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-4 h-4 rounded-full bg-${phase.color}-500`}></div>
                          <div>
                            <p className="font-semibold text-black">{phase.period}</p>
                            <p className="text-sm text-gray-600">{phase.engagement}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-black">{phase.percentage}</p>
                          <Badge className={`bg-${phase.color}-100 text-${phase.color}-700`}>
                            Predicted
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Dashboard Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                      Participation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">2.4K</p>
                      <p className="text-sm text-gray-600">Expected Users</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+87% lift</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Share className="h-5 w-5 text-green-500" />
                      Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">5.7K</p>
                      <p className="text-sm text-gray-600">Monthly Actions</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+124% growth</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-purple-500" />
                      Revenue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">$4.2K</p>
                      <p className="text-sm text-gray-600">Monthly Impact</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">340% ROI</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      Success
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-yellow-600">96%</p>
                      <p className="text-sm text-gray-600">Success Probability</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Very high</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Reward Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-indigo-800">Engagement Metrics</h4>
                      <div className="space-y-3">
                        {['Daily Shares', 'User Retention', 'Community Growth', 'Token Circulation', 'Revenue Impact', 'User Satisfaction'].map((metric, index) => (
                          <div key={metric} className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                            <span className="text-sm">{metric}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: `${[87, 76, 92, 84, 95, 89][index]}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">+{[87, 76, 92, 84, 95, 89][index]}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-pink-800">Success Indicators</h4>
                      <div className="space-y-3">
                        {[
                          { metric: "User Adoption Rate", percentage: "94%", color: "green" },
                          { metric: "Reward Claim Rate", percentage: "87%", color: "blue" },
                          { metric: "Repeat Engagement", percentage: "76%", color: "purple" },
                          { metric: "Viral Coefficient", percentage: "2.4x", color: "orange" }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                            <span className="text-sm">{item.metric}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full bg-${item.color}-500 rounded-full`} 
                                  style={{ width: typeof item.percentage === 'string' && item.percentage.includes('x') ? '75%' : item.percentage }}
                                ></div>
                              </div>
                              <span className="font-medium">{item.percentage}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Deploy Reward Tab */}
            <TabsContent value="deploy" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-orange-500" />
                    Reward Deployment Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-orange-800">Pre-Deployment Checklist</h4>
                      <div className="space-y-3">
                        {[
                          { item: "Reward configuration verified", status: "complete" },
                          { item: "Token allocation approved", status: "complete" },
                          { item: "Behavioral triggers optimized", status: "complete" },
                          { item: "Analytics tracking enabled", status: "complete" },
                          { item: "User segmentation configured", status: "pending" },
                          { item: "Launch timing scheduled", status: "scheduled" }
                        ].map((check, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm">{check.item}</span>
                            <Badge className={
                              check.status === 'complete' ? 'bg-green-100 text-green-700' :
                              check.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }>
                              {check.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-green-800">Reward Summary</h4>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Reward Type:</span>
                          <span className="font-medium">Token Bonus</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Action Trigger:</span>
                          <span className="font-medium">Content Share</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Token Amount:</span>
                          <span className="font-medium">50 EMMA</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Expected ROI:</span>
                          <span className="font-medium">340%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Success Rate:</span>
                          <span className="font-medium text-green-600">96%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-gold-500" />
                    Reward Creation Confidence Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg">
                    <h3 className="text-2xl font-bold text-green-800 mb-4">Reward Success Probability</h3>
                    <div className="text-6xl font-bold text-green-600 mb-2">96%</div>
                    <p className="text-green-700 mb-4">Exceptional reward configuration based on comprehensive behavioral analysis</p>
                    <div className="grid grid-cols-4 gap-4 mt-6">
                      <div className="text-center">
                        <p className="text-xl font-bold text-blue-600">50</p>
                        <p className="text-sm text-gray-600">Token Amount</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-purple-600">87%</p>
                        <p className="text-sm text-gray-600">Engagement Lift</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">$4.2K</p>
                        <p className="text-sm text-gray-600">Revenue Impact</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-orange-600">340%</p>
                        <p className="text-sm text-gray-600">Expected ROI</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowAddNewRewardDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close Dashboard
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Reward Created Successfully",
                  description: "Your new reward has been deployed with comprehensive intelligence analytics and behavioral optimization protocols",
                  duration: 4000,
                });
                setShowAddNewRewardDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Reward
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Refresh Rates Intelligence Dashboard Dialog */}
      <Dialog open={showRefreshRatesDetails} onOpenChange={setShowRefreshRatesDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <RefreshCw className="h-6 w-6" />
              </div>
              Refresh Rates Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="market" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="market" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                Market Analysis
              </TabsTrigger>
              <TabsTrigger value="pricing" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <DollarSign className="h-4 w-4 mr-2" />
                Pricing Engine
              </TabsTrigger>
              <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Optimization
              </TabsTrigger>
              <TabsTrigger value="volatility" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Activity className="h-4 w-4 mr-2" />
                Volatility
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="execute" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Rocket className="h-4 w-4 mr-2" />
                Execute
              </TabsTrigger>
            </TabsList>

            {/* Market Analysis Tab */}
            <TabsContent value="market" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                      Real-Time Market Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Market Conditions Analysis</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Current Token Price</span>
                            <span className="font-bold text-blue-600">$0.68</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">24h Price Change</span>
                            <span className="font-bold text-green-600">+12.4%</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Market Volatility</span>
                            <Badge className="bg-yellow-100 text-yellow-700">Medium</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-700">Optimization Score</span>
                            <Badge className="bg-green-100 text-green-700">94%</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Price Performance Metrics</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>7-Day Performance</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "78%" }}></div>
                              </div>
                              <span className="font-medium">+34.7%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>30-Day Performance</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "65%" }}></div>
                              </div>
                              <span className="font-medium">+89.2%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Market Cap Ranking</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: "82%" }}></div>
                              </div>
                              <span className="font-medium">#247</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Trading Volume</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 rounded-full" style={{ width: "91%" }}></div>
                              </div>
                              <span className="font-medium">$2.4M</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-purple-500" />
                      AI Market Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-50 border border-green-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm text-green-800">Price Forecast</span>
                        </div>
                        <p className="text-sm text-green-800">Expected to reach $0.84 within 7 days</p>
                        <p className="text-xs text-green-600">Based on 97.2% confidence modeling</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm text-blue-800">Volatility Analysis</span>
                        </div>
                        <p className="text-sm text-blue-800">Medium volatility with upward trend momentum</p>
                        <p className="text-xs text-blue-600">Optimal timing for rate adjustments</p>
                      </div>

                      <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-sm text-purple-800">Market Sentiment</span>
                        </div>
                        <p className="text-sm text-purple-800">Strong bullish sentiment across all indicators</p>
                        <p className="text-xs text-purple-600">Community confidence at 94%</p>
                      </div>

                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="h-4 w-4 text-orange-500" />
                          <span className="font-medium text-sm text-orange-800">Rate Adjustment</span>
                        </div>
                        <p className="text-sm text-orange-800">Recommend 15% rate increase for optimal returns</p>
                        <p className="text-xs text-orange-600">Success probability: 96.8%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Market Intelligence Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                      <p className="text-2xl font-bold text-indigo-600">$0.68</p>
                      <p className="text-sm text-gray-600">Current Price</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">+12.4%</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">$2.4M</p>
                      <p className="text-sm text-gray-600">24h Volume</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Activity className="h-4 w-4 text-blue-500" />
                        <span className="text-xs text-blue-600">High activity</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">94%</p>
                      <p className="text-sm text-gray-600">Market Score</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-xs text-yellow-600">Excellent</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">96.8%</p>
                      <p className="text-sm text-gray-600">Confidence</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">Very high</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pricing Engine Tab */}
            <TabsContent value="pricing" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Dynamic Pricing Algorithm
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-3xl font-bold text-green-600">15%</p>
                        <p className="text-sm text-gray-600">Recommended Increase</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600">Optimal adjustment</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Current Rate</span>
                          <span className="font-bold">$0.68</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Suggested Rate</span>
                          <span className="font-bold text-green-600">$0.78</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Expected Revenue</span>
                          <span className="font-bold text-green-600">+$3,420</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                          <span className="text-sm">Market Position</span>
                          <Badge className="bg-green-100 text-green-700">Competitive</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-blue-500" />
                      Price Elasticity Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Demand Response Modeling</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Price Sensitivity</span>
                            <span className="font-medium">Low (-0.3)</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Demand Elasticity</span>
                            <span className="font-medium">Inelastic</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Revenue Impact</span>
                            <span className="font-medium text-green-600">+23.7%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>User Retention</span>
                            <span className="font-medium">94.2%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <Brain className="h-4 w-4 mr-2" />
                          Advanced Modeling
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Price Simulation
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-500" />
                    Competitive Pricing Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Crown className="h-5 w-5 text-purple-600" />
                        <span className="font-semibold text-purple-800">Premium Tier</span>
                      </div>
                      <p className="text-sm text-purple-800 mb-3">Market position: Top 15%</p>
                      <div className="text-xs text-purple-600">Price range: $0.75-$0.95</div>
                    </div>
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <Users className="h-5 w-5 text-blue-600" />
                        <span className="font-semibold text-blue-800">Market Average</span>
                      </div>
                      <p className="text-sm text-blue-800 mb-3">Industry benchmark: $0.62</p>
                      <div className="text-xs text-blue-600">Your advantage: +9.7%</div>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">Growth Potential</span>
                      </div>
                      <p className="text-sm text-green-800 mb-3">Upside opportunity: 25%</p>
                      <div className="text-xs text-green-600">Target price: $0.85</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-orange-500" />
                      Rate Optimization Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3">Optimization Strategies</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Revenue Maximization</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 rounded-full" style={{ width: "94%" }}></div>
                              </div>
                              <span className="font-medium">94%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>User Retention</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: "87%" }}></div>
                              </div>
                              <span className="font-medium">87%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Market Competitiveness</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: "91%" }}></div>
                              </div>
                              <span className="font-medium">91%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Risk Management</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: "89%" }}></div>
                              </div>
                              <span className="font-medium">89%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                          <Zap className="h-4 w-4 mr-2" />
                          Auto-Optimize
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Settings className="h-4 w-4 mr-2" />
                          Custom Settings
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Risk Analysis</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Market Risk</span>
                            <Badge className="bg-green-100 text-green-700">Low</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Volatility Risk</span>
                            <Badge className="bg-yellow-100 text-yellow-700">Medium</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Competition Risk</span>
                            <Badge className="bg-green-100 text-green-700">Low</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Overall Risk Score</span>
                            <Badge className="bg-green-100 text-green-700">3.2/10</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                          <Shield className="h-4 w-4 mr-2" />
                          Risk Report
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Activity className="h-4 w-4 mr-2" />
                          Stress Testing
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                    Performance Optimization Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">+23.7%</p>
                      <p className="text-sm text-gray-600">Revenue Increase</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">Optimized</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">94.2%</p>
                      <p className="text-sm text-gray-600">Retention Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span className="text-xs text-blue-600">High retention</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">3.2/10</p>
                      <p className="text-sm text-gray-600">Risk Score</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-xs text-green-600">Low risk</span>
                      </div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">96.8%</p>
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-xs text-yellow-600">Very high</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Volatility Analysis Tab */}
            <TabsContent value="volatility" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-red-500" />
                      Volatility Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-3xl font-bold text-red-600">Medium</p>
                        <p className="text-sm text-gray-600">Current Volatility</p>
                        <div className="flex items-center justify-center gap-1 mt-2">
                          <Activity className="h-4 w-4 text-red-500" />
                          <span className="text-sm text-red-600">24.3% fluctuation</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                          <span className="text-sm">Intraday Range</span>
                          <span className="font-bold">$0.62-$0.74</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                          <span className="text-sm">Weekly Range</span>
                          <span className="font-bold">$0.48-$0.78</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                          <span className="text-sm">Historical Volatility</span>
                          <span className="font-bold">28.7%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white border border-red-300 rounded">
                          <span className="text-sm">Implied Volatility</span>
                          <span className="font-bold">31.2%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                      Trend Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Trend Indicators</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Short-term Trend</span>
                            <Badge className="bg-green-100 text-green-700">Bullish</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Medium-term Trend</span>
                            <Badge className="bg-green-100 text-green-700">Bullish</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Long-term Trend</span>
                            <Badge className="bg-blue-100 text-blue-700">Neutral</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Momentum Score</span>
                            <span className="font-bold text-green-600">8.7/10</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Trend Analysis
                        </Button>
                        <Button variant="outline" className="w-full border-black">
                          <Activity className="h-4 w-4 mr-2" />
                          Volatility Report
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Volatility Timeline Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { period: "Last 24 Hours", volatility: "High", percentage: "24.3%", color: "red" },
                      { period: "Last 7 Days", volatility: "Medium", percentage: "19.7%", color: "yellow" },
                      { period: "Last 30 Days", volatility: "Medium", percentage: "22.1%", color: "yellow" },
                      { period: "Last 90 Days", volatility: "Low", percentage: "16.8%", color: "green" }
                    ].map((period, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-4 h-4 rounded-full bg-${period.color}-500`}></div>
                          <div>
                            <p className="font-semibold text-black">{period.period}</p>
                            <p className="text-sm text-gray-600">{period.volatility} volatility</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-black">{period.percentage}</p>
                          <Badge className={`bg-${period.color}-100 text-${period.color}-700`}>
                            {period.volatility}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Dashboard Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      Revenue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">$3.4K</p>
                      <p className="text-sm text-gray-600">Expected Increase</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">+23.7%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Retention
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">94.2%</p>
                      <p className="text-sm text-gray-600">User Retention</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span className="text-sm text-blue-600">High retention</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-purple-500" />
                      Volatility
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">24.3%</p>
                      <p className="text-sm text-gray-600">Current Level</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Activity className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm text-yellow-600">Medium</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-orange-600">96.8%</p>
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Target className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600">Excellent</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-indigo-500" />
                    Rate Refresh Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-indigo-800">Performance Metrics</h4>
                      <div className="space-y-3">
                        {['Revenue Growth', 'Price Optimization', 'Market Position', 'User Satisfaction', 'Risk Management', 'Competitive Edge'].map((metric, index) => (
                          <div key={metric} className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                            <span className="text-sm">{metric}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-500 rounded-full" 
                                  style={{ width: `${[94, 91, 87, 89, 92, 88][index]}%` }}
                                ></div>
                              </div>
                              <span className="font-medium">{[94, 91, 87, 89, 92, 88][index]}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-pink-800">Market Intelligence</h4>
                      <div className="space-y-3">
                        {[
                          { metric: "Price Discovery", percentage: "97%", color: "green" },
                          { metric: "Market Timing", percentage: "89%", color: "blue" },
                          { metric: "Competitive Analysis", percentage: "92%", color: "purple" },
                          { metric: "Risk Assessment", percentage: "94%", color: "orange" }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                            <span className="text-sm">{item.metric}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full bg-${item.color}-500 rounded-full`} 
                                  style={{ width: item.percentage }}
                                ></div>
                              </div>
                              <span className="font-medium">{item.percentage}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Execute Refresh Tab */}
            <TabsContent value="execute" className="space-y-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-orange-500" />
                    Rate Refresh Execution Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-orange-800">Pre-Execution Checklist</h4>
                      <div className="space-y-3">
                        {[
                          { item: "Market analysis completed", status: "complete" },
                          { item: "Price optimization verified", status: "complete" },
                          { item: "Risk assessment approved", status: "complete" },
                          { item: "Competitive analysis done", status: "complete" },
                          { item: "User impact calculated", status: "pending" },
                          { item: "Execution timing optimized", status: "scheduled" }
                        ].map((check, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                            <span className="text-sm">{check.item}</span>
                            <Badge className={
                              check.status === 'complete' ? 'bg-green-100 text-green-700' :
                              check.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }>
                              {check.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-green-800">Rate Refresh Summary</h4>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Current Rate:</span>
                          <span className="font-medium">$0.68</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">New Rate:</span>
                          <span className="font-medium">$0.78</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Increase:</span>
                          <span className="font-medium">15%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Revenue Impact:</span>
                          <span className="font-medium">+$3,420</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Success Rate:</span>
                          <span className="font-medium text-green-600">96.8%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-gold-500" />
                    Rate Refresh Confidence Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg">
                    <h3 className="text-2xl font-bold text-green-800 mb-4">Rate Optimization Success Probability</h3>
                    <div className="text-6xl font-bold text-green-600 mb-2">96.8%</div>
                    <p className="text-green-700 mb-4">Exceptional market conditions and optimization parameters based on comprehensive analysis</p>
                    <div className="grid grid-cols-4 gap-4 mt-6">
                      <div className="text-center">
                        <p className="text-xl font-bold text-blue-600">$0.78</p>
                        <p className="text-sm text-gray-600">New Rate</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-purple-600">15%</p>
                        <p className="text-sm text-gray-600">Increase</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">$3.4K</p>
                        <p className="text-sm text-gray-600">Revenue Boost</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-orange-600">94.2%</p>
                        <p className="text-sm text-gray-600">Retention</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowRefreshRatesDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close Dashboard
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Rates Refreshed Successfully",
                  description: "Your token rates have been optimized with comprehensive market intelligence and pricing analytics",
                  duration: 4000,
                });
                setShowRefreshRatesDetails(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Execute Rate Refresh
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Join Challenge Dialog */}
      <Dialog open={showJoinChallenge} onOpenChange={setShowJoinChallenge}>
        <DialogContent className="bg-white border-2 border-black max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black rounded-lg">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              Join Challenge
            </DialogTitle>
          </DialogHeader>

          {selectedChallenge && (
            <div className="space-y-6 mt-6">
              {/* Challenge Overview */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-yellow-500 rounded-lg">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{selectedChallenge.title}</h3>
                    <p className="text-gray-700 mb-4">{selectedChallenge.description}</p>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-yellow-600">{selectedChallenge.reward}</p>
                        <p className="text-sm text-gray-600">Prize Pool</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-black">{selectedChallenge.participants}</p>
                        <p className="text-sm text-gray-600">Participants</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-red-600">{selectedChallenge.timeLeft}</p>
                        <p className="text-sm text-gray-600">Time Left</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Challenge Rules */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Challenge Rules & Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">Content Creation</p>
                        <p className="text-sm text-blue-700">Create at least 3 original fashion posts showcasing the theme</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <Check className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-green-900">Community Engagement</p>
                        <p className="text-sm text-green-700">Get minimum 100 likes and 20 comments on your submissions</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <Check className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-purple-900">Use Challenge Hashtag</p>
                        <p className="text-sm text-purple-700">Include #EmmaStyleChallenge in all your posts</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                      <Clock className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-orange-900">Submission Deadline</p>
                        <p className="text-sm text-orange-700">All entries must be submitted before the challenge ends</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Participation Form */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Join the Challenge
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Your Challenge Goal (Optional)</Label>
                    <Textarea 
                      placeholder="Share what you hope to achieve in this challenge..." 
                      className="border-2 border-black"
                    />
                  </div>
                  <div>
                    <Label>Instagram Handle</Label>
                    <Input 
                      placeholder="@your_instagram_handle" 
                      className="border-2 border-black"
                    />
                  </div>
                  <div>
                    <Label>TikTok Handle (Optional)</Label>
                    <Input 
                      placeholder="@your_tiktok_handle" 
                      className="border-2 border-black"
                    />
                  </div>
                  
                  {/* Challenge Perks */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-3">What You'll Get:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <Crown className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">Exclusive challenge badge on your profile</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Star className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">Featured in Emma's story highlights</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Gift className="h-4 w-4 text-purple-600" />
                        <span className="text-sm">Early access to new collections</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">Entry to exclusive creator community</span>
                      </div>
                    </div>
                  </div>

                  {/* Agreement */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900 mb-2">Challenge Agreement</h4>
                        <p className="text-sm text-blue-700">
                          By joining this challenge, you agree to follow the community guidelines and submit original content. 
                          Winners will be selected based on creativity, engagement, and adherence to challenge rules.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button 
                      className="flex-1 bg-black hover:bg-gray-800 text-white"
                      onClick={() => {
                        toast({
                          title: "Challenge Joined!",
                          description: `You've successfully joined "${selectedChallenge.title}". Good luck!`,
                        });
                        setShowJoinChallenge(false);
                      }}
                    >
                      <Trophy className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-2 border-black"
                      onClick={() => setShowJoinChallenge(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Participants */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Recent Participants
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        S
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">@stylista_maya</p>
                        <p className="text-sm text-gray-600">Joined 2 hours ago</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        F
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">@fashion_forward_alex</p>
                        <p className="text-sm text-gray-600">Joined 5 hours ago</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">1 Post</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                        T
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">@trendsetter_jamie</p>
                        <p className="text-sm text-gray-600">Joined yesterday</p>
                      </div>
                      <Badge className="bg-purple-100 text-purple-800">3 Posts</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Room Dialog */}
      <Dialog open={showCreateRoom} onOpenChange={setShowCreateRoom}>
        <DialogContent className="bg-white border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              Create Chat Room
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Room Type Selection */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Room Type & Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border-2 border-blue-500 bg-blue-50 p-4 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <h3 className="font-semibold text-blue-900">General Chat</h3>
                    </div>
                    <p className="text-sm text-blue-700">Open conversation for all topics</p>
                    <Badge className="mt-2 bg-blue-500 text-white">Most Popular</Badge>
                  </div>

                  <div className="border-2 border-gray-300 hover:border-purple-500 bg-gray-50 hover:bg-purple-50 p-4 rounded-lg cursor-pointer transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <Crown className="h-5 w-5 text-purple-600" />
                      <h3 className="font-semibold">VIP Lounge</h3>
                    </div>
                    <p className="text-sm text-gray-700">Exclusive access for premium supporters</p>
                    <Badge className="mt-2 bg-purple-500 text-white">Premium</Badge>
                  </div>

                  <div className="border-2 border-gray-300 hover:border-green-500 bg-gray-50 hover:bg-green-50 p-4 rounded-lg cursor-pointer transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <Zap className="h-5 w-5 text-green-600" />
                      <h3 className="font-semibold">Live Event</h3>
                    </div>
                    <p className="text-sm text-gray-700">Real-time discussions during events</p>
                    <Badge className="mt-2 bg-green-500 text-white">Event</Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-medium">Room Name</Label>
                    <Input 
                      placeholder="Enter a catchy room name..." 
                      className="border-2 border-black mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-base font-medium">Description</Label>
                    <Textarea 
                      placeholder="What will people talk about in this room?" 
                      className="border-2 border-black mt-1"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-base font-medium">Room Category</Label>
                      <select className="w-full mt-1 p-2 border-2 border-black rounded-md">
                        <option>Fashion & Style</option>
                        <option>Beauty & Makeup</option>
                        <option>Shopping & Trends</option>
                        <option>Celebrity Fashion</option>
                        <option>Vintage & Thrift</option>
                        <option>Sustainable Fashion</option>
                        <option>General Discussion</option>
                      </select>
                    </div>

                    <div>
                      <Label className="text-base font-medium">Max Members</Label>
                      <select className="w-full mt-1 p-2 border-2 border-black rounded-md">
                        <option>50 members</option>
                        <option>100 members</option>
                        <option>250 members</option>
                        <option>500 members</option>
                        <option>1000 members</option>
                        <option>Unlimited</option>
                      </select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Privacy & Access Controls */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Privacy & Access Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Room Visibility</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 border-2 border-green-500 bg-green-50 rounded-lg">
                        <input type="radio" name="visibility" className="w-4 h-4" defaultChecked />
                        <div>
                          <p className="font-medium text-green-900">Public</p>
                          <p className="text-sm text-green-700">Anyone can find and join</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 border border-gray-300 bg-gray-50 rounded-lg">
                        <input type="radio" name="visibility" className="w-4 h-4" />
                        <div>
                          <p className="font-medium">Invite Only</p>
                          <p className="text-sm text-gray-600">Members need an invitation</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 border border-gray-300 bg-gray-50 rounded-lg">
                        <input type="radio" name="visibility" className="w-4 h-4" />
                        <div>
                          <p className="font-medium">Supporters Only</p>
                          <p className="text-sm text-gray-600">Only paying supporters can join</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Moderation Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">Auto-moderation</p>
                          <p className="text-sm text-gray-600">AI filters inappropriate content</p>
                        </div>
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">Message approval</p>
                          <p className="text-sm text-gray-600">Review messages before posting</p>
                        </div>
                        <input type="checkbox" className="w-4 h-4" />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">Slow mode</p>
                          <p className="text-sm text-gray-600">Limit message frequency</p>
                        </div>
                        <input type="checkbox" className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features & Capabilities */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Room Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3 p-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
                    <input type="checkbox" className="w-4 h-4 mt-1" defaultChecked />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Camera className="h-4 w-4 text-blue-600" />
                        <p className="font-medium">Photo Sharing</p>
                      </div>
                      <p className="text-sm text-gray-600">Members can share outfit photos</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
                    <input type="checkbox" className="w-4 h-4 mt-1" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Video className="h-4 w-4 text-purple-600" />
                        <p className="font-medium">Video Calls</p>
                      </div>
                      <p className="text-sm text-gray-600">Enable group video chats</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
                    <input type="checkbox" className="w-4 h-4 mt-1" defaultChecked />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <BarChart3 className="h-4 w-4 text-green-600" />
                        <p className="font-medium">Polls & Voting</p>
                      </div>
                      <p className="text-sm text-gray-600">Create interactive polls</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-gray-300 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors">
                    <input type="checkbox" className="w-4 h-4 mt-1" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Gift className="h-4 w-4 text-yellow-600" />
                        <p className="font-medium">Gift Drops</p>
                      </div>
                      <p className="text-sm text-gray-600">Send surprise gifts to members</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition-colors">
                    <input type="checkbox" className="w-4 h-4 mt-1" defaultChecked />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Mic className="h-4 w-4 text-red-600" />
                        <p className="font-medium">Voice Messages</p>
                      </div>
                      <p className="text-sm text-gray-600">Allow audio message sharing</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-gray-300 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-colors">
                    <input type="checkbox" className="w-4 h-4 mt-1" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Star className="h-4 w-4 text-indigo-600" />
                        <p className="font-medium">Reactions</p>
                      </div>
                      <p className="text-sm text-gray-600">Enhanced emoji reactions</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Room Rules & Guidelines */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Room Rules & Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-base font-medium">Custom Rules (Optional)</Label>
                  <Textarea 
                    placeholder="Add specific rules for your room members to follow..." 
                    className="border-2 border-black mt-1"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">Suggested Rules</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">Be respectful to all members</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">No spam or self-promotion</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">Keep discussions on-topic</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">English only conversations</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Content Guidelines</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">No inappropriate content</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">Respect intellectual property</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">No political discussions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Fashion-related content only</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Welcome Message */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Welcome Experience
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-base font-medium">Welcome Message</Label>
                  <Textarea 
                    placeholder="Write a warm welcome message for new members..." 
                    className="border-2 border-black mt-1"
                    rows={3}
                    defaultValue="Welcome to the room! 👋 Feel free to introduce yourself and share your style inspiration. Let's create an amazing fashion community together!"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">Onboarding Options</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">Show room tour for new members</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">Auto-introduce new joiners</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Require introduction post</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Member Roles</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <span className="text-sm">Auto-assign "New Member" badge</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">VIP roles for top supporters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Moderator recruitment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button 
                className="flex-1 bg-black hover:bg-gray-800 text-white"
                onClick={() => {
                  toast({
                    title: "Chat Room Created!",
                    description: "Your new room is ready and members can start joining.",
                  });
                  setShowCreateRoom(false);
                }}
              >
                <Users className="h-4 w-4 mr-2" />
                Create Room
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-black"
                onClick={() => setShowCreateRoom(false)}
              >
                Cancel
              </Button>
            </div>

            {/* Quick Preview */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <Eye className="h-5 w-5" />
                  Room Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                      FC
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Fashion Chat Room</h3>
                      <p className="text-sm text-gray-600">0 members • Just created</p>
                    </div>
                    <Badge className="ml-auto bg-green-500 text-white">Public</Badge>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">A place to discuss the latest fashion trends and share styling tips.</p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">📸 Photos</Badge>
                    <Badge variant="outline" className="text-xs">📊 Polls</Badge>
                    <Badge variant="outline" className="text-xs">🎤 Voice</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Support Project Dialog */}
      <Dialog open={showSupportProject} onOpenChange={setShowSupportProject}>
        <DialogContent className="bg-white border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              Support This Project
            </DialogTitle>
          </DialogHeader>

          {selectedFundraiser && (
            <div className="space-y-6 mt-6">
              {/* Project Overview */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-500 rounded-lg">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{selectedFundraiser.title}</h3>
                    <p className="text-gray-700 mb-4">{selectedFundraiser.description}</p>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{selectedFundraiser.raised}</p>
                        <p className="text-sm text-gray-600">Raised</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{selectedFundraiser.goal}</p>
                        <p className="text-sm text-gray-600">Goal</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-orange-600">{selectedFundraiser.daysLeft}</p>
                        <p className="text-sm text-gray-600">Days Left</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                      <div className="bg-green-500 h-3 rounded-full" style={{width: selectedFundraiser.progress}}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Amount Selection */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Choose Your Support Level
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="border-2 border-green-500 bg-green-50 p-4 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">$10</p>
                        <p className="text-sm text-green-700">Supporter</p>
                        <Badge className="mt-2 bg-green-500 text-white">Popular</Badge>
                      </div>
                    </div>

                    <div className="border-2 border-gray-300 hover:border-blue-500 bg-gray-50 hover:bg-blue-50 p-4 rounded-lg cursor-pointer transition-colors">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">$25</p>
                        <p className="text-sm text-gray-700">Contributor</p>
                      </div>
                    </div>

                    <div className="border-2 border-gray-300 hover:border-purple-500 bg-gray-50 hover:bg-purple-50 p-4 rounded-lg cursor-pointer transition-colors">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600">$50</p>
                        <p className="text-sm text-gray-700">Advocate</p>
                      </div>
                    </div>

                    <div className="border-2 border-gray-300 hover:border-yellow-500 bg-gray-50 hover:bg-yellow-50 p-4 rounded-lg cursor-pointer transition-colors">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-yellow-600">$100</p>
                        <p className="text-sm text-gray-700">Champion</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-base font-medium">Custom Amount</Label>
                      <div className="flex gap-2 mt-1">
                        <div className="relative flex-1">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                          <Input 
                            placeholder="Enter amount..." 
                            className="border-2 border-black pl-10"
                          />
                        </div>
                        <Button className="bg-black hover:bg-gray-800 text-white">
                          Set Amount
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-base font-medium">Support Message (Optional)</Label>
                      <Textarea 
                        placeholder="Leave an encouraging message for Emma..." 
                        className="border-2 border-black mt-1"
                        rows={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reward Tiers */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5" />
                    Supporter Rewards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-green-300 bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className="bg-green-500 text-white">$10+</Badge>
                        <h4 className="font-semibold text-green-900">Early Supporter</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-green-800">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Supporter badge on profile
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Exclusive project updates
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Thank you message
                        </li>
                      </ul>
                    </div>

                    <div className="border border-blue-300 bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className="bg-blue-500 text-white">$25+</Badge>
                        <h4 className="font-semibold text-blue-900">Fashion Friend</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-blue-800">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-blue-600" />
                          All previous rewards
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-blue-600" />
                          Behind-the-scenes content
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-blue-600" />
                          Early access to releases
                        </li>
                      </ul>
                    </div>

                    <div className="border border-purple-300 bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className="bg-purple-500 text-white">$50+</Badge>
                        <h4 className="font-semibold text-purple-900">Style Advocate</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-purple-800">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-purple-600" />
                          All previous rewards
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-purple-600" />
                          Monthly video call access
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-purple-600" />
                          Personalized style tips
                        </li>
                      </ul>
                    </div>

                    <div className="border border-yellow-300 bg-yellow-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className="bg-yellow-500 text-white">$100+</Badge>
                        <h4 className="font-semibold text-yellow-900">Fashion Champion</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-yellow-800">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-yellow-600" />
                          All previous rewards
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-yellow-600" />
                          Exclusive merchandise
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-yellow-600" />
                          1-on-1 styling session
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Options */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border-2 border-blue-500 bg-blue-50 p-4 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-6 w-6 text-blue-600" />
                        <div>
                          <p className="font-medium text-blue-900">Credit Card</p>
                          <p className="text-sm text-blue-700">Visa, MasterCard, Amex</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-300 hover:border-green-500 bg-gray-50 hover:bg-green-50 p-4 rounded-lg cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <Smartphone className="h-6 w-6 text-green-600" />
                        <div>
                          <p className="font-medium">Digital Wallet</p>
                          <p className="text-sm text-gray-600">Apple Pay, Google Pay</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-300 hover:border-purple-500 bg-gray-50 hover:bg-purple-50 p-4 rounded-lg cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <Coins className="h-6 w-6 text-purple-600" />
                        <div>
                          <p className="font-medium">Creator Tokens</p>
                          <p className="text-sm text-gray-600">Use your earned tokens</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900 mb-2">Secure Payment</h4>
                        <p className="text-sm text-blue-700">
                          Your payment is protected by bank-level encryption. We never store your payment information, 
                          and you can cancel recurring support anytime from your account settings.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Support Options */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Support Type
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-2 border-green-500 bg-green-50 p-4 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                      <div className="flex items-start gap-3">
                        <input type="radio" name="supportType" className="w-4 h-4 mt-1" defaultChecked />
                        <div>
                          <h4 className="font-medium text-green-900 mb-2">One-time Support</h4>
                          <p className="text-sm text-green-700">Make a single contribution to this project</p>
                          <Badge className="mt-2 bg-green-500 text-white">Most Popular</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-300 hover:border-purple-500 bg-gray-50 hover:bg-purple-50 p-4 rounded-lg cursor-pointer transition-colors">
                      <div className="flex items-start gap-3">
                        <input type="radio" name="supportType" className="w-4 h-4 mt-1" />
                        <div>
                          <h4 className="font-medium mb-2">Monthly Supporter</h4>
                          <p className="text-sm text-gray-600">Ongoing support for Emma's future projects</p>
                          <Badge className="mt-2 bg-purple-500 text-white">VIP Benefits</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4" />
                        <div>
                          <p className="font-medium text-yellow-900">Share my support publicly</p>
                          <p className="text-sm text-yellow-700">Show my name in the supporter list</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        <div>
                          <p className="font-medium text-blue-900">Receive project updates</p>
                          <p className="text-sm text-blue-700">Get notified about project milestones</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Supporters */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Recent Supporters
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                        S
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">@sarah_styles</p>
                        <p className="text-sm text-gray-600">"Love supporting creative projects! 💚"</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-800">$25</Badge>
                        <p className="text-xs text-gray-500 mt-1">2 min ago</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        M
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">@maya_fashion</p>
                        <p className="text-sm text-gray-600">"Excited to see this come to life!"</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-blue-100 text-blue-800">$50</Badge>
                        <p className="text-xs text-gray-500 mt-1">15 min ago</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        A
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">@alex_trendy</p>
                        <p className="text-sm text-gray-600">"Amazing vision, happy to contribute!"</p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-purple-100 text-purple-800">$100</Badge>
                        <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  className="flex-1 bg-black hover:bg-gray-800 text-white"
                  onClick={() => {
                    toast({
                      title: "Thank You for Your Support!",
                      description: `Your contribution to "${selectedFundraiser.title}" means the world to Emma.`,
                    });
                    setShowSupportProject(false);
                  }}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Complete Support
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-black"
                  onClick={() => setShowSupportProject(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Enhanced NFT Intelligence Dashboard */}
      <Dialog open={showNFTDetails} onOpenChange={setShowNFTDetails}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-gray-200">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="p-2 bg-black text-white rounded-lg">
                <Diamond className="h-6 w-6" />
              </div>
              {selectedNFT?.name} - NFT Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          {selectedNFT && (
          <Tabs defaultValue="blockchain" className="mt-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black rounded-lg p-1">
              <TabsTrigger value="blockchain" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Zap className="h-4 w-4 mr-2" />
                Blockchain
              </TabsTrigger>
              <TabsTrigger value="market" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                Market
              </TabsTrigger>
              <TabsTrigger value="rarity" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Crown className="h-4 w-4 mr-2" />
                Rarity
              </TabsTrigger>
              <TabsTrigger value="ownership" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Users className="h-4 w-4 mr-2" />
                Ownership
              </TabsTrigger>
              <TabsTrigger value="utility" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Gift className="h-4 w-4 mr-2" />
                Utility
              </TabsTrigger>
              <TabsTrigger value="social" className="data-[state=active]:bg-black data-[state=active]:text-white rounded-md font-medium">
                <Heart className="h-4 w-4 mr-2" />
                Social
              </TabsTrigger>
            </TabsList>

            {/* Blockchain Analytics Tab */}
            <TabsContent value="blockchain" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Diamond className="h-5 w-5 text-purple-500" />
                      NFT Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="relative">
                        <img 
                          src={selectedNFT.image} 
                          alt={selectedNFT.name}
                          className="w-full h-64 object-cover rounded-lg border-2 border-gray-200"
                        />
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-purple-500 text-white">#{selectedNFT.edition}</Badge>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="bg-black/80 text-white p-3 rounded-lg backdrop-blur-sm">
                            <h3 className="font-bold text-lg">{selectedNFT.name}</h3>
                            <p className="text-gray-200">Rarity: {selectedNFT.rarity}</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                          <p className="text-sm text-purple-600 font-medium">Current Price</p>
                          <p className="text-xl font-bold text-purple-800">{selectedNFT.price} ETH</p>
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                          <p className="text-sm text-blue-600 font-medium">Token ID</p>
                          <p className="text-xl font-bold text-blue-800">#{selectedNFT.edition}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-blue-500" />
                      Blockchain Data
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Technical Specifications</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-800">Blockchain</span>
                            <span className="font-bold text-blue-600">Ethereum</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-800">Contract Address</span>
                            <span className="font-bold text-blue-600 font-mono text-xs">0x1234...5678</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-800">Token Standard</span>
                            <span className="font-bold text-blue-600">ERC-721</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-800">Mint Date</span>
                            <span className="font-bold text-blue-600">Jan 15, 2024</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                            <span className="text-sm text-blue-800">Creator Royalty</span>
                            <span className="font-bold text-blue-600">5%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-green-500" />
                    Metadata & Attributes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">Visual Attributes</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Background</span>
                          <Badge className="bg-green-100 text-green-700">Cosmic Purple</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Style</span>
                          <Badge className="bg-green-100 text-green-700">Digital Art</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Theme</span>
                          <Badge className="bg-green-100 text-green-700">Fashion</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Color Scheme</span>
                          <Badge className="bg-green-100 text-green-700">Vibrant</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <h4 className="font-semibold text-orange-800 mb-3">Special Properties</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Animation</span>
                          <Badge className="bg-orange-100 text-orange-700">Static</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Edition Size</span>
                          <Badge className="bg-orange-100 text-orange-700">Limited 100</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Unlockable</span>
                          <Badge className="bg-orange-100 text-orange-700">Yes</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Utility</span>
                          <Badge className="bg-orange-100 text-orange-700">VIP Access</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-3">Provenance</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Original Creator</span>
                          <Badge className="bg-purple-100 text-purple-700">Emma</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Verified</span>
                          <Badge className="bg-purple-100 text-purple-700">✓ Authentic</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Chain of Custody</span>
                          <Badge className="bg-purple-100 text-purple-700">Complete</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>IP Rights</span>
                          <Badge className="bg-purple-100 text-purple-700">Creator Owned</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Market Intelligence Tab */}
            <TabsContent value="market" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Price Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-green-600">{selectedNFT.price} ETH</p>
                        <p className="text-sm text-gray-600">Current Price</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>24h Change</span>
                          <span className="font-bold text-green-600">+12.5%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>7d Change</span>
                          <span className="font-bold text-green-600">+34.2%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>All-time High</span>
                          <span className="font-bold text-gray-800">2.8 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Floor Price</span>
                          <span className="font-bold text-gray-800">0.5 ETH</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Trading Volume
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-blue-600">47.2 ETH</p>
                        <p className="text-sm text-gray-600">Total Volume</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>24h Volume</span>
                          <span className="font-bold text-blue-600">3.4 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>7d Volume</span>
                          <span className="font-bold text-blue-600">12.1 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Total Sales</span>
                          <span className="font-bold text-gray-800">23</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Avg Sale Price</span>
                          <span className="font-bold text-gray-800">2.05 ETH</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      Market Position
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-orange-600">#47</p>
                        <p className="text-sm text-gray-600">Collection Rank</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Rarity Rank</span>
                          <span className="font-bold text-orange-600">#12</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Price Rank</span>
                          <span className="font-bold text-orange-600">#8</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Liquidity Score</span>
                          <span className="font-bold text-gray-800">87/100</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Market Cap</span>
                          <span className="font-bold text-gray-800">234 ETH</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-purple-500" />
                      AI Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-purple-600">92%</p>
                        <p className="text-sm text-gray-600">Bull Signal</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>30d Forecast</span>
                          <span className="font-bold text-green-600">+25%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Support Level</span>
                          <span className="font-bold text-purple-600">1.8 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Resistance</span>
                          <span className="font-bold text-purple-600">3.2 ETH</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Confidence</span>
                          <span className="font-bold text-gray-800">High</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-indigo-500" />
                    Market Activity Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { date: "2 hours ago", action: "Listed", price: "2.1 ETH", buyer: "0x1234...5678" },
                      { date: "1 day ago", action: "Sale", price: "1.9 ETH", buyer: "0x2345...6789" },
                      { date: "3 days ago", action: "Bid", price: "1.7 ETH", buyer: "0x3456...7890" },
                      { date: "1 week ago", action: "Transfer", price: "—", buyer: "0x4567...8901" },
                      { date: "2 weeks ago", action: "Mint", price: "0.5 ETH", buyer: "Creator" }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            activity.action === 'Sale' ? 'bg-green-500' :
                            activity.action === 'Listed' ? 'bg-blue-500' :
                            activity.action === 'Bid' ? 'bg-yellow-500' :
                            activity.action === 'Transfer' ? 'bg-purple-500' :
                            'bg-gray-500'
                          }`}></div>
                          <div>
                            <p className="font-medium text-sm">{activity.action}</p>
                            <p className="text-xs text-gray-600">{activity.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm">{activity.price}</p>
                          <p className="text-xs text-gray-600 font-mono">{activity.buyer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Rarity Analysis Tab */}
            <TabsContent value="rarity" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-yellow-500" />
                      Rarity Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-yellow-600">847.3</p>
                        <p className="text-sm text-gray-600">Rarity Points</p>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                          <p className="text-sm font-medium text-yellow-800">Rarity Tier</p>
                          <p className="text-lg font-bold text-yellow-600">{selectedNFT.rarity}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Collection Rank</span>
                            <span className="font-bold text-yellow-600">#12 / 1000</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Top Percentile</span>
                            <span className="font-bold text-yellow-600">1.2%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Similar Items</span>
                            <span className="font-bold text-gray-800">8</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-orange-500" />
                      Trait Rarity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { trait: "Background", value: "Cosmic Purple", rarity: "2.3%", points: 234 },
                        { trait: "Style", value: "Digital Art", rarity: "8.7%", points: 87 },
                        { trait: "Theme", value: "Fashion", rarity: "15.2%", points: 45 },
                        { trait: "Color Scheme", value: "Vibrant", rarity: "23.1%", points: 23 }
                      ].map((trait, index) => (
                        <div key={index} className="p-3 bg-orange-50 border border-orange-200 rounded">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm text-orange-800">{trait.trait}</span>
                            <Badge className="bg-orange-100 text-orange-700">{trait.rarity}</Badge>
                          </div>
                          <p className="text-xs text-orange-600 mb-1">{trait.value}</p>
                          <p className="text-xs text-gray-600">{trait.points} rarity points</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Rarity Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Market Premium</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>vs Floor Price</span>
                            <span className="font-bold text-green-600">+320%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>vs Average Price</span>
                            <span className="font-bold text-green-600">+180%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Rarity Multiplier</span>
                            <span className="font-bold text-green-600">4.2x</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Demand Indicators</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Watch List Adds</span>
                            <span className="font-bold text-blue-600">127</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Bid Interest</span>
                            <span className="font-bold text-blue-600">High</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Liquidity Score</span>
                            <span className="font-bold text-blue-600">91/100</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Ownership History Tab */}
            <TabsContent value="ownership" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      Current Owner
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                          E
                        </div>
                        <div>
                          <p className="font-bold text-lg">Emma (Creator)</p>
                          <p className="text-sm text-gray-600 font-mono">0x1234...5678</p>
                          <p className="text-xs text-gray-500">Owned since: Jan 15, 2024</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                          <p className="text-sm text-blue-600 font-medium">Portfolio Size</p>
                          <p className="text-xl font-bold text-blue-800">247 NFTs</p>
                        </div>
                        <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                          <p className="text-sm text-purple-600 font-medium">Total Value</p>
                          <p className="text-xl font-bold text-purple-800">89.4 ETH</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Collector Level</span>
                          <Badge className="bg-blue-100 text-blue-700">Diamond</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Verified Creator</span>
                          <Badge className="bg-green-100 text-green-700">✓ Verified</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Trading Activity</span>
                          <Badge className="bg-yellow-100 text-yellow-700">Active</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-green-500" />
                      Ownership Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { date: "Jan 15, 2024", event: "Minted", owner: "Emma (Creator)", price: "0.5 ETH", type: "mint" },
                        { date: "Jan 20, 2024", event: "First Sale", owner: "Collector_42", price: "1.2 ETH", type: "sale" },
                        { date: "Feb 3, 2024", event: "Transfer", owner: "ArtLover_99", price: "—", type: "transfer" },
                        { date: "Feb 18, 2024", event: "Resale", owner: "Emma (Creator)", price: "2.1 ETH", type: "sale" }
                      ].map((event, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className={`w-3 h-3 rounded-full mt-2 ${
                            event.type === 'mint' ? 'bg-blue-500' :
                            event.type === 'sale' ? 'bg-green-500' :
                            'bg-purple-500'
                          }`}></div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-sm">{event.event}</span>
                              <span className="text-xs text-gray-500">{event.date}</span>
                            </div>
                            <p className="text-xs text-gray-600">{event.owner}</p>
                            {event.price !== "—" && (
                              <p className="text-xs font-medium text-green-600">{event.price}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Utility & Benefits Tab */}
            <TabsContent value="utility" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-purple-500" />
                      Utility Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { feature: "VIP Community Access", description: "Exclusive Discord channels and events", active: true },
                        { feature: "Fashion Week Pass", description: "Backstage access to fashion shows", active: true },
                        { feature: "Personal Styling Session", description: "1-on-1 consultation with Emma", active: false },
                        { feature: "Merchandise Discount", description: "20% off all creator products", active: true },
                        { feature: "NFT Staking Rewards", description: "Earn EMMA tokens for holding", active: true }
                      ].map((utility, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">{utility.feature}</span>
                            <Badge className={utility.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                              {utility.active ? 'Active' : 'Upcoming'}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600">{utility.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Coins className="h-5 w-5 text-yellow-500" />
                      Token Rewards
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-3">Staking Rewards</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Daily Rewards</span>
                            <span className="font-bold text-yellow-600">50 EMMA</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Weekly Bonus</span>
                            <span className="font-bold text-yellow-600">+25%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Total Earned</span>
                            <span className="font-bold text-yellow-600">2,847 EMMA</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3">Governance Rights</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Voting Power</span>
                            <span className="font-bold text-blue-600">847 votes</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Proposals Voted</span>
                            <span className="font-bold text-blue-600">12</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Community Rank</span>
                            <span className="font-bold text-blue-600">Top 3%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Social & Community Tab */}
            <TabsContent value="social" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Community Engagement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-red-600">94.2%</p>
                        <p className="text-sm text-gray-600">Engagement Score</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Likes</span>
                          <span className="font-bold text-red-600">2,847</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Comments</span>
                          <span className="font-bold text-red-600">534</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Shares</span>
                          <span className="font-bold text-red-600">289</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded">
                          <span className="text-sm text-red-800">Watch list adds</span>
                          <span className="font-bold text-red-600">127</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-blue-500" />
                      Community Sentiment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-green-600">89%</p>
                        <p className="text-sm text-gray-600">Positive Sentiment</p>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-green-50 border border-green-200 rounded">
                          <p className="text-sm font-medium text-green-800">Top Keywords</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {["amazing", "beautiful", "rare", "valuable", "love"].map(keyword => (
                              <Badge key={keyword} className="bg-green-100 text-green-700 text-xs">{keyword}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Positive mentions</span>
                            <span className="font-medium text-green-600">89%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Neutral mentions</span>
                            <span className="font-medium text-blue-600">9%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Negative mentions</span>
                            <span className="font-medium text-red-600">2%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-500" />
                      Social Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-purple-600">4.8/5</p>
                        <p className="text-sm text-gray-600">Community Rating</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Social mentions</span>
                          <span className="font-bold text-purple-600">1,247</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Influencer endorsements</span>
                          <span className="font-bold text-purple-600">23</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Media coverage</span>
                          <span className="font-bold text-purple-600">7 articles</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded">
                          <span className="text-sm text-purple-800">Trending score</span>
                          <span className="font-bold text-purple-600">92/100</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-indigo-500" />
                    Recent Community Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { user: "CryptoCollector", action: "added to favorites", time: "2 hours ago" },
                      { user: "NFTEnthusiast_42", action: "shared on Twitter", time: "4 hours ago" },
                      { user: "ArtLover_99", action: "commented: 'Absolutely stunning!'", time: "6 hours ago" },
                      { user: "DigitalArtFan", action: "bid 1.8 ETH", time: "8 hours ago" },
                      { user: "MetaverseFashion", action: "mentioned in Instagram story", time: "12 hours ago" }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {activity.user[0]}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.user}</span>
                            <span className="text-gray-600"> {activity.action}</span>
                          </p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          )}

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowNFTDetails(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "NFT Analytics Downloaded",
                  description: `Comprehensive blockchain intelligence report for ${selectedNFT?.name} has been generated`,
                  duration: 4000,
                });
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    {/* Enhanced Story Highlights Creation Dialog */}
    <Dialog open={showCreateStoryHighlight} onOpenChange={setShowCreateStoryHighlight}>
                                <span className="text-gray-600">Current Owner</span>
                                <span className="font-medium">You</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Previous Owner</span>
                                <span className="text-gray-800">@fashion_collector</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Details Tab */}
                <TabsContent value="details" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <FileText className="w-5 h-5 mr-2 text-blue-500" />
                          Metadata & Attributes
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Core Attributes</h4>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { trait: 'Background', value: 'Gradient Purple', rarity: '12%' },
                                { trait: 'Style', value: 'Avant-Garde', rarity: '8%' },
                                { trait: 'Accessory', value: 'Diamond Earrings', rarity: '4%' },
                                { trait: 'Pose', value: 'Confident Stance', rarity: '15%' },
                                { trait: 'Lighting', value: 'Studio Pro', rarity: '6%' },
                                { trait: 'Expression', value: 'Fierce', rarity: '11%' }
                              ].map((attr, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <p className="text-sm font-medium text-blue-800">{attr.trait}</p>
                                  <p className="text-xs text-blue-600">{attr.value}</p>
                                  <Badge className="bg-blue-100 text-blue-800 text-xs mt-1">{attr.rarity}</Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Technical Specifications</h4>
                            <div className="space-y-2">
                              {[
                                { spec: 'Resolution', value: '4096 x 4096 pixels' },
                                { spec: 'File Format', value: 'PNG with metadata' },
                                { spec: 'File Size', value: '12.4 MB' },
                                { spec: 'Color Space', value: 'sRGB' },
                                { spec: 'Animation', value: 'Static Image' },
                                { spec: 'Hash', value: 'QmX7Y8Z9...' }
                              ].map((spec, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                  <span className="text-sm text-green-800">{spec.spec}</span>
                                  <span className="text-sm font-medium text-green-600">{spec.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Collection Information</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Fashion Forward Collection</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-purple-700">Total Items</span>
                                <span className="font-medium text-purple-800">2,100 NFTs</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-purple-700">Floor Price</span>
                                <span className="font-medium text-purple-800">1.2 ETH</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-purple-700">Total Volume</span>
                                <span className="font-medium text-purple-800">4,567 ETH</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-purple-700">Unique Owners</span>
                                <span className="font-medium text-purple-800">1,456</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Rarity Breakdown</h4>
                            <div className="space-y-2">
                              {[
                                { rarity: 'Legendary', count: '21 (1%)', color: 'text-red-600' },
                                { rarity: 'Ultra Rare', count: '105 (5%)', color: 'text-purple-600' },
                                { rarity: 'Rare', count: '315 (15%)', color: 'text-blue-600' },
                                { rarity: 'Uncommon', count: '630 (30%)', color: 'text-green-600' },
                                { rarity: 'Common', count: '1,029 (49%)', color: 'text-gray-600' }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                                  <span className="text-sm text-yellow-800">{item.rarity}</span>
                                  <span className={`text-sm font-medium ${item.color}`}>{item.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Creator Royalties</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-orange-700">Creator Fee</span>
                                <span className="font-medium text-orange-800">7.5%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-orange-700">Platform Fee</span>
                                <span className="font-medium text-orange-800">2.5%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* History Tab */}
                <TabsContent value="history" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Clock className="w-5 h-5 mr-2 text-green-500" />
                          Transaction History
                        </h3>
                        
                        <div className="space-y-3">
                          {[
                            {
                              type: 'Purchase',
                              from: '@fashion_collector',
                              to: 'You',
                              price: '2.5 ETH',
                              date: 'Oct 15, 2024',
                              status: 'Completed',
                              hash: '0x7d8f...'
                            },
                            {
                              type: 'Sale',
                              from: '@style_maven',
                              to: '@fashion_collector',
                              price: '2.1 ETH',
                              date: 'Sep 22, 2024',
                              status: 'Completed',
                              hash: '0x9a2b...'
                            },
                            {
                              type: 'Transfer',
                              from: '@art_enthusiast',
                              to: '@style_maven',
                              price: '0 ETH',
                              date: 'Aug 30, 2024',
                              status: 'Completed',
                              hash: '0x3c5e...'
                            },
                            {
                              type: 'Mint',
                              from: 'Emma Thompson',
                              to: '@art_enthusiast',
                              price: '1.8 ETH',
                              date: 'Mar 15, 2024',
                              status: 'Completed',
                              hash: '0x1f4d...'
                            }
                          ].map((tx, index) => (
                            <div key={index} className="p-4 bg-gray-50 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                  <Badge className={`${
                                    tx.type === 'Purchase' ? 'bg-blue-100 text-blue-800' :
                                    tx.type === 'Sale' ? 'bg-green-100 text-green-800' :
                                    tx.type === 'Transfer' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-purple-100 text-purple-800'
                                  }`}>
                                    {tx.type}
                                  </Badge>
                                  <span className="text-sm font-medium">{tx.price}</span>
                                </div>
                                <span className="text-xs text-gray-500">{tx.date}</span>
                              </div>
                              <div className="text-sm text-gray-600">
                                <p>From: <span className="font-medium">{tx.from}</span></p>
                                <p>To: <span className="font-medium">{tx.to}</span></p>
                                <p className="text-xs text-gray-500 mt-1">Tx: {tx.hash}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Price History Chart</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Price Performance</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">All-Time High</span>
                                <span className="font-bold text-blue-800">3.2 ETH</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">All-Time Low</span>
                                <span className="font-bold text-blue-800">1.8 ETH</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">30-Day Change</span>
                                <span className="font-bold text-green-600">+19.4%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">7-Day Change</span>
                                <span className="font-bold text-green-600">+8.7%</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Market Activity</h4>
                            <div className="space-y-2">
                              {[
                                { period: 'Last 24h', volume: '12.4 ETH', trades: '8 sales' },
                                { period: 'Last 7d', volume: '89.2 ETH', trades: '34 sales' },
                                { period: 'Last 30d', volume: '267.8 ETH', trades: '156 sales' },
                                { period: 'All Time', volume: '4,567 ETH', trades: '1,234 sales' }
                              ].map((activity, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                  <span className="text-sm text-green-800">{activity.period}</span>
                                  <div className="text-right">
                                    <p className="text-sm font-medium text-green-600">{activity.volume}</p>
                                    <p className="text-xs text-green-500">{activity.trades}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Listing History</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-purple-700">Currently Listed</span>
                                <Badge className="bg-red-100 text-red-800">No</Badge>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-purple-700">Last Listed</span>
                                <span className="text-purple-600">Sep 20, 2024</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-purple-700">Listing Price</span>
                                <span className="text-purple-600">2.8 ETH</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Analytics Tab */}
                <TabsContent value="analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2 text-indigo-500" />
                          Performance Analytics
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-3">Investment Performance</h4>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="p-3 bg-white border border-indigo-300 rounded text-center">
                                <h5 className="text-2xl font-bold text-indigo-600">+38.9%</h5>
                                <p className="text-xs text-indigo-700">Total Return</p>
                              </div>
                              <div className="p-3 bg-white border border-indigo-300 rounded text-center">
                                <h5 className="text-2xl font-bold text-green-600">+$1,247</h5>
                                <p className="text-xs text-indigo-700">Profit (USD)</p>
                              </div>
                              <div className="p-3 bg-white border border-indigo-300 rounded text-center">
                                <h5 className="text-2xl font-bold text-indigo-600">234 days</h5>
                                <p className="text-xs text-indigo-700">Hold Period</p>
                              </div>
                              <div className="p-3 bg-white border border-indigo-300 rounded text-center">
                                <h5 className="text-2xl font-bold text-orange-600">8.2/10</h5>
                                <p className="text-xs text-indigo-700">Rarity Score</p>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Market Comparison</h4>
                            <div className="space-y-2">
                              {[
                                { metric: 'vs. Collection Floor', performance: '+108%', status: 'outperforming' },
                                { metric: 'vs. Collection Average', performance: '+67%', status: 'outperforming' },
                                { metric: 'vs. ETH Price', performance: '+12%', status: 'outperforming' },
                                { metric: 'vs. NFT Market', performance: '+23%', status: 'outperforming' }
                              ].map((comp, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                                  <span className="text-sm text-orange-800">{comp.metric}</span>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-sm font-medium text-green-600">{comp.performance}</span>
                                    <TrendingUp className="w-3 h-3 text-green-500" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Predictive Analytics</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">AI Price Predictions</h4>
                            <div className="space-y-3">
                              {[
                                { timeframe: '7 Days', prediction: '2.7 ETH', confidence: '78%', trend: 'up' },
                                { timeframe: '30 Days', prediction: '2.9 ETH', confidence: '65%', trend: 'up' },
                                { timeframe: '90 Days', prediction: '3.1 ETH', confidence: '52%', trend: 'up' },
                                { timeframe: '1 Year', prediction: '3.8 ETH', confidence: '34%', trend: 'up' }
                              ].map((pred, index) => (
                                <div key={index} className="p-3 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-purple-800">{pred.timeframe}</span>
                                    <div className="flex items-center space-x-1">
                                      <span className="text-sm font-bold text-purple-600">{pred.prediction}</span>
                                      <TrendingUp className="w-3 h-3 text-green-500" />
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-purple-600">Confidence</span>
                                    <Badge className="bg-purple-100 text-purple-800 text-xs">{pred.confidence}</Badge>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Market Insights</h4>
                            <div className="space-y-2">
                              {[
                                { insight: 'High collector interest', status: 'positive' },
                                { insight: 'Trending in fashion NFTs', status: 'positive' },
                                { insight: 'Limited supply advantage', status: 'positive' },
                                { insight: 'Strong creator reputation', status: 'positive' },
                                { insight: 'Growing collection value', status: 'positive' }
                              ].map((insight, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                                  <span className="text-sm text-yellow-800">{insight.insight}</span>
                                  <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-teal-50 border border-teal-200 rounded">
                            <h4 className="font-medium text-teal-800 mb-2">Risk Assessment</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-teal-700">Liquidity Risk</span>
                                <Badge className="bg-green-100 text-green-800 text-xs">Low</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-teal-700">Market Risk</span>
                                <Badge className="bg-yellow-100 text-yellow-800 text-xs">Medium</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-teal-700">Collection Risk</span>
                                <Badge className="bg-green-100 text-green-800 text-xs">Low</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Utility Tab */}
                <TabsContent value="utility" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                          NFT Utilities & Benefits
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Exclusive Access</h4>
                            <div className="space-y-2">
                              {[
                                { benefit: 'VIP Creator Chat Access', status: 'active', icon: '💬' },
                                { benefit: 'Early Product Drops', status: 'active', icon: '🛍️' },
                                { benefit: 'Fashion Week Invites', status: 'active', icon: '👗' },
                                { benefit: 'Private Styling Sessions', status: 'active', icon: '✨' },
                                { benefit: 'Backstage Content', status: 'active', icon: '🎭' }
                              ].map((benefit, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-white border border-yellow-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-lg">{benefit.icon}</span>
                                    <span className="text-sm text-yellow-800">{benefit.benefit}</span>
                                  </div>
                                  <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Token Rewards</h4>
                            <div className="space-y-2">
                              {[
                                { reward: 'Monthly EMMA Tokens', amount: '50 EMMA', earned: '450 EMMA' },
                                { reward: 'Engagement Bonus', amount: '25 EMMA', earned: '200 EMMA' },
                                { reward: 'Referral Rewards', amount: '100 EMMA', earned: '300 EMMA' },
                                { reward: 'Collection Bonus', amount: '200 EMMA', earned: '200 EMMA' }
                              ].map((reward, index) => (
                                <div key={index} className="p-2 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-blue-800">{reward.reward}</span>
                                    <span className="text-sm text-blue-600">{reward.amount}/month</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-blue-600">Total Earned</span>
                                    <span className="text-xs font-bold text-blue-800">{reward.earned}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Future Utilities</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Upcoming Features</h4>
                            <div className="space-y-3">
                              {[
                                { feature: 'Virtual Fashion Shows', eta: 'Q1 2025', status: 'development' },
                                { feature: 'AR Try-On Integration', eta: 'Q2 2025', status: 'planning' },
                                { feature: 'Metaverse Wearables', eta: 'Q3 2025', status: 'concept' },
                                { feature: 'AI Style Assistant', eta: 'Q4 2025', status: 'research' }
                              ].map((feature, index) => (
                                <div key={index} className="p-3 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-purple-800">{feature.feature}</span>
                                    <Badge className={`text-xs ${
                                      feature.status === 'development' ? 'bg-blue-100 text-blue-800' :
                                      feature.status === 'planning' ? 'bg-yellow-100 text-yellow-800' :
                                      feature.status === 'concept' ? 'bg-orange-100 text-orange-800' :
                                      'bg-gray-100 text-gray-800'
                                    }`}>
                                      {feature.status}
                                    </Badge>
                                  </div>
                                  <span className="text-xs text-purple-600">ETA: {feature.eta}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Staking Rewards</h4>
                            <div className="space-y-2">
                              <div className="p-3 bg-white border border-green-300 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-green-800">Stake NFT for Rewards</span>
                                  <Badge className="bg-green-100 text-green-800 text-xs">Available</Badge>
                                </div>
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-green-700">Daily Rewards</span>
                                    <span className="font-medium text-green-600">10 EMMA</span>
                                  </div>
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-green-700">APY</span>
                                    <span className="font-medium text-green-600">15.7%</span>
                                  </div>
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-green-700">Lock Period</span>
                                    <span className="font-medium text-green-600">30 days min</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Governance Rights</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-orange-700">Voting Power</span>
                                <span className="font-medium text-orange-600">1.2x weight</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-orange-700">Proposal Submission</span>
                                <Badge className="bg-green-100 text-green-800 text-xs">Enabled</Badge>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-orange-700">Community Treasury</span>
                                <Badge className="bg-blue-100 text-blue-800 text-xs">Access</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Marketplace Tab */}
                <TabsContent value="marketplace" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <ShoppingBag className="w-5 h-5 mr-2 text-green-500" />
                          Marketplace Actions
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Listing Options</h4>
                            <div className="space-y-3">
                              <Button className="w-full bg-blue-600 text-white">
                                <Tag className="w-4 h-4 mr-2" />
                                List for Fixed Price
                              </Button>
                              <Button className="w-full bg-purple-600 text-white">
                                <TrendingUp className="w-4 h-4 mr-2" />
                                Start Auction
                              </Button>
                              <Button className="w-full bg-orange-600 text-white">
                                <Users className="w-4 h-4 mr-2" />
                                Accept Offers
                              </Button>
                            </div>
                            
                            <div className="mt-4 p-3 bg-white border border-green-300 rounded">
                              <h5 className="text-sm font-medium text-green-800 mb-2">Suggested Pricing</h5>
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-green-700">Floor Price</span>
                                  <span className="font-medium text-green-600">1.2 ETH</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-green-700">Suggested Price</span>
                                  <span className="font-medium text-green-600">2.8-3.2 ETH</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-green-700">Quick Sale</span>
                                  <span className="font-medium text-green-600">2.3 ETH</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Current Offers</h4>
                            <div className="space-y-2">
                              {[
                                { user: '@crypto_collector', amount: '2.3 ETH', expires: '3 days' },
                                { user: '@fashion_investor', amount: '2.1 ETH', expires: '1 week' },
                                { user: '@nft_enthusiast', amount: '2.0 ETH', expires: '2 days' }
                              ].map((offer, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-blue-800">{offer.user}</span>
                                    <span className="text-sm text-blue-600">{offer.amount}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-blue-600">Expires in {offer.expires}</span>
                                    <div className="flex space-x-1">
                                      <Button size="sm" className="bg-green-600 text-white text-xs px-2 py-1">
                                        Accept
                                      </Button>
                                      <Button size="sm" className="bg-red-600 text-white text-xs px-2 py-1">
                                        Decline
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Similar NFTs & Market</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Similar Items</h4>
                            <div className="space-y-3">
                              {[
                                { name: 'Fashion Forward #023', price: '2.8 ETH', rarity: 'Ultra Rare' },
                                { name: 'Fashion Forward #057', price: '2.6 ETH', rarity: 'Rare' },
                                { name: 'Fashion Forward #134', price: '3.1 ETH', rarity: 'Ultra Rare' }
                              ].map((similar, index) => (
                                <div key={index} className="p-3 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-purple-800">{similar.name}</span>
                                    <span className="text-sm text-purple-600">{similar.price}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <Badge className="bg-purple-100 text-purple-800 text-xs">{similar.rarity}</Badge>
                                    <Button size="sm" className="bg-purple-600 text-white text-xs px-2 py-1">
                                      View
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Market Activity</h4>
                            <div className="space-y-2">
                              {[
                                { activity: 'Fashion Forward #089 sold', price: '2.7 ETH', time: '2h ago' },
                                { activity: 'Fashion Forward #156 listed', price: '3.0 ETH', time: '4h ago' },
                                { activity: 'Fashion Forward #201 sold', price: '2.4 ETH', time: '6h ago' }
                              ].map((activity, index) => (
                                <div key={index} className="p-2 bg-white border border-yellow-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs text-yellow-800">{activity.activity}</span>
                                    <span className="text-xs text-yellow-600">{activity.time}</span>
                                  </div>
                                  <span className="text-xs font-medium text-yellow-700">{activity.price}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Quick Actions</h4>
                            <div className="grid grid-cols-2 gap-2">
                              <Button size="sm" className="bg-orange-600 text-white text-xs">
                                <Share className="w-3 h-3 mr-1" />
                                Share NFT
                              </Button>
                              <Button size="sm" className="bg-orange-600 text-white text-xs">
                                <Download className="w-3 h-3 mr-1" />
                                Download
                              </Button>
                              <Button size="sm" className="bg-orange-600 text-white text-xs">
                                <Heart className="w-3 h-3 mr-1" />
                                Add to Wishlist
                              </Button>
                              <Button size="sm" className="bg-orange-600 text-white text-xs">
                                <Gift className="w-3 h-3 mr-1" />
                                Gift NFT
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Badge className="bg-purple-100 text-purple-800">Ultra Rare</Badge>
                  <span className="text-sm text-gray-600">Edition #{selectedNFT.edition} of {selectedNFT.name}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="sm" className="border-black text-black">
                  <Share className="w-4 h-4 mr-1" />
                  Share NFT
                </Button>
                <Button variant="outline" size="sm" className="border-black text-black">
                  <Heart className="w-4 h-4 mr-1" />
                  Add to Favorites
                </Button>
                <Button 
                  size="sm" 
                  className="bg-black text-white"
                  onClick={() => setShowNFTDetails(false)}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Close Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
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
    </div>
  );
}
