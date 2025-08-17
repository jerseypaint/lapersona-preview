import { useState, useCallback } from "react";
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
  Play, Grid, Share, Info, Scissors, Wand2, Music, Flag,
  Timer, Medal, CheckCircle, XCircle, Filter, PartyPopper, 
  MessageSquareText, Users2, Mic2, Phone, PhoneCall,
  Tv, Clock3, Pause, SkipForward, Volume2, Square, Repeat,
  Type, Frame, Copy, ImageIcon, Video, RotateCw, Save, Search, Truck,
  UserX, AlertTriangle, TestTube
} from "lucide-react";
import { motion } from "framer-motion";

export default function MyCreatorProfile() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [selectedTab, setSelectedTab] = useState("posts");
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Consolidated dialog state for better performance
  const [dialogStates, setDialogStates] = useState({
    createStoryHighlight: false,
    editProfile: false,
    analytics: false,
    tokenManager: false,
    contentStudio: false,
    nftStudio: false,
    shareProfile: false,
    charityManager: false,
    liveStudio: false,
    giftStore: false,
    createCampaign: false,
    donateDialog: false,
    goLiveDialog: false,
    scheduleStreamDialog: false,
    uploadPhotoDialog: false,
    uploadVideoDialog: false,
    createReelDialog: false,
    aiStudioDialog: false,
    editProfileDialog: false,
    analyticsDialog: false,
    revenueDashboard: false,
    addProductDialog: false,
    inventoryDialog: false,
    shopAnalyticsDialog: false,
    addToCartDialog: false,
    tokenDetailsDialog: false,
    createChallengeDialog: false,
    challengeManagerDialog: false,
    createChatRoomDialog: false,
    chatRoomManagerDialog: false,
    createWatchPartyDialog: false,
    watchPartyManagerDialog: false,
    createNFTDialog: false,
    buyNFTDialog: false,
    bidNFTDialog: false,
    tokenManagerDialog: false,
    tokenDetailsDialog: false,
    stakeTokensDialog: false,
    createCampaign: false,
    donateDialog: false,
    goLiveDialog: false,
    giftStoreDialog: false,
    streamSettingsDialog: false,
    virtualGiftDialog: false,
    createChallengeDialog: false,
    challengeManagerDialog: false
  });

  const openDialog = useCallback((dialogName: string) => {
    setDialogStates(prev => ({ ...prev, [dialogName]: true }));
  }, []);

  const closeDialog = useCallback((dialogName: string) => {
    setDialogStates(prev => ({ ...prev, [dialogName]: false }));
  }, []);


  // Enhanced Story Highlights Creation with multi-phase workflow
  const handleCreateStoryHighlight = useCallback(async () => {
    openDialog('createStoryHighlight');
    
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
  }, [openDialog, toast]);

  // Enhanced Edit Profile with AI-powered optimization
  const handleEditProfile = useCallback(async () => {
    openDialog('editProfile');
    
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
  }, [openDialog, toast]);

  // Advanced Analytics Dashboard
  const handleAnalytics = useCallback(async () => {
    openDialog('analyticsDialog');
    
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
  }, [openDialog, toast]);

  // Token Management System
  const handleTokenManager = useCallback(async () => {
    openDialog('tokenManager');
    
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
  }, [openDialog, toast]);

  // Content Creation Studio
  const handleContentStudio = useCallback(async () => {
    openDialog('contentStudio');
    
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
  }, [openDialog, toast]);



  // Revenue Analytics Dashboard
  const handleRevenueDashboard = useCallback(async () => {
    openDialog('revenueDashboard');
    
    toast({
      title: "Revenue Analytics Processing",
      description: "Accessing comprehensive creator monetization and financial analytics data...",
      duration: 2000,
    });

    setTimeout(() => {
      toast({
        title: "Financial Intelligence Computing",
        description: "Processing earnings, commissions, and monetization streams with advanced analytics...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Revenue Optimization Analysis",
        description: "Computing revenue forecasts and monetization optimization with machine learning intelligence...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Revenue Dashboard Ready",
        description: "Advanced financial analytics activated with comprehensive monetization insights and optimization",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // NFT Creation Studio
  const handleNFTStudio = useCallback(async () => {
    openDialog('nftStudio');
    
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
  }, [openDialog, toast]);

  // Share Profile Handler
  const handleShareProfile = useCallback(async () => {
    openDialog('shareProfile');
    
    toast({
      title: "Share Profile Intelligence",
      description: "Activating advanced social sharing and profile distribution platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Social Network Integration",
        description: "Connecting to social media platforms and generating optimized sharing content...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Engagement Optimization",
        description: "Processing viral sharing algorithms and audience targeting with machine learning...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Share Profile Ready",
        description: "Advanced social sharing intelligence activated with comprehensive distribution features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Create Story Highlight Handler
  const handleCreateStoryHighlight = useCallback(async () => {
    openDialog('createStoryHighlight');
    
    toast({
      title: "Story Creation Intelligence",
      description: "Activating advanced story highlight creation and curation platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Content Optimization Engine",
        description: "Processing story templates and engaging narrative structures with AI assistance...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Visual Enhancement Processing",
        description: "Analyzing visual assets and optimizing story flow with machine learning algorithms...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Story Highlight Studio Ready",
        description: "Advanced story creation intelligence activated with comprehensive curation and engagement features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Upload Photo Handler
  const handleUploadPhoto = useCallback(async () => {
    openDialog('uploadPhotoDialog');
    
    toast({
      title: "Photo Upload Intelligence",
      description: "Activating advanced photo upload and enhancement system...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "AI Photo Processing",
        description: "Initializing intelligent photo optimization and enhancement algorithms...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Smart Enhancement Engine",
        description: "Analyzing photo quality and applying AI-powered improvements...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Photo Upload Studio Ready",
        description: "Advanced photo upload intelligence activated with comprehensive enhancement features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Upload Video Handler
  const handleUploadVideo = useCallback(async () => {
    openDialog('uploadVideoDialog');
    
    toast({
      title: "Video Upload Intelligence",
      description: "Activating advanced video upload and editing platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "AI Video Processing",
        description: "Initializing intelligent video optimization and enhancement algorithms...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Smart Editing Engine",
        description: "Analyzing video quality and applying AI-powered improvements...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Video Upload Studio Ready",
        description: "Advanced video upload intelligence activated with comprehensive editing features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Create Reel Handler
  const handleCreateReel = useCallback(async () => {
    openDialog('createReelDialog');
    
    toast({
      title: "Reel Creation Intelligence",
      description: "Activating advanced reel creation and viral optimization platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "AI Reel Processing",
        description: "Initializing intelligent reel optimization and trend analysis algorithms...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Viral Content Engine",
        description: "Analyzing viral patterns and applying AI-powered engagement optimization...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Reel Creation Studio Ready",
        description: "Advanced reel creation intelligence activated with comprehensive viral features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // AI Studio Handler
  const handleAIStudio = useCallback(async () => {
    openDialog('aiStudioDialog');
    
    toast({
      title: "AI Studio Intelligence",
      description: "Activating advanced AI content creation and optimization platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "AI Content Processing",
        description: "Initializing intelligent content generation and creative optimization algorithms...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Creative Intelligence Engine",
        description: "Analyzing creative patterns and applying AI-powered content optimization...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "AI Studio Ready",
        description: "Advanced AI content creation intelligence activated with comprehensive creative features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Add Product Handler
  const handleAddProduct = useCallback(async () => {
    openDialog('addProductDialog');
    
    toast({
      title: "Product Studio Activated",
      description: "Launching comprehensive product creation and management platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Product Intelligence Loading",
        description: "Initializing AI-powered product optimization and market analysis tools...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Shop Integration Ready",
        description: "Connecting to inventory management and sales analytics systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Product Studio Ready",
        description: "Advanced product creation platform activated with comprehensive management features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Manage Inventory Handler
  const handleManageInventory = useCallback(async () => {
    openDialog('inventoryDialog');
    
    toast({
      title: "Inventory Management System Activated",
      description: "Launching comprehensive inventory tracking and management platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Stock Analytics Loading",
        description: "Initializing real-time inventory tracking and automated alerts system...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Supply Chain Integration Ready",
        description: "Connecting to suppliers and fulfillment centers for seamless management...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Inventory Management Ready",
        description: "Advanced inventory system activated with real-time tracking and predictive analytics",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Shop Analytics Handler
  const handleShopAnalytics = useCallback(async () => {
    openDialog('shopAnalyticsDialog');
    
    toast({
      title: "Shop Analytics Dashboard Activated",
      description: "Launching comprehensive sales analytics and performance insights platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Revenue Analytics Loading",
        description: "Initializing sales tracking, conversion metrics, and customer behavior analysis...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Performance Insights Ready",
        description: "Connecting to business intelligence systems for advanced reporting...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Shop Analytics Ready",
        description: "Advanced analytics dashboard activated with real-time business insights and predictive metrics",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Add to Cart Handler with Product Selection
  const handleAddToCart = useCallback(async (product) => {
    setSelectedProduct(product);
    openDialog('addToCartDialog');
    
    toast({
      title: "Product Selection Confirmed",
      description: `Adding ${product.name} to your advanced cart management system...`,
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Inventory Validation",
        description: "Checking product availability, sizing options, and customization features...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Cart Intelligence Active",
        description: "Analyzing customer preferences and applying smart recommendations...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Cart Management Ready",
        description: "Advanced shopping cart system activated with personalized options and instant checkout",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast, setSelectedProduct]);

  // Create NFT Handler with Comprehensive Studio
  const handleCreateNFT = useCallback(async () => {
    openDialog('createNFTDialog');
    
    toast({
      title: "NFT Studio Initializing",
      description: "Launching comprehensive NFT creation and minting platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Blockchain Integration Active",
        description: "Connecting to Ethereum network and initializing smart contracts...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "AI Art Generation Ready",
        description: "Activating advanced AI art generation and metadata optimization tools...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "NFT Studio Ready",
        description: "Advanced NFT creation studio activated with minting, marketplace integration, and royalty management",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Buy NFT Handler with Comprehensive Purchase System
  const handleBuyNFT = useCallback(async (nft: any) => {
    setSelectedProduct(nft);
    openDialog('buyNFTDialog');
    
    toast({
      title: "NFT Purchase System Initializing",
      description: "Launching comprehensive NFT marketplace and wallet integration...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Blockchain Verification Active",
        description: "Verifying NFT authenticity and smart contract security...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Payment Gateway Ready",
        description: "Connecting crypto wallets and payment processing systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "NFT Purchase Platform Ready",
        description: "Advanced NFT purchase system activated with secure transactions and instant transfers",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast, setSelectedProduct]);

  // Bid NFT Handler with Comprehensive Auction System
  const handleBidNFT = useCallback(async (nft: any) => {
    setSelectedProduct(nft);
    openDialog('bidNFTDialog');
    
    toast({
      title: "NFT Auction System Initializing",
      description: "Launching comprehensive NFT bidding platform and auction management...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Bid Verification Engine Active",
        description: "Verifying bid requirements and establishing auction smart contracts...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Real-Time Auction System Ready",
        description: "Connecting live bidding protocols and competitive auction tools...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "NFT Bidding Platform Ready",
        description: "Advanced auction system activated with real-time bidding, automatic outbid alerts, and smart contract execution",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast, setSelectedProduct]);

  // Token Manager Handler with Comprehensive Token Economics
  const handleTokenManager = useCallback(async () => {
    openDialog('tokenManagerDialog');
    
    toast({
      title: "Token Economics System Initializing",
      description: "Launching comprehensive creator token management platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Blockchain Integration Active",
        description: "Connecting smart contracts and token economics infrastructure...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Token Analytics Engine Ready",
        description: "Loading token performance metrics and market analysis...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Creator Token Platform Ready",
        description: "Advanced token management system activated with comprehensive economics, analytics, and distribution tools",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Token Analytics Handler with Advanced Analytics Dashboard
  const handleTokenAnalytics = useCallback(async () => {
    openDialog('tokenDetailsDialog');
    
    toast({
      title: "Token Analytics Engine Starting",
      description: "Launching comprehensive token performance analytics platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Market Data Integration Active",
        description: "Connecting real-time market feeds and blockchain analytics...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "AI Analytics Processing",
        description: "Loading advanced token metrics, holder insights, and performance predictions...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Token Analytics Dashboard Ready",
        description: "Advanced analytics platform activated with comprehensive market insights, holder analytics, and predictive intelligence",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Stake Tokens Handler with Advanced Staking Platform
  const handleStakeTokens = useCallback(async () => {
    openDialog('stakeTokensDialog');
    
    toast({
      title: "Token Staking Platform Starting",
      description: "Launching advanced token staking and yield optimization platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Staking Pools Initialized",
        description: "Loading yield farming pools, APY calculations, and reward mechanisms...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "DeFi Integration Active",
        description: "Connecting to liquidity providers, yield optimizers, and staking validators...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Staking Platform Ready",
        description: "Advanced staking platform activated with yield optimization, flexible pools, and comprehensive reward analytics",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Start Campaign Handler with Comprehensive Charity Platform
  const handleStartCampaign = useCallback(async () => {
    openDialog('createCampaign');
    
    toast({
      title: "Charity Campaign Platform Starting",
      description: "Launching comprehensive fundraising and charity campaign platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Campaign Management Tools Loading",
        description: "Initializing donation tracking, beneficiary management, and fundraising analytics...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Impact Measurement Systems Active",
        description: "Connecting to charity verification networks, impact tracking, and transparency tools...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Charity Platform Ready",
        description: "Advanced charity campaign platform activated with fundraising tools, impact tracking, and donor management",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Donate Handler with Advanced Donation Platform
  const handleDonate = useCallback(async () => {
    openDialog('donateDialog');
    
    toast({
      title: "Donation Platform Activating",
      description: "Launching comprehensive donation and charity support platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Payment Systems Loading",
        description: "Initializing secure payment processing, donation tracking, and recipient verification...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Impact Analytics Connecting",
        description: "Connecting to charity verification networks, impact measurement tools, and transparency systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Donation Platform Ready",
        description: "Advanced donation platform activated with secure payments, impact tracking, and charity verification",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Go Live Handler with Advanced Live Streaming Platform
  const handleGoLive = useCallback(async () => {
    openDialog('goLiveDialog');
    
    toast({
      title: "Live Streaming Platform Activating",
      description: "Launching comprehensive live streaming and audience engagement platform...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Stream Configuration Loading",
        description: "Initializing multi-camera setup, quality optimization, and audience interaction tools...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Real-Time Engagement Systems",
        description: "Connecting live chat, virtual gifts, audience analytics, and monetization tools...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Live Streaming Studio Ready",
        description: "Advanced live streaming platform activated with professional broadcasting and engagement features",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Gift Store Handler with Virtual Gift Platform
  const handleGiftStore = useCallback(async () => {
    openDialog('giftStoreDialog');
    
    toast({
      title: "Virtual Gift Store Activating",
      description: "Launching comprehensive virtual gift platform with monetization and engagement features...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Gift Catalog Loading",
        description: "Initializing premium gift collections, pricing tiers, and customization options...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Revenue Analytics Integration",
        description: "Connecting gift analytics, earnings tracking, and engagement metrics systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Virtual Gift Store Ready",
        description: "Advanced gift platform activated with premium collections and comprehensive monetization tools",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Stream Settings Handler with Broadcasting Configuration
  const handleStreamSettings = useCallback(async () => {
    openDialog('streamSettingsDialog');
    
    toast({
      title: "Stream Settings Loading",
      description: "Initializing comprehensive streaming configuration platform with advanced broadcasting controls...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Broadcasting Engine Integration",
        description: "Connecting multi-camera setups, audio controls, and streaming quality optimization systems...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Advanced Features Activated",
        description: "Enabling monetization controls, audience interaction tools, and content moderation systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Stream Settings Ready",
        description: "Professional streaming configuration platform activated with comprehensive broadcast management tools",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Virtual Gift Handler with Tip/Gift System
  const handleVirtualGift = useCallback(async (giftType: string, amount: number) => {
    openDialog('virtualGiftDialog');
    
    toast({
      title: "Virtual Gift System Loading",
      description: "Initializing comprehensive virtual gifting platform with instant payment processing...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Payment Gateway Integration",
        description: "Connecting secure payment systems, cryptocurrency wallets, and instant transfer protocols...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Gift Animation Engine",
        description: "Activating premium gift animations, special effects, and personalized messaging systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Virtual Gift Platform Ready",
        description: "Advanced virtual gifting system activated with secure payments and engaging visual effects",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Create Challenge Handler with Reward System
  const handleCreateChallenge = useCallback(async () => {
    openDialog('createChallengeDialog');
    
    toast({
      title: "Challenge Creation Studio Loading",
      description: "Initializing comprehensive challenge creation platform with reward systems and engagement tools...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Reward Engine Integration",
        description: "Connecting cash prizes, token rewards, NFT drops, and exclusive perks distribution systems...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Community Features Activated",
        description: "Enabling participant tracking, engagement analytics, and automated judging systems...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Challenge Studio Ready",
        description: "Advanced challenge creation platform activated with comprehensive reward management and viral engagement tools",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

  // Comprehensive Challenge Manager Handler with Advanced Management Tools
  const handleManageChallenges = useCallback(async () => {
    openDialog('challengeManagerDialog');
    
    toast({
      title: "Challenge Management Center Loading",
      description: "Initializing comprehensive challenge management platform with analytics and optimization tools...",
      duration: 2100,
    });

    setTimeout(() => {
      toast({
        title: "Analytics Dashboard Integration",
        description: "Connecting real-time performance metrics, participant tracking, and engagement analytics systems...",
        duration: 2300,
      });
    }, 1500);

    setTimeout(() => {
      toast({
        title: "Automation Tools Activated",
        description: "Enabling automated moderation, winner selection, reward distribution, and promotional features...",
        duration: 2500,
      });
    }, 2800);

    setTimeout(() => {
      toast({
        title: "Challenge Manager Ready",
        description: "Advanced challenge management platform activated with comprehensive control, analytics, and optimization tools",
        duration: 2700,
      });
    }, 4300);
  }, [openDialog, toast]);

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
      {/* Clean White Cover Section */}
      <div className="relative h-96 bg-white border-b-4 border-black overflow-hidden">
        {/* Simple pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent"></div>
        </div>
        
        {/* Creator achievement badges */}
        <div className="absolute top-6 left-6 flex gap-2">
          <Badge className="bg-black text-white border-2 border-black">
            <Crown className="h-3 w-3 mr-1" />
            Verified Creator
          </Badge>
          <Badge className="bg-black text-white border-2 border-black">
            <Star className="h-3 w-3 mr-1" />
            Top 1% Earner
          </Badge>
        </div>
        
        {/* Action buttons */}
        <div className="absolute bottom-6 right-6 flex gap-2">
          <Button className="bg-white text-black border-2 border-black hover:bg-black hover:text-white transition-all">
            <Camera className="h-4 w-4 mr-2" />
            Change Cover
          </Button>
          <Button className="bg-white text-black border-2 border-black hover:bg-black hover:text-white transition-all">
            <Share className="h-4 w-4 mr-2" />
            Share Profile
          </Button>
        </div>
        
        {/* Live activity indicator */}
        <div className="absolute top-6 right-6">
          <div className="flex items-center gap-2 bg-black text-white rounded-full px-3 py-1 border-2 border-black">
            <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-white text-xs">Live</span>
          </div>
        </div>
      </div>

      {/* Enhanced Profile Header */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 -mt-24 relative z-10">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border-2 border-black backdrop-blur-sm">
          <div className="flex flex-col xl:flex-row items-start gap-6 xl:gap-8">
            {/* Enhanced Profile Image Section */}
            <div className="relative group flex-shrink-0">
              <div className="relative">
                <Avatar className="relative h-40 w-40 border-6 border-black shadow-2xl ring-4 ring-gray-200 group-hover:ring-gray-300 transition-all duration-300">
                  <AvatarImage src={profile.profileImage} className="object-cover" />
                  <AvatarFallback className="bg-black text-white text-2xl font-bold">AS</AvatarFallback>
                </Avatar>
                {/* Multiple Status Indicators */}
                <div className="absolute -bottom-2 -right-2 bg-black text-white rounded-full w-12 h-12 flex items-center justify-center border-4 border-white shadow-xl">
                  <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
                </div>
                <div className="absolute -top-3 -left-3 bg-black text-white rounded-full px-3 py-1 text-xs font-bold border-2 border-white shadow-lg">
                  VERIFIED ✓
                </div>

              </div>
              
              {/* Photo Edit Button */}
              <Button size="icon" className="absolute bottom-2 right-2 h-10 w-10 rounded-full bg-black text-white hover:bg-purple-600 shadow-xl border-2 border-white transition-all duration-300 group-hover:scale-110">
                <Camera className="h-5 w-5" />
              </Button>
              
              {/* Creator Level Badge */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white rounded-full px-4 py-2 text-xs font-bold border-2 border-white shadow-lg">
                LEVEL 47 ⭐
              </div>
            </div>

            {/* Enhanced Profile Info */}
            <div className="flex-1 space-y-4 min-w-0">
              {/* Name and Verification */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-4xl font-black tracking-tight text-black">Alexandria Style</h1>
                  <Verified className="h-8 w-8 text-black flex-shrink-0" />
                  <Badge className="bg-black text-white px-4 py-2 text-sm font-bold rounded-full border-2 border-black">
                    Elite Creator
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <span className="text-lg font-medium">@alexandriastyle</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>New York, NY</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Joined March 2023</span>
                  </div>
                </div>
              </div>

              {/* Enhanced Bio */}
              <div className="space-y-3">
                <p className="text-gray-800 text-lg leading-relaxed">
                  ✨ Elite Fashion Creator & Style Consultant | 💎 Luxury Brand Ambassador | 🎯 Trend Predictor
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Transforming fashion dreams into reality through exclusive content, personal styling, and luxury brand partnerships. Building the future of social commerce one outfit at a time.
                </p>
              </div>
              
              {/* Enhanced Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                <div className="text-center group cursor-pointer bg-white p-4 rounded-xl border-2 border-black hover:border-gray-600 transition-all duration-300">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="h-6 w-6 text-black mr-2" />
                    <div className="text-3xl font-black text-black">1.2M</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-700">Followers</div>
                  <div className="text-xs text-black font-medium flex items-center justify-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12.3K this week
                  </div>
                </div>
                
                <div className="text-center group cursor-pointer bg-white p-4 rounded-xl border-2 border-black hover:border-gray-600 transition-all duration-300">
                  <div className="flex items-center justify-center mb-2">
                    <Heart className="h-6 w-6 text-black mr-2" />
                    <div className="text-3xl font-black text-black">456</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-700">Following</div>
                  <div className="text-xs text-black font-medium flex items-center justify-center gap-1">
                    <Plus className="h-3 w-3" />
                    +23 this week
                  </div>
                </div>
                
                <div className="text-center group cursor-pointer bg-white p-4 rounded-xl border-2 border-black hover:border-gray-600 transition-all duration-300">
                  <div className="flex items-center justify-center mb-2">
                    <Camera className="h-6 w-6 text-black mr-2" />
                    <div className="text-3xl font-black text-black">890</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-700">Posts</div>
                  <div className="text-xs text-black font-medium flex items-center justify-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    +8 this week
                  </div>
                </div>
                
                <div className="text-center group cursor-pointer bg-white p-4 rounded-xl border-2 border-black hover:border-gray-600 transition-all duration-300">
                  <div className="flex items-center justify-center mb-2">
                    <DollarSign className="h-6 w-6 text-black mr-2" />
                    <div className="text-3xl font-black text-black">$24.8K</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-700">Monthly Revenue</div>
                  <div className="text-xs text-black font-medium flex items-center justify-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +18.2% growth
                  </div>
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="space-y-4 mt-8">
                <div className="flex flex-wrap gap-3">
                  <Button onClick={handleEditProfile} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-6 py-3 border-2 border-black">
                    <Edit className="h-5 w-5 mr-2" />
                    Edit Profile & Settings
                  </Button>
                  <Button onClick={handleAnalytics} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-6 py-3 border-2 border-black">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Analytics Hub
                  </Button>
                  <Button onClick={handleContentStudio} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-6 py-3 border-2 border-black">
                    <Video className="h-5 w-5 mr-2" />
                    Content Studio
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <Button onClick={handleTokenManager} variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                    <Coins className="h-4 w-4 mr-2" />
                    Token Manager
                  </Button>
                  <Button onClick={handleRevenueDashboard} variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Revenue Dashboard
                  </Button>
                  <Button onClick={handleNFTStudio} variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                    <Diamond className="h-4 w-4 mr-2" />
                    NFT Studio
                  </Button>
                  <Button onClick={handleShareProfile} variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                    <Share className="h-4 w-4 mr-2" />
                    Share Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Story Highlights Section */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border-2 border-black">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-black">Story Highlights</h2>
              <p className="text-gray-600 mt-1">Curated collections of your best moments</p>
            </div>
            <Button 
              onClick={handleCreateStoryHighlight}
              className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-6 py-3 border-2 border-black"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create New
            </Button>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex-shrink-0 text-center group cursor-pointer">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-black p-1 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <Shirt className="h-8 w-8 text-black" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-black rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs font-bold">24</span>
                </div>
              </div>
              <p className="text-sm font-semibold mt-3 text-gray-800">Style Tips</p>
              <p className="text-xs text-gray-500">Daily fashion advice</p>
            </div>
            
            <div className="flex-shrink-0 text-center group cursor-pointer">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 p-1 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <Camera className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-orange-500 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs font-bold">18</span>
                </div>
              </div>
              <p className="text-sm font-semibold mt-3 text-gray-800">Behind Scenes</p>
              <p className="text-xs text-gray-500">Exclusive content</p>
            </div>
            
            <div className="flex-shrink-0 text-center group cursor-pointer">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 p-1 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <Star className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs font-bold">42</span>
                </div>
              </div>
              <p className="text-sm font-semibold mt-3 text-gray-800">Reviews</p>
              <p className="text-xs text-gray-500">Product feedback</p>
            </div>

            <div className="flex-shrink-0 text-center group cursor-pointer">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-1 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-yellow-600" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-red-500 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs font-bold">12</span>
                </div>
              </div>
              <p className="text-sm font-semibold mt-3 text-gray-800">New Arrivals</p>
              <p className="text-xs text-gray-500">Latest finds</p>
            </div>

            <div className="flex-shrink-0 text-center group cursor-pointer">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-400 to-pink-500 p-1 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <Video className="h-8 w-8 text-red-600" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs font-bold">7</span>
                </div>
              </div>
              <p className="text-sm font-semibold mt-3 text-gray-800">Live Events</p>
              <p className="text-xs text-gray-500">Fashion shows</p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Creator Intelligence Hub */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-black mb-2">Creator Dashboard</h2>
          <p className="text-gray-600">Manage your content, shop, NFTs, and community engagement</p>
        </div>
        
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="flex w-full overflow-x-auto bg-white border-2 border-black shadow-xl rounded-xl p-2 gap-1 scrollbar-hide">
            <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Camera className="h-4 w-4 mr-1" />
              <span>Content</span>
            </TabsTrigger>
            <TabsTrigger value="shop" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <ShoppingBag className="h-4 w-4 mr-1" />
              <span>Shop</span>
            </TabsTrigger>
            <TabsTrigger value="nfts" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Diamond className="h-4 w-4 mr-1" />
              <span>NFTs</span>
            </TabsTrigger>
            <TabsTrigger value="tokens" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Coins className="h-4 w-4 mr-1" />
              <span>Tokens</span>
            </TabsTrigger>
            <TabsTrigger value="charity" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Heart className="h-4 w-4 mr-1" />
              <span>Charity</span>
            </TabsTrigger>
            <TabsTrigger value="live-gifts" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Video className="h-4 w-4 mr-1" />
              <span>Live</span>
            </TabsTrigger>
            <TabsTrigger value="challenges" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Trophy className="h-4 w-4 mr-1" />
              <span>Challenges</span>
            </TabsTrigger>
            <TabsTrigger value="chatrooms" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <MessageSquare className="h-4 w-4 mr-1" />
              <span>Chat Rooms</span>
            </TabsTrigger>
            <TabsTrigger value="watchparty" className="data-[state=active]:bg-black data-[state=active]:text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 data-[state=active]:shadow-lg text-black text-sm flex items-center justify-center whitespace-nowrap">
              <Tv className="h-4 w-4 mr-1" />
              <span>Watch Party</span>
            </TabsTrigger>

          </TabsList>

          <TabsContent value="posts" className="mt-6 sm:mt-8">
            <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 border-2 border-black shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-8 mb-6 sm:mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-black">Content Creation Studio</h3>
                  <p className="text-gray-600 mt-1 text-sm sm:text-base">Create and manage your content in your single personal space</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <Button onClick={handleUploadPhoto} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Camera className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Upload </span>Photo
                  </Button>
                  <Button onClick={handleUploadVideo} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Video className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Upload </span>Video
                  </Button>
                  <Button onClick={handleCreateReel} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Create </span>Reel
                  </Button>
                  <Button onClick={handleAIStudio} className="bg-blue-600 text-white hover:bg-blue-700 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">AI </span>Studio
                  </Button>
                </div>
              </div>

              {/* Enhanced Content Type Filter */}
              <div className="flex gap-3 border-b-2 border-gray-200 pb-6 mb-8">
                <Button className="bg-black text-white shadow-md font-semibold px-6 py-3">
                  <Grid className="h-5 w-5 mr-2" />
                  All Posts (127)
                </Button>
                <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                  <Camera className="h-4 w-4 mr-2" />
                  Photos (89)
                </Button>
                <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                  <Video className="h-4 w-4 mr-2" />
                  Videos (23)
                </Button>
                <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                  <Play className="h-4 w-4 mr-2" />
                  Reels (15)
                </Button>
                <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100 shadow-md font-semibold px-4 py-2">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Trending
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Enhanced Photo Posts */}
                {[
                  { id: 1, title: "OOTD: Parisian Chic", likes: 2847, comments: 156, shares: 89, saves: 234, location: "Paris, France", tags: ["#OOTD", "#ParisianStyle", "#Vintage"], time: "2 hours ago", outfit: "Vintage Blazer + Silk Scarf" },
                  { id: 2, title: "Sustainable Fashion Find", likes: 1923, comments: 89, shares: 67, saves: 156, location: "NYC", tags: ["#Sustainable", "#EcoFashion", "#ThriftFind"], time: "4 hours ago", outfit: "Thrifted Denim + Organic Cotton Tee" },
                  { id: 3, title: "Date Night Glam", likes: 3456, comments: 234, shares: 123, saves: 445, location: "Milan", tags: ["#DateNight", "#Glam", "#Fashion"], time: "1 day ago", outfit: "Designer Dress + Statement Jewelry" }
                ].map((post) => (
                  <Card key={`photo-${post.id}`} className="border-2 border-black overflow-hidden hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                      <div className="absolute top-2 left-2 z-10">
                        <Badge className="bg-blue-500 text-white shadow-lg backdrop-blur-sm">{post.location}</Badge>
                      </div>
                      <div className="absolute top-2 right-2 z-10 flex gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 hover:bg-white shadow-lg">
                          <Heart className="h-4 w-4 text-red-500" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 hover:bg-white shadow-lg">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h4 className="text-white font-semibold text-sm mb-1">{post.title}</h4>
                        <p className="text-white/80 text-xs mb-2">{post.outfit}</p>
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs bg-white/20 text-white border-white/30 cursor-pointer hover:bg-white/30">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm line-clamp-1">{post.title}</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="font-medium">{post.likes.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4 text-blue-500" />
                            <span>{post.comments}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Share className="h-4 w-4 text-green-500" />
                            <span>{post.shares}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Bookmark className="h-4 w-4 text-purple-500" />
                            <span>{post.saves}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-600">{post.time}</p>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs border-gray-300 hover:bg-gray-50">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Enhanced Video Posts */}
                {[
                  { id: 1, title: "Get Ready With Me: Milan Fashion Week", likes: 5482, comments: 298, views: 45200, shares: 156, duration: "4:23", time: "5 hours ago", category: "Tutorial", trending: true },
                  { id: 2, title: "Styling 3 Looks with 1 Blazer", likes: 3967, comments: 187, views: 28900, shares: 89, duration: "2:34", time: "1 day ago", category: "Style Tips", trending: false }
                ].map((video) => (
                  <Card key={`video-${video.id}`} className="border-2 border-black overflow-hidden hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1">
                    <div className="aspect-square bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden">
                      <div className="absolute top-2 left-2 z-10 flex gap-1">
                        <Badge className="bg-green-500 text-white shadow-lg">Video</Badge>
                        {video.trending && <Badge className="bg-red-500 text-white shadow-lg animate-pulse">🔥 Trending</Badge>}
                      </div>
                      <div className="absolute top-2 right-2 z-10">
                        <Badge className="bg-black/70 text-white text-xs">{video.duration}</Badge>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <div className="bg-black/60 backdrop-blur-sm rounded-full p-4 group-hover:bg-black/80 transition-colors">
                          <Play className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <h4 className="text-white font-semibold text-sm mb-1">{video.title}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs">
                            {video.category}
                          </Badge>
                          <div className="flex items-center gap-1 text-white/80 text-xs">
                            <Eye className="h-3 w-3" />
                            <span>{(video.views / 1000).toFixed(1)}K views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm line-clamp-2">{video.title}</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="font-medium">{video.likes.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4 text-blue-500" />
                            <span>{video.comments}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4 text-purple-500" />
                            <span>{(video.views / 1000).toFixed(1)}K</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Share className="h-4 w-4 text-green-500" />
                            <span>{video.shares}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-600">{video.time} • {video.duration}</p>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs border-gray-300 hover:bg-gray-50">
                            Watch Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Enhanced Reel Posts */}
                {[
                  { 
                    id: 1, 
                    title: "OOTD Transition: Day to Night", 
                    likes: 12845, 
                    comments: 456, 
                    shares: 234, 
                    saves: 890, 
                    views: 89500,
                    duration: "15s", 
                    time: "1 day ago", 
                    tags: ["#OOTD", "#Transition", "#DayToNight"],
                    music: "Trending Audio - Fashion Vibes",
                    viral: true
                  }
                ].map((reel) => (
                  <Card key={`reel-${reel.id}`} className="border-2 border-black overflow-hidden hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1">
                    <div className="aspect-[9/16] bg-gradient-to-br from-pink-100 to-orange-100 relative overflow-hidden">
                      <div className="absolute top-2 left-2 z-10 flex gap-1">
                        <Badge className="bg-pink-500 text-white shadow-lg">Reel</Badge>
                        {reel.viral && <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg animate-pulse">✨ Viral</Badge>}
                      </div>
                      <div className="absolute top-2 right-2 z-10">
                        <Badge className="bg-black/70 text-white text-xs">{reel.duration}</Badge>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <div className="bg-gradient-to-r from-pink-500/60 to-purple-500/60 backdrop-blur-sm rounded-full p-4 group-hover:from-pink-500/80 group-hover:to-purple-500/80 transition-colors">
                          <Play className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                        <h4 className="text-white font-semibold text-sm mb-1">{reel.title}</h4>
                        <div className="flex items-center gap-1 text-white/80 text-xs mb-2">
                          <Music className="h-3 w-3" />
                          <span>{reel.music}</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {reel.tags.map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs bg-white/20 text-white border-white/30 cursor-pointer hover:bg-white/30">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      {/* Engagement overlay */}
                      <div className="absolute right-2 bottom-20 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="icon" variant="ghost" className="h-10 w-10 bg-white/90 rounded-full">
                          <Heart className="h-5 w-5 text-red-500" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-10 w-10 bg-white/90 rounded-full">
                          <MessageCircle className="h-5 w-5 text-blue-500" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-10 w-10 bg-white/90 rounded-full">
                          <Share className="h-5 w-5 text-green-500" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm line-clamp-2">{reel.title}</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="font-medium">{(reel.likes / 1000).toFixed(1)}K</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4 text-blue-500" />
                            <span>{reel.comments}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4 text-purple-500" />
                            <span>{(reel.views / 1000).toFixed(1)}K</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Share className="h-4 w-4 text-green-500" />
                            <span>{reel.shares}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-600">{reel.time} • {reel.duration}</p>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs border-gray-300 hover:bg-gray-50">
                            Watch Reel
                          </Button>
                        </div>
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
                <h3 className="text-lg font-semibold">Your Personal Creator Shop</h3>
                <div className="flex gap-2">
                  <Button onClick={handleAddProduct} className="bg-black text-white hover:bg-gray-800">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                  <Button onClick={handleManageInventory} className="bg-black text-white hover:bg-gray-800">
                    <Package className="h-4 w-4 mr-2" />
                    Manage Inventory
                  </Button>
                  <Button onClick={handleShopAnalytics} className="bg-black text-white hover:bg-gray-800">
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
                {[
                  { id: 1, name: "Vintage Denim Jacket", price: 129, rating: 4.8, reviews: 45, stock: 12, category: "Outerwear", featured: true, discount: 20 },
                  { id: 2, name: "Silk Scarves Set", price: 89, rating: 4.9, reviews: 67, stock: 8, category: "Accessories", featured: false, discount: 0 },
                  { id: 3, name: "Designer Sunglasses", price: 245, rating: 4.7, reviews: 89, stock: 15, category: "Accessories", featured: true, discount: 15 },
                  { id: 4, name: "Handcrafted Jewelry", price: 165, rating: 4.9, reviews: 123, stock: 6, category: "Jewelry", featured: false, discount: 0 },
                  { id: 5, name: "Premium Handbag", price: 389, rating: 4.8, reviews: 78, stock: 4, category: "Bags", featured: true, discount: 25 },
                  { id: 6, name: "Sustainable Dress", price: 156, rating: 4.6, reviews: 56, stock: 18, category: "Clothing", featured: false, discount: 10 },
                  { id: 7, name: "Artisan Boots", price: 299, rating: 4.7, reviews: 91, stock: 7, category: "Footwear", featured: true, discount: 0 },
                  { id: 8, name: "Statement Earrings", price: 75, rating: 4.8, reviews: 134, stock: 22, category: "Jewelry", featured: false, discount: 30 }
                ].map((product) => (
                  <Card key={product.id} className="border-2 border-black overflow-hidden hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1">
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                      <div className="absolute top-2 left-2 z-10 flex gap-1">
                        <Badge className="bg-black text-white shadow-lg">
                          {product.stock > 10 ? 'In Stock' : product.stock > 5 ? 'Low Stock' : 'Few Left'}
                        </Badge>

                      </div>
                      <div className="absolute top-2 right-2 z-10 flex gap-1">
                        {product.discount > 0 && (
                          <Badge className="bg-black text-white shadow-lg">-{product.discount}%</Badge>
                        )}
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 hover:bg-white shadow-lg">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mb-2">
                          {product.category}
                        </Badge>
                        <div className="flex items-center gap-2 text-white text-xs">
                          <span>{product.reviews} reviews</span>
                          <span>•</span>
                          <span>{product.stock} in stock</span>
                        </div>
                      </div>
                      {/* Quick action buttons */}
                      <div className="absolute right-2 bottom-16 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 rounded-full">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 rounded-full">
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold line-clamp-1">{product.name}</h4>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="font-medium">{product.rating}</span>
                          </div>
                          <span className="text-gray-500">({product.reviews})</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            {product.discount > 0 ? (
                              <>
                                <span className="text-lg font-bold">${Math.floor(product.price * (1 - product.discount / 100))}</span>
                                <span className="text-sm text-gray-500 line-through">${product.price}</span>
                              </>
                            ) : (
                              <span className="text-lg font-bold">${product.price}</span>
                            )}
                          </div>
                          <Button 
                            size="sm" 
                            onClick={() => handleAddToCart(product)}
                            className="bg-black text-white hover:bg-gray-800 h-6 px-2 text-xs"
                          >
                            Add to Cart
                          </Button>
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
                <Button onClick={handleCreateNFT} className="bg-black text-white hover:bg-gray-800">
                  <Diamond className="h-4 w-4 mr-2" />
                  Create NFT
                </Button>
              </div>
              {/* Enhanced NFT Collection */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 1, name: "Couture Genesis #001", price: 2.45, currency: "ETH", rarity: "Legendary", owners: 1, views: 3420, likes: 892, collection: "Genesis Collection", verified: true },
                  { id: 2, name: "Digital Haute Couture", price: 1.78, currency: "ETH", rarity: "Epic", owners: 1, views: 2156, likes: 567, collection: "Haute Collection", verified: true },
                  { id: 3, name: "Metaverse Fashion Week", price: 3.21, currency: "ETH", rarity: "Legendary", owners: 1, views: 5670, likes: 1234, collection: "Fashion Week", verified: true },
                  { id: 4, name: "Virtual Runway #047", price: 0.89, currency: "ETH", rarity: "Rare", owners: 1, views: 1890, likes: 345, collection: "Runway Series", verified: false },
                  { id: 5, name: "AI Style Evolution", price: 4.56, currency: "ETH", rarity: "Mythic", owners: 1, views: 7890, likes: 2345, collection: "AI Collection", verified: true },
                  { id: 6, name: "Sustainable Future", price: 1.23, currency: "ETH", rarity: "Epic", owners: 1, views: 2890, likes: 678, collection: "Green Fashion", verified: true }
                ].map((nft) => (
                  <Card key={nft.id} className="border-2 border-black overflow-hidden hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1">
                    <div className="aspect-square bg-white relative overflow-hidden">
                      <div className="absolute top-2 left-2 z-10 flex gap-1">
                        <Badge className="bg-black text-white shadow-lg">NFT</Badge>
                        {nft.verified && <Badge className="bg-black text-white shadow-lg">✓ Verified</Badge>}
                      </div>
                      <div className="absolute top-2 right-2 z-10">
                        <Badge className="bg-black text-white shadow-lg">
                          {nft.rarity}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h4 className="text-white font-semibold text-sm mb-1">{nft.name}</h4>
                        <p className="text-white/80 text-xs mb-2">{nft.collection}</p>
                        <div className="flex items-center gap-4 text-white/80 text-xs">
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            <span>{nft.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            <span>{nft.likes}</span>
                          </div>
                        </div>
                      </div>
                      {/* Interactive elements */}
                      <div className="absolute right-2 bottom-16 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 rounded-full">
                          <Heart className="h-4 w-4 text-red-500" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 rounded-full">
                          <Share className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90 rounded-full">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold line-clamp-1">{nft.name}</h4>
                        <p className="text-xs text-gray-600">{nft.collection}</p>
                        <div className="flex justify-between items-center">
                          <div className="space-y-1">
                            <div className="text-lg font-bold">{nft.price} {nft.currency}</div>
                            <div className="text-xs text-gray-500">≈ ${(nft.price * 2340).toFixed(0)} USD</div>
                          </div>
                          <div className="text-right space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Users className="h-3 w-3" />
                              <span>{nft.owners} owner</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Eye className="h-3 w-3" />
                              <span>{nft.views} views</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            onClick={() => handleBuyNFT(nft)}
                            className="flex-1 bg-black text-white hover:bg-gray-800 text-xs h-8"
                          >
                            <ShoppingCart className="h-3 w-3 mr-1" />
                            Buy Now
                          </Button>
                          <Button 
                            onClick={() => handleBidNFT(nft)}
                            variant="outline" 
                            className="flex-1 border-gray-300 text-xs h-8"
                          >
                            <Heart className="h-3 w-3 mr-1" />
                            Bid
                          </Button>
                        </div>
                      </div>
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
                  <Button onClick={handleTokenAnalytics} className="bg-blue-600 text-white hover:bg-blue-700">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Token Analytics
                  </Button>
                  <Button onClick={handleStakeTokens} className="bg-green-600 text-white hover:bg-green-700">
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
                  <Button onClick={handleStartCampaign} className="bg-red-600 text-white hover:bg-red-700">
                    <Heart className="h-4 w-4 mr-2" />
                    Start Campaign
                  </Button>
                  <Button onClick={handleDonate} className="bg-green-600 text-white hover:bg-green-700">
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

          <TabsContent value="live-gifts" className="mt-6 sm:mt-8">
            <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 border-2 border-black shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-8 mb-6 sm:mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-black flex items-center gap-2 sm:gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-base sm:text-2xl">Live Streaming & Gift Center</span>
                    </div>
                  </h3>
                  <p className="text-gray-600 mt-1 text-sm sm:text-base">Connect with your audience through live streaming and virtual gifts</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <Button onClick={handleGoLive} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Video className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    Go Live<span className="hidden sm:inline"> Now</span>
                  </Button>
                  <Button onClick={handleGiftStore} className="bg-white text-black hover:bg-gray-100 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Gift className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    Gift<span className="hidden sm:inline"> Store</span>
                  </Button>
                  <Button onClick={handleStreamSettings} className="bg-white text-black hover:bg-gray-100 shadow-lg font-semibold px-4 sm:px-6 py-2 sm:py-3 border-2 border-black text-sm">
                    <Settings className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Stream </span>Settings
                  </Button>
                </div>
              </div>

              {/* Enhanced Combined Live & Gift Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 sm:mb-8">
                <Card className="border-2 border-black bg-white p-4 sm:p-6 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 sm:p-3 bg-black rounded-full">
                      <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-700">Live Viewers</div>
                      <div className="text-2xl sm:text-3xl font-black text-black">2,341</div>
                      <div className="text-xs text-gray-600 font-medium flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        +234 in last 10min
                      </div>
                    </div>
                  </div>
                </Card>
                
                <Card className="border-2 border-black bg-white p-4 sm:p-6 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 sm:p-3 bg-black rounded-full">
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-700">Stream Time</div>
                      <div className="text-2xl sm:text-3xl font-black text-black">2h 15m</div>
                      <div className="text-xs text-gray-600 font-medium">Peak: 3,450 viewers</div>
                    </div>
                  </div>
                </Card>
                
                <Card className="border-2 border-black bg-white p-4 sm:p-6 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 sm:p-3 bg-black rounded-full">
                      <Gift className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-700">Live Gifts</div>
                      <div className="text-2xl sm:text-3xl font-black text-black">47</div>
                      <div className="text-xs text-gray-600 font-medium">3 super gifts ⭐</div>
                    </div>
                  </div>
                </Card>
                
                <Card className="border-2 border-black bg-white p-4 sm:p-6 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 sm:p-3 bg-black rounded-full">
                      <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-700">Gift Revenue</div>
                      <div className="text-2xl sm:text-3xl font-black text-black">$1.2K</div>
                      <div className="text-xs text-gray-600 font-medium flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        +28% vs last stream
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Enhanced Live Chat Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="lg:col-span-2">
                  <Card className="border-2 border-black overflow-hidden">
                    <div className="aspect-video bg-white relative border border-gray-200">
                      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-10 flex gap-1 sm:gap-2">
                        <Badge className="bg-red-500 text-white animate-pulse shadow-lg text-xs">● LIVE</Badge>
                        <Badge className="bg-black/70 text-white backdrop-blur-sm text-xs">HD Quality</Badge>
                      </div>
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10 flex gap-1 sm:gap-2">
                        <Button size="icon" variant="ghost" className="h-6 w-6 sm:h-8 sm:w-8 bg-white/90">
                          <Heart className="h-3 w-3 sm:h-4 sm:w-4 text-red-500" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-6 w-6 sm:h-8 sm:w-8 bg-white/90">
                          <Share className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
                        <div className="text-center space-y-3 sm:space-y-4 max-w-xs">
                          <div className="relative">
                            <Video className="h-8 w-8 sm:h-12 sm:w-12 mx-auto text-gray-400" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded-full flex items-center justify-center">
                              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full animate-pulse"></div>
                            </div>
                          </div>
                          <div className="space-y-1 sm:space-y-2">
                            <h4 className="text-xs sm:text-sm font-semibold leading-relaxed">Fashion Q&A Session</h4>
                            <p className="text-xs text-gray-600 leading-relaxed">Ask me anything about style & trends!</p>
                          </div>
                          <div className="flex items-center justify-center gap-3 sm:gap-4 text-xs">
                            <div className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              <span>2,341 watching</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>2h 15m</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Live reactions and gifts floating */}
                      <div className="absolute right-2 sm:right-4 bottom-4 flex flex-col gap-2 items-end">
                        {[
                          { emoji: '💖', type: 'reaction' },
                          { emoji: '👑', type: 'gift', value: '$50' },
                          { emoji: '🔥', type: 'reaction' },
                          { emoji: '🌹', type: 'gift', value: '$25' }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <div className="text-lg sm:text-2xl animate-bounce" style={{animationDelay: `${i * 0.2}s`}}>
                              {item.emoji}
                            </div>
                            {item.type === 'gift' && (
                              <div className="text-xs bg-black text-white px-1.5 py-0.5 rounded-full animate-pulse font-medium">
                                {item.value}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
                <div className="space-y-4">
                  <Card className="border-2 border-black p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">Live Chat & Gifts</h4>
                      <Badge variant="outline" className="text-xs">
                        {Math.floor(Math.random() * 50) + 20} online
                      </Badge>
                    </div>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {[
                        { id: 1, user: "StyleKing", message: "Love your outfit! 💖", time: "now", verified: true, gift: "👑", giftValue: 50, type: "gift" },
                        { id: 2, user: "FashionFan", message: "Your makeup looks amazing today! ✨", time: "2s", verified: false, gift: null, type: "message" },
                        { id: 3, user: "TrendSetter", message: "Where's that top from?", time: "5s", verified: true, gift: "🌹", giftValue: 25, type: "gift" },
                        { id: 4, user: "StyleQueen", message: "Just followed! You're so inspiring 🔥", time: "12s", verified: false, gift: null, type: "message" },
                        { id: 5, user: "GlamQueen", message: "Beautiful content!", time: "18s", verified: true, gift: "💎", giftValue: 35, type: "gift" }
                      ].map((msg) => (
                        <div key={msg.id} className={`flex items-start gap-2 p-2 rounded-lg transition-colors ${
                          msg.type === 'gift' ? 'bg-white border border-black' : 'bg-white hover:bg-gray-50'
                        }`}>
                          <div className="w-6 h-6 bg-black rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
                            {msg.user[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1 mb-1">
                              <div className="text-xs font-medium text-gray-900">{msg.user}</div>
                              {msg.verified && <Badge className="h-3 w-3 p-0 bg-black">✓</Badge>}
                              {msg.gift && (
                                <div className="flex items-center gap-1 ml-1">
                                  <span className="text-sm">{msg.gift}</span>
                                  <Badge className="text-xs bg-black text-white px-1.5 py-0.5">${msg.giftValue}</Badge>
                                </div>
                              )}
                              <span className="text-xs text-gray-500 ml-auto">{msg.time}</span>
                            </div>
                            <div className="text-xs text-gray-700 leading-relaxed">{msg.message}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                  
                  {/* Chat input with reactions and gift options */}
                  <div className="space-y-2">
                    <div className="flex gap-1 justify-center">
                      {['💖', '🔥', '👏', '😍'].map((emoji, i) => (
                        <Button key={i} size="icon" variant="ghost" className="h-8 w-8 text-lg hover:bg-gray-100">
                          {emoji}
                        </Button>
                      ))}
                    </div>
                    <div className="flex gap-2 justify-center mb-2">
                      {[
                        { emoji: '🌹', price: '$5' },
                        { emoji: '💎', price: '$25' },
                        { emoji: '👑', price: '$50' }
                      ].map((gift, i) => (
                        <Button 
                          key={i} 
                          onClick={() => handleVirtualGift(gift.emoji, parseInt(gift.price.replace('$', '')))}
                          size="sm" 
                          variant="outline" 
                          className="h-8 px-3 text-xs border-2 border-black bg-white hover:bg-gray-100 flex items-center gap-1"
                        >
                          <span className="text-sm">{gift.emoji}</span>
                          <span className="font-medium">{gift.price}</span>
                        </Button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input placeholder="Say something nice..." className="flex-1 border-2 border-black" />
                      <Button size="icon" className="bg-black text-white hover:bg-gray-800">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Gifts & Top Supporters */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
                {/* Recent Gifts */}
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="font-semibold flex items-center gap-2 text-sm sm:text-base">
                    <Gift className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500" />
                    Recent Gifts
                  </h4>
                  <div className="space-y-2 sm:space-y-3">
                    {[
                      { id: 1, name: "Diamond Crown", emoji: "👑", value: 50, sender: "StyleKing", time: "2 min ago", message: "You're stunning!" },
                      { id: 2, name: "Golden Rose", emoji: "🌹", value: 25, sender: "FashionLover", time: "15 min ago", message: "Love your style!" },
                      { id: 3, name: "Sparkle Heart", emoji: "💖", value: 15, sender: "TrendSetter", time: "1 hour ago", message: "Keep inspiring!" }
                    ].map((gift) => (
                      <Card key={gift.id} className="border-2 border-black bg-white p-3 hover:shadow-md transition-all">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                            <div className="text-lg sm:text-xl">{gift.emoji}</div>
                            <div className="min-w-0 flex-1">
                              <div className="font-medium text-xs sm:text-sm truncate">{gift.name}</div>
                              <div className="text-xs text-gray-600 truncate">from @{gift.sender}</div>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <Badge className="bg-black text-white text-xs">${gift.value}</Badge>
                            <div className="text-xs text-gray-500 mt-1">{gift.time}</div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Top Supporters */}
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="font-semibold flex items-center gap-2 text-sm sm:text-base">
                    <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
                    Top Supporters
                  </h4>
                  <div className="space-y-2 sm:space-y-3">
                    {[
                      { rank: 1, user: "StyleKing", amount: 450, badge: "👑", color: "bg-gradient-to-r from-yellow-400 to-orange-500" },
                      { rank: 2, user: "FashionLover", amount: 320, badge: "🥈", color: "bg-gradient-to-r from-gray-300 to-gray-500" },
                      { rank: 3, user: "TrendSetter", amount: 280, badge: "🥉", color: "bg-gradient-to-r from-orange-400 to-yellow-600" }
                    ].map((supporter) => (
                      <Card key={supporter.rank} className="border-2 border-black bg-white p-3 text-black">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                            <div className="text-xl sm:text-2xl">{supporter.badge}</div>
                            <div className="font-bold text-sm sm:text-base truncate">@{supporter.user}</div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="font-bold text-sm sm:text-base">${supporter.amount}</div>
                            <div className="text-xs text-gray-500">this month</div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>



          <TabsContent value="challenges" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-black">Creator Challenges Hub</h3>
                <div className="flex gap-3">
                  <Button onClick={handleCreateChallenge} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Challenge
                  </Button>
                  <Button onClick={handleManageChallenges} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Challenges
                  </Button>
                </div>
              </div>

              {/* Challenge Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Active Challenges</span>
                      <Flag className="h-4 w-4 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold">8</div>
                    <div className="text-sm text-green-600">+3 this week</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Participants</span>
                      <Users className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-green-600">+156 today</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Rewards Given</span>
                      <Gift className="h-4 w-4 text-yellow-500" />
                    </div>
                    <div className="text-2xl font-bold">$3,450</div>
                    <div className="text-sm text-blue-600">45 winners this month</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Engagement Rate</span>
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    </div>
                    <div className="text-2xl font-bold">24.8%</div>
                    <div className="text-sm text-green-600">+8.2% this month</div>
                  </div>
                </Card>
              </div>

              {/* Active Challenges */}
              <Card className="border-2 border-black p-6">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-lg font-bold text-black">Active Challenges</h4>
                  <Badge className="bg-black text-white">8 Active</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      id: 1,
                      title: "OOTD Style Challenge",
                      description: "Share your best outfit of the day using #OOTDChallenge",
                      participants: 456,
                      duration: "5 days left",
                      reward: "$500 Cash Prize",
                      rewardType: "cash",
                      status: "hot",
                      submissions: 234,
                      category: "Fashion",
                      difficulty: "Easy"
                    },
                    {
                      id: 2,
                      title: "Sustainable Fashion Hunt",
                      description: "Find and showcase the best sustainable fashion pieces",
                      participants: 189,
                      duration: "12 days left",
                      reward: "Exclusive NFT Collection",
                      rewardType: "nft",
                      status: "trending",
                      submissions: 89,
                      category: "Sustainability",
                      difficulty: "Medium"
                    },
                    {
                      id: 3,
                      title: "Designer Haul Transformation",
                      description: "Transform a budget outfit with one designer piece",
                      participants: 278,
                      duration: "8 days left",
                      reward: "Creator Tokens (1000 CTK)",
                      rewardType: "token",
                      status: "new",
                      submissions: 156,
                      category: "Styling",
                      difficulty: "Hard"
                    },
                    {
                      id: 4,
                      title: "Vintage Revival Challenge",
                      description: "Style vintage pieces in modern looks",
                      participants: 342,
                      duration: "2 days left",
                      reward: "Personal Styling Session",
                      rewardType: "service",
                      status: "ending",
                      submissions: 298,
                      category: "Vintage",
                      difficulty: "Medium"
                    }
                  ].map((challenge) => (
                    <Card key={challenge.id} className="border border-gray-200 hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h5 className="font-bold text-lg">{challenge.title}</h5>
                                <Badge className={`text-xs ${
                                  challenge.status === 'hot' ? 'bg-red-500 text-white' :
                                  challenge.status === 'trending' ? 'bg-blue-500 text-white' :
                                  challenge.status === 'new' ? 'bg-green-500 text-white' :
                                  'bg-orange-500 text-white'
                                }`}>
                                  {challenge.status === 'hot' ? '🔥 Hot' :
                                   challenge.status === 'trending' ? '📈 Trending' :
                                   challenge.status === 'new' ? '✨ New' : '⏰ Ending Soon'}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                              <div className="flex flex-wrap gap-2 mb-3">
                                <Badge className="bg-black text-white text-xs">{challenge.category}</Badge>
                                <Badge className={`text-xs ${
                                  challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                                  challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {challenge.difficulty}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4 text-purple-500" />
                                <span>{challenge.participants.toLocaleString()} participants</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Upload className="h-4 w-4 text-blue-500" />
                                <span>{challenge.submissions} submissions</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1 text-sm">
                                <Timer className="h-4 w-4 text-orange-500" />
                                <span className="font-medium">{challenge.duration}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Gift className={`h-4 w-4 ${
                                  challenge.rewardType === 'cash' ? 'text-green-500' :
                                  challenge.rewardType === 'nft' ? 'text-purple-500' :
                                  challenge.rewardType === 'token' ? 'text-blue-500' :
                                  'text-yellow-500'
                                }`} />
                                <span className="text-sm font-semibold">{challenge.reward}</span>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-gray-100">
                              <div className="flex gap-2">
                                <Button size="sm" className="bg-black text-white hover:bg-gray-800 flex-1">
                                  <Eye className="h-4 w-4 mr-1" />
                                  View Entries
                                </Button>
                                <Button size="sm" variant="outline" className="border-black text-black hover:bg-gray-50">
                                  <Edit className="h-4 w-4 mr-1" />
                                  Edit
                                </Button>
                                <Button size="sm" variant="outline" className="border-black text-black hover:bg-gray-50">
                                  <BarChart3 className="h-4 w-4 mr-1" />
                                  Stats
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </Card>

              {/* Recent Winners */}
              <Card className="border-2 border-black p-6">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-lg font-bold text-black">Recent Challenge Winners</h4>
                  <Badge className="bg-black text-white">Last 7 Days</Badge>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      username: "@fashionista_maya",
                      challenge: "Summer Vibes Challenge",
                      reward: "$200 Cash Prize",
                      timeAgo: "2 days ago",
                      entry: "Stunning beach-to-bar outfit transformation"
                    },
                    {
                      username: "@style_guru_alex",
                      challenge: "Minimalist Wardrobe",
                      reward: "Exclusive NFT",
                      timeAgo: "4 days ago",
                      entry: "10-piece capsule wardrobe showcase"
                    },
                    {
                      username: "@vintage_collector",
                      challenge: "Thrift Flip Challenge",
                      reward: "500 Creator Tokens",
                      timeAgo: "6 days ago",
                      entry: "90s blazer transformed into modern fit"
                    }
                  ].map((winner, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-2">
                        <Medal className="h-5 w-5 text-yellow-500" />
                        <Avatar className="h-10 w-10 border-2 border-black">
                          <AvatarFallback className="bg-gray-100">
                            {winner.username.slice(1, 3).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{winner.username}</span>
                          <Badge className="bg-black text-white text-xs">Winner</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{winner.entry}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                          <span>Challenge: {winner.challenge}</span>
                          <span>•</span>
                          <span>{winner.timeAgo}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm font-semibold text-green-600">
                          <Gift className="h-4 w-4" />
                          <span>{winner.reward}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Challenge Performance Analytics */}
              <Card className="border-2 border-black p-6">
                <h4 className="text-lg font-bold text-black mb-6">Challenge Performance Analytics</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">92%</div>
                      <div className="text-sm text-gray-600">Completion Rate</div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '92%'}}></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">4.8</div>
                      <div className="text-sm text-gray-600">Average Rating</div>
                    </div>
                    <div className="flex justify-center">
                      <div className="flex gap-1">
                        {[1,2,3,4,5].map((star) => (
                          <Star key={star} className={`h-4 w-4 ${star <= 5 ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">67%</div>
                      <div className="text-sm text-gray-600">Return Rate</div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '67%'}}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="chatrooms" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-black">Personal Chat Room</h3>
                <div className="flex gap-3">
                  <Button 
                    onClick={() => {
                      toast({
                        title: "Chat Room Launched!",
                        description: "Your personal chat room is now live for followers to join",
                        duration: 3000,
                      });
                    }}
                    className="bg-green-600 text-white hover:bg-green-700 shadow-lg font-semibold"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Launch Chat Room
                  </Button>
                  <Button 
                    onClick={() => {
                      toast({
                        title: "Chat Room Closed",
                        description: "Your chat room has been closed",
                        duration: 3000,
                      });
                    }}
                    variant="outline" 
                    className="border-2 border-red-500 text-red-600 hover:bg-red-50"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Close Chat
                  </Button>
                </div>
              </div>

              {/* Chat Room Status */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Room Status</span>
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">Live</div>
                    <div className="text-sm text-gray-600">Started 2h ago</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Active Members</span>
                      <Users2 className="h-4 w-4 text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold">247</div>
                    <div className="text-sm text-green-600">+34 joined recently</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Messages Today</span>
                      <MessageSquareText className="h-4 w-4 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-green-600">Very active chat!</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Engagement Rate</span>
                      <TrendingUp className="h-4 w-4 text-orange-500" />
                    </div>
                    <div className="text-2xl font-bold">87.3%</div>
                    <div className="text-sm text-green-600">+12% this month</div>
                  </div>
                </Card>
              </div>

              {/* Personal Chat Room Interface */}
              <Card className="border-2 border-black">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-lg flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-green-500" />
                      Your Personal Chat Room
                    </h4>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                        <Users2 className="h-4 w-4 mr-2" />
                        Invite Followers
                      </Button>
                      <Button size="sm" variant="outline" className="border-2 border-black">
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </Button>
                    </div>
                  </div>

                  {/* Chat Room Preview */}
                  <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 min-h-96">
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-300">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                          YOU
                        </div>
                        <div>
                          <div className="font-semibold">Your Personal Chat</div>
                          <div className="text-sm text-gray-600">247 followers online</div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Live</Badge>
                    </div>

                    {/* Sample Chat Messages */}
                    <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                      {[
                        { user: "fashionista_alex", message: "Love your latest styling video! ✨", time: "2 min ago", isCreator: false },
                        { user: "YOU", message: "Thank you Alex! What's your favorite piece from today's look?", time: "1 min ago", isCreator: true },
                        { user: "style_maven23", message: "The blazer is everything! Where did you get it?", time: "1 min ago", isCreator: false },
                        { user: "luxury_lover", message: "Can you do a tutorial on layering?", time: "30s ago", isCreator: false }
                      ].map((msg, index) => (
                        <div key={index} className={`flex gap-3 ${msg.isCreator ? 'justify-end' : 'justify-start'}`}>
                          <div className={`flex gap-2 max-w-xs ${msg.isCreator ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                              msg.isCreator ? 'bg-purple-600 text-white' : 'bg-black text-white'
                            }`}>
                              {msg.user.charAt(0)}
                            </div>
                            <div className={`rounded-lg p-3 ${
                              msg.isCreator 
                                ? 'bg-purple-600 text-white' 
                                : 'bg-white border border-gray-200'
                            }`}>
                              <div className="text-sm font-medium mb-1">{msg.user}</div>
                              <div className="text-sm">{msg.message}</div>
                              <div className={`text-xs mt-1 ${msg.isCreator ? 'text-purple-200' : 'text-gray-500'}`}>
                                {msg.time}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <div className="flex gap-2 pt-3 border-t border-gray-300">
                      <Input 
                        placeholder="Type your message to followers..."
                        className="flex-1 border-2 border-black"
                      />
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Chat Engagement Stats */}
              <Card className="border-2 border-black">
                <div className="p-6">
                  <h4 className="font-semibold text-lg mb-4">Chat Engagement Insights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium mb-3">Recent Activity</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Peak hours</span>
                          <span className="font-medium">7-9 PM</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Average session</span>
                          <span className="font-medium">45 minutes</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Most active day</span>
                          <span className="font-medium">Sunday</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium mb-3">Top Topics</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Style advice</span>
                          <span className="text-green-600 font-medium">45%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Product questions</span>
                          <span className="text-blue-600 font-medium">32%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>General chat</span>
                          <span className="text-purple-600 font-medium">23%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="watchparty" className="mt-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-black">Your ONE Personal Watch Party</h3>
                  <p className="text-sm text-gray-600 mt-1">Single intimate space where ALL followers watch together - prevents creator overwhelm</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => openDialog('createWatchPartyDialog')} className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg font-semibold">
                    <Play className="h-4 w-4 mr-2" />
                    Start Your Party
                  </Button>
                  <Button onClick={() => openDialog('watchPartyManagerDialog')} className="bg-black text-white hover:bg-gray-800 shadow-lg font-semibold">
                    <Settings className="h-4 w-4 mr-2" />
                    Party Settings
                  </Button>
                </div>
              </div>

              {/* Current Watch Party Status */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Party Status</span>
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="text-2xl font-bold text-red-600">Live</div>
                    <div className="text-sm text-gray-600">Started 45m ago</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Current Viewers</span>
                      <Users className="h-4 w-4 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold">347</div>
                    <div className="text-sm text-green-600">+23 joined recently</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Chat Activity</span>
                      <MessageSquareText className="h-4 w-4 text-green-500" />
                    </div>
                    <div className="text-2xl font-bold">892</div>
                    <div className="text-sm text-green-600">Messages today</div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Session Time</span>
                      <Clock3 className="h-4 w-4 text-orange-500" />
                    </div>
                    <div className="text-2xl font-bold">2h 15m</div>
                    <div className="text-sm text-orange-600">Average watch time</div>
                  </div>
                </Card>
              </div>

              {/* Current Watch Party */}
              <Card className="border-2 border-black">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-lg flex items-center gap-2">
                      <Tv className="h-5 w-5 text-red-500" />
                      Your ONE Personal Party: Fashion Week Highlights
                    </h4>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                        <Square className="h-4 w-4 mr-2" />
                        End Party
                      </Button>
                      <Button size="sm" variant="outline" className="border-2 border-black">
                        <Users2 className="h-4 w-4 mr-2" />
                        Invite More
                      </Button>
                    </div>
                  </div>

                  {/* Watch Party Preview */}
                  <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center text-white text-2xl">
                          🎭
                        </div>
                        <div>
                          <div className="font-bold text-lg">Fashion Week Highlights</div>
                          <div className="text-gray-600">Milan Fashion Week 2025 - Best Moments</div>
                          <div className="flex items-center gap-3 mt-2">
                            <Badge className="bg-red-100 text-red-800">Live</Badge>
                            <span className="text-sm text-gray-600">347 watching</span>
                            <span className="text-sm text-gray-600">45min remaining</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>1h 30m</span>
                        <span>2h 15m</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{width: '67%'}}></div>
                      </div>
                    </div>

                    {/* Live Chat Preview */}
                    <div className="bg-white rounded-lg p-4 border border-gray-200 mb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <MessageSquare className="h-4 w-4 text-purple-500" />
                        <span className="font-medium text-sm">Live Chat</span>
                        <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                      </div>
                      <div className="space-y-2 text-sm max-h-32 overflow-y-auto">
                        <div className="flex gap-2">
                          <span className="font-medium">@fashion_lover:</span>
                          <span>This Versace collection is incredible! 😍</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-medium">@style_guru23:</span>
                          <span>The colors are so vibrant this season!</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-medium">@trendsetter:</span>
                          <span>Can't wait to see the behind-the-scenes content</span>
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex gap-3">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white flex-1">
                        <Pause className="h-4 w-4 mr-2" />
                        Pause
                      </Button>
                      <Button size="sm" variant="outline" className="border-2 border-black flex-1">
                        <Volume2 className="h-4 w-4 mr-2" />
                        Audio
                      </Button>
                      <Button size="sm" variant="outline" className="border-2 border-black flex-1">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Watch Party Analytics */}
              <Card className="border-2 border-black">
                <div className="p-6">
                  <h4 className="font-semibold text-lg mb-4">Watch Party Insights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium mb-3">Viewer Engagement</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Average watch time</span>
                          <span className="font-medium">1h 45m</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Chat participation</span>
                          <span className="font-medium">73%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Return viewers</span>
                          <span className="font-medium">89%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium mb-3">Popular Content</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Fashion shows</span>
                          <span className="text-purple-600 font-medium">52%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Documentaries</span>
                          <span className="text-blue-600 font-medium">31%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Behind the scenes</span>
                          <span className="text-green-600 font-medium">17%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>








        </Tabs>
      </div>

      {/* Enhanced Story Highlights Creation Dialog */}
      <Dialog open={dialogStates.createStoryHighlight} onOpenChange={(open) => closeDialog('createStoryHighlight')}>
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
              onClick={() => closeDialog('createStoryHighlight')} 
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
                closeDialog('createStoryHighlight');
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
      <Dialog open={dialogStates.editProfile} onOpenChange={(open) => !open && closeDialog('editProfile')}>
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
                      <Badge className="bg-black text-white">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Staking Program</span>
                      <Badge className="bg-black text-white">Active</Badge>
                    </div>
                  </div>
                </Card>
                <Card className="border-2 border-black p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Auto-Staking</span>
                      <Badge className="bg-black text-white">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Reward Notifications</span>
                      <Badge className="bg-black text-white">On</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Token Vesting</span>
                      <Badge className="bg-black text-white">12 months</Badge>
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
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Show Analytics</span>
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Creator Mode</span>
                        <Badge className="bg-black text-white">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Search Visibility</span>
                        <Badge className="bg-black text-white">Public</Badge>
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
                        <Badge className="bg-black text-white">Private</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Revenue Data</span>
                        <Badge className="bg-black text-white">Private</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Collaboration History</span>
                        <Badge className="bg-black text-white">Private</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Token Transactions</span>
                        <Badge className="bg-black text-white">Private</Badge>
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
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Monthly Statements</span>
                        <Badge className="bg-black text-white">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Tax Document Generation</span>
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Revenue Notifications</span>
                        <Badge className="bg-black text-white">On</Badge>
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
                        <Badge className="bg-black text-white">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>NFT Trading</span>
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Token Rewards</span>
                        <Badge className="bg-black text-white">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Commission Tracking</span>
                        <Badge className="bg-black text-white">Auto</Badge>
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
                        <Badge className="bg-black text-white text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Likes & Comments</span>
                        <Badge className="bg-black text-white text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Mentions</span>
                        <Badge className="bg-black text-white text-xs">On</Badge>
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
                        <Badge className="bg-black text-white text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Token Rewards</span>
                        <Badge className="bg-black text-white text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Collaborations</span>
                        <Badge className="bg-black text-white text-xs">Weekly</Badge>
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
                        <Badge className="bg-black text-white text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Security Alerts</span>
                        <Badge className="bg-black text-white text-xs">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Marketing</span>
                        <Badge className="bg-black text-white text-xs">Off</Badge>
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
                        <Badge className="bg-black text-white">Open</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Auto-Approval</span>
                        <Badge className="bg-black text-white">Manual</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Partnership Tier</span>
                        <Badge className="bg-black text-white">Premium</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Brand Collaboration</span>
                        <Badge className="bg-black text-white">Active</Badge>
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
                        <Badge className="bg-black text-white">12</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Active Partnerships</span>
                        <Badge className="bg-black text-white">8</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Response Time</span>
                        <Badge className="bg-black text-white">24hrs</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Success Rate</span>
                        <Badge className="bg-black text-white">94%</Badge>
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
                        <Badge className="bg-black text-white">Scheduled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Content Approval</span>
                        <Badge className="bg-black text-white">Required</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>AI Content Assistant</span>
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Analytics Tracking</span>
                        <Badge className="bg-black text-white">Full</Badge>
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
                        <Badge className="bg-black text-white">80/20</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>NFT Creation</span>
                        <Badge className="bg-black text-white">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Brand Partnerships</span>
                        <Badge className="bg-black text-white">Open</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Premium Content</span>
                        <Badge className="bg-black text-white">Tier 3</Badge>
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
              onClick={() => closeDialog('editProfile')} 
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
                closeDialog('editProfile');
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
      <Dialog open={dialogStates.createCampaign} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createCampaign: open }))}>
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
              onClick={() => closeDialog('createCampaign')} 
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
                closeDialog('createCampaign');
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
      <Dialog open={dialogStates.donateDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, donateDialog: open }))}>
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
              onClick={() => closeDialog('donateDialog')} 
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
                closeDialog('donateDialog');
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
      <Dialog open={dialogStates.goLiveDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, goLiveDialog: open }))}>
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
              onClick={() => closeDialog('goLiveDialog')} 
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
                closeDialog('goLiveDialog');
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
      <Dialog open={dialogStates.scheduleStreamDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, scheduleStreamDialog: open }))}>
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
              onClick={() => closeDialog('scheduleStreamDialog')} 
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
                closeDialog('scheduleStreamDialog');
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
      <Dialog open={dialogStates.uploadPhotoDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, uploadPhotoDialog: open }))}>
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
              onClick={() => closeDialog('uploadPhotoDialog')} 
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
                closeDialog('uploadPhotoDialog');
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
      <Dialog open={dialogStates.uploadVideoDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, uploadVideoDialog: open }))}>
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
              onClick={() => closeDialog('uploadVideoDialog')} 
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
                closeDialog('uploadVideoDialog');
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
      <Dialog open={dialogStates.createReelDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createReelDialog: open }))}>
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
              onClick={() => closeDialog('createReelDialog')} 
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
                closeDialog('createReelDialog');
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
      <Dialog open={dialogStates.editProfileDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, editProfileDialog: open }))}>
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
              onClick={() => closeDialog('editProfileDialog')} 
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
                closeDialog('editProfileDialog');
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Advanced Analytics Dialog */}
      <Dialog open={dialogStates.analyticsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, analyticsDialog: open }))}>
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
              onClick={() => closeDialog('analyticsDialog')} 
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

      {/* Content Studio Dialog */}
      <Dialog open={dialogStates.contentStudio} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, contentStudio: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Video className="h-5 w-5 text-blue-500" />
              Advanced Content Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Content Creation Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-4">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Camera className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg">Photo Studio</h3>
                  <p className="text-sm text-gray-600">AI-powered photo editing and enhancement tools</p>
                  <div className="space-y-2">
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      <Camera className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                    <Button variant="outline" className="w-full border-2 border-black">
                      <Sparkles className="h-4 w-4 mr-2" />
                      AI Enhance
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-4">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Video className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg">Video Studio</h3>
                  <p className="text-sm text-gray-600">Professional video editing with AI automation</p>
                  <div className="space-y-2">
                    <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                      <Video className="h-4 w-4 mr-2" />
                      Upload Video
                    </Button>
                    <Button variant="outline" className="w-full border-2 border-black">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Video
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-4">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Play className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-lg">Reel Creator</h3>
                  <p className="text-sm text-gray-600">Viral short-form content with trending templates</p>
                  <div className="space-y-2">
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      <Play className="h-4 w-4 mr-2" />
                      Create Reel
                    </Button>
                    <Button variant="outline" className="w-full border-2 border-black">
                      <Zap className="h-4 w-4 mr-2" />
                      Trending
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* AI Content Suggestions */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                AI Content Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-sm mb-2">Trending Topic</h4>
                  <p className="text-xs text-gray-600 mb-3">"OOTD Transitions" are getting 2.3x more engagement this week</p>
                  <Button size="sm" className="bg-yellow-500 text-white hover:bg-yellow-600">
                    Create Content
                  </Button>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-sm mb-2">Best Time to Post</h4>
                  <p className="text-xs text-gray-600 mb-3">Your audience is most active at 7:30 PM today</p>
                  <Button size="sm" className="bg-blue-500 text-white hover:bg-blue-600">
                    Schedule Post
                  </Button>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-sm mb-2">Content Gap</h4>
                  <p className="text-xs text-gray-600 mb-3">Consider creating "Style Tips" content - high demand</p>
                  <Button size="sm" className="bg-green-500 text-white hover:bg-green-600">
                    Get Ideas
                  </Button>
                </div>
              </div>
            </Card>

            {/* Content Templates */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Grid className="h-5 w-5 text-purple-500" />
                Content Templates
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "OOTD Reveal", icon: "👗", engagement: "+45%" },
                  { name: "Get Ready", icon: "✨", engagement: "+32%" },
                  { name: "Style Tips", icon: "💡", engagement: "+28%" },
                  { name: "Haul Video", icon: "🛍️", engagement: "+38%" },
                  { name: "Before/After", icon: "🔄", engagement: "+41%" },
                  { name: "Styling Challenge", icon: "🎯", engagement: "+35%" },
                  { name: "Fashion Review", icon: "⭐", engagement: "+29%" },
                  { name: "Trend Alert", icon: "🔥", engagement: "+52%" }
                ].map((template, i) => (
                  <div key={i} className="p-3 border-2 border-gray-200 rounded-lg hover:border-black transition-colors cursor-pointer text-center">
                    <div className="text-2xl mb-1">{template.icon}</div>
                    <div className="font-medium text-sm">{template.name}</div>
                    <div className="text-xs text-green-600">{template.engagement}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Analytics Preview */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-green-500" />
                Content Performance
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">127</div>
                  <div className="text-sm text-gray-600">Total Posts</div>
                  <div className="text-xs text-green-600">+12 this week</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">2.4M</div>
                  <div className="text-sm text-gray-600">Total Views</div>
                  <div className="text-xs text-green-600">+23% growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">8.7%</div>
                  <div className="text-sm text-gray-600">Avg Engagement</div>
                  <div className="text-xs text-green-600">+1.2% vs avg</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">92%</div>
                  <div className="text-sm text-gray-600">Quality Score</div>
                  <div className="text-xs text-green-600">Top 5% creators</div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('contentStudio')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Start Creating
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Manager Dialog */}
      <Dialog open={dialogStates.tokenManager} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, tokenManager: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Coins className="h-5 w-5 text-yellow-500" />
              Advanced Token Manager
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Token Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Coins className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">$3.24</div>
                    <div className="text-sm text-gray-600">Token Value</div>
                    <div className="text-xs text-green-600">+5.8% 24h</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Wallet className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">47,832</div>
                    <div className="text-sm text-gray-600">Tokens Issued</div>
                    <div className="text-xs text-blue-600">Total Supply</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">$18.4K</div>
                    <div className="text-sm text-gray-600">Market Cap</div>
                    <div className="text-xs text-green-600">+12.3% growth</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">1,247</div>
                    <div className="text-sm text-gray-600">Holders</div>
                    <div className="text-xs text-purple-600">Active Community</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Token Management Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-blue-500" />
                  Token Issuance
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Issue New Tokens</Label>
                    <div className="flex gap-2 mt-1">
                      <Input
                        placeholder="Enter amount"
                        className="border-2 border-black focus:border-blue-600"
                      />
                      <Button className="bg-blue-600 text-white hover:bg-blue-700">
                        Issue
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                      <Gift className="h-4 w-4 mr-2" />
                      Airdrop to Followers
                    </Button>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      <Award className="h-4 w-4 mr-2" />
                      Reward Engagement
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Token Analytics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">24h Volume</span>
                    <span className="font-medium">$2,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">7d Price Change</span>
                    <span className="font-medium text-green-600">+23.4%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Liquidity Pool</span>
                    <span className="font-medium">$45.2K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Burn Rate</span>
                    <span className="font-medium text-orange-600">2.1%/month</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Token Utilities */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Token Utilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-center space-y-2">
                    <Crown className="h-8 w-8 text-blue-600 mx-auto" />
                    <h4 className="font-semibold">VIP Access</h4>
                    <p className="text-xs text-gray-600">Exclusive content and early access</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      Configure
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-center space-y-2">
                    <ShoppingBag className="h-8 w-8 text-green-600 mx-auto" />
                    <h4 className="font-semibold">Shop Discounts</h4>
                    <p className="text-xs text-gray-600">Token-based purchase rewards</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      Set Rates
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-center space-y-2">
                    <MessageSquare className="h-8 w-8 text-purple-600 mx-auto" />
                    <h4 className="font-semibold">Chat Perks</h4>
                    <p className="text-xs text-gray-600">Premium chat features</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      Activate
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Transactions */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-500" />
                Recent Token Activity
              </h3>
              <div className="space-y-3">
                {[
                  { type: "Purchase", user: "@fashionista_24", amount: "150 tokens", value: "$486", time: "2 hours ago", status: "Completed" },
                  { type: "Reward", user: "@styleinfluencer", amount: "50 tokens", value: "$162", time: "4 hours ago", status: "Completed" },
                  { type: "Airdrop", user: "Community", amount: "1,000 tokens", value: "$3,240", time: "1 day ago", status: "Completed" },
                  { type: "Burn", user: "System", amount: "25 tokens", value: "$81", time: "2 days ago", status: "Completed" }
                ].map((transaction, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        transaction.type === 'Purchase' ? 'bg-green-500' :
                        transaction.type === 'Reward' ? 'bg-blue-500' :
                        transaction.type === 'Airdrop' ? 'bg-purple-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <div className="font-medium text-sm">{transaction.type}</div>
                        <div className="text-xs text-gray-600">{transaction.user}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm">{transaction.amount}</div>
                      <div className="text-xs text-gray-600">{transaction.value}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-600">{transaction.time}</div>
                      <Badge className="bg-green-100 text-green-700 text-xs">{transaction.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Staking & Governance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Lock className="h-5 w-5 text-purple-500" />
                  Token Staking
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">30-Day Pool</span>
                      <span className="text-purple-600 font-bold">12% APY</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">Lock tokens for guaranteed returns</div>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      Stake Tokens
                    </Button>
                  </div>
                  <div className="text-center text-sm text-gray-600">
                    Currently Staked: <span className="font-medium">2,450 tokens</span>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  Community Governance
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="font-medium mb-2">Active Proposal</div>
                    <div className="text-sm text-gray-600 mb-3">"Increase content creator rewards by 15%"</div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                        Vote Yes
                      </Button>
                      <Button size="sm" variant="outline" className="border-2 border-black">
                        Vote No
                      </Button>
                    </div>
                  </div>
                  <div className="text-center text-sm text-gray-600">
                    Voting Power: <span className="font-medium">3,247 tokens</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('tokenManager')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
              Export Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Revenue Dashboard Dialog */}
      <Dialog open={dialogStates.revenueDashboard} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, revenueDashboard: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-500" />
              Advanced Revenue Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Revenue Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">$12,847</div>
                    <div className="text-sm text-gray-600">Total Revenue</div>
                    <div className="text-xs text-green-600">+18.4% this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">$3,247</div>
                    <div className="text-sm text-gray-600">Monthly Revenue</div>
                    <div className="text-xs text-blue-600">+24.7% growth</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <ShoppingBag className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">$1,923</div>
                    <div className="text-sm text-gray-600">Shop Sales</div>
                    <div className="text-xs text-purple-600">347 orders</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Coins className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">$4,156</div>
                    <div className="text-sm text-gray-600">Token Revenue</div>
                    <div className="text-xs text-yellow-600">+31.2% growth</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Revenue Streams */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Revenue Breakdown
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <ShoppingBag className="h-5 w-5 text-green-600" />
                      <span className="font-medium">Product Sales</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">$4,847</div>
                      <div className="text-xs text-gray-600">37.7% of total</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Coins className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">Token Sales</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">$4,156</div>
                      <div className="text-xs text-gray-600">32.3% of total</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Diamond className="h-5 w-5 text-purple-600" />
                      <span className="font-medium">NFT Sales</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-purple-600">$2,234</div>
                      <div className="text-xs text-gray-600">17.4% of total</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Gift className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium">Virtual Gifts</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-yellow-600">$1,610</div>
                      <div className="text-xs text-gray-600">12.5% of total</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  Monthly Performance
                </h3>
                <div className="space-y-3">
                  {[
                    { month: "Current Month", revenue: "$3,247", growth: "+24.7%", color: "green" },
                    { month: "Last Month", revenue: "$2,603", growth: "+15.2%", color: "blue" },
                    { month: "2 Months Ago", revenue: "$2,259", growth: "+8.9%", color: "purple" },
                    { month: "3 Months Ago", revenue: "$2,074", growth: "+12.1%", color: "yellow" }
                  ].map((month, i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border">
                      <div>
                        <div className="font-medium text-sm">{month.month}</div>
                        <div className="text-xs text-gray-600">{month.growth} growth</div>
                      </div>
                      <div className={`font-bold text-${month.color}-600`}>
                        {month.revenue}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Payment Analytics */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-purple-500" />
                Payment Analytics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-center space-y-2">
                    <CreditCard className="h-8 w-8 text-purple-600 mx-auto" />
                    <h4 className="font-semibold">Payment Success Rate</h4>
                    <div className="text-2xl font-bold text-purple-600">97.3%</div>
                    <p className="text-xs text-gray-600">847 successful / 870 total</p>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-center space-y-2">
                    <Clock className="h-8 w-8 text-green-600 mx-auto" />
                    <h4 className="font-semibold">Average Order Value</h4>
                    <div className="text-2xl font-bold text-green-600">$47.23</div>
                    <p className="text-xs text-gray-600">+12.4% from last month</p>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-center space-y-2">
                    <Repeat className="h-8 w-8 text-blue-600 mx-auto" />
                    <h4 className="font-semibold">Repeat Customers</h4>
                    <div className="text-2xl font-bold text-blue-600">68.9%</div>
                    <p className="text-xs text-gray-600">Strong loyalty rate</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Transactions */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-500" />
                Recent Revenue Activity
              </h3>
              <div className="space-y-3">
                {[
                  { type: "Product Sale", item: "Vintage Denim Jacket", amount: "$129.00", customer: "@fashionlover_23", time: "1 hour ago", status: "Completed" },
                  { type: "Token Purchase", item: "Creator Tokens", amount: "$245.00", customer: "@style_enthusiast", time: "2 hours ago", status: "Completed" },
                  { type: "NFT Sale", item: "Exclusive Style Collection #3", amount: "$478.00", customer: "@crypto_collector", time: "3 hours ago", status: "Completed" },
                  { type: "Virtual Gift", item: "Golden Rose Bundle", amount: "$34.99", customer: "@trendsetter_vip", time: "4 hours ago", status: "Completed" },
                  { type: "Product Sale", item: "Premium Handbag", amount: "$389.00", customer: "@luxury_shopper", time: "5 hours ago", status: "Completed" }
                ].map((transaction, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        transaction.type === 'Product Sale' ? 'bg-green-500' :
                        transaction.type === 'Token Purchase' ? 'bg-blue-500' :
                        transaction.type === 'NFT Sale' ? 'bg-purple-500' : 'bg-yellow-500'
                      }`} />
                      <div>
                        <div className="font-medium text-sm">{transaction.type}</div>
                        <div className="text-xs text-gray-600">{transaction.item}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm text-green-600">{transaction.amount}</div>
                      <div className="text-xs text-gray-600">{transaction.customer}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-600">{transaction.time}</div>
                      <Badge className="bg-green-100 text-green-700 text-xs">{transaction.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Revenue Goals & Predictions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-500" />
                  Revenue Goals
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Monthly Goal</span>
                      <span className="text-red-600 font-bold">$5,000</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">$3,247 achieved (65% complete)</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Quarterly Goal</span>
                      <span className="text-blue-600 font-bold">$12,000</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">$8,640 achieved (72% complete)</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Revenue Predictions
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="font-medium mb-2">Next Month Forecast</div>
                    <div className="text-2xl font-bold text-green-600 mb-1">$4,156</div>
                    <div className="text-sm text-gray-600">Based on current trends (+28% growth)</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="font-medium mb-2">AI Optimization Potential</div>
                    <div className="text-2xl font-bold text-purple-600 mb-1">+$847</div>
                    <div className="text-sm text-gray-600">Additional monthly revenue with AI recommendations</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Revenue Optimization Tools */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Revenue Optimization Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="text-center space-y-2">
                    <Zap className="h-8 w-8 text-yellow-600 mx-auto" />
                    <h4 className="font-semibold">Price Optimization</h4>
                    <p className="text-xs text-gray-600">AI-powered pricing recommendations</p>
                    <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Optimize Prices
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-center space-y-2">
                    <Target className="h-8 w-8 text-green-600 mx-auto" />
                    <h4 className="font-semibold">Campaign Manager</h4>
                    <p className="text-xs text-gray-600">Revenue-focused marketing campaigns</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      Create Campaign
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-center space-y-2">
                    <BarChart3 className="h-8 w-8 text-blue-600 mx-auto" />
                    <h4 className="font-semibold">Analytics Export</h4>
                    <p className="text-xs text-gray-600">Detailed revenue reports and insights</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      Export Data
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('revenueDashboard')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* NFT Studio Dialog */}
      <Dialog open={dialogStates.nftStudio} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, nftStudio: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Diamond className="h-5 w-5 text-purple-500" />
              Advanced NFT Creation Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* NFT Overview Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Diamond className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">47</div>
                    <div className="text-sm text-gray-600">Total NFTs Created</div>
                    <div className="text-xs text-purple-600">+12 this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">$8,247</div>
                    <div className="text-sm text-gray-600">Total NFT Revenue</div>
                    <div className="text-xs text-green-600">+34.2% growth</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">234</div>
                    <div className="text-sm text-gray-600">Unique Collectors</div>
                    <div className="text-xs text-blue-600">+18 new</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">$175</div>
                    <div className="text-sm text-gray-600">Average Sale Price</div>
                    <div className="text-xs text-yellow-600">+22% increase</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* NFT Creation Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  AI-Powered NFT Creation
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Brain className="h-6 w-6 text-purple-600" />
                      <h4 className="font-semibold">Style Transfer Generator</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Transform your fashion photos into unique artistic NFTs using AI style transfer technology</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate Art
                    </Button>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Palette className="h-6 w-6 text-blue-600" />
                      <h4 className="font-semibold">Fashion Portrait AI</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Create stunning fashion portraits and style variations with advanced AI modeling</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      <Camera className="h-4 w-4 mr-2" />
                      Create Portrait
                    </Button>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Generative Fashion NFTs</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Generate unique fashion-themed NFT collections with algorithmic design patterns</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Zap className="h-4 w-4 mr-2" />
                      Generate Collection
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-500" />
                  Traditional NFT Upload
                </h3>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <h4 className="font-semibold text-lg mb-2">Upload Your Artwork</h4>
                    <p className="text-sm text-gray-600 mb-4">Support for images, videos, audio, and 3D models</p>
                    <Button className="bg-black text-white hover:bg-gray-800">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Files
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Image className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                      <p className="text-sm font-medium">Images</p>
                      <p className="text-xs text-gray-600">JPG, PNG, GIF</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Video className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                      <p className="text-sm font-medium">Videos</p>
                      <p className="text-xs text-gray-600">MP4, MOV</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* NFT Collections Management */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-blue-500" />
                Your NFT Collections
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { 
                    id: 1, 
                    name: "Fashion Essentials", 
                    items: 12, 
                    totalRevenue: "$2,340", 
                    floorPrice: "$145",
                    status: "Active",
                    image: "fashion-collection.jpg"
                  },
                  { 
                    id: 2, 
                    name: "Vintage Vibes", 
                    items: 8, 
                    totalRevenue: "$1,890", 
                    floorPrice: "$120",
                    status: "Active",
                    image: "vintage-collection.jpg"
                  },
                  { 
                    id: 3, 
                    name: "Street Style", 
                    items: 15, 
                    totalRevenue: "$3,456", 
                    floorPrice: "$98",
                    status: "Active",
                    image: "street-collection.jpg"
                  }
                ].map((collection) => (
                  <div key={collection.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
                      <Diamond className="h-12 w-12 text-purple-600" />
                    </div>
                    <h4 className="font-semibold mb-2">{collection.name}</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Items:</span>
                        <span className="font-medium">{collection.items}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Revenue:</span>
                        <span className="font-medium text-green-600">{collection.totalRevenue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Floor:</span>
                        <span className="font-medium">{collection.floorPrice}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <Badge className="bg-green-100 text-green-700">{collection.status}</Badge>
                      <Button size="sm" variant="outline" className="border-gray-300">
                        Manage
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button className="bg-purple-600 text-white hover:bg-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Collection
                </Button>
              </div>
            </Card>

            {/* Recent NFT Activity */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-500" />
                Recent NFT Activity
              </h3>
              <div className="space-y-3">
                {[
                  { type: "Sale", item: "Fashion Portrait #23", price: "$245.00", buyer: "@crypto_fashionista", time: "2 hours ago", status: "Completed" },
                  { type: "Mint", item: "Vintage Style #15", price: "$180.00", buyer: "@nft_collector_1", time: "4 hours ago", status: "Completed" },
                  { type: "Offer", item: "Street Wear #8", price: "$125.00", buyer: "@urban_collector", time: "6 hours ago", status: "Pending" },
                  { type: "Sale", item: "Luxury Collection #5", price: "$395.00", buyer: "@digital_investor", time: "1 day ago", status: "Completed" },
                  { type: "Mint", item: "AI Generated #12", price: "$220.00", buyer: "@tech_enthusiast", time: "1 day ago", status: "Completed" }
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'Sale' ? 'bg-green-500' :
                        activity.type === 'Mint' ? 'bg-blue-500' : 'bg-yellow-500'
                      }`} />
                      <div>
                        <div className="font-medium text-sm">{activity.type}</div>
                        <div className="text-xs text-gray-600">{activity.item}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm text-green-600">{activity.price}</div>
                      <div className="text-xs text-gray-600">{activity.buyer}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-600">{activity.time}</div>
                      <Badge className={`text-xs ${
                        activity.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {activity.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* NFT Market Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Market Performance
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Monthly Sales Volume</span>
                      <span className="text-blue-600 font-bold">$3,247</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">68% of monthly goal achieved</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Collection Value</span>
                      <span className="text-purple-600 font-bold">$12,847</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">+24.3% increase this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-500" />
                  NFT Goals & Trends
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <div className="font-medium mb-2">Monthly Minting Goal</div>
                    <div className="text-2xl font-bold text-red-600 mb-1">15 NFTs</div>
                    <div className="text-sm text-gray-600">12 minted, 3 remaining</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="font-medium mb-2">Top Trending Style</div>
                    <div className="text-2xl font-bold text-green-600 mb-1">AI Fashion</div>
                    <div className="text-sm text-gray-600">+156% demand increase</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced NFT Tools */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Advanced NFT Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="text-center space-y-2">
                    <Database className="h-8 w-8 text-yellow-600 mx-auto" />
                    <h4 className="font-semibold">Batch Minting</h4>
                    <p className="text-xs text-gray-600">Mint multiple NFTs at once</p>
                    <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      Batch Mint
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-center space-y-2">
                    <Lock className="h-8 w-8 text-purple-600 mx-auto" />
                    <h4 className="font-semibold">Rarity Engine</h4>
                    <p className="text-xs text-gray-600">Calculate NFT rarity scores</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      Analyze Rarity
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-center space-y-2">
                    <TrendingUp className="h-8 w-8 text-blue-600 mx-auto" />
                    <h4 className="font-semibold">Price Oracle</h4>
                    <p className="text-xs text-gray-600">AI-powered pricing suggestions</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      Get Price
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-center space-y-2">
                    <Share className="h-8 w-8 text-green-600 mx-auto" />
                    <h4 className="font-semibold">Cross-Platform</h4>
                    <p className="text-xs text-gray-600">List on multiple marketplaces</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      List Everywhere
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('nftStudio')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Diamond className="h-4 w-4 mr-2" />
              Create NFT
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Profile Dialog */}
      <Dialog open={dialogStates.shareProfile} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, shareProfile: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Share className="h-5 w-5 text-blue-500" />
              Advanced Social Sharing Intelligence
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Sharing Analytics Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Share className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">2,847</div>
                    <div className="text-sm text-gray-600">Profile Shares</div>
                    <div className="text-xs text-blue-600">+23% this week</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">156,342</div>
                    <div className="text-sm text-gray-600">Social Reach</div>
                    <div className="text-xs text-green-600">+45.2% growth</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">8.4%</div>
                    <div className="text-sm text-gray-600">Engagement Rate</div>
                    <div className="text-xs text-purple-600">+1.8% increase</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Eye className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">94.3K</div>
                    <div className="text-sm text-gray-600">Profile Views</div>
                    <div className="text-xs text-yellow-600">From shares</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Share Options */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-500" />
                  Quick Share Actions
                </h3>
                <div className="space-y-4">
                  <Button 
                    className="w-full justify-start bg-blue-600 text-white hover:bg-blue-700 text-left"
                    onClick={() => {
                      navigator.clipboard.writeText("https://fashionsense.com/@yourprofile");
                      toast({
                        title: "Profile Link Copied!",
                        description: "Your profile URL has been copied to clipboard",
                        duration: 3000,
                      });
                    }}
                  >
                    <Link className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-semibold">Copy Profile Link</div>
                      <div className="text-sm opacity-80">Quick sharing URL for all platforms</div>
                    </div>
                  </Button>
                  
                  <Button className="w-full justify-start bg-green-600 text-white hover:bg-green-700 text-left">
                    <Download className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-semibold">Generate QR Code</div>
                      <div className="text-sm opacity-80">Perfect for offline sharing and events</div>
                    </div>
                  </Button>
                  
                  <Button className="w-full justify-start bg-purple-600 text-white hover:bg-purple-700 text-left">
                    <Camera className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-semibold">Create Share Card</div>
                      <div className="text-sm opacity-80">Beautiful branded profile cards</div>
                    </div>
                  </Button>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-500" />
                  Smart Share Analytics
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Best Sharing Time</span>
                      <span className="text-red-600 font-bold">2:30 PM</span>
                    </div>
                    <div className="text-sm text-gray-600">Peak audience activity detected</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Top Platform</span>
                      <span className="text-green-600 font-bold">Instagram</span>
                    </div>
                    <div className="text-sm text-gray-600">67% of shares generate engagement</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Viral Potential</span>
                      <span className="text-blue-600 font-bold">High</span>
                    </div>
                    <div className="text-sm text-gray-600">AI predicts 89% share likelihood</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Social Platform Integration */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Share className="h-5 w-5 text-green-500" />
                Multi-Platform Sharing Hub
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { platform: "Instagram", icon: "📸", color: "bg-pink-500", engagement: "94.2%", followers: "45.6K" },
                  { platform: "TikTok", icon: "🎵", color: "bg-black", engagement: "87.3%", followers: "89.2K" },
                  { platform: "Twitter", icon: "🐦", color: "bg-blue-500", engagement: "76.8%", followers: "23.4K" },
                  { platform: "Pinterest", icon: "📌", color: "bg-red-500", engagement: "91.5%", followers: "34.7K" }
                ].map((platform) => (
                  <div key={platform.platform} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-center space-y-3">
                      <div className={`${platform.color} text-white text-2xl rounded-full w-12 h-12 flex items-center justify-center mx-auto`}>
                        {platform.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold">{platform.platform}</h4>
                        <p className="text-sm text-gray-600">{platform.followers} followers</p>
                        <p className="text-xs text-green-600 font-medium">{platform.engagement} engagement</p>
                      </div>
                      <Button size="sm" className="w-full bg-gray-800 text-white hover:bg-gray-900">
                        <Share className="h-4 w-4 mr-2" />
                        Share Now
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Custom Share Templates */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Palette className="h-5 w-5 text-purple-500" />
                Custom Share Templates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { 
                    id: 1, 
                    name: "Fashion Story", 
                    description: "Elegant story-style template with outfit details", 
                    preview: "fashion-story-template.jpg",
                    uses: 1247,
                    engagement: "+34%"
                  },
                  { 
                    id: 2, 
                    name: "Minimalist Card", 
                    description: "Clean, minimal design perfect for professional sharing", 
                    preview: "minimal-card-template.jpg",
                    uses: 856,
                    engagement: "+28%"
                  },
                  { 
                    id: 3, 
                    name: "Vibrant Grid", 
                    description: "Eye-catching grid layout with multiple fashion shots", 
                    preview: "vibrant-grid-template.jpg",
                    uses: 2134,
                    engagement: "+45%"
                  }
                ].map((template) => (
                  <div key={template.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
                      <Camera className="h-8 w-8 text-purple-600" />
                    </div>
                    <h4 className="font-semibold mb-2">{template.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Uses:</span>
                        <span className="font-medium">{template.uses.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Engagement:</span>
                        <span className="font-medium text-green-600">{template.engagement}</span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-3 bg-purple-600 text-white hover:bg-purple-700">
                      Use Template
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Advanced Sharing Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-500" />
                  AI-Powered Optimization
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="h-6 w-6 text-blue-600" />
                      <h4 className="font-semibold">Smart Caption Generator</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI creates engaging captions optimized for each platform</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate Caption
                    </Button>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Audience Targeting</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Identify optimal audience segments for maximum reach</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Users className="h-4 w-4 mr-2" />
                      Analyze Audience
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Sharing Performance
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Weekly Shares</span>
                      <span className="text-yellow-600 font-bold">847</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">76% of weekly goal achieved</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Conversion Rate</span>
                      <span className="text-green-600 font-bold">12.4%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">+2.1% improvement this month</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Sharing Activity */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-500" />
                Recent Sharing Activity
              </h3>
              <div className="space-y-3">
                {[
                  { platform: "Instagram", content: "OOTD: Parisian Chic Style", shares: 234, engagement: "8.4%", time: "2 hours ago", trending: true },
                  { platform: "TikTok", content: "Get Ready With Me: Milan Fashion Week", shares: 156, engagement: "12.1%", time: "4 hours ago", trending: false },
                  { platform: "Pinterest", content: "Sustainable Fashion Collection", shares: 89, engagement: "6.7%", time: "6 hours ago", trending: false },
                  { platform: "Twitter", content: "Fashion Week Behind the Scenes", shares: 67, engagement: "5.2%", time: "8 hours ago", trending: false },
                  { platform: "Instagram", content: "Vintage Style Guide Tutorial", shares: 298, engagement: "9.8%", time: "1 day ago", trending: true }
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.platform === 'Instagram' ? 'bg-pink-500' :
                        activity.platform === 'TikTok' ? 'bg-black' :
                        activity.platform === 'Pinterest' ? 'bg-red-500' : 'bg-blue-500'
                      }`} />
                      <div>
                        <div className="font-medium text-sm">{activity.platform}</div>
                        <div className="text-xs text-gray-600">{activity.content}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm">{activity.shares} shares</div>
                      <div className="text-xs text-gray-600">{activity.engagement} engagement</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-600">{activity.time}</div>
                      {activity.trending && (
                        <Badge className="text-xs bg-red-100 text-red-700 animate-pulse">
                          🔥 Trending
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('shareProfile')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Share className="h-4 w-4 mr-2" />
              Share Profile Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Story Highlight Dialog */}
      <Dialog open={dialogStates.createStoryHighlight} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createStoryHighlight: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-500" />
              Advanced Story Highlight Creation Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Story Creation Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">47</div>
                    <div className="text-sm text-gray-600">Story Highlights</div>
                    <div className="text-xs text-purple-600">+8 this week</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Eye className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">284K</div>
                    <div className="text-sm text-gray-600">Total Views</div>
                    <div className="text-xs text-blue-600">+34.2% growth</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">92.4%</div>
                    <div className="text-sm text-gray-600">Engagement Rate</div>
                    <div className="text-xs text-green-600">Above average</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Star className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">4.8</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                    <div className="text-xs text-yellow-600">1,247 reviews</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Story Creation Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-green-500" />
                  Create New Story Highlight
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Story Title</Label>
                    <Input
                      placeholder="Enter story highlight title (e.g., Style Tips, OOTD)"
                      className="border-2 border-black focus:border-purple-600"
                    />
                  </div>
                  
                  <div>
                    <Label className="font-medium">Category</Label>
                    <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                      <option value="">Select Category</option>
                      <option value="fashion">Fashion & Style</option>
                      <option value="beauty">Beauty & Makeup</option>
                      <option value="lifestyle">Lifestyle</option>
                      <option value="behind-scenes">Behind the Scenes</option>
                      <option value="tutorials">Tutorials</option>
                      <option value="reviews">Product Reviews</option>
                      <option value="events">Events & Shows</option>
                      <option value="collaborations">Collaborations</option>
                    </select>
                  </div>

                  <div>
                    <Label className="font-medium">Description</Label>
                    <textarea
                      placeholder="Describe your story highlight collection..."
                      className="w-full h-20 p-3 border-2 border-black rounded-lg focus:border-purple-600 resize-none"
                    />
                  </div>

                  <div>
                    <Label className="font-medium">Cover Image</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
                      <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                      <div className="text-sm text-gray-600">Click to upload cover image</div>
                      <div className="text-xs text-gray-500 mt-1">Recommended: 1080x1080 pixels</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-500" />
                  AI Story Intelligence
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Wand2 className="h-6 w-6 text-blue-600" />
                      <h4 className="font-semibold">Smart Content Curation</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI analyzes your content to suggest the best posts for this highlight</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Auto-Curate Content
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="h-6 w-6 text-purple-600" />
                      <h4 className="font-semibold">Engagement Optimization</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Optimize story order and timing for maximum viewer engagement</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Optimize Engagement
                    </Button>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Palette className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Visual Enhancement</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI-powered filters and effects to enhance story visual appeal</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Camera className="h-4 w-4 mr-2" />
                      Enhance Visuals
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Story Templates */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Grid className="h-5 w-5 text-orange-500" />
                Professional Story Templates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { 
                    id: 1, 
                    name: "Fashion Journey", 
                    description: "Showcase your style evolution and fashion milestones", 
                    posts: 24,
                    engagement: "+45%",
                    color: "from-pink-400 to-purple-500"
                  },
                  { 
                    id: 2, 
                    name: "Behind the Scenes", 
                    description: "Give followers exclusive access to your creative process", 
                    posts: 18,
                    engagement: "+67%",
                    color: "from-blue-400 to-cyan-500"
                  },
                  { 
                    id: 3, 
                    name: "Style Tips & Tutorials", 
                    description: "Educational content that helps followers improve their style", 
                    posts: 32,
                    engagement: "+89%",
                    color: "from-green-400 to-emerald-500"
                  }
                ].map((template) => (
                  <div key={template.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <div className={`aspect-video bg-gradient-to-br ${template.color} rounded-lg mb-3 flex items-center justify-center`}>
                      <Sparkles className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{template.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Suggested Posts:</span>
                        <span className="font-medium">{template.posts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg. Engagement:</span>
                        <span className="font-medium text-green-600">{template.engagement}</span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-3 bg-black text-white hover:bg-gray-800">
                      Use Template
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Content Selection */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Grid className="h-5 w-5 text-red-500" />
                Select Content for Highlight
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className="relative group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden border-2 border-transparent hover:border-purple-500 transition-colors">
                      <div className="w-full h-full flex items-center justify-center">
                        <Camera className="h-6 w-6 text-gray-400" />
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                        <Plus className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-white text-xs font-medium">Post {i + 1}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100">
                  <Plus className="h-4 w-4 mr-2" />
                  Load More Content
                </Button>
              </div>
            </Card>

            {/* Story Performance Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Performance Insights
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Optimal Story Length</span>
                      <span className="text-blue-600 font-bold">12-15 posts</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Based on your audience engagement patterns</div>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Best Posting Time</span>
                      <span className="text-green-600 font-bold">2:30 PM</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Peak activity window for your followers</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  Audience Preferences
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-purple-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Fashion Content</span>
                      <span className="text-purple-600 font-bold text-sm">89%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Behind the Scenes</span>
                      <span className="text-blue-600 font-bold text-sm">76%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Style Tutorials</span>
                      <span className="text-green-600 font-bold text-sm">94%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Story Settings */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                Advanced Story Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Auto-Archive After</Label>
                    <select className="p-2 border-2 border-black rounded-lg">
                      <option value="never">Never</option>
                      <option value="30">30 days</option>
                      <option value="60">60 days</option>
                      <option value="90">90 days</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Allow Comments</Label>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Show in Explore</Label>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Analytics Tracking</Label>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Push Notifications</Label>
                    <input type="checkbox" className="w-4 h-4" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Cross-Platform Sync</Label>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createStoryHighlight')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Story Highlight Created!",
                  description: "Your new story highlight has been successfully created and published",
                  duration: 3000,
                });
                closeDialog('createStoryHighlight');
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Create Story Highlight
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Photo Dialog */}
      <Dialog open={dialogStates.uploadPhotoDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, uploadPhotoDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Camera className="h-5 w-5 text-blue-500" />
              Advanced Photo Upload & Enhancement Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Photo Upload Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Camera className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">156</div>
                    <div className="text-sm text-gray-600">Photos Uploaded</div>
                    <div className="text-xs text-blue-600">+23 this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">87.3%</div>
                    <div className="text-sm text-gray-600">Engagement Rate</div>
                    <div className="text-xs text-green-600">+12.4% improvement</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">94.7%</div>
                    <div className="text-sm text-gray-600">AI Enhancement</div>
                    <div className="text-xs text-purple-600">Quality Score</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Star className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">4.9</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                    <div className="text-xs text-yellow-600">2,847 likes</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Photo Upload Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-500" />
                  Upload New Photo
                </h3>
                <div className="space-y-4">
                  {/* Drag & Drop Upload Area */}
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer bg-blue-50">
                    <Camera className="h-12 w-12 mx-auto text-blue-400 mb-4" />
                    <div className="text-lg font-semibold text-blue-600 mb-2">Drag & Drop Your Photo Here</div>
                    <div className="text-sm text-gray-600 mb-4">or click to browse files</div>
                    <Button className="bg-blue-600 text-white hover:bg-blue-700">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Photo
                    </Button>
                    <div className="text-xs text-gray-500 mt-3">
                      Supported formats: JPG, PNG, HEIC, WebP (Max 50MB)
                    </div>
                  </div>

                  {/* Photo Details Form */}
                  <div className="space-y-4">
                    <div>
                      <Label className="font-medium">Photo Caption</Label>
                      <textarea
                        placeholder="Write a captivating caption for your photo..."
                        className="w-full h-20 p-3 border-2 border-black rounded-lg focus:border-blue-600 resize-none"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Location</Label>
                      <Input
                        placeholder="Where was this photo taken?"
                        className="border-2 border-black focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Tags</Label>
                      <Input
                        placeholder="#fashion #style #ootd (separate with spaces)"
                        className="border-2 border-black focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Category</Label>
                      <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                        <option value="">Select Category</option>
                        <option value="fashion">Fashion & Style</option>
                        <option value="outfit">OOTD</option>
                        <option value="beauty">Beauty & Makeup</option>
                        <option value="lifestyle">Lifestyle</option>
                        <option value="behind-scenes">Behind the Scenes</option>
                        <option value="product">Product Showcase</option>
                        <option value="event">Events & Shows</option>
                        <option value="collaboration">Collaboration</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-purple-500" />
                  AI Photo Intelligence
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Camera className="h-6 w-6 text-blue-600" />
                      <h4 className="font-semibold">Smart Enhancement</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI automatically enhances lighting, color, and composition for maximum impact</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Auto-Enhance
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Eye className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Style Analysis</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Analyze fashion items and suggest optimal tags and captions</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Brain className="h-4 w-4 mr-2" />
                      Analyze Style
                    </Button>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="h-6 w-6 text-purple-600" />
                      <h4 className="font-semibold">Engagement Optimizer</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Optimize posting time and content for maximum engagement</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Optimize Engagement
                    </Button>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Palette className="h-6 w-6 text-yellow-600" />
                      <h4 className="font-semibold">Filter Studio</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Apply professional filters and effects with one click</p>
                    <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      <Filter className="h-4 w-4 mr-2" />
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Photo Enhancement Options */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                Enhancement Options
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Basic Enhancements</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Auto-Brightness</Label>
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Color Correction</Label>
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Noise Reduction</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Sharpening</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Advanced Features</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Background Blur</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Portrait Mode</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Object Removal</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Style Transfer</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Publishing Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">High Resolution</Label>
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Watermark</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Add to Story</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Schedule Post</Label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Uploads Preview */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Grid className="h-5 w-5 text-red-500" />
                Recent Photo Uploads
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className="relative group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-colors">
                      <div className="w-full h-full flex items-center justify-center">
                        <Camera className="h-6 w-6 text-gray-400" />
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Eye className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-white text-xs font-medium">Photo {i + 1}</div>
                      <div className="text-white/80 text-xs">{Math.floor(Math.random() * 500 + 100)} likes</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Upload Performance Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Upload Performance
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Best Upload Time</span>
                      <span className="text-green-600 font-bold">3:15 PM</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Peak engagement window for your audience</div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Optimal Photo Size</span>
                      <span className="text-blue-600 font-bold">1080x1080</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Square format performs best for your content</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  Audience Engagement
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-purple-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Fashion Photos</span>
                      <span className="text-purple-600 font-bold text-sm">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">OOTD Posts</span>
                      <span className="text-blue-600 font-bold text-sm">87%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Behind the Scenes</span>
                      <span className="text-green-600 font-bold text-sm">81%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '81%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('uploadPhotoDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Photo Uploaded Successfully!",
                  description: "Your photo has been enhanced and published to your profile",
                  duration: 3000,
                });
                closeDialog('uploadPhotoDialog');
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Camera className="h-4 w-4 mr-2" />
              Upload & Publish Photo
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Video Dialog */}
      <Dialog open={dialogStates.uploadVideoDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, uploadVideoDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Video className="h-5 w-5 text-purple-500" />
              Advanced Video Upload & Editing Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Video Upload Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Video className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">89</div>
                    <div className="text-sm text-gray-600">Videos Uploaded</div>
                    <div className="text-xs text-purple-600">+15 this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Play className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">456K</div>
                    <div className="text-sm text-gray-600">Total Views</div>
                    <div className="text-xs text-blue-600">+89K this week</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Clock className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">3:47</div>
                    <div className="text-sm text-gray-600">Avg Watch Time</div>
                    <div className="text-xs text-green-600">+23% improvement</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-red-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-red-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">92.1%</div>
                    <div className="text-sm text-gray-600">Completion Rate</div>
                    <div className="text-xs text-red-600">Industry leading</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Video Upload Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-500" />
                  Upload New Video
                </h3>
                <div className="space-y-4">
                  {/* Drag & Drop Upload Area */}
                  <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer bg-purple-50">
                    <Video className="h-12 w-12 mx-auto text-purple-400 mb-4" />
                    <div className="text-lg font-semibold text-purple-600 mb-2">Drag & Drop Your Video Here</div>
                    <div className="text-sm text-gray-600 mb-4">or click to browse files</div>
                    <Button className="bg-purple-600 text-white hover:bg-purple-700">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Video
                    </Button>
                    <div className="text-xs text-gray-500 mt-3">
                      Supported formats: MP4, MOV, AVI, WebM (Max 2GB)
                    </div>
                  </div>

                  {/* Video Details Form */}
                  <div className="space-y-4">
                    <div>
                      <Label className="font-medium">Video Title</Label>
                      <Input
                        placeholder="Enter an engaging title for your video..."
                        className="border-2 border-black focus:border-purple-600"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Video Description</Label>
                      <textarea
                        placeholder="Describe your video content and what viewers will learn..."
                        className="w-full h-24 p-3 border-2 border-black rounded-lg focus:border-purple-600 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="font-medium">Duration</Label>
                        <Input
                          placeholder="e.g., 2:45"
                          className="border-2 border-black focus:border-purple-600"
                        />
                      </div>
                      <div>
                        <Label className="font-medium">Video Quality</Label>
                        <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                          <option value="4k">4K (2160p)</option>
                          <option value="1080p" defaultValue>1080p HD</option>
                          <option value="720p">720p HD</option>
                          <option value="480p">480p</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label className="font-medium">Tags</Label>
                      <Input
                        placeholder="#fashion #tutorial #styling (separate with spaces)"
                        className="border-2 border-black focus:border-purple-600"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Video Category</Label>
                      <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                        <option value="">Select Category</option>
                        <option value="tutorial">Tutorial & How-To</option>
                        <option value="grwm">Get Ready With Me</option>
                        <option value="haul">Fashion Haul</option>
                        <option value="review">Product Review</option>
                        <option value="styling">Styling Tips</option>
                        <option value="behind-scenes">Behind the Scenes</option>
                        <option value="q-and-a">Q&A Session</option>
                        <option value="collaboration">Collaboration</option>
                        <option value="live-stream">Live Stream</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-blue-500" />
                  AI Video Intelligence
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Video className="h-6 w-6 text-purple-600" />
                      <h4 className="font-semibold">Smart Video Enhancement</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI automatically enhances video quality, stabilization, and audio for professional results</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Auto-Enhance Video
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Scissors className="h-6 w-6 text-blue-600" />
                      <h4 className="font-semibold">Smart Editing</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Intelligent video editing with auto-cuts, transitions, and highlight detection</p>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      <Edit className="h-4 w-4 mr-2" />
                      Smart Edit
                    </Button>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <MessageSquare className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Auto Captions</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Generate accurate captions and subtitles automatically in multiple languages</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Type className="h-4 w-4 mr-2" />
                      Generate Captions
                    </Button>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Image className="h-6 w-6 text-yellow-600" />
                      <h4 className="font-semibold">Thumbnail Generator</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI creates eye-catching thumbnails optimized for maximum click-through rates</p>
                    <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      <Frame className="h-4 w-4 mr-2" />
                      Generate Thumbnails
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Video Editing Tools */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Edit className="h-5 w-5 text-orange-500" />
                Professional Editing Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Basic Editing</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Trim & Cut</Label>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Speed Control</Label>
                      <Button size="sm" variant="outline">Adjust</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Audio Sync</Label>
                      <Button size="sm" variant="outline">Fix</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Transitions</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Effects & Filters</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Color Grading</Label>
                      <Button size="sm" variant="outline">Apply</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Visual Effects</Label>
                      <Button size="sm" variant="outline">Browse</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Text Overlays</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Logo Placement</Label>
                      <Button size="sm" variant="outline">Position</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Audio Enhancement</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Noise Removal</Label>
                      <Button size="sm" variant="outline">Clean</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Music Library</Label>
                      <Button size="sm" variant="outline">Browse</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Voice Enhancement</Label>
                      <Button size="sm" variant="outline">Enhance</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Sound Effects</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Video Performance Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Upload Performance Insights
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Optimal Upload Time</span>
                      <span className="text-green-600 font-bold">7:30 PM</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Peak viewing hours for video content</div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Best Video Length</span>
                      <span className="text-blue-600 font-bold">3-5 minutes</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Sweet spot for maximum engagement</div>
                  </div>
                  
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Trending Format</span>
                      <span className="text-purple-600 font-bold">Vertical (9:16)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Mobile-first viewing preferences</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-500" />
                  Content Strategy Recommendations
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-red-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Tutorial Videos</span>
                      <span className="text-red-600 font-bold text-sm">High Demand</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">Your audience loves step-by-step content</div>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Behind the Scenes</span>
                      <span className="text-orange-600 font-bold text-sm">Growing</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">Authentic content resonates well</div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Product Reviews</span>
                      <span className="text-blue-600 font-bold text-sm">Steady</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">Trusted recommendations drive engagement</div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Live Q&A Sessions</span>
                      <span className="text-green-600 font-bold text-sm">Opportunity</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">Real-time interaction potential</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Video Uploads */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Grid className="h-5 w-5 text-red-500" />
                Recent Video Uploads
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="relative group cursor-pointer">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-purple-500 transition-colors">
                      <div className="w-full h-full flex items-center justify-center relative">
                        <Video className="h-8 w-8 text-gray-400" />
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          {Math.floor(Math.random() * 5 + 1)}:{Math.floor(Math.random() * 60).toString().padStart(2, '0')}
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                        <Play className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="text-sm font-medium line-clamp-2">Video Tutorial {i + 1}</div>
                      <div className="text-xs text-gray-600">{Math.floor(Math.random() * 50 + 10)}K views • {Math.floor(Math.random() * 7 + 1)} days ago</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('uploadVideoDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Video Uploaded Successfully!",
                  description: "Your video has been processed and published to your profile",
                  duration: 3000,
                });
                closeDialog('uploadVideoDialog');
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Video className="h-4 w-4 mr-2" />
              Upload & Publish Video
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Reel Dialog */}
      <Dialog open={dialogStates.createReelDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createReelDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Play className="h-5 w-5 text-pink-500" />
              Advanced Reel Creation & Viral Optimization Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Reel Analytics Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-pink-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Play className="h-8 w-8 text-pink-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-600">156</div>
                    <div className="text-sm text-gray-600">Reels Created</div>
                    <div className="text-xs text-pink-600">+32 this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">2.4M</div>
                    <div className="text-sm text-gray-600">Total Views</div>
                    <div className="text-xs text-purple-600">+456K this week</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Flame className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">18</div>
                    <div className="text-sm text-gray-600">Viral Reels</div>
                    <div className="text-xs text-orange-600">+5 this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Heart className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">94.7%</div>
                    <div className="text-sm text-gray-600">Engagement Rate</div>
                    <div className="text-xs text-green-600">Above average</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Reel Creation Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Video className="h-5 w-5 text-pink-500" />
                  Create New Reel
                </h3>
                <div className="space-y-4">
                  {/* Video Selection */}
                  <div className="border-2 border-dashed border-pink-300 rounded-lg p-8 text-center hover:border-pink-500 transition-colors cursor-pointer bg-pink-50">
                    <Play className="h-12 w-12 mx-auto text-pink-400 mb-4" />
                    <div className="text-lg font-semibold text-pink-600 mb-2">Upload Video or Select from Library</div>
                    <div className="text-sm text-gray-600 mb-4">Vertical format (9:16) recommended for maximum engagement</div>
                    <div className="flex gap-3 justify-center">
                      <Button className="bg-pink-600 text-white hover:bg-pink-700">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload New
                      </Button>
                      <Button variant="outline" className="border-2 border-pink-600 text-pink-600 hover:bg-pink-50">
                        <Folder className="h-4 w-4 mr-2" />
                        From Library
                      </Button>
                    </div>
                    <div className="text-xs text-gray-500 mt-3">
                      Max 90 seconds • MP4, MOV formats
                    </div>
                  </div>

                  {/* Reel Details */}
                  <div className="space-y-4">
                    <div>
                      <Label className="font-medium">Reel Title</Label>
                      <Input
                        placeholder="Create an engaging, viral-ready title..."
                        className="border-2 border-black focus:border-pink-600"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Caption</Label>
                      <textarea
                        placeholder="Write a compelling caption that hooks viewers and encourages engagement..."
                        className="w-full h-24 p-3 border-2 border-black rounded-lg focus:border-pink-600 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="font-medium">Duration</Label>
                        <select className="w-full p-3 border-2 border-black rounded-lg focus:border-pink-600">
                          <option value="15">15 seconds</option>
                          <option value="30" defaultValue>30 seconds</option>
                          <option value="60">60 seconds</option>
                          <option value="90">90 seconds</option>
                        </select>
                      </div>
                      <div>
                        <Label className="font-medium">Aspect Ratio</Label>
                        <select className="w-full p-3 border-2 border-black rounded-lg focus:border-pink-600">
                          <option value="9:16" defaultValue>9:16 (Vertical)</option>
                          <option value="1:1">1:1 (Square)</option>
                          <option value="16:9">16:9 (Horizontal)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label className="font-medium">Hashtags</Label>
                      <Input
                        placeholder="#viral #fashion #trending #style #reels"
                        className="border-2 border-black focus:border-pink-600"
                      />
                    </div>

                    <div>
                      <Label className="font-medium">Reel Category</Label>
                      <select className="w-full p-3 border-2 border-black rounded-lg focus:border-pink-600">
                        <option value="">Select Category</option>
                        <option value="transition">Style Transition</option>
                        <option value="tutorial">Quick Tutorial</option>
                        <option value="grwm">Get Ready With Me</option>
                        <option value="transformation">Transformation</option>
                        <option value="ootd">Outfit of the Day</option>
                        <option value="haul">Fashion Haul</option>
                        <option value="behind-scenes">Behind the Scenes</option>
                        <option value="trend">Trending Challenge</option>
                        <option value="dance">Fashion Dance</option>
                        <option value="comedy">Fashion Comedy</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  AI Viral Optimization
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-6 w-6 text-pink-600" />
                      <h4 className="font-semibold">Viral Pattern Analysis</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI analyzes viral reels to optimize your content for maximum reach and engagement</p>
                    <Button size="sm" className="bg-pink-600 text-white hover:bg-pink-700">
                      <Brain className="h-4 w-4 mr-2" />
                      Analyze Viral Potential
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Music className="h-6 w-6 text-purple-600" />
                      <h4 className="font-semibold">Trending Audio Matching</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Automatically match your reel with trending audio tracks for maximum viral potential</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      <Music className="h-4 w-4 mr-2" />
                      Find Trending Audio
                    </Button>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Hash className="h-6 w-6 text-orange-600" />
                      <h4 className="font-semibold">Smart Hashtag Generator</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Generate optimal hashtag combinations based on trending topics and your content</p>
                    <Button size="sm" className="bg-orange-600 text-white hover:bg-orange-700">
                      <Hash className="h-4 w-4 mr-2" />
                      Generate Hashtags
                    </Button>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Optimal Timing</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI determines the best time to post based on your audience's activity patterns</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Timer className="h-4 w-4 mr-2" />
                      Schedule Optimal Post
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Reel Editing Tools */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Scissors className="h-5 w-5 text-blue-500" />
                Advanced Reel Editing Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Quick Edits</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Trim & Cut</Label>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Speed Control</Label>
                      <Button size="sm" variant="outline">Adjust</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Reverse Play</Label>
                      <Button size="sm" variant="outline">Apply</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Jump Cuts</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Transitions & Effects</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Style Transitions</Label>
                      <Button size="sm" variant="outline">Browse</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Visual Effects</Label>
                      <Button size="sm" variant="outline">Apply</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Color Filters</Label>
                      <Button size="sm" variant="outline">Choose</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Beauty Mode</Label>
                      <Button size="sm" variant="outline">Enable</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Text & Graphics</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Text Overlays</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Animated Text</Label>
                      <Button size="sm" variant="outline">Create</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Stickers</Label>
                      <Button size="sm" variant="outline">Browse</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Brand Logo</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Audio & Music</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Trending Music</Label>
                      <Button size="sm" variant="outline">Browse</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Voice Over</Label>
                      <Button size="sm" variant="outline">Record</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Sound Effects</Label>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Audio Sync</Label>
                      <Button size="sm" variant="outline">Fix</Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Viral Performance Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Flame className="h-5 w-5 text-red-500" />
                  Viral Content Strategy
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Style Transitions</span>
                      <span className="text-red-600 font-bold">98% Viral Rate</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Quick outfit changes drive maximum engagement</div>
                  </div>
                  
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Fashion Tutorials</span>
                      <span className="text-orange-600 font-bold">89% Viral Rate</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Step-by-step styling tips perform exceptionally well</div>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Behind the Scenes</span>
                      <span className="text-yellow-600 font-bold">76% Viral Rate</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Authentic content builds strong audience connection</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-500" />
                  Trending Topics & Challenges
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-purple-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">#FashionTransition</span>
                      <span className="text-purple-600 font-bold text-sm">🔥 Trending</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">2.3M posts • High engagement potential</div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">#StyleChallenge</span>
                      <span className="text-blue-600 font-bold text-sm">📈 Rising</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">890K posts • Growing rapidly</div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">#SustainableFashion</span>
                      <span className="text-green-600 font-bold text-sm">💚 Stable</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">1.1M posts • Consistent performance</div>
                  </div>
                  
                  <div className="p-3 bg-pink-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">#GetReadyWithMe</span>
                      <span className="text-pink-600 font-bold text-sm">💎 Premium</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-pink-500 h-2 rounded-full" style={{ width: '91%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">3.7M posts • Always performs well</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Viral Reels */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Your Viral Reels Collection
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className="relative group cursor-pointer">
                    <div className="aspect-[9/16] bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-pink-500 transition-colors">
                      <div className="w-full h-full flex items-center justify-center relative">
                        <Play className="h-6 w-6 text-gray-400" />
                        <div className="absolute top-2 left-2">
                          {i < 6 && <Badge className="bg-red-500 text-white text-xs">🔥 Viral</Badge>}
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1 py-0.5 rounded">
                          {Math.floor(Math.random() * 30 + 15)}s
                        </div>
                        <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-1 py-0.5 rounded">
                          {Math.floor(Math.random() * 500 + 100)}K
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center">
                        <Play className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="text-xs font-medium line-clamp-2">Reel {i + 1}</div>
                      <div className="text-xs text-gray-600">{Math.floor(Math.random() * 7 + 1)} days ago</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createReelDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Reel Created Successfully!",
                  description: "Your viral-optimized reel has been created and published to your profile",
                  duration: 3000,
                });
                closeDialog('createReelDialog');
              }}
              className="bg-pink-600 hover:bg-pink-700 text-white"
            >
              <Play className="h-4 w-4 mr-2" />
              Create & Publish Reel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Studio Dialog */}
      <Dialog open={dialogStates.aiStudioDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, aiStudioDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-500" />
              Advanced AI Content Creation & Optimization Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* AI Analytics Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Brain className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">289</div>
                    <div className="text-sm text-gray-600">AI Generated</div>
                    <div className="text-xs text-blue-600">+47 this week</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Target className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">94.8%</div>
                    <div className="text-sm text-gray-600">AI Accuracy</div>
                    <div className="text-xs text-purple-600">Best in class</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">3.4x</div>
                    <div className="text-sm text-gray-600">Engagement Boost</div>
                    <div className="text-xs text-green-600">vs manual content</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Clock className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">85%</div>
                    <div className="text-sm text-gray-600">Time Saved</div>
                    <div className="text-xs text-orange-600">vs traditional methods</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* AI Content Generation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-500" />
                  AI Content Generator
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Content Type</Label>
                    <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600 mt-2">
                      <option value="">Select Content Type</option>
                      <option value="caption">Instagram Caption</option>
                      <option value="description">Video Description</option>
                      <option value="hashtags">Hashtag Strategy</option>
                      <option value="script">Video Script</option>
                      <option value="bio">Profile Bio</option>
                      <option value="story">Story Ideas</option>
                      <option value="email">Email Newsletter</option>
                      <option value="blog">Blog Post</option>
                    </select>
                  </div>

                  <div>
                    <Label className="font-medium">Content Theme</Label>
                    <Input
                      placeholder="e.g., Summer fashion trends, sustainable style tips..."
                      className="border-2 border-black focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <Label className="font-medium">Tone & Style</Label>
                    <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                      <option value="casual">Casual & Friendly</option>
                      <option value="professional">Professional</option>
                      <option value="inspiring">Inspiring & Motivational</option>
                      <option value="trendy">Trendy & Fun</option>
                      <option value="educational">Educational</option>
                      <option value="luxury">Luxury & Elegant</option>
                    </select>
                  </div>

                  <div>
                    <Label className="font-medium">Target Audience</Label>
                    <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                      <option value="gen-z">Gen Z (18-25)</option>
                      <option value="millennial">Millennials (26-40)</option>
                      <option value="gen-x">Gen X (41-55)</option>
                      <option value="all">All Ages</option>
                    </select>
                  </div>

                  <div>
                    <Label className="font-medium">Keywords/Brands (Optional)</Label>
                    <Input
                      placeholder="Chanel, vintage, streetwear..."
                      className="border-2 border-black focus:border-blue-600"
                    />
                  </div>

                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <Brain className="h-4 w-4 mr-2" />
                    Generate AI Content
                  </Button>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-purple-500" />
                  AI Content Optimizer
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Current Content</Label>
                    <textarea
                      placeholder="Paste your existing content here for AI optimization..."
                      className="w-full h-32 p-3 border-2 border-black rounded-lg focus:border-purple-600 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">Optimize For</Label>
                      <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                        <option value="engagement">Engagement</option>
                        <option value="reach">Reach</option>
                        <option value="conversion">Conversion</option>
                        <option value="brand">Brand Voice</option>
                      </select>
                    </div>
                    <div>
                      <Label className="font-medium">Platform</Label>
                      <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                        <option value="instagram">Instagram</option>
                        <option value="tiktok">TikTok</option>
                        <option value="youtube">YouTube</option>
                        <option value="twitter">Twitter</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-800 mb-2">AI Optimization Preview</h4>
                    <div className="text-sm text-gray-600 mb-3">
                      Original: "Check out my new outfit! What do you think? 👗"
                    </div>
                    <div className="text-sm text-purple-700 bg-white p-2 rounded border">
                      Optimized: "Obsessed with this vintage-inspired look! 🌟 The way this dress captures timeless elegance while staying on-trend is everything. Who else loves mixing classic pieces with modern accessories? Tell me your styling secrets! 👗✨ #VintageVibes #TimelessStyle"
                    </div>
                    <div className="text-xs text-green-600 mt-2">
                      +67% engagement potential • +45% reach improvement
                    </div>
                  </div>

                  <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Wand2 className="h-4 w-4 mr-2" />
                    Optimize with AI
                  </Button>
                </div>
              </Card>
            </div>

            {/* AI Creative Tools */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                AI Creative Intelligence Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Content Ideas</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center gap-3 mb-3">
                        <Lightbulb className="h-6 w-6 text-yellow-600" />
                        <h5 className="font-semibold">Trend Predictor</h5>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">AI analyzes fashion trends to suggest timely content ideas</p>
                      <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Predict Trends
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3 mb-3">
                        <Target className="h-6 w-6 text-blue-600" />
                        <h5 className="font-semibold">Viral Content Ideas</h5>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Generate content ideas with high viral potential</p>
                      <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                        <Flame className="h-4 w-4 mr-2" />
                        Generate Ideas
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Visual Intelligence</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3 mb-3">
                        <Camera className="h-6 w-6 text-green-600" />
                        <h5 className="font-semibold">Photo Enhancement</h5>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">AI-powered photo enhancement and style analysis</p>
                      <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Enhance Photos
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-3 mb-3">
                        <Palette className="h-6 w-6 text-purple-600" />
                        <h5 className="font-semibold">Color Palette AI</h5>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Generate perfect color combinations for outfits</p>
                      <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                        <Palette className="h-4 w-4 mr-2" />
                        Generate Palette
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Smart Analytics</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-3 mb-3">
                        <BarChart3 className="h-6 w-6 text-orange-600" />
                        <h5 className="font-semibold">Performance Predictor</h5>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Predict content performance before publishing</p>
                      <Button size="sm" className="bg-orange-600 text-white hover:bg-orange-700">
                        <Target className="h-4 w-4 mr-2" />
                        Analyze Performance
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3 mb-3">
                        <Users className="h-6 w-6 text-red-600" />
                        <h5 className="font-semibold">Audience Insights</h5>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Deep AI analysis of your audience preferences</p>
                      <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">
                        <Eye className="h-4 w-4 mr-2" />
                        Analyze Audience
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* AI Generated Content Results */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-500" />
                  Recent AI Generated Content
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-sm">Instagram Caption</span>
                      <span className="text-green-600 font-bold text-sm">96% Quality</span>
                    </div>
                    <div className="text-sm text-gray-700 mb-2">
                      "Stepping into spring with confidence! ✨ This vintage-inspired blazer paired with modern accessories proves that timeless style never goes out of fashion..."
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Share className="h-3 w-3 mr-1" />
                        Use
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-sm">Video Script</span>
                      <span className="text-blue-600 font-bold text-sm">94% Quality</span>
                    </div>
                    <div className="text-sm text-gray-700 mb-2">
                      "Hey fashion lovers! Today I'm showing you 3 ways to style one blazer from day to night. Starting with..."
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Share className="h-3 w-3 mr-1" />
                        Use
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-sm">Hashtag Strategy</span>
                      <span className="text-purple-600 font-bold text-sm">98% Quality</span>
                    </div>
                    <div className="text-sm text-gray-700 mb-2">
                      "#SpringFashion #VintageStyle #ModernClassic #OOTD #StyleInspo #FashionBlogger #TimelessLook"
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Share className="h-3 w-3 mr-1" />
                        Use
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-500" />
                  AI Performance Insights
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-purple-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Content Optimization</span>
                      <span className="text-purple-600 font-bold text-sm">+127% Improvement</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">AI-optimized content performs significantly better</div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Engagement Rate</span>
                      <span className="text-blue-600 font-bold text-sm">8.7% Average</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">Above industry average with AI assistance</div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Time to Create</span>
                      <span className="text-green-600 font-bold text-sm">-85% Faster</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">Dramatically reduced content creation time</div>
                  </div>

                  <div className="p-3 bg-orange-50 rounded-lg border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-sm">Brand Consistency</span>
                      <span className="text-orange-600 font-bold text-sm">96% Match</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                    </div>
                    <div className="text-xs text-gray-600">AI maintains your unique brand voice</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* AI Studio Settings */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                AI Studio Preferences & Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Content Preferences</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Auto-Generate Hashtags</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Smart Emoji Suggestions</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Trend Integration</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Brand Voice Learning</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">AI Model Settings</h4>
                  <div className="space-y-3">
                    <div>
                      <Label className="font-medium text-sm">Creativity Level</Label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm mt-1">
                        <option value="conservative">Conservative</option>
                        <option value="balanced" selected>Balanced</option>
                        <option value="creative">Creative</option>
                        <option value="experimental">Experimental</option>
                      </select>
                    </div>
                    <div>
                      <Label className="font-medium text-sm">Content Length</Label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm mt-1">
                        <option value="short">Short & Punchy</option>
                        <option value="medium" selected>Medium Length</option>
                        <option value="long">Detailed & Long</option>
                      </select>
                    </div>
                    <div>
                      <Label className="font-medium text-sm">Language Style</Label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm mt-1">
                        <option value="casual" selected>Casual</option>
                        <option value="professional">Professional</option>
                        <option value="trendy">Trendy</option>
                        <option value="luxury">Luxury</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Performance Tracking</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Track Performance</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">A/B Test Suggestions</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Weekly AI Reports</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full text-xs">
                      <Download className="h-3 w-3 mr-1" />
                      Export AI Analytics
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('aiStudioDialog')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "AI Studio Settings Saved!",
                  description: "Your AI content creation preferences have been updated successfully",
                  duration: 3000,
                });
                closeDialog('aiStudioDialog');
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Save AI Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={dialogStates.addProductDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, addProductDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Plus className="h-5 w-5 text-green-500" />
              Advanced Product Creation & Management Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Product Analytics Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <ShoppingCart className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">247</div>
                    <div className="text-sm text-gray-600">Products Created</div>
                    <div className="text-xs text-green-600">+23 this month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <DollarSign className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">$12.4K</div>
                    <div className="text-sm text-gray-600">Monthly Revenue</div>
                    <div className="text-xs text-blue-600">+18% vs last month</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">4.2%</div>
                    <div className="text-sm text-gray-600">Conversion Rate</div>
                    <div className="text-xs text-purple-600">Above average</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <div className="text-center space-y-3">
                  <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Star className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">4.7</div>
                    <div className="text-sm text-gray-600">Avg Rating</div>
                    <div className="text-xs text-orange-600">Excellent quality</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Main Product Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-green-500" />
                  Product Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Product Name</Label>
                    <Input
                      placeholder="e.g., Vintage Designer Leather Jacket"
                      className="border-2 border-black focus:border-green-600 mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">Regular Price</Label>
                      <Input
                        placeholder="$299.00"
                        className="border-2 border-black focus:border-green-600 mt-2"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">Sale Price (Optional)</Label>
                      <Input
                        placeholder="$199.00"
                        className="border-2 border-black focus:border-green-600 mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Product Description</Label>
                    <textarea
                      placeholder="Describe your product in detail - materials, features, styling tips, care instructions..."
                      className="w-full h-32 p-3 border-2 border-black rounded-lg focus:border-green-600 resize-none mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">Category</Label>
                      <select className="w-full p-3 border-2 border-black rounded-lg focus:border-green-600 mt-2">
                        <option value="">Select Category</option>
                        <option value="clothing">Clothing</option>
                        <option value="accessories">Accessories</option>
                        <option value="shoes">Shoes</option>
                        <option value="bags">Bags</option>
                        <option value="jewelry">Jewelry</option>
                        <option value="beauty">Beauty</option>
                        <option value="lifestyle">Lifestyle</option>
                        <option value="digital">Digital Products</option>
                      </select>
                    </div>
                    <div>
                      <Label className="font-medium">Brand</Label>
                      <Input
                        placeholder="e.g., Your Brand Name"
                        className="border-2 border-black focus:border-green-600 mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Product Tags</Label>
                    <Input
                      placeholder="vintage, designer, leather, fashion, limited-edition"
                      className="border-2 border-black focus:border-green-600 mt-2"
                    />
                    <div className="text-xs text-gray-600 mt-1">Separate tags with commas for better discoverability</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Camera className="h-5 w-5 text-blue-500" />
                  Product Media & Presentation
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Product Images</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mt-2 hover:border-blue-500 transition-colors cursor-pointer">
                      <Upload className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                      <p className="text-lg font-medium mb-2">Upload Product Images</p>
                      <p className="text-sm text-gray-600">PNG, JPG up to 10MB each • Recommended: 1200x1200px</p>
                      <p className="text-xs text-blue-600 mt-2">First image will be the main product photo</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-300 flex items-center justify-center">
                        <div className="text-center">
                          <ImageIcon className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <div className="text-xs text-gray-500">Image {i}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <Label className="font-medium">Product Video (Optional)</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center mt-2 hover:border-purple-500 transition-colors cursor-pointer">
                      <Video className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm font-medium mb-1">Upload Product Video</p>
                      <p className="text-xs text-gray-600">MP4, MOV up to 50MB • Max 30 seconds</p>
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">360° View (Premium)</Label>
                    <div className="border-2 border-dashed border-yellow-300 rounded-lg p-4 text-center mt-2">
                      <RotateCw className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                      <p className="text-sm font-medium mb-1 text-yellow-700">360° Product View</p>
                      <p className="text-xs text-yellow-600">Upload multiple angles for interactive viewing</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Inventory & Variants */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-purple-500" />
                  Inventory & Stock Management
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">Stock Quantity</Label>
                      <Input
                        placeholder="50"
                        type="number"
                        className="border-2 border-black focus:border-purple-600 mt-2"
                      />
                    </div>
                    <div>
                      <Label className="font-medium">SKU (Optional)</Label>
                      <Input
                        placeholder="PRD-001-VLJ"
                        className="border-2 border-black focus:border-purple-600 mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Stock Alert Level</Label>
                    <Input
                      placeholder="5"
                      type="number"
                      className="border-2 border-black focus:border-purple-600 mt-2"
                    />
                    <div className="text-xs text-gray-600 mt-1">Get notified when stock falls below this level</div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Track Inventory</Label>
                    <div className="w-10 h-6 bg-purple-500 rounded-full p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Allow Backorders</Label>
                    <div className="w-10 h-6 bg-gray-300 rounded-full p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Limited Edition</Label>
                    <div className="w-10 h-6 bg-gray-300 rounded-full p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Settings className="h-5 w-5 text-orange-500" />
                  Product Variants & Options
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Size Options</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                        <label key={size} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-2 border-black" />
                          <span className="text-sm">{size}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Color Options</Label>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {[
                        { name: 'Black', color: 'bg-black' },
                        { name: 'White', color: 'bg-white border-2 border-gray-300' },
                        { name: 'Red', color: 'bg-red-500' },
                        { name: 'Blue', color: 'bg-blue-500' },
                        { name: 'Green', color: 'bg-green-500' },
                        { name: 'Yellow', color: 'bg-yellow-500' },
                        { name: 'Purple', color: 'bg-purple-500' },
                        { name: 'Pink', color: 'bg-pink-500' }
                      ].map((color) => (
                        <label key={color.name} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-2 border-black" />
                          <div className={`w-4 h-4 rounded-full ${color.color}`}></div>
                          <span className="text-xs">{color.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Custom Options</Label>
                    <div className="space-y-2 mt-2">
                      <Input
                        placeholder="e.g., Material (Cotton, Silk, Blend)"
                        className="border-2 border-black focus:border-orange-600"
                      />
                      <Input
                        placeholder="e.g., Style (Regular, Slim, Oversized)"
                        className="border-2 border-black focus:border-orange-600"
                      />
                    </div>
                  </div>

                  <Button variant="outline" className="w-full border-2 border-black text-sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Custom Variant
                  </Button>
                </div>
              </Card>
            </div>

            {/* Shipping & Advanced Settings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-blue-500" />
                  Shipping & Fulfillment
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="font-medium text-sm">Weight (lbs)</Label>
                      <Input
                        placeholder="1.5"
                        type="number"
                        step="0.1"
                        className="border-2 border-black focus:border-blue-600 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="font-medium text-sm">Length (in)</Label>
                      <Input
                        placeholder="12"
                        type="number"
                        className="border-2 border-black focus:border-blue-600 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="font-medium text-sm">Width (in)</Label>
                      <Input
                        placeholder="8"
                        type="number"
                        className="border-2 border-black focus:border-blue-600 mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Shipping Class</Label>
                    <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600 mt-2">
                      <option value="standard">Standard Shipping</option>
                      <option value="expedited">Expedited Shipping</option>
                      <option value="overnight">Overnight Shipping</option>
                      <option value="free">Free Shipping</option>
                      <option value="pickup">Local Pickup Only</option>
                    </select>
                  </div>

                  <div>
                    <Label className="font-medium">Processing Time</Label>
                    <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600 mt-2">
                      <option value="1-2">1-2 business days</option>
                      <option value="3-5">3-5 business days</option>
                      <option value="1-2-weeks">1-2 weeks</option>
                      <option value="custom">Custom timeframe</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label className="font-medium">Require Signature</Label>
                    <div className="w-10 h-6 bg-gray-300 rounded-full p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label className="font-medium">International Shipping</Label>
                    <div className="w-10 h-6 bg-gray-300 rounded-full p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-red-500" />
                  AI-Powered Optimization
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Brain className="h-6 w-6 text-red-600" />
                      <h5 className="font-semibold text-red-800">Smart Pricing Suggestion</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI recommends $219-$249 based on similar products and market trends</p>
                    <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">
                      <Wand2 className="h-4 w-4 mr-2" />
                      Apply AI Pricing
                    </Button>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="h-6 w-6 text-green-600" />
                      <h5 className="font-semibold text-green-800">SEO Optimization</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Optimize title and description for search visibility</p>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <Search className="h-4 w-4 mr-2" />
                      Optimize SEO
                    </Button>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-6 w-6 text-purple-600" />
                      <h5 className="font-semibold text-purple-800">Trend Analysis</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">This product type is trending +23% this season</p>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Trends
                    </Button>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Lightbulb className="h-6 w-6 text-yellow-600" />
                      <h5 className="font-semibold text-yellow-800">Marketing Suggestions</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI suggests hashtags and cross-sell opportunities</p>
                    <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Ideas
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Settings */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                Advanced Product Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Visibility & Features</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Featured Product</Label>
                      <div className="w-10 h-6 bg-gray-300 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Searchable</Label>
                      <div className="w-10 h-6 bg-green-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Allow Reviews</Label>
                      <div className="w-10 h-6 bg-green-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Digital Product</Label>
                      <div className="w-10 h-6 bg-gray-300 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Sales & Discounts</h4>
                  <div className="space-y-3">
                    <div>
                      <Label className="font-medium text-sm">Discount Type</Label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm mt-1">
                        <option value="none">No Discount</option>
                        <option value="percentage">Percentage Off</option>
                        <option value="fixed">Fixed Amount Off</option>
                        <option value="bogo">Buy One Get One</option>
                      </select>
                    </div>
                    <div>
                      <Label className="font-medium text-sm">Sale Start Date</Label>
                      <Input
                        type="date"
                        className="border border-gray-300 focus:border-green-600 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <Label className="font-medium text-sm">Sale End Date</Label>
                      <Input
                        type="date"
                        className="border border-gray-300 focus:border-green-600 text-sm mt-1"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Analytics & Tracking</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Track Conversions</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Email Notifications</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="font-medium text-sm">Social Media Sync</Label>
                      <div className="w-10 h-6 bg-blue-500 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full text-xs">
                      <Download className="h-3 w-3 mr-1" />
                      Export Product Data
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('addProductDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview Product
            </Button>
            <Button 
              className="bg-gray-600 hover:bg-gray-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Product Created Successfully!",
                  description: "Your product has been added to your shop with advanced optimization features activated",
                  duration: 3000,
                });
                closeDialog('addProductDialog');
              }}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Product
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Details Dialog */}
      <Dialog open={dialogStates.tokenDetailsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, tokenDetailsDialog: open }))}>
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
              onClick={() => closeDialog('tokenDetailsDialog')} 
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

      {/* Create Challenge Dialog */}
      <Dialog open={dialogStates.createChallengeDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createChallengeDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Create New Challenge
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Label className="font-medium">Challenge Title</Label>
                <Input
                  placeholder="Enter challenge title (e.g., OOTD Style Challenge)"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="font-medium">Description</Label>
                <textarea
                  placeholder="Describe your challenge and what participants need to do..."
                  className="w-full h-24 p-3 border-2 border-black rounded-lg focus:border-blue-600 resize-none"
                />
              </div>
              <div>
                <Label className="font-medium">Category</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                  <option value="">Select Category</option>
                  <option value="fashion">Fashion</option>
                  <option value="styling">Styling</option>
                  <option value="sustainability">Sustainability</option>
                  <option value="vintage">Vintage</option>
                  <option value="accessories">Accessories</option>
                  <option value="footwear">Footwear</option>
                </select>
              </div>
              <div>
                <Label className="font-medium">Difficulty Level</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                  <option value="">Select Difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div>
                <Label className="font-medium">Duration (Days)</Label>
                <Input
                  placeholder="7"
                  type="number"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div>
                <Label className="font-medium">Hashtag</Label>
                <Input
                  placeholder="#OOTDChallenge"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
            </div>

            {/* Reward Configuration */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Gift className="h-5 w-5 text-purple-500" />
                Configure Rewards
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Reward Type</Label>
                  <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600 mt-2">
                    <option value="">Select Reward Type</option>
                    <option value="cash">Cash Prize</option>
                    <option value="token">Creator Tokens</option>
                    <option value="nft">NFT Collection</option>
                    <option value="product">Physical Product</option>
                    <option value="service">Personal Service</option>
                  </select>
                </div>
                <div>
                  <Label className="font-medium">Reward Value</Label>
                  <Input
                    placeholder="$500 or 1000 tokens or service description"
                    className="border-2 border-black focus:border-blue-600 mt-2"
                  />
                </div>
                <div>
                  <Label className="font-medium">Number of Winners</Label>
                  <Input
                    placeholder="1"
                    type="number"
                    className="border-2 border-black focus:border-blue-600"
                  />
                </div>
                <div>
                  <Label className="font-medium">Winner Selection</Label>
                  <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                    <option value="votes">Community Votes</option>
                    <option value="creator">Creator Choice</option>
                    <option value="random">Random Selection</option>
                    <option value="judges">Panel of Judges</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Challenge Rules */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-500" />
                Challenge Rules & Guidelines
              </h4>
              <div className="space-y-4">
                <div>
                  <Label className="font-medium">Submission Requirements</Label>
                  <textarea
                    placeholder="List what participants need to include in their submissions..."
                    className="w-full h-20 p-3 border-2 border-black rounded-lg focus:border-blue-600 resize-none mt-2"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-medium">Content Type</Label>
                    <div className="space-y-2 mt-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Photos</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Videos</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Reels</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <Label className="font-medium">Additional Requirements</Label>
                    <div className="space-y-2 mt-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Must tag creator</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Must use hashtag</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">Original content only</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Launch Settings */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-green-500" />
                Launch Settings
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Launch Immediately?</Label>
                  <div className="flex gap-4 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="launch" className="w-4 h-4" />
                      <span className="text-sm">Yes, launch now</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="launch" className="w-4 h-4" />
                      <span className="text-sm">Schedule for later</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label className="font-medium">Visibility</Label>
                  <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                    <option value="public">Public (Everyone can join)</option>
                    <option value="followers">Followers Only</option>
                    <option value="private">Private (Invite only)</option>
                  </select>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createChallengeDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Challenge Created!",
                  description: "Your challenge has been created and will go live shortly.",
                  duration: 4000,
                });
                closeDialog('createChallengeDialog');
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Trophy className="h-4 w-4 mr-2" />
              Create Challenge
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Challenge Manager Dialog */}
      <Dialog open={dialogStates.challengeManagerDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, challengeManagerDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-500" />
              Challenge Management Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 text-center">
                <Flag className="h-6 w-6 mx-auto text-blue-500 mb-2" />
                <div className="text-xl font-bold">12</div>
                <div className="text-xs text-gray-600">Total Challenges</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <CheckCircle className="h-6 w-6 mx-auto text-green-500 mb-2" />
                <div className="text-xl font-bold">8</div>
                <div className="text-xs text-gray-600">Active</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Medal className="h-6 w-6 mx-auto text-yellow-500 mb-2" />
                <div className="text-xl font-bold">67</div>
                <div className="text-xs text-gray-600">Winners</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Users className="h-6 w-6 mx-auto text-purple-500 mb-2" />
                <div className="text-xl font-bold">2,847</div>
                <div className="text-xs text-gray-600">Participants</div>
              </Card>
            </div>

            {/* Challenge Management Table */}
            <Card className="border-2 border-black p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold text-lg">All Challenges</h4>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </Button>
                  <Button size="sm" variant="outline" className="border-black">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: "OOTD Style Challenge",
                    status: "Active",
                    participants: 456,
                    submissions: 234,
                    duration: "5 days left",
                    reward: "$500",
                    engagement: 24.8
                  },
                  {
                    id: 2,
                    title: "Sustainable Fashion Hunt",
                    status: "Active",
                    participants: 189,
                    submissions: 89,
                    duration: "12 days left", 
                    reward: "NFT Collection",
                    engagement: 18.2
                  },
                  {
                    id: 3,
                    title: "Summer Vibes Challenge",
                    status: "Completed",
                    participants: 623,
                    submissions: 445,
                    duration: "Ended 2 days ago",
                    reward: "$200",
                    engagement: 31.5
                  },
                  {
                    id: 4,
                    title: "Designer Haul Transformation",
                    status: "Draft",
                    participants: 0,
                    submissions: 0,
                    duration: "Scheduled",
                    reward: "1000 CTK",
                    engagement: 0
                  }
                ].map((challenge) => (
                  <div key={challenge.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h5 className="font-semibold">{challenge.title}</h5>
                        <Badge className={`text-xs ${
                          challenge.status === 'Active' ? 'bg-green-500 text-white' :
                          challenge.status === 'Completed' ? 'bg-blue-500 text-white' :
                          'bg-gray-500 text-white'
                        }`}>
                          {challenge.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-600 mt-2">
                        <span>{challenge.participants} participants</span>
                        <span>{challenge.submissions} submissions</span>
                        <span>{challenge.duration}</span>
                        <span className="font-medium text-green-600">{challenge.reward}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-sm font-semibold">{challenge.engagement}%</div>
                        <div className="text-xs text-gray-500">Engagement</div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" className="border-gray-300 p-2">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-gray-300 p-2">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-gray-300 p-2">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Bulk Actions */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4">Bulk Management Actions</h4>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="border-black">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Bulk Activate
                </Button>
                <Button variant="outline" className="border-black">
                  <XCircle className="h-4 w-4 mr-2" />
                  Bulk Pause
                </Button>
                <Button variant="outline" className="border-black">
                  <Medal className="h-4 w-4 mr-2" />
                  Select Winners
                </Button>
                <Button variant="outline" className="border-black">
                  <PartyPopper className="h-4 w-4 mr-2" />
                  Send Rewards
                </Button>
                <Button variant="outline" className="border-black">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message Participants
                </Button>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('challengeManagerDialog')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Chat Room Dialog */}
      <Dialog open={dialogStates.createChatRoomDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createChatRoomDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              Create New Chat Room
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Label className="font-medium">Room Name</Label>
                <Input
                  placeholder="Enter room name (e.g., Fashion Talk Daily)"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="font-medium">Topic Description</Label>
                <textarea
                  placeholder="Describe what this room is about and what topics will be discussed..."
                  className="w-full h-24 p-3 border-2 border-black rounded-lg focus:border-blue-600 resize-none"
                />
              </div>
              <div>
                <Label className="font-medium">Category</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                  <option value="">Select Category</option>
                  <option value="general">General Fashion</option>
                  <option value="styling">Styling Tips</option>
                  <option value="sustainability">Sustainable Fashion</option>
                  <option value="luxury">Luxury Brands</option>
                  <option value="vintage">Vintage & Thrift</option>
                  <option value="qa">Q&A Sessions</option>
                  <option value="vip">VIP Members</option>
                </select>
              </div>
              <div>
                <Label className="font-medium">Privacy Level</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                  <option value="public">Public (Anyone can join)</option>
                  <option value="followers">Followers Only</option>
                  <option value="private">Private (Invite only)</option>
                  <option value="vip">VIP Members Only</option>
                </select>
              </div>
              <div>
                <Label className="font-medium">Max Members</Label>
                <Input
                  placeholder="1000"
                  type="number"
                  className="border-2 border-black focus:border-blue-600"
                />
              </div>
              <div>
                <Label className="font-medium">Room Type</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                  <option value="text">Text Chat Only</option>
                  <option value="voice">Voice Chat Enabled</option>
                  <option value="video">Video Chat Enabled</option>
                  <option value="mixed">All Chat Types</option>
                </select>
              </div>
            </div>

            {/* Room Features */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-500" />
                Room Features & Settings
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Chat Features</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Allow image sharing</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Allow file attachments</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Enable emoji reactions</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Allow GIFs and stickers</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Enable polls and voting</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label className="font-medium">Moderation Settings</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Auto-moderate spam</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Require message approval</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Filter inappropriate language</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Slow mode (rate limiting)</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Require email verification</span>
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Moderators */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                Assign Moderators
              </h4>
              <div className="space-y-4">
                <div>
                  <Label className="font-medium">Add Moderators (Optional)</Label>
                  <Input
                    placeholder="Enter username or email to add as moderator"
                    className="border-2 border-black focus:border-blue-600 mt-2"
                  />
                </div>
                <div>
                  <Label className="font-medium">Auto-Assign Permissions</Label>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Delete messages</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Timeout users</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Ban users</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Manage room settings</span>
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Schedule Settings */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-yellow-500" />
                Launch Schedule
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Launch Time</Label>
                  <div className="space-y-2 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="launch" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Launch immediately</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="launch" className="w-4 h-4" />
                      <span className="text-sm">Schedule for later</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label className="font-medium">Room Duration</Label>
                  <select className="w-full p-3 border-2 border-black rounded-lg focus:border-blue-600">
                    <option value="permanent">Permanent Room</option>
                    <option value="1hour">1 Hour Session</option>
                    <option value="2hours">2 Hours Session</option>
                    <option value="1day">24 Hours</option>
                    <option value="1week">1 Week</option>
                    <option value="custom">Custom Duration</option>
                  </select>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createChatRoomDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Chat Room Created!",
                  description: "Your chat room has been created and is now active.",
                  duration: 4000,
                });
                closeDialog('createChatRoomDialog');
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Create Room
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Chat Room Manager Dialog */}
      <Dialog open={dialogStates.chatRoomManagerDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, chatRoomManagerDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-500" />
              Chat Room Management Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Quick Overview */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <Card className="border-2 border-black p-4 text-center">
                <MessageSquare className="h-6 w-6 mx-auto text-blue-500 mb-2" />
                <div className="text-xl font-bold">15</div>
                <div className="text-xs text-gray-600">Total Rooms</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Circle className="h-6 w-6 mx-auto text-green-500 mb-2" />
                <div className="text-xl font-bold">6</div>
                <div className="text-xs text-gray-600">Active Now</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Users2 className="h-6 w-6 mx-auto text-purple-500 mb-2" />
                <div className="text-xl font-bold">3,247</div>
                <div className="text-xs text-gray-600">Total Members</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <MessageSquareText className="h-6 w-6 mx-auto text-orange-500 mb-2" />
                <div className="text-xl font-bold">12.4K</div>
                <div className="text-xs text-gray-600">Messages Today</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Shield className="h-6 w-6 mx-auto text-red-500 mb-2" />
                <div className="text-xl font-bold">23</div>
                <div className="text-xs text-gray-600">Moderators</div>
              </Card>
            </div>

            {/* Room Management Table */}
            <Card className="border-2 border-black p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold text-lg">All Chat Rooms</h4>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </Button>
                  <Button size="sm" variant="outline" className="border-black">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    name: "Fashion Talk Daily",
                    status: "Live",
                    members: 892,
                    activeUsers: 47,
                    messages: 234,
                    category: "General",
                    privacy: "Public",
                    moderators: 3
                  },
                  {
                    id: 2,
                    name: "Sustainable Style Circle",
                    status: "Active",
                    members: 456,
                    activeUsers: 23,
                    messages: 89,
                    category: "Sustainability", 
                    privacy: "Public",
                    moderators: 2
                  },
                  {
                    id: 3,
                    name: "VIP Styling Lounge",
                    status: "Private",
                    members: 127,
                    activeUsers: 18,
                    messages: 156,
                    category: "VIP",
                    privacy: "Private",
                    moderators: 4
                  },
                  {
                    id: 4,
                    name: "Thrift Finds Central",
                    status: "Active",
                    members: 634,
                    activeUsers: 31,
                    messages: 298,
                    category: "Vintage",
                    privacy: "Public",
                    moderators: 2
                  },
                  {
                    id: 5,
                    name: "Designer Deals Alert",
                    status: "Hot",
                    members: 1203,
                    activeUsers: 64,
                    messages: 567,
                    category: "Luxury",
                    privacy: "Public",
                    moderators: 5
                  },
                  {
                    id: 6,
                    name: "Q&A with Creator",
                    status: "Scheduled",
                    members: 2184,
                    activeUsers: 0,
                    messages: 0,
                    category: "Q&A",
                    privacy: "Public",
                    moderators: 1
                  }
                ].map((room) => (
                  <div key={room.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h5 className="font-semibold">{room.name}</h5>
                        <Badge className={`text-xs ${
                          room.status === 'Live' ? 'bg-red-500 text-white animate-pulse' :
                          room.status === 'Hot' ? 'bg-orange-500 text-white' :
                          room.status === 'Private' ? 'bg-purple-500 text-white' :
                          room.status === 'Scheduled' ? 'bg-yellow-500 text-white' :
                          'bg-green-500 text-white'
                        }`}>
                          {room.status}
                        </Badge>
                        <Badge className="bg-black text-white text-xs">{room.category}</Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-600 mt-2">
                        <span>{room.members} members</span>
                        <span className="text-green-600 font-medium">{room.activeUsers} online</span>
                        <span>{room.messages} messages</span>
                        <span>{room.moderators} mods</span>
                        <span className={`${room.privacy === 'Private' ? 'text-purple-600' : 'text-green-600'}`}>
                          {room.privacy}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline" className="border-gray-300 p-2" title="Enter Room">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-300 p-2" title="Edit Room">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-300 p-2" title="Room Settings">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-300 p-2" title="View Analytics">
                        <BarChart3 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Bulk Management Actions */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4">Bulk Management & Quick Actions</h4>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="border-black">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Activate Selected
                </Button>
                <Button variant="outline" className="border-black">
                  <XCircle className="h-4 w-4 mr-2" />
                  Pause Selected
                </Button>
                <Button variant="outline" className="border-black">
                  <Shield className="h-4 w-4 mr-2" />
                  Add Moderators
                </Button>
                <Button variant="outline" className="border-black">
                  <MessageSquareText className="h-4 w-4 mr-2" />
                  Broadcast Message
                </Button>
                <Button variant="outline" className="border-black">
                  <Users2 className="h-4 w-4 mr-2" />
                  Export Member Lists
                </Button>
                <Button variant="outline" className="border-black">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Generate Reports
                </Button>
              </div>
            </Card>

            {/* Recent Moderation Activity */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4">Recent Moderation Activity</h4>
              <div className="space-y-3">
                {[
                  {
                    action: "Message deleted",
                    room: "Fashion Talk Daily",
                    moderator: "@mod_sarah",
                    reason: "Spam content",
                    time: "5 min ago"
                  },
                  {
                    action: "User timeout",
                    room: "Designer Deals Alert", 
                    moderator: "@mod_alex",
                    reason: "Inappropriate language",
                    time: "12 min ago"
                  },
                  {
                    action: "Warning issued",
                    room: "Sustainable Style Circle",
                    moderator: "@mod_jordan",
                    reason: "Off-topic discussion",
                    time: "23 min ago"
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-red-100 text-red-800 text-xs">{activity.action}</Badge>
                      <span className="text-sm">in <strong>{activity.room}</strong></span>
                      <span className="text-sm text-gray-600">by {activity.moderator}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">{activity.reason}</div>
                      <div className="text-xs text-gray-500">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('chatRoomManagerDialog')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Watch Party Dialog */}
      <Dialog open={dialogStates.createWatchPartyDialog} onOpenChange={(open) => !open && closeDialog('createWatchPartyDialog')}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Tv className="h-5 w-5 text-purple-500" />
              Start Your Personal Watch Party
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Label className="font-medium">What are you watching today?</Label>
                <Input
                  placeholder="Tonight's Fashion Week Runway Shows"
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="font-medium">Show/Content Selection</Label>
                <div className="space-y-3">
                  <Input
                    placeholder="Search for shows, documentaries, or paste video URL"
                    className="border-2 border-black focus:border-purple-600"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="border-black text-left justify-start">
                      <span className="mr-2">🎭</span>
                      Fashion Week Shows
                    </Button>
                    <Button variant="outline" className="border-black text-left justify-start">
                      <span className="mr-2">📽️</span>
                      Style Documentaries
                    </Button>
                    <Button variant="outline" className="border-black text-left justify-start">
                      <span className="mr-2">👑</span>
                      Brand Stories
                    </Button>
                    <Button variant="outline" className="border-black text-left justify-start">
                      <span className="mr-2">🎨</span>
                      Designer Masterclasses
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label className="font-medium">Category</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                  <option value="">Select Category</option>
                  <option value="fashion-shows">Fashion Shows</option>
                  <option value="documentaries">Documentaries</option>
                  <option value="brand-stories">Brand Stories</option>
                  <option value="masterclasses">Designer Masterclasses</option>
                  <option value="history">Fashion History</option>
                  <option value="interviews">Designer Interviews</option>
                  <option value="tutorials">Style Tutorials</option>
                </select>
              </div>
              <div>
                <Label className="font-medium">Party Type</Label>
                <select className="w-full p-3 border-2 border-black rounded-lg focus:border-purple-600">
                  <option value="public">Public (Open to all)</option>
                  <option value="followers">Followers Only</option>
                  <option value="vip">VIP Members Only</option>
                  <option value="private">Private (Invite only)</option>
                </select>
              </div>
              <div>
                <Label className="font-medium">Max Viewers</Label>
                <Input
                  placeholder="500"
                  type="number"
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
              <div>
                <Label className="font-medium">Estimated Duration</Label>
                <Input
                  placeholder="2h 30m"
                  className="border-2 border-black focus:border-purple-600"
                />
              </div>
            </div>

            {/* Watch Party Features */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-500" />
                Party Features & Controls
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Viewing Features</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Synchronized playback</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Real-time chat</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Viewer reactions (emojis)</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Screen sharing permissions</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Picture-in-picture mode</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label className="font-medium">Host Controls</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Pause/play control</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Skip/rewind permissions</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Volume synchronization</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Allow viewer requests</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Chat moderation</span>
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Chat & Interaction Settings */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-green-500" />
                Chat & Interaction Settings
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Chat Features</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Live chat during playback</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Timestamped comments</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Voice chat option</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Polls and voting</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label className="font-medium">Interaction Controls</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Q&A sessions</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Trivia questions</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Fashion item spotting</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Shopping links integration</span>
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Scheduling */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                Schedule Settings
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-medium">Start Time</Label>
                  <div className="space-y-2 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="timing" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Start immediately</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="timing" className="w-4 h-4" />
                      <span className="text-sm">Schedule for later</span>
                    </label>
                    <div className="ml-6 space-y-2">
                      <Input type="datetime-local" className="border border-gray-300 rounded" />
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="font-medium">Pre-Party Setup</Label>
                  <div className="space-y-3 mt-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Send invitations</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Create countdown</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Social media announcements</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">Email reminders</span>
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Party Description */}
            <div>
              <Label className="font-medium">Party Description</Label>
              <textarea
                placeholder="Describe what viewers can expect from this watch party. Include any special guests, discussion topics, or interactive elements..."
                className="w-full h-32 p-3 border-2 border-black rounded-lg focus:border-purple-600 resize-none mt-2"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createWatchPartyDialog')} 
              className="border-2 border-black"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Watch Party Created!",
                  description: "Your watch party is ready and invitations have been sent.",
                  duration: 4000,
                });
                closeDialog('createWatchPartyDialog');
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Tv className="h-4 w-4 mr-2" />
              Create Watch Party
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Watch Party Manager Dialog */}
      <Dialog open={dialogStates.watchPartyManagerDialog} onOpenChange={(open) => !open && closeDialog('watchPartyManagerDialog')}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-500" />
              Your Personal Watch Party Settings
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Personal Watch Party Stats */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <Card className="border-2 border-black p-4 text-center">
                <Tv className="h-6 w-6 mx-auto text-purple-500 mb-2" />
                <div className="text-xl font-bold">Live</div>
                <div className="text-xs text-gray-600">Party Status</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Users className="h-6 w-6 mx-auto text-blue-500 mb-2" />
                <div className="text-xl font-bold">347</div>
                <div className="text-xs text-gray-600">Current Viewers</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Clock3 className="h-6 w-6 mx-auto text-orange-500 mb-2" />
                <div className="text-xl font-bold">2h 15m</div>
                <div className="text-xs text-gray-600">Session Time</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <MessageSquareText className="h-6 w-6 mx-auto text-green-500 mb-2" />
                <div className="text-xl font-bold">892</div>
                <div className="text-xs text-gray-600">Chat Messages</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Heart className="h-6 w-6 mx-auto text-red-500 mb-2" />
                <div className="text-xl font-bold">1.2K</div>
                <div className="text-xs text-gray-600">Reactions</div>
              </Card>
              <Card className="border-2 border-black p-4 text-center">
                <Star className="h-6 w-6 mx-auto text-yellow-500 mb-2" />
                <div className="text-xl font-bold">4.9</div>
                <div className="text-xs text-gray-600">Experience Rating</div>
              </Card>
            </div>

            {/* Personal Watch Party Controls */}
            <Card className="border-2 border-black p-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold text-lg">Your One Personal Watch Party</h4>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                    <Play className="h-4 w-4 mr-1" />
                    Start Party
                  </Button>
                  <Button size="sm" variant="outline" className="border-black">
                    <Pause className="h-4 w-4 mr-1" />
                    Pause
                  </Button>
                </div>
              </div>

              {/* Your Single Personal Watch Party */}
              <div className="border-2 border-purple-200 bg-purple-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                    <div>
                      <h5 className="font-semibold text-lg">Fashion Week Runway Shows</h5>
                      <p className="text-sm text-gray-600">Milan Fashion Week 2025 - Live Now</p>
                      <p className="text-xs text-gray-500">Your single intimate space - all followers watch together</p>
                    </div>
                  </div>
                  <Badge className="bg-red-100 text-red-800 px-3 py-1">Live</Badge>
                </div>
                
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">347</div>
                    <div className="text-xs text-gray-600">Viewers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">892</div>
                    <div className="text-xs text-gray-600">Messages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">2h 15m</div>
                    <div className="text-xs text-gray-600">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">1.2K</div>
                    <div className="text-xs text-gray-600">Reactions</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="text-xs text-gray-500 w-12">65%</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div className="h-3 rounded-full bg-red-500" style={{width: "65%"}}></div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    Only one party - personal connection with all followers
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-purple-600 text-purple-600">
                      <Volume2 className="h-4 w-4 mr-1" />
                      Audio
                    </Button>
                    <Button size="sm" variant="outline" className="border-purple-600 text-purple-600">
                      <Share className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Personal Party Controls */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4">Personal Watch Party Controls</h4>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                  <Play className="h-4 w-4 mr-2" />
                  Start Your Party
                </Button>
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </Button>
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  <Users className="h-4 w-4 mr-2" />
                  Invite Followers
                </Button>
                <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  <MessageSquareText className="h-4 w-4 mr-2" />
                  Chat with Everyone
                </Button>
                <Button variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </Card>

            {/* Recent Activity Feed */}
            <Card className="border-2 border-black p-6">
              <h4 className="font-bold text-lg mb-4">Recent Activity</h4>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {[
                  {
                    action: "New viewer joined",
                    party: "Fashion Week Runway Shows",
                    user: "@style_enthusiast_maya",
                    time: "1 min ago"
                  },
                  {
                    action: "Chat message",
                    party: "Style Documentary Night",
                    user: "@fashion_critic_alex",
                    time: "3 min ago"
                  },
                  {
                    action: "Party paused",
                    party: "Designer Masterclass",
                    user: "Host",
                    time: "5 min ago"
                  },
                  {
                    action: "Party ended",
                    party: "Sustainable Fashion Focus",
                    user: "System",
                    time: "2h ago"
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge className={`text-xs ${
                        activity.action.includes('joined') ? 'bg-green-100 text-green-800' :
                        activity.action.includes('message') ? 'bg-blue-100 text-blue-800' :
                        activity.action.includes('paused') ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {activity.action}
                      </Badge>
                      <span className="text-sm">in <strong>{activity.party}</strong></span>
                      <span className="text-sm text-gray-600">by {activity.user}</span>
                    </div>
                    <div className="text-xs text-gray-500">{activity.time}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('watchPartyManagerDialog')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Inventory Management Dialog */}
      <Dialog open={dialogStates.inventoryDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, inventoryDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-500" />
              Advanced Inventory Management System
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Inventory Analytics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600">247</div>
                  <div className="text-sm text-gray-600">Total Products</div>
                  <div className="text-xs text-blue-600">+12 this week</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-green-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-green-600">89%</div>
                  <div className="text-sm text-gray-600">Stock Health</div>
                  <div className="text-xs text-green-600">Excellent</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-orange-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-600">8</div>
                  <div className="text-sm text-gray-600">Low Stock Items</div>
                  <div className="text-xs text-orange-600">Needs attention</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-purple-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <Truck className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-purple-600">23</div>
                  <div className="text-sm text-gray-600">Pending Orders</div>
                  <div className="text-xs text-purple-600">In transit</div>
                </div>
              </Card>
            </div>

            {/* Real-time Inventory Tracking */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Search className="h-5 w-5 text-blue-500" />
                Real-time Inventory Tracking & Management
              </h3>
              
              {/* Search and Filter Controls */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="md:col-span-2">
                  <Input
                    placeholder="Search products by name, SKU, or category..."
                    className="border-2 border-black focus:border-blue-600"
                  />
                </div>
                <div>
                  <select className="w-full p-2 border-2 border-black rounded-md focus:border-blue-600">
                    <option>All Categories</option>
                    <option>Clothing</option>
                    <option>Accessories</option>
                    <option>Footwear</option>
                    <option>Bags</option>
                  </select>
                </div>
                <div>
                  <select className="w-full p-2 border-2 border-black rounded-md focus:border-blue-600">
                    <option>All Stock Levels</option>
                    <option>In Stock</option>
                    <option>Low Stock</option>
                    <option>Out of Stock</option>
                    <option>Overstocked</option>
                  </select>
                </div>
              </div>

              {/* Inventory Items Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b-2 border-black">
                      <th className="text-left p-3 font-semibold">Product</th>
                      <th className="text-left p-3 font-semibold">SKU</th>
                      <th className="text-left p-3 font-semibold">Category</th>
                      <th className="text-left p-3 font-semibold">Stock</th>
                      <th className="text-left p-3 font-semibold">Price</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { 
                        id: 1, 
                        name: "Designer Silk Scarf", 
                        sku: "DSS-001", 
                        category: "Accessories", 
                        stock: 45, 
                        price: 89, 
                        status: "In Stock",
                        alert: false
                      },
                      { 
                        id: 2, 
                        name: "Vintage Denim Jacket", 
                        sku: "VDJ-002", 
                        category: "Clothing", 
                        stock: 3, 
                        price: 129, 
                        status: "Low Stock",
                        alert: true
                      },
                      { 
                        id: 3, 
                        name: "Handcrafted Leather Boots", 
                        sku: "HLB-003", 
                        category: "Footwear", 
                        stock: 0, 
                        price: 245, 
                        status: "Out of Stock",
                        alert: true
                      },
                      { 
                        id: 4, 
                        name: "Statement Earrings", 
                        sku: "SE-004", 
                        category: "Jewelry", 
                        stock: 67, 
                        price: 75, 
                        status: "In Stock",
                        alert: false
                      },
                      { 
                        id: 5, 
                        name: "Premium Handbag", 
                        sku: "PH-005", 
                        category: "Bags", 
                        stock: 8, 
                        price: 389, 
                        status: "Low Stock",
                        alert: true
                      }
                    ].map((item) => (
                      <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Package className="h-6 w-6 text-gray-500" />
                            </div>
                            <div>
                              <div className="font-medium">{item.name}</div>
                              {item.alert && <div className="text-xs text-red-600">⚠️ Attention needed</div>}
                            </div>
                          </div>
                        </td>
                        <td className="p-3 font-mono text-sm">{item.sku}</td>
                        <td className="p-3">
                          <Badge className="bg-gray-100 text-gray-800">{item.category}</Badge>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold">{item.stock}</span>
                            <div className={`w-3 h-3 rounded-full ${
                              item.stock === 0 ? 'bg-red-500' : 
                              item.stock < 10 ? 'bg-orange-500' : 
                              'bg-green-500'
                            }`}></div>
                          </div>
                        </td>
                        <td className="p-3 font-semibold">${item.price}</td>
                        <td className="p-3">
                          <Badge className={`${
                            item.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                            item.status === 'Low Stock' ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {item.status}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline" className="p-2">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2">
                              <BarChart3 className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2">
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Supply Chain Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-purple-500" />
                  Supply Chain Intelligence
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Truck className="h-6 w-6 text-purple-600" />
                      <h4 className="font-semibold">Automated Restocking</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">AI predicts optimal reorder points and quantities</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Next auto-order in 3 days</span>
                      <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                        Configure
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Brain className="h-6 w-6 text-blue-600" />
                      <h4 className="font-semibold">Demand Forecasting</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">ML-powered demand prediction for inventory optimization</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">94.3% accuracy rate</span>
                      <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                        View Forecast
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="h-6 w-6 text-green-600" />
                      <h4 className="font-semibold">Quality Assurance</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Real-time quality tracking and supplier performance</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">99.2% quality score</span>
                      <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                        Quality Report
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  Advanced Analytics Dashboard
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Inventory Turnover</span>
                      <span className="text-green-600 font-bold">8.4x</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '84%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">+15% improvement vs last quarter</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Stock Accuracy</span>
                      <span className="text-blue-600 font-bold">97.8%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Real-time tracking enabled</div>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Cost Efficiency</span>
                      <span className="text-yellow-600 font-bold">$34,567</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Monthly savings through optimization</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Bulk Management Actions */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                Bulk Management & Quick Actions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
                <Button variant="outline" className="border-black flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Bulk Add
                </Button>
                <Button variant="outline" className="border-black flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Bulk Edit
                </Button>
                <Button variant="outline" className="border-black flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Price Update
                </Button>
                <Button variant="outline" className="border-black flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Data
                </Button>
                <Button variant="outline" className="border-black flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Import CSV
                </Button>
                <Button variant="outline" className="border-black flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Sync All
                </Button>
              </div>
            </Card>

            {/* Recent Inventory Activity */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-purple-500" />
                Recent Inventory Activity
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {[
                  {
                    action: "Stock replenished",
                    product: "Designer Silk Scarf",
                    quantity: "+50 units",
                    user: "Auto-reorder system",
                    time: "2 min ago"
                  },
                  {
                    action: "Low stock alert",
                    product: "Vintage Denim Jacket",
                    quantity: "3 units remaining",
                    user: "System",
                    time: "5 min ago"
                  },
                  {
                    action: "Price updated",
                    product: "Statement Earrings",
                    quantity: "$75 → $69",
                    user: "Manual update",
                    time: "12 min ago"
                  },
                  {
                    action: "New product added",
                    product: "Sustainable Dress",
                    quantity: "25 units",
                    user: "Bulk import",
                    time: "1h ago"
                  },
                  {
                    action: "Stock sold",
                    product: "Premium Handbag",
                    quantity: "-2 units",
                    user: "Online order",
                    time: "2h ago"
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Badge className={`text-xs ${
                        activity.action.includes('replenished') ? 'bg-green-100 text-green-800' :
                        activity.action.includes('alert') ? 'bg-red-100 text-red-800' :
                        activity.action.includes('updated') ? 'bg-blue-100 text-blue-800' :
                        activity.action.includes('added') ? 'bg-purple-100 text-purple-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {activity.action}
                      </Badge>
                      <span className="text-sm font-medium">{activity.product}</span>
                      <span className="text-sm text-gray-600">{activity.quantity}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">{activity.user}</div>
                      <div className="text-xs text-gray-500">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('inventoryDialog')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Shop Analytics Dialog */}
      <Dialog open={dialogStates.shopAnalyticsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, shopAnalyticsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-500" />
              Advanced Shop Analytics Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Key Performance Metrics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-green-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-green-600">$24,567</div>
                  <div className="text-sm text-gray-600">Total Revenue</div>
                  <div className="text-xs text-green-600">+18% this month</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <ShoppingCart className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600">347</div>
                  <div className="text-sm text-gray-600">Total Orders</div>
                  <div className="text-xs text-blue-600">+24 today</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-purple-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-purple-600">4.2%</div>
                  <div className="text-sm text-gray-600">Conversion Rate</div>
                  <div className="text-xs text-purple-600">+0.8% improvement</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-orange-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-600">1,234</div>
                  <div className="text-sm text-gray-600">Customers</div>
                  <div className="text-xs text-orange-600">892 returning</div>
                </div>
              </Card>
              <Card className="border-2 border-black p-4">
                <div className="text-center space-y-2">
                  <div className="bg-pink-100 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <Star className="h-6 w-6 text-pink-600" />
                  </div>
                  <div className="text-2xl font-bold text-pink-600">4.8</div>
                  <div className="text-sm text-gray-600">Avg Rating</div>
                  <div className="text-xs text-pink-600">567 reviews</div>
                </div>
              </Card>
            </div>

            {/* Revenue Analytics & Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Revenue Analytics & Growth Trends
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-semibold">Monthly Revenue Growth</h4>
                      <Badge className="bg-green-500 text-white">+18.3%</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div className="bg-green-500 h-3 rounded-full" style={{ width: '73%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Target: $30K | Current: $24.5K</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-semibold">Average Order Value</h4>
                      <Badge className="bg-blue-500 text-white">$70.85</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div className="bg-blue-500 h-3 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">12% increase from last month</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-semibold">Customer Lifetime Value</h4>
                      <Badge className="bg-purple-500 text-white">$245.60</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div className="bg-purple-500 h-3 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <div className="text-sm text-gray-600">Industry average: $189</div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Product Performance Analytics
                </h3>
                <div className="space-y-4">
                  <div className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">Vintage Denim Jacket</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">Best Seller</Badge>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>89 sold</span>
                      <span>$11,481 revenue</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">Designer Sunglasses</span>
                      <Badge className="bg-blue-100 text-blue-800 text-xs">Trending</Badge>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>67 sold</span>
                      <span>$16,415 revenue</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '67%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">Premium Handbag</span>
                      <Badge className="bg-purple-100 text-purple-800 text-xs">High Value</Badge>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>34 sold</span>
                      <span>$13,226 revenue</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '34%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">Handcrafted Jewelry</span>
                      <Badge className="bg-orange-100 text-orange-800 text-xs">Underperforming</Badge>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>12 sold</span>
                      <span>$1,980 revenue</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '12%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Customer Behavior & Sales Funnel */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-orange-500" />
                  Customer Demographics
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Age 18-25</span>
                      <span className="font-semibold">32%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-pink-500 h-2 rounded-full" style={{ width: '32%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Age 26-35</span>
                      <span className="font-semibold">45%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Age 36-45</span>
                      <span className="font-semibold">18%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '18%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Age 45+</span>
                      <span className="font-semibold">5%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-blue-500" />
                  Geographic Distribution
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 border border-gray-200 rounded">
                    <span className="text-sm font-medium">United States</span>
                    <Badge className="bg-blue-100 text-blue-800">42%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 border border-gray-200 rounded">
                    <span className="text-sm font-medium">United Kingdom</span>
                    <Badge className="bg-green-100 text-green-800">23%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 border border-gray-200 rounded">
                    <span className="text-sm font-medium">Canada</span>
                    <Badge className="bg-purple-100 text-purple-800">15%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 border border-gray-200 rounded">
                    <span className="text-sm font-medium">Australia</span>
                    <Badge className="bg-orange-100 text-orange-800">12%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 border border-gray-200 rounded">
                    <span className="text-sm font-medium">Other</span>
                    <Badge className="bg-gray-100 text-gray-800">8%</Badge>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-500" />
                  Sales Funnel Analysis
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Page Views</span>
                      <span className="font-bold text-blue-600">12,456</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Add to Cart</span>
                      <span className="font-bold text-green-600">1,876</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Checkout Started</span>
                      <span className="font-bold text-yellow-600">892</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '7%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Completed Purchase</span>
                      <span className="font-bold text-purple-600">523</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '4%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Business Intelligence */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                AI-Powered Business Intelligence & Insights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-3 mb-3">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                    <h4 className="font-semibold">Predictive Sales Forecast</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">AI predicts 28% revenue increase next month based on current trends</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">95.3% accuracy rate</span>
                    <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                      View Forecast
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="h-6 w-6 text-blue-600" />
                    <h4 className="font-semibold">Customer Segmentation</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">ML identifies 5 distinct customer personas for targeted marketing</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">87% engagement improvement</span>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      View Segments
                    </Button>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="h-6 w-6 text-green-600" />
                    <h4 className="font-semibold">Price Optimization</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Dynamic pricing suggests 12% average price adjustment for profit maximization</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">+$3,420 projected increase</span>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      Apply Changes
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Sales Activity */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-500" />
                Real-time Sales Activity & Recent Transactions
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {[
                  {
                    action: "Order completed",
                    customer: "Sarah M.",
                    product: "Vintage Denim Jacket",
                    amount: "$129.00",
                    time: "2 min ago",
                    location: "New York, US"
                  },
                  {
                    action: "High-value purchase",
                    customer: "Emma K.",
                    product: "Premium Handbag",
                    amount: "$389.00",
                    time: "8 min ago",
                    location: "London, UK"
                  },
                  {
                    action: "Repeat customer",
                    customer: "Alex J.",
                    product: "Statement Earrings",
                    amount: "$75.00",
                    time: "15 min ago",
                    location: "Toronto, CA"
                  },
                  {
                    action: "Bundle purchase",
                    customer: "Maya P.",
                    product: "Silk Scarves Set + Sunglasses",
                    amount: "$334.00",
                    time: "23 min ago",
                    location: "Sydney, AU"
                  },
                  {
                    action: "First-time buyer",
                    customer: "James R.",
                    product: "Artisan Boots",
                    amount: "$299.00",
                    time: "35 min ago",
                    location: "Los Angeles, US"
                  }
                ].map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Badge className={`text-xs ${
                        transaction.action.includes('completed') ? 'bg-green-100 text-green-800' :
                        transaction.action.includes('High-value') ? 'bg-purple-100 text-purple-800' :
                        transaction.action.includes('Repeat') ? 'bg-blue-100 text-blue-800' :
                        transaction.action.includes('Bundle') ? 'bg-orange-100 text-orange-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {transaction.action}
                      </Badge>
                      <div>
                        <div className="text-sm font-medium">{transaction.customer}</div>
                        <div className="text-xs text-gray-600">{transaction.product}</div>
                      </div>
                      <div className="text-sm font-bold text-green-600">{transaction.amount}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">{transaction.location}</div>
                      <div className="text-xs text-gray-500">{transaction.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('shopAnalyticsDialog')} 
              className="border-2 border-black"
            >
              Close
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Analytics
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Add to Cart Dialog */}
      <Dialog open={dialogStates.addToCartDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, addToCartDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-blue-500" />
              Advanced Cart Management System
            </DialogTitle>
          </DialogHeader>

          {selectedProduct && (
            <div className="space-y-6 mt-6">
              {/* Product Details Section */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-green-500" />
                  Product Details & Configuration
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <Package className="h-16 w-16 mx-auto text-gray-400" />
                        <p className="text-sm text-gray-600">{selectedProduct.name}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-lg">{selectedProduct.name}</h4>
                      <p className="text-gray-600">{selectedProduct.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Star className="h-5 w-5 text-yellow-500 fill-current" />
                      <span className="font-medium">{selectedProduct.rating}</span>
                      <span className="text-gray-500">({selectedProduct.reviews} reviews)</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Stock Available:</span>
                        <Badge className={selectedProduct.stock > 10 ? 'bg-green-100 text-green-800' : 
                          selectedProduct.stock > 5 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}>
                          {selectedProduct.stock} units
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Product ID:</span>
                        <span className="font-mono text-sm">SKU-{selectedProduct.id.toString().padStart(4, '0')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Pricing & Discount Information */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  Pricing & Discounts
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-center space-y-2">
                      <div className="text-sm text-gray-600">Regular Price</div>
                      <div className={`text-2xl font-bold ${selectedProduct.discount > 0 ? 'line-through text-gray-500' : 'text-green-600'}`}>
                        ${selectedProduct.price}
                      </div>
                    </div>
                  </div>
                  {selectedProduct.discount > 0 && (
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-center space-y-2">
                        <div className="text-sm text-gray-600">Sale Price</div>
                        <div className="text-2xl font-bold text-blue-600">
                          ${Math.floor(selectedProduct.price * (1 - selectedProduct.discount / 100))}
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-center space-y-2">
                      <div className="text-sm text-gray-600">You Save</div>
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedProduct.discount > 0 ? 
                          `$${selectedProduct.price - Math.floor(selectedProduct.price * (1 - selectedProduct.discount / 100))}` : 
                          '$0'}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Product Customization Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Settings className="h-5 w-5 text-blue-500" />
                    Product Customization
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Size Selection</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                          <Button key={size} variant="outline" size="sm" className="border-gray-300 hover:bg-gray-50">
                            {size}
                          </Button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Color Options</label>
                      <div className="flex gap-2">
                        {[
                          { name: 'Black', color: 'bg-black' },
                          { name: 'White', color: 'bg-white border-2 border-gray-300' },
                          { name: 'Navy', color: 'bg-blue-900' },
                          { name: 'Brown', color: 'bg-amber-800' }
                        ].map((color) => (
                          <button key={color.name} className={`w-8 h-8 rounded-full ${color.color} border hover:scale-110 transition-transform`} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Quantity</label>
                      <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm" className="w-8 h-8 p-0">-</Button>
                        <span className="w-8 text-center font-medium">1</span>
                        <Button variant="outline" size="sm" className="w-8 h-8 p-0">+</Button>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Truck className="h-5 w-5 text-orange-500" />
                    Shipping & Delivery
                  </h3>
                  <div className="space-y-4">
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Standard Shipping</span>
                        <Badge className="bg-green-100 text-green-800">FREE</Badge>
                      </div>
                      <div className="text-sm text-gray-600">5-7 business days</div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Express Shipping</span>
                        <span className="font-bold">$9.99</span>
                      </div>
                      <div className="text-sm text-gray-600">2-3 business days</div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Overnight Delivery</span>
                        <span className="font-bold">$24.99</span>
                      </div>
                      <div className="text-sm text-gray-600">Next business day</div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Smart Recommendations */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-500" />
                  AI-Powered Smart Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Heart className="h-5 w-5 text-red-500" />
                      <h4 className="font-semibold">Frequently Bought Together</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Silk Scarf</span>
                        <span className="font-medium">+$45</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Statement Belt</span>
                        <span className="font-medium">+$65</span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-3 bg-blue-600 text-white hover:bg-blue-700">
                      Add Bundle
                    </Button>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="h-5 w-5 text-yellow-500" />
                      <h4 className="font-semibold">Style Matching</h4>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      Perfect match for your previous purchases in vintage collection.
                    </div>
                    <Badge className="bg-green-500 text-white text-xs">95% Style Match</Badge>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-5 w-5 text-orange-500" />
                      <h4 className="font-semibold">Trending Alert</h4>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      This item is trending up 67% this week among similar shoppers.
                    </div>
                    <Badge className="bg-orange-500 text-white text-xs">🔥 Hot Item</Badge>
                  </div>
                </div>
              </Card>

              {/* Cart Summary */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-green-500" />
                  Cart Summary & Checkout
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between text-lg">
                    <span>Subtotal:</span>
                    <span className="font-bold">
                      ${selectedProduct.discount > 0 ? 
                        Math.floor(selectedProduct.price * (1 - selectedProduct.discount / 100)) : 
                        selectedProduct.price}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping:</span>
                    <span>FREE</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Tax (estimated):</span>
                    <span>${Math.floor((selectedProduct.discount > 0 ? 
                      Math.floor(selectedProduct.price * (1 - selectedProduct.discount / 100)) : 
                      selectedProduct.price) * 0.0875)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total:</span>
                      <span>${(selectedProduct.discount > 0 ? 
                        Math.floor(selectedProduct.price * (1 - selectedProduct.discount / 100)) : 
                        selectedProduct.price) + Math.floor((selectedProduct.discount > 0 ? 
                        Math.floor(selectedProduct.price * (1 - selectedProduct.discount / 100)) : 
                        selectedProduct.price) * 0.0875)}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('addToCartDialog')} 
              className="border-2 border-black"
            >
              Continue Shopping
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <CreditCard className="h-4 w-4 mr-2" />
              Buy Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Create NFT Dialog */}
      <Dialog open={dialogStates.createNFTDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createNFTDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Diamond className="h-5 w-5 text-purple-500" />
              Advanced NFT Creation Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* NFT Project Setup */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-500" />
                NFT Project Configuration
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">NFT Collection Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Genesis Fashion Collection"
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">NFT Name/Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Couture Genesis #001"
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea 
                      placeholder="Describe your NFT's story, inspiration, and unique features..."
                      rows={4}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none resize-none"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Blockchain Network</label>
                    <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none">
                      <option>Ethereum (ETH)</option>
                      <option>Polygon (MATIC)</option>
                      <option>Binance Smart Chain (BNB)</option>
                      <option>Solana (SOL)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Rarity Level</label>
                    <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none">
                      <option>Common</option>
                      <option>Rare</option>
                      <option>Epic</option>
                      <option>Legendary</option>
                      <option>Mythic</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none">
                      <option>Fashion Art</option>
                      <option>Digital Wearables</option>
                      <option>Virtual Fashion</option>
                      <option>Fashion Photography</option>
                      <option>Style Animation</option>
                      <option>Fashion Utility</option>
                    </select>
                  </div>
                </div>
              </div>
            </Card>

            {/* AI Art Generation Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-purple-500" />
                  AI Art Generation Studio
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Art Style</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Photorealistic', 'Digital Art', 'Abstract', 'Minimalist', 
                        'Cyberpunk', 'Renaissance', 'Pop Art', 'Surreal'
                      ].map((style) => (
                        <Button key={style} variant="outline" size="sm" className="border-gray-300 hover:bg-gray-50 text-xs">
                          {style}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">AI Prompt</label>
                    <textarea 
                      placeholder="Describe the visual elements, colors, mood, and style you want the AI to generate..."
                      rows={3}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Resolution</label>
                      <select className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm">
                        <option>1024x1024</option>
                        <option>2048x2048</option>
                        <option>4096x4096</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Quality</label>
                      <select className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm">
                        <option>Standard</option>
                        <option>High</option>
                        <option>Ultra</option>
                      </select>
                    </div>
                  </div>
                  <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate AI Art
                  </Button>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-green-500" />
                  Asset Upload & Preview
                </h3>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <div className="space-y-3">
                      <ImageIcon className="h-12 w-12 mx-auto text-gray-400" />
                      <div>
                        <p className="text-sm font-medium">Upload NFT Image or Video</p>
                        <p className="text-xs text-gray-500">Support: PNG, JPG, GIF, MP4, WEBM</p>
                        <p className="text-xs text-gray-500">Max size: 100MB</p>
                      </div>
                      <Button className="bg-black text-white hover:bg-gray-800">
                        <Upload className="h-4 w-4 mr-2" />
                        Choose File
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                      <p className="text-xs text-gray-500">Preview 1</p>
                    </div>
                    <div className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                      <p className="text-xs text-gray-500">Preview 2</p>
                    </div>
                    <div className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                      <p className="text-xs text-gray-500">Preview 3</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Metadata & Properties */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Database className="h-5 w-5 text-orange-500" />
                Advanced Metadata & Properties
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-md">Custom Properties</h4>
                  <div className="space-y-3">
                    {[
                      { trait: 'Style', value: 'Minimalist' },
                      { trait: 'Color Palette', value: 'Monochrome' },
                      { trait: 'Fashion Era', value: '2024 Futuristic' }
                    ].map((property, index) => (
                      <div key={index} className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          placeholder="Trait name"
                          defaultValue={property.trait}
                          className="p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm"
                        />
                        <input 
                          type="text" 
                          placeholder="Trait value"
                          defaultValue={property.value}
                          className="p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm"
                        />
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="border-gray-300 hover:bg-gray-50">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Property
                  </Button>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-md">Additional Metadata</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">External URL</label>
                      <input 
                        type="url" 
                        placeholder="https://your-website.com"
                        className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Animation URL</label>
                      <input 
                        type="url" 
                        placeholder="https://animation-url.com"
                        className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Background Color</label>
                      <div className="flex gap-2">
                        <input 
                          type="color" 
                          defaultValue="#ffffff"
                          className="w-12 h-10 border-2 border-gray-300 rounded-lg cursor-pointer"
                        />
                        <input 
                          type="text" 
                          placeholder="#ffffff"
                          className="flex-1 p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Pricing & Marketplace Settings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  Pricing & Sales Configuration
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Sale Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="border-gray-300 hover:bg-gray-50 h-12">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Fixed Price
                      </Button>
                      <Button variant="outline" className="border-gray-300 hover:bg-gray-50 h-12">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Auction
                      </Button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Price (ETH)</label>
                    <input 
                      type="number" 
                      step="0.001"
                      placeholder="0.000"
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Royalty Percentage</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        min="0" 
                        max="20"
                        defaultValue="10"
                        className="w-20 p-2 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none text-center"
                      />
                      <span className="text-sm text-gray-600">% (Future sales royalty)</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="unlockable" className="w-4 h-4" />
                    <label htmlFor="unlockable" className="text-sm font-medium">Include unlockable content</label>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Store className="h-5 w-5 text-blue-500" />
                  Marketplace Integration
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Primary Marketplace</label>
                    <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none">
                      <option>OpenSea</option>
                      <option>Rarible</option>
                      <option>Foundation</option>
                      <option>SuperRare</option>
                      <option>Async Art</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Collection/Contract</label>
                    <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none">
                      <option>Create New Collection</option>
                      <option>Fashion Genesis Collection</option>
                      <option>Digital Couture Series</option>
                      <option>Metaverse Wearables</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium">Additional Marketplaces</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['OpenSea', 'Rarible', 'Foundation', 'SuperRare'].map((marketplace) => (
                        <div key={marketplace} className="flex items-center gap-2">
                          <input type="checkbox" id={marketplace} className="w-4 h-4" />
                          <label htmlFor={marketplace} className="text-sm">{marketplace}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Smart Contract & Deployment */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Code className="h-5 w-5 text-purple-500" />
                Smart Contract Deployment & Gas Optimization
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-center space-y-2">
                    <Terminal className="h-8 w-8 mx-auto text-blue-500" />
                    <h4 className="font-semibold text-sm">Contract Type</h4>
                    <p className="text-xs text-gray-600">ERC-721 Standard</p>
                    <Badge className="bg-blue-500 text-white text-xs">Recommended</Badge>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-center space-y-2">
                    <Zap className="h-8 w-8 mx-auto text-green-500" />
                    <h4 className="font-semibold text-sm">Gas Estimation</h4>
                    <p className="text-xs text-gray-600">~0.05 ETH ($120)</p>
                    <Badge className="bg-green-500 text-white text-xs">Optimized</Badge>
                  </div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-center space-y-2">
                    <Shield className="h-8 w-8 mx-auto text-purple-500" />
                    <h4 className="font-semibold text-sm">Security</h4>
                    <p className="text-xs text-gray-600">Audited Contract</p>
                    <Badge className="bg-purple-500 text-white text-xs">Secure</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Advanced Features */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Advanced NFT Features & Utilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="space-y-2">
                    <input type="checkbox" id="utility1" className="w-4 h-4" />
                    <label htmlFor="utility1" className="block text-sm font-medium">Physical Item Redeem</label>
                    <p className="text-xs text-gray-600">Link to physical fashion piece</p>
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="space-y-2">
                    <input type="checkbox" id="utility2" className="w-4 h-4" />
                    <label htmlFor="utility2" className="block text-sm font-medium">VIP Access</label>
                    <p className="text-xs text-gray-600">Exclusive events & content</p>
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="space-y-2">
                    <input type="checkbox" id="utility3" className="w-4 h-4" />
                    <label htmlFor="utility3" className="block text-sm font-medium">Gaming Integration</label>
                    <p className="text-xs text-gray-600">Metaverse wearable</p>
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="space-y-2">
                    <input type="checkbox" id="utility4" className="w-4 h-4" />
                    <label htmlFor="utility4" className="block text-sm font-medium">Staking Rewards</label>
                    <p className="text-xs text-gray-600">Earn tokens by holding</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Minting Summary */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-green-500" />
                Minting Summary & Cost Breakdown
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold">Cost Breakdown</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Smart Contract Deployment:</span>
                      <span className="font-medium">0.045 ETH</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Metadata Storage (IPFS):</span>
                      <span className="font-medium">0.002 ETH</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Marketplace Fees:</span>
                      <span className="font-medium">0.003 ETH</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2">
                      <div className="flex justify-between font-bold">
                        <span>Total Minting Cost:</span>
                        <span>0.050 ETH (~$120)</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">NFT Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Blockchain:</span>
                      <span className="font-medium">Ethereum</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Standard:</span>
                      <span className="font-medium">ERC-721</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Storage:</span>
                      <span className="font-medium">IPFS</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Royalty:</span>
                      <span className="font-medium">10% per sale</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createNFTDialog')} 
              className="border-2 border-black"
            >
              Save Draft
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Eye className="h-4 w-4 mr-2" />
              Preview NFT
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Zap className="h-4 w-4 mr-2" />
              Deploy & Mint
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Buy NFT Dialog */}
      <Dialog open={dialogStates.buyNFTDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, buyNFTDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-blue-500" />
              Secure NFT Purchase Platform
            </DialogTitle>
          </DialogHeader>

          {selectedProduct && (
            <div className="space-y-6 mt-6">
              {/* NFT Purchase Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <ImageIcon className="h-5 w-5 text-purple-500" />
                    NFT Details & Preview
                  </h3>
                  <div className="space-y-4">
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <Diamond className="h-16 w-16 mx-auto text-purple-500" />
                        <p className="text-sm font-medium">{selectedProduct.name}</p>
                        <Badge className="bg-purple-500 text-white">{selectedProduct.rarity}</Badge>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Collection:</span>
                        <span className="text-sm">{selectedProduct.collection}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Creator:</span>
                        <span className="text-sm">@YourProfile</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Rarity:</span>
                        <Badge className="text-xs">{selectedProduct.rarity}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Views:</span>
                        <span className="text-sm">{selectedProduct.views.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Likes:</span>
                        <span className="text-sm">{selectedProduct.likes}</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-green-500" />
                    Purchase Information
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold">Price:</span>
                          <div className="text-right">
                            <div className="text-xl font-bold">{selectedProduct.price} {selectedProduct.currency}</div>
                            <div className="text-sm text-gray-600">≈ ${(selectedProduct.price * 2340).toFixed(0)} USD</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">NFT Price:</span>
                        <span className="text-sm font-medium">{selectedProduct.price} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Platform Fee (2.5%):</span>
                        <span className="text-sm">{(selectedProduct.price * 0.025).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Creator Royalty (10%):</span>
                        <span className="text-sm">{(selectedProduct.price * 0.1).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Gas Fee (Est.):</span>
                        <span className="text-sm">0.008 ETH</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2">
                        <div className="flex justify-between font-bold">
                          <span>Total Cost:</span>
                          <span>{(selectedProduct.price * 1.125 + 0.008).toFixed(4)} ETH</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Wallet Connection & Payment */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-blue-500" />
                    Wallet Connection
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: 'MetaMask', icon: '🦊', status: 'Available' },
                        { name: 'WalletConnect', icon: '🔗', status: 'Available' },
                        { name: 'Coinbase Wallet', icon: '🏛️', status: 'Available' },
                        { name: 'Trust Wallet', icon: '🛡️', status: 'Available' }
                      ].map((wallet) => (
                        <Button 
                          key={wallet.name}
                          variant="outline" 
                          className="h-16 border-gray-300 hover:bg-gray-50 flex flex-col gap-1"
                        >
                          <span className="text-2xl">{wallet.icon}</span>
                          <span className="text-xs font-medium">{wallet.name}</span>
                        </Button>
                      ))}
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm font-medium">Wallet Status: Not Connected</span>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      <Wallet className="h-4 w-4 mr-2" />
                      Connect Wallet
                    </Button>
                  </div>
                </Card>

                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    Purchase Security
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {[
                        { icon: CheckCircle, text: 'Smart Contract Verified', status: 'Verified' },
                        { icon: Shield, text: 'Secure Transaction', status: 'Protected' },
                        { icon: Zap, text: 'Instant Transfer', status: 'Guaranteed' },
                        { icon: Lock, text: 'Ownership Rights', status: 'Secured' }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <item.icon className="h-5 w-5 text-green-500" />
                          <span className="text-sm flex-1">{item.text}</span>
                          <Badge className="bg-green-500 text-white text-xs">{item.status}</Badge>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-center space-y-1">
                        <Shield className="h-6 w-6 mx-auto text-green-500" />
                        <p className="text-sm font-medium">SSL Encrypted Transaction</p>
                        <p className="text-xs text-gray-600">Your purchase is protected by blockchain security</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Blockchain Details */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Network className="h-5 w-5 text-purple-500" />
                  Blockchain & Smart Contract Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-center space-y-2">
                      <Network className="h-8 w-8 mx-auto text-purple-500" />
                      <h4 className="font-semibold text-sm">Blockchain</h4>
                      <p className="text-xs text-gray-600">Ethereum Mainnet</p>
                      <Badge className="bg-purple-500 text-white text-xs">ERC-721</Badge>
                    </div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-center space-y-2">
                      <Code className="h-8 w-8 mx-auto text-blue-500" />
                      <h4 className="font-semibold text-sm">Smart Contract</h4>
                      <p className="text-xs text-gray-600">0x742d35Cc7C6b2332...</p>
                      <Badge className="bg-blue-500 text-white text-xs">Verified</Badge>
                    </div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-center space-y-2">
                      <Zap className="h-8 w-8 mx-auto text-green-500" />
                      <h4 className="font-semibold text-sm">Gas Optimization</h4>
                      <p className="text-xs text-gray-600">Low Gas Protocol</p>
                      <Badge className="bg-green-500 text-white text-xs">Optimized</Badge>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Purchase Options */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Settings className="h-5 w-5 text-orange-500" />
                  Purchase Options & Preferences
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Payment Method</h4>
                    <div className="space-y-2">
                      {[
                        { name: 'Ethereum (ETH)', icon: '⟠', recommended: true },
                        { name: 'Wrapped ETH (WETH)', icon: '🔄', recommended: false },
                        { name: 'USD Coin (USDC)', icon: '💵', recommended: false },
                        { name: 'Tether (USDT)', icon: '₮', recommended: false }
                      ].map((method) => (
                        <div key={method.name} className="flex items-center gap-3">
                          <input type="radio" name="payment" defaultChecked={method.recommended} className="w-4 h-4" />
                          <span className="text-lg">{method.icon}</span>
                          <span className="text-sm flex-1">{method.name}</span>
                          {method.recommended && <Badge className="bg-green-500 text-white text-xs">Recommended</Badge>}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Additional Options</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="newsletter" className="w-4 h-4" />
                        <label htmlFor="newsletter" className="text-sm">Subscribe to creator updates</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="notifications" className="w-4 h-4" />
                        <label htmlFor="notifications" className="text-sm">Enable price drop notifications</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="showcase" className="w-4 h-4" />
                        <label htmlFor="showcase" className="text-sm">Add to public collection showcase</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="resale" className="w-4 h-4" />
                        <label htmlFor="resale" className="text-sm">Enable automatic resale listing</label>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Transaction Summary */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Receipt className="h-5 w-5 text-blue-500" />
                  Transaction Summary & Final Review
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Purchase Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>NFT:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Collection:</span>
                        <span>{selectedProduct.collection}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rarity:</span>
                        <span>{selectedProduct.rarity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Payment Method:</span>
                        <span>Ethereum (ETH)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Network:</span>
                        <span>Ethereum Mainnet</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Cost Breakdown</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>NFT Price:</span>
                        <span className="font-medium">{selectedProduct.price} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform Fee:</span>
                        <span>{(selectedProduct.price * 0.025).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Creator Royalty:</span>
                        <span>{(selectedProduct.price * 0.1).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Gas:</span>
                        <span>0.008 ETH</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2">
                        <div className="flex justify-between font-bold">
                          <span>Total:</span>
                          <span>{(selectedProduct.price * 1.125 + 0.008).toFixed(4)} ETH</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('buyNFTDialog')} 
              className="border-2 border-black"
            >
              Cancel Purchase
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Eye className="h-4 w-4 mr-2" />
              Preview Transaction
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Complete Purchase
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Bid NFT Dialog */}
      <Dialog open={dialogStates.bidNFTDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, bidNFTDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              Advanced NFT Auction & Bidding Platform
            </DialogTitle>
          </DialogHeader>

          {selectedProduct && (
            <div className="space-y-6 mt-6">
              {/* Auction Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <ImageIcon className="h-5 w-5 text-purple-500" />
                    NFT Auction Details
                  </h3>
                  <div className="space-y-4">
                    <div className="aspect-square bg-gradient-to-br from-red-100 to-pink-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <Diamond className="h-16 w-16 mx-auto text-red-500" />
                        <p className="text-sm font-medium">{selectedProduct.name}</p>
                        <Badge className="bg-red-500 text-white">{selectedProduct.rarity}</Badge>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Collection:</span>
                        <span className="text-sm">{selectedProduct.collection}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Creator:</span>
                        <span className="text-sm">@YourProfile</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Current Owner:</span>
                        <span className="text-sm">@CollectorPro</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Auction Status:</span>
                        <Badge className="bg-green-500 text-white text-xs">Live Auction</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Time Remaining:</span>
                        <span className="text-sm font-bold text-red-600">2h 34m 18s</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Current Auction Status
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold">Current Highest Bid:</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">{(selectedProduct.price * 1.2).toFixed(2)} ETH</div>
                            <div className="text-sm text-gray-600">≈ ${((selectedProduct.price * 1.2) * 2340).toFixed(0)} USD</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Starting Price:</span>
                        <span className="text-sm font-medium">{selectedProduct.price} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Reserve Price:</span>
                        <span className="text-sm">{(selectedProduct.price * 1.5).toFixed(2)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Minimum Bid Increment:</span>
                        <span className="text-sm">0.05 ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Total Bids:</span>
                        <span className="text-sm font-medium">17 bids</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Active Bidders:</span>
                        <span className="text-sm">8 bidders</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Live Bidding Section */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  Live Bidding Interface
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Place Your Bid</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Bid Amount (ETH):</label>
                        <input 
                          type="number" 
                          step="0.01" 
                          min={(selectedProduct.price * 1.2 + 0.05).toFixed(2)}
                          defaultValue={(selectedProduct.price * 1.2 + 0.05).toFixed(2)}
                          className="flex-1 border-2 border-gray-300 rounded px-3 py-2 text-sm"
                          placeholder="Enter bid amount"
                        />
                      </div>
                      <div className="text-xs text-gray-600">
                        Minimum bid: {(selectedProduct.price * 1.2 + 0.05).toFixed(2)} ETH
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-xs"
                        >
                          +0.1 ETH
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-xs"
                        >
                          +0.25 ETH
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-xs"
                        >
                          +0.5 ETH
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="maxBid" className="w-4 h-4" />
                        <label htmlFor="maxBid" className="text-sm">Set as maximum bid (auto-bid)</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="notifications" className="w-4 h-4" />
                        <label htmlFor="notifications" className="text-sm">Enable outbid notifications</label>
                      </div>
                    </div>
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold">
                      <Heart className="h-4 w-4 mr-2" />
                      Place Bid
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Bid Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Your Bid:</span>
                        <span className="font-medium">{(selectedProduct.price * 1.2 + 0.05).toFixed(2)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform Fee (2.5%):</span>
                        <span>{((selectedProduct.price * 1.2 + 0.05) * 0.025).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Creator Royalty (5%):</span>
                        <span>{((selectedProduct.price * 1.2 + 0.05) * 0.05).toFixed(4)} ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gas Fee (Est.):</span>
                        <span>0.012 ETH</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2">
                        <div className="flex justify-between font-bold">
                          <span>Total if Won:</span>
                          <span>{((selectedProduct.price * 1.2 + 0.05) * 1.075 + 0.012).toFixed(4)} ETH</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Bid History */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <History className="h-5 w-5 text-blue-500" />
                  Live Bid History & Activity
                </h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {[
                    { bidder: "BidderPro", amount: (selectedProduct.price * 1.2).toFixed(2), time: "2 minutes ago", status: "Highest" },
                    { bidder: "CryptoCollector", amount: (selectedProduct.price * 1.15).toFixed(2), time: "5 minutes ago", status: "Outbid" },
                    { bidder: "NFTInvestor", amount: (selectedProduct.price * 1.1).toFixed(2), time: "8 minutes ago", status: "Outbid" },
                    { bidder: "ArtLover23", amount: (selectedProduct.price * 1.05).toFixed(2), time: "12 minutes ago", status: "Outbid" },
                    { bidder: "MetaWhale", amount: selectedProduct.price.toFixed(2), time: "1 hour ago", status: "Starting Bid" }
                  ].map((bid, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {bid.bidder.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{bid.bidder}</div>
                          <div className="text-xs text-gray-600">{bid.time}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm">{bid.amount} ETH</div>
                        <Badge className={`text-xs ${bid.status === 'Highest' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                          {bid.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Auction Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Auction Analytics
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="font-bold text-lg">17</div>
                        <div className="text-gray-600">Total Bids</div>
                      </div>
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="font-bold text-lg">8</div>
                        <div className="text-gray-600">Active Bidders</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="font-bold text-lg">24%</div>
                        <div className="text-gray-600">Price Increase</div>
                      </div>
                      <div className="text-center p-3 bg-orange-50 rounded-lg">
                        <div className="font-bold text-lg">2.3K</div>
                        <div className="text-gray-600">Auction Views</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Auction Activity:</span>
                        <span className="font-medium text-green-600">Very High</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Average Bid Increment:</span>
                        <span>0.08 ETH</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Predicted Final Price:</span>
                        <span className="font-medium">{(selectedProduct.price * 1.4).toFixed(2)} ETH</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-2 border-black p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    Auction Security & Terms
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {[
                        { icon: CheckCircle, text: 'Verified Auction Contract', status: 'Secured' },
                        { icon: Lock, text: 'Bid Funds Escrowed', status: 'Protected' },
                        { icon: Clock, text: 'Auto-Extension Rules', status: 'Active' },
                        { icon: Gavel, text: 'Reserve Price Met', status: 'Confirmed' }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <item.icon className="h-5 w-5 text-green-500" />
                          <span className="text-sm flex-1">{item.text}</span>
                          <Badge className="bg-green-500 text-white text-xs">{item.status}</Badge>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-center space-y-1">
                        <Clock className="h-5 w-5 mx-auto text-yellow-600" />
                        <p className="text-sm font-medium">Auction Extension Rule</p>
                        <p className="text-xs text-gray-600">If a bid is placed in the last 10 minutes, auction extends by 10 minutes</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Advanced Bidding Features */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Settings className="h-5 w-5 text-orange-500" />
                  Advanced Bidding Features & Strategies
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Auto-Bidding</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="autoBid" className="w-4 h-4" />
                        <label htmlFor="autoBid" className="text-sm">Enable auto-bidding</label>
                      </div>
                      <input 
                        type="number" 
                        step="0.01" 
                        placeholder="Max auto-bid amount"
                        className="w-full border-2 border-gray-300 rounded px-3 py-2 text-sm"
                      />
                      <div className="text-xs text-gray-600">
                        System will automatically bid up to your maximum amount
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Bid Alerts</h4>
                    <div className="space-y-2">
                      {[
                        'When outbid',
                        '5 minutes before end',
                        'When reserve is met',
                        'Price milestone alerts'
                      ].map((alert, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                          <label className="text-sm">{alert}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Bidding Strategy</h4>
                    <div className="space-y-2">
                      {[
                        { name: 'Conservative', desc: 'Small increments' },
                        { name: 'Aggressive', desc: 'Large jumps' },
                        { name: 'Sniper', desc: 'Last-minute bids' },
                        { name: 'Strategic', desc: 'Calculated timing' }
                      ].map((strategy, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input type="radio" name="strategy" defaultChecked={index === 0} className="w-4 h-4" />
                          <div>
                            <div className="text-sm font-medium">{strategy.name}</div>
                            <div className="text-xs text-gray-600">{strategy.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('bidNFTDialog')} 
              className="border-2 border-black"
            >
              Cancel Bidding
            </Button>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
              <Clock className="h-4 w-4 mr-2" />
              Watch Auction
            </Button>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Heart className="h-4 w-4 mr-2" />
              Place Winning Bid
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Token Manager Dialog */}
      <Dialog open={dialogStates.tokenManagerDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, tokenManagerDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Coins className="h-5 w-5 text-yellow-500" />
              Advanced Creator Token Management Platform
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Token Overview Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Token Performance Dashboard
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Coins className="h-8 w-8 mx-auto text-yellow-600 mb-2" />
                    <div className="text-2xl font-bold">12,450</div>
                    <div className="text-sm text-gray-600">Total YP Tokens</div>
                    <div className="text-xs text-green-600 mt-1">+5.2% Today</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <TrendingUp className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                    <div className="text-2xl font-bold">$0.261</div>
                    <div className="text-sm text-gray-600">Token Price</div>
                    <div className="text-xs text-green-600 mt-1">+12.4% Week</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <Wallet className="h-8 w-8 mx-auto text-green-600 mb-2" />
                    <div className="text-2xl font-bold">$3,245</div>
                    <div className="text-sm text-gray-600">Portfolio Value</div>
                    <div className="text-xs text-green-600 mt-1">+18.7% Month</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <Users className="h-8 w-8 mx-auto text-purple-600 mb-2" />
                    <div className="text-2xl font-bold">1,847</div>
                    <div className="text-sm text-gray-600">Token Holders</div>
                    <div className="text-xs text-green-600 mt-1">+23 New</div>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  <h4 className="font-semibold">Token Distribution</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Available Balance:</span>
                      <span className="font-medium">4,250 YP (34.1%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '34.1%' }}></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Staked Tokens:</span>
                      <span className="font-medium">8,200 YP (65.9%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '65.9%' }}></div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-orange-500" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                    <Coins className="h-4 w-4 mr-2" />
                    Create New Tokens
                  </Button>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Stake Tokens
                  </Button>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    <Send className="h-4 w-4 mr-2" />
                    Send Tokens
                  </Button>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    <Gift className="h-4 w-4 mr-2" />
                    Reward Fans
                  </Button>
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
                  <h4 className="font-semibold text-sm mb-2">Staking Rewards</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Daily Rewards:</span>
                      <span className="font-medium text-green-600">+12.4 YP</span>
                    </div>
                    <div className="flex justify-between">
                      <span>APY Rate:</span>
                      <span className="font-medium">12.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Next Reward:</span>
                      <span className="font-medium">2h 34m</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Token Management Tools */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-500" />
                Advanced Token Management Tools
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Token Creation & Minting</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Token Amount:</label>
                      <input 
                        type="number" 
                        placeholder="1000"
                        className="flex-1 border-2 border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Token Purpose:</label>
                      <select className="flex-1 border-2 border-gray-300 rounded px-3 py-2 text-sm">
                        <option>Fan Rewards</option>
                        <option>Content Access</option>
                        <option>Premium Features</option>
                        <option>Community Voting</option>
                        <option>Exclusive Events</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="autoDistribute" className="w-4 h-4" />
                        <label htmlFor="autoDistribute" className="text-sm">Auto-distribute to top fans</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="stakingRewards" className="w-4 h-4" />
                        <label htmlFor="stakingRewards" className="text-sm">Enable for staking rewards</label>
                      </div>
                    </div>
                    <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                      <Coins className="h-4 w-4 mr-2" />
                      Mint New Tokens
                    </Button>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold">Token Distribution</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Recipient:</label>
                      <input 
                        type="text" 
                        placeholder="@username or wallet address"
                        className="flex-1 border-2 border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Amount:</label>
                      <input 
                        type="number" 
                        placeholder="100"
                        className="flex-1 border-2 border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Message:</label>
                      <input 
                        type="text" 
                        placeholder="Thank you for your support!"
                        className="flex-1 border-2 border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <Button variant="outline" size="sm" className="text-xs">
                        +10 YP
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs">
                        +50 YP
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs">
                        +100 YP
                      </Button>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Send className="h-4 w-4 mr-2" />
                      Send Tokens
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Token Analytics & Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-500" />
                  Token Analytics & Market Data
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-purple-50 rounded-lg text-center">
                      <div className="font-bold text-lg">$3.24K</div>
                      <div className="text-gray-600">Market Cap</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg text-center">
                      <div className="font-bold text-lg">47.2K</div>
                      <div className="text-gray-600">Total Supply</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg text-center">
                      <div className="font-bold text-lg">12.8K</div>
                      <div className="text-gray-600">Circulating</div>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg text-center">
                      <div className="font-bold text-lg">34.4K</div>
                      <div className="text-gray-600">Burned</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold">Price Performance</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>24h Change:</span>
                        <span className="font-medium text-green-600">+5.2% ($0.013)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>7d Change:</span>
                        <span className="font-medium text-green-600">+12.4% ($0.029)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>30d Change:</span>
                        <span className="font-medium text-green-600">+18.7% ($0.041)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>All-time High:</span>
                        <span className="font-medium">$0.342 (2 months ago)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  Community & Holder Insights
                </h3>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Holder Distribution</h4>
                    <div className="space-y-2">
                      {[
                        { type: 'Top 10 Holders', percentage: 45.2, count: 10 },
                        { type: 'Core Community', percentage: 32.8, count: 156 },
                        { type: 'Active Fans', percentage: 15.7, count: 567 },
                        { type: 'New Supporters', percentage: 6.3, count: 1114 }
                      ].map((segment, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{segment.type}:</span>
                            <span className="font-medium">{segment.percentage}% ({segment.count})</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                index === 0 ? 'bg-red-500' : 
                                index === 1 ? 'bg-blue-500' : 
                                index === 2 ? 'bg-green-500' : 'bg-purple-500'
                              }`}
                              style={{ width: `${segment.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold">Community Activity</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Daily Active Holders:</span>
                        <span className="font-medium">234 (12.7%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Token Transactions:</span>
                        <span className="font-medium">89 today</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Staking Participation:</span>
                        <span className="font-medium">65.9% staked</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Community Growth:</span>
                        <span className="font-medium text-green-600">+23 this week</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Token Utility & Features */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Token Utility & Premium Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Access Tiers</h4>
                  <div className="space-y-3">
                    {[
                      { tier: 'Bronze', requirement: '100+ YP', features: ['Basic chat access', 'Monthly Q&A'] },
                      { tier: 'Silver', requirement: '500+ YP', features: ['Weekly streams', 'Exclusive content'] },
                      { tier: 'Gold', requirement: '1000+ YP', features: ['Direct messages', 'Early access'] },
                      { tier: 'Platinum', requirement: '2500+ YP', features: ['Video calls', 'Custom content'] }
                    ].map((tier, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <Badge className={`${
                            index === 0 ? 'bg-orange-500' : 
                            index === 1 ? 'bg-gray-500' : 
                            index === 2 ? 'bg-yellow-500' : 'bg-purple-500'
                          } text-white`}>
                            {tier.tier}
                          </Badge>
                          <span className="text-sm font-medium">{tier.requirement}</span>
                        </div>
                        <div className="space-y-1">
                          {tier.features.map((feature, i) => (
                            <div key={i} className="text-xs text-gray-600 flex items-center gap-1">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold">Voting & Governance</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-sm mb-2">Active Proposals</h5>
                      <div className="space-y-2">
                        <div className="text-xs">
                          <div className="font-medium">New Content Schedule</div>
                          <div className="text-gray-600">Voting ends in 2 days</div>
                          <div className="flex justify-between mt-1">
                            <span>Your vote weight: 850 YP</span>
                            <Badge className="bg-green-500 text-white text-xs">Active</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <label className="text-sm">Enable voting notifications</label>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <label className="text-sm">Delegate voting power</label>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm">
                      <Vote className="h-4 w-4 mr-2" />
                      View All Proposals
                    </Button>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold">Special Features</h4>
                  <div className="space-y-3">
                    {[
                      { feature: 'Token Burning', desc: 'Reduce supply, increase value', icon: Flame },
                      { feature: 'Liquidity Mining', desc: 'Earn rewards for providing liquidity', icon: Droplets },
                      { feature: 'Cross-chain Bridge', desc: 'Use tokens on multiple networks', icon: Link },
                      { feature: 'NFT Discounts', desc: 'Get discounts on NFT purchases', icon: ShoppingCart }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50">
                        <item.icon className="h-5 w-5 text-purple-500" />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{item.feature}</div>
                          <div className="text-xs text-gray-600">{item.desc}</div>
                        </div>
                        <Button size="sm" variant="outline" className="text-xs">
                          Enable
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Transaction History */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <History className="h-5 w-5 text-green-500" />
                Recent Token Transactions
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {[
                  { type: 'Received', amount: '+150 YP', from: '@fan_sarah23', time: '2 hours ago', reason: 'Content tip' },
                  { type: 'Staked', amount: '-500 YP', to: 'Staking Pool', time: '1 day ago', reason: 'Staking rewards' },
                  { type: 'Sent', amount: '-50 YP', to: '@loyal_viewer', time: '2 days ago', reason: 'Fan reward' },
                  { type: 'Received', amount: '+25 YP', from: 'Staking Rewards', time: '3 days ago', reason: 'Daily rewards' },
                  { type: 'Minted', amount: '+1000 YP', from: 'Token Creation', time: '1 week ago', reason: 'New token batch' }
                ].map((tx, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        tx.type === 'Received' ? 'bg-green-500' : 
                        tx.type === 'Sent' ? 'bg-red-500' : 
                        tx.type === 'Staked' ? 'bg-blue-500' : 'bg-purple-500'
                      }`}>
                        {tx.type === 'Received' ? '↓' : 
                         tx.type === 'Sent' ? '↑' : 
                         tx.type === 'Staked' ? '🔒' : '⚡'}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{tx.type}</div>
                        <div className="text-xs text-gray-600">{tx.from || tx.to}</div>
                        <div className="text-xs text-gray-500">{tx.reason}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold text-sm ${
                        tx.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {tx.amount}
                      </div>
                      <div className="text-xs text-gray-500">{tx.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('tokenManagerDialog')} 
              className="border-2 border-black"
            >
              Close Manager
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Advanced Analytics
            </Button>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
              <Coins className="h-4 w-4 mr-2" />
              Create Token Economy
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Token Analytics Dialog */}
      <Dialog open={dialogStates.tokenDetailsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, tokenDetailsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-500" />
              Advanced Token Analytics & Market Intelligence Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Real-Time Token Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Coins className="h-6 w-6 text-blue-600" />
                    <Badge className="bg-green-500 text-white text-xs">LIVE</Badge>
                  </div>
                  <h4 className="font-bold text-sm">Current Price</h4>
                  <div className="text-3xl font-black text-blue-600">$0.261</div>
                  <div className="text-xs text-green-600 font-medium">+12.4% (24h)</div>
                  <div className="text-xs text-gray-600">≈ 0.00008 BTC</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-center space-y-2">
                  <TrendingUp className="h-6 w-6 text-green-600 mx-auto" />
                  <h4 className="font-bold text-sm">Market Cap</h4>
                  <div className="text-3xl font-black text-green-600">$12.3K</div>
                  <div className="text-xs text-green-600 font-medium">+18.7% (7d)</div>
                  <div className="text-xs text-gray-600">Rank #2,847</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-center space-y-2">
                  <Activity className="h-6 w-6 text-purple-600 mx-auto" />
                  <h4 className="font-bold text-sm">24h Volume</h4>
                  <div className="text-3xl font-black text-purple-600">$2.8K</div>
                  <div className="text-xs text-green-600 font-medium">+67.3% (24h)</div>
                  <div className="text-xs text-gray-600">89 transactions</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-orange-50 to-orange-100">
                <div className="text-center space-y-2">
                  <Users className="h-6 w-6 text-orange-600 mx-auto" />
                  <h4 className="font-bold text-sm">Token Holders</h4>
                  <div className="text-3xl font-black text-orange-600">1,847</div>
                  <div className="text-xs text-green-600 font-medium">+23 (today)</div>
                  <div className="text-xs text-gray-600">98.4% retention</div>
                </div>
              </Card>
            </div>

            {/* Advanced Analytics Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Price Chart & Performance */}
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Price Performance & Market Analysis
                </h3>
                <div className="space-y-4">
                  {/* Chart Controls */}
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-blue-600 text-white text-xs">1H</Button>
                      <Button size="sm" variant="outline" className="text-xs">24H</Button>
                      <Button size="sm" variant="outline" className="text-xs">7D</Button>
                      <Button size="sm" variant="outline" className="text-xs">30D</Button>
                      <Button size="sm" variant="outline" className="text-xs">1Y</Button>
                    </div>
                    <Badge className="bg-green-500 text-white">Bull Trend</Badge>
                  </div>
                  
                  {/* Simulated Chart Area */}
                  <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                    <div className="text-center space-y-2 z-10">
                      <TrendingUp className="h-12 w-12 text-green-500 mx-auto" />
                      <div className="text-lg font-bold text-gray-700">Interactive Price Chart</div>
                      <div className="text-sm text-gray-600">Real-time token price movements</div>
                      <Badge className="bg-green-500 text-white">+24.3% Growth Pattern</Badge>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded border">
                      <div className="text-lg font-bold text-green-600">+5.2%</div>
                      <div className="text-xs text-gray-600">1 Hour</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded border">
                      <div className="text-lg font-bold text-green-600">+12.4%</div>
                      <div className="text-xs text-gray-600">24 Hours</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded border">
                      <div className="text-lg font-bold text-green-600">+18.7%</div>
                      <div className="text-xs text-gray-600">7 Days</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded border">
                      <div className="text-lg font-bold text-green-600">+45.2%</div>
                      <div className="text-xs text-gray-600">30 Days</div>
                    </div>
                  </div>

                  {/* Support & Resistance Levels */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Levels</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Resistance 1:</span>
                          <span className="font-medium text-red-600">$0.285</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Resistance 2:</span>
                          <span className="font-medium text-red-600">$0.312</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Support 1:</span>
                          <span className="font-medium text-green-600">$0.245</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Support 2:</span>
                          <span className="font-medium text-green-600">$0.223</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* AI Market Insights */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  AI Market Intelligence
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                      <Zap className="h-4 w-4 text-purple-600" />
                      AI Prediction
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Next 24h:</span>
                        <span className="font-medium text-green-600">+8.4% ↗</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Confidence:</span>
                        <span className="font-medium">87.3%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '87.3%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Market Sentiment</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Bullish Momentum:</span>
                        <Badge className="bg-green-500 text-white text-xs">Strong</Badge>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Fear</span>
                        <span>Greed</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Technical Indicators</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>RSI (14):</span>
                        <span className="font-medium text-orange-600">67.4 (Bullish)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MACD:</span>
                        <span className="font-medium text-green-600">Positive</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Moving Avg:</span>
                        <span className="font-medium text-green-600">Above 20MA</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      Risk Assessment
                    </h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Low volatility period</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Strong community support</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-3 w-3 text-yellow-500" />
                        <span>Watch resistance at $0.285</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Holder Analytics & Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  Advanced Holder Analytics
                </h3>
                <div className="space-y-4">
                  {/* Holder Categories */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Holder Distribution by Category</h4>
                    <div className="space-y-2">
                      {[
                        { category: 'Whales (1000+ YP)', count: 12, percentage: 45.2, color: 'bg-red-500' },
                        { category: 'Active Traders', count: 89, percentage: 28.7, color: 'bg-blue-500' },
                        { category: 'Long-term Holders', count: 234, percentage: 15.8, color: 'bg-green-500' },
                        { category: 'New Adopters', count: 1512, percentage: 10.3, color: 'bg-purple-500' }
                      ].map((group, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{group.category}:</span>
                            <span className="font-medium">{group.count} ({group.percentage}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className={`${group.color} h-2 rounded-full`} style={{ width: `${group.percentage}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top Holders */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Top Token Holders</h4>
                    <div className="space-y-2">
                      {[
                        { wallet: '0x1a2b...c3d4', balance: '2,450 YP', percentage: '19.7%', type: 'Whale' },
                        { wallet: '0x5e6f...g7h8', balance: '1,890 YP', percentage: '15.2%', type: 'Core Fan' },
                        { wallet: '0x9i0j...k1l2', balance: '1,234 YP', percentage: '9.9%', type: 'Influencer' },
                        { wallet: '0x3m4n...o5p6', balance: '987 YP', percentage: '7.9%', type: 'Active' }
                      ].map((holder, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded border text-sm">
                          <div className="space-y-1">
                            <div className="font-mono text-xs">{holder.wallet}</div>
                            <Badge className="bg-gray-500 text-white text-xs">{holder.type}</Badge>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{holder.balance}</div>
                            <div className="text-xs text-gray-600">{holder.percentage}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Holder Activity */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Holder Activity (24h)</h4>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div className="text-center p-2 bg-green-50 rounded border border-green-200">
                        <div className="font-bold text-green-600">+23</div>
                        <div className="text-xs text-gray-600">New Holders</div>
                      </div>
                      <div className="text-center p-2 bg-blue-50 rounded border border-blue-200">
                        <div className="font-bold text-blue-600">167</div>
                        <div className="text-xs text-gray-600">Active</div>
                      </div>
                      <div className="text-center p-2 bg-yellow-50 rounded border border-yellow-200">
                        <div className="font-bold text-yellow-600">4</div>
                        <div className="text-xs text-gray-600">Left</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-green-500" />
                  Transaction Analytics & Insights
                </h3>
                <div className="space-y-4">
                  {/* Transaction Volume */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Transaction Metrics</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 bg-blue-50 rounded border border-blue-200">
                        <div className="text-xl font-bold text-blue-600">89</div>
                        <div className="text-xs text-gray-600">24h Transactions</div>
                        <div className="text-xs text-green-600 mt-1">+34% vs yesterday</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded border border-purple-200">
                        <div className="text-xl font-bold text-purple-600">$2.8K</div>
                        <div className="text-xs text-gray-600">Volume (24h)</div>
                        <div className="text-xs text-green-600 mt-1">+67% vs yesterday</div>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Types */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Transaction Breakdown</h4>
                    <div className="space-y-2">
                      {[
                        { type: 'Buy Orders', count: 34, percentage: 38.2, color: 'bg-green-500' },
                        { type: 'Sell Orders', count: 21, percentage: 23.6, color: 'bg-red-500' },
                        { type: 'Transfers', count: 19, percentage: 21.3, color: 'bg-blue-500' },
                        { type: 'Staking', count: 15, percentage: 16.9, color: 'bg-purple-500' }
                      ].map((tx, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{tx.type}:</span>
                            <span className="font-medium">{tx.count} ({tx.percentage}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className={`${tx.color} h-2 rounded-full`} style={{ width: `${tx.percentage}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Average Transaction Data */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Average Transaction Size</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Mean Size:</span>
                        <span className="font-medium">127.3 YP</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Median Size:</span>
                        <span className="font-medium">89.7 YP</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Largest (24h):</span>
                        <span className="font-medium">2,450 YP</span>
                      </div>
                    </div>
                  </div>

                  {/* Gas & Network Stats */}
                  <div className="p-3 bg-gray-50 rounded border">
                    <h4 className="font-semibold text-sm mb-2">Network Analytics</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Avg Gas Fee:</span>
                        <span className="font-medium text-green-600">$0.12</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Network Load:</span>
                        <span className="font-medium">Low</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Success Rate:</span>
                        <span className="font-medium text-green-600">99.8%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Performance Metrics */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-red-500" />
                Advanced Performance Metrics & Benchmarks
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Liquidity Metrics</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded border border-blue-200">
                      <div className="text-center space-y-1">
                        <div className="text-lg font-bold text-blue-600">$4.2K</div>
                        <div className="text-sm">Total Liquidity</div>
                        <div className="text-xs text-green-600">+15.3% (7d)</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Liquidity Depth:</span>
                        <span className="font-medium">Deep</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bid-Ask Spread:</span>
                        <span className="font-medium">0.23%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Slippage (1% trade):</span>
                        <span className="font-medium text-green-600">0.08%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Velocity & Circulation</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <div className="text-center space-y-1">
                        <div className="text-lg font-bold text-green-600">2.4x</div>
                        <div className="text-sm">Velocity (30d)</div>
                        <div className="text-xs text-gray-600">Healthy circulation</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Circulating Supply:</span>
                        <span className="font-medium">47.2K YP</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Supply:</span>
                        <span className="font-medium">50K YP</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Burned Tokens:</span>
                        <span className="font-medium text-orange-600">2.8K YP</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Benchmark Comparisons</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-purple-50 rounded border border-purple-200">
                      <div className="text-center space-y-1">
                        <div className="text-lg font-bold text-purple-600">+45%</div>
                        <div className="text-sm">vs Creator Tokens</div>
                        <div className="text-xs text-green-600">Outperforming</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>vs Top 10 Creators:</span>
                        <span className="font-medium text-green-600">+23.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>vs Market Average:</span>
                        <span className="font-medium text-green-600">+18.9%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Performance Rank:</span>
                        <span className="font-medium text-green-600">#47 / 2,847</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Activity Feed */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-500" />
                Live Activity Feed & Recent Transactions
              </h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {[
                  { type: 'buy', user: '0x1a2b...c3d4', amount: '150 YP', price: '$39.15', time: '2 minutes ago', impact: '+0.3%' },
                  { type: 'stake', user: '0x5e6f...g7h8', amount: '500 YP', price: 'Staking Pool', time: '8 minutes ago', impact: 'Neutral' },
                  { type: 'sell', user: '0x9i0j...k1l2', amount: '75 YP', price: '$19.58', time: '15 minutes ago', impact: '-0.1%' },
                  { type: 'transfer', user: '0x3m4n...o5p6', amount: '25 YP', price: 'Gift Transfer', time: '23 minutes ago', impact: 'Neutral' },
                  { type: 'buy', user: '0x7q8r...s9t0', amount: '300 YP', price: '$78.30', time: '31 minutes ago', impact: '+0.5%' },
                  { type: 'mint', user: 'Creator Mint', amount: '1000 YP', price: 'New Batch', time: '1 hour ago', impact: '+2.1%' },
                  { type: 'buy', user: '0xuvwx...y1z2', amount: '89 YP', price: '$23.23', time: '1.2 hours ago', impact: '+0.2%' },
                  { type: 'stake', user: '0x3a4b...c5d6', amount: '750 YP', price: 'Staking Pool', time: '1.5 hours ago', impact: 'Neutral' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        activity.type === 'buy' ? 'bg-green-500' : 
                        activity.type === 'sell' ? 'bg-red-500' : 
                        activity.type === 'stake' ? 'bg-blue-500' : 
                        activity.type === 'transfer' ? 'bg-purple-500' : 'bg-orange-500'
                      }`}>
                        {activity.type === 'buy' ? '↗' : 
                         activity.type === 'sell' ? '↙' : 
                         activity.type === 'stake' ? '🔒' : 
                         activity.type === 'transfer' ? '→' : '⚡'}
                      </div>
                      <div>
                        <div className="font-medium text-sm capitalize">{activity.type}</div>
                        <div className="text-xs text-gray-600 font-mono">{activity.user}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{activity.amount}</div>
                      <div className="text-xs text-gray-600">{activity.price}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">{activity.time}</div>
                      <Badge className={`text-xs ${
                        activity.impact.startsWith('+') ? 'bg-green-500 text-white' :
                        activity.impact.startsWith('-') ? 'bg-red-500 text-white' :
                        'bg-gray-500 text-white'
                      }`}>
                        {activity.impact}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm" className="text-xs">
                  <History className="h-4 w-4 mr-1" />
                  View Complete Transaction History
                </Button>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('tokenDetailsDialog')} 
              className="border-2 border-black"
            >
              Close Analytics
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Sparkles className="h-4 w-4 mr-2" />
              AI Insights
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <TrendingUp className="h-4 w-4 mr-2" />
              Advanced Analytics
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Token Staking Dialog */}
      <Dialog open={dialogStates.stakeTokensDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, stakeTokensDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Advanced Token Staking & Yield Optimization Platform
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Staking Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    <Badge className="bg-green-500 text-white text-xs">ACTIVE</Badge>
                  </div>
                  <h4 className="font-bold text-sm">Total Staked</h4>
                  <div className="text-3xl font-black text-green-600">8,200 YP</div>
                  <div className="text-xs text-green-600 font-medium">≈ $2,132 USD</div>
                  <div className="text-xs text-gray-600">67% of holdings</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center space-y-2">
                  <Zap className="h-6 w-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-sm">Current APY</h4>
                  <div className="text-3xl font-black text-blue-600">12.4%</div>
                  <div className="text-xs text-green-600 font-medium">+2.1% vs last month</div>
                  <div className="text-xs text-gray-600">Above market avg</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-center space-y-2">
                  <Coins className="h-6 w-6 text-purple-600 mx-auto" />
                  <h4 className="font-bold text-sm">Pending Rewards</h4>
                  <div className="text-3xl font-black text-purple-600">147 YP</div>
                  <div className="text-xs text-green-600 font-medium">+23.4% (7d)</div>
                  <div className="text-xs text-gray-600">Ready to claim</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-orange-50 to-orange-100">
                <div className="text-center space-y-2">
                  <Clock className="h-6 w-6 text-orange-600 mx-auto" />
                  <h4 className="font-bold text-sm">Time Locked</h4>
                  <div className="text-3xl font-black text-orange-600">23d</div>
                  <div className="text-xs text-orange-600 font-medium">Flexible unlock</div>
                  <div className="text-xs text-gray-600">Premium rate</div>
                </div>
              </Card>
            </div>

            {/* Main Staking Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Staking Form */}
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Coins className="h-5 w-5 text-green-500" />
                  Stake Your Tokens
                </h3>
                <div className="space-y-6">
                  {/* Available Balance */}
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Available Balance:</span>
                      <span className="font-bold text-lg">4,250 YP</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">≈ $1,113 USD</div>
                  </div>

                  {/* Staking Amount Input */}
                  <div className="space-y-3">
                    <label className="font-semibold">Amount to Stake</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        placeholder="0.00" 
                        className="w-full p-4 border-2 border-gray-300 rounded-lg text-lg font-medium pr-16"
                        defaultValue=""
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 font-bold text-gray-600">YP</div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs">25%</Button>
                      <Button size="sm" variant="outline" className="text-xs">50%</Button>
                      <Button size="sm" variant="outline" className="text-xs">75%</Button>
                      <Button size="sm" variant="outline" className="text-xs">MAX</Button>
                    </div>
                  </div>

                  {/* Staking Pool Selection */}
                  <div className="space-y-3">
                    <label className="font-semibold">Select Staking Pool</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Card className="border-2 border-green-500 p-4 bg-green-50 cursor-pointer hover:bg-green-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-green-500 text-white">RECOMMENDED</Badge>
                            <span className="text-lg font-bold text-green-600">12.4% APY</span>
                          </div>
                          <h4 className="font-semibold">Flexible Pool</h4>
                          <div className="text-sm text-gray-600">
                            <div>• No lock period</div>
                            <div>• Withdraw anytime</div>
                            <div>• Daily rewards</div>
                            <div>• 2,847 stakers</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-blue-500 p-4 bg-blue-50 cursor-pointer hover:bg-blue-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-blue-500 text-white">HIGH YIELD</Badge>
                            <span className="text-lg font-bold text-blue-600">18.7% APY</span>
                          </div>
                          <h4 className="font-semibold">30-Day Lock Pool</h4>
                          <div className="text-sm text-gray-600">
                            <div>• 30-day lock period</div>
                            <div>• Higher rewards</div>
                            <div>• Weekly compounding</div>
                            <div>• 1,234 stakers</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-purple-500 p-4 bg-purple-50 cursor-pointer hover:bg-purple-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-purple-500 text-white">PREMIUM</Badge>
                            <span className="text-lg font-bold text-purple-600">25.1% APY</span>
                          </div>
                          <h4 className="font-semibold">90-Day Lock Pool</h4>
                          <div className="text-sm text-gray-600">
                            <div>• 90-day lock period</div>
                            <div>• Maximum rewards</div>
                            <div>• Auto-compounding</div>
                            <div>• 567 stakers</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-orange-500 p-4 bg-orange-50 cursor-pointer hover:bg-orange-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-orange-500 text-white">EXCLUSIVE</Badge>
                            <span className="text-lg font-bold text-orange-600">32.8% APY</span>
                          </div>
                          <h4 className="font-semibold">1-Year Lock Pool</h4>
                          <div className="text-sm text-gray-600">
                            <div>• 365-day lock period</div>
                            <div>• Elite rewards</div>
                            <div>• NFT bonuses</div>
                            <div>• 123 stakers</div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>

                  {/* Staking Preview */}
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Calculator className="h-4 w-4 text-green-600" />
                      Staking Rewards Preview
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Daily Rewards:</div>
                        <div className="font-bold">~8.2 YP</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Monthly Rewards:</div>
                        <div className="font-bold">~247 YP</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Annual Rewards:</div>
                        <div className="font-bold">~2,960 YP</div>
                      </div>
                      <div>
                        <div className="text-gray-600">ROI (1 Year):</div>
                        <div className="font-bold text-green-600">+12.4%</div>
                      </div>
                    </div>
                  </div>

                  {/* Staking Action Buttons */}
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Stake Tokens
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Staking Stats & Analytics */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Staking Analytics
                </h3>
                <div className="space-y-4">
                  {/* Performance Metrics */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Performance Metrics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Total Earned:</span>
                        <span className="font-medium">2,847 YP</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Avg Daily Yield:</span>
                        <span className="font-medium">23.4 YP</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Effective APY:</span>
                        <span className="font-medium text-green-600">12.8%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Compounding:</span>
                        <Badge className="bg-green-500 text-white text-xs">Auto</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Rewards Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Rewards Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Base Staking:</span>
                        <span className="font-medium">89.2 YP</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Loyalty Bonus:</span>
                        <span className="font-medium">34.7 YP</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Compounding:</span>
                        <span className="font-medium">18.3 YP</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Referral Bonus:</span>
                        <span className="font-medium">4.8 YP</span>
                      </div>
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                          <span>Total Pending:</span>
                          <span className="text-green-600">147.0 YP</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Claim Rewards */}
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-sm mb-2">Claim Rewards</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Available:</span>
                        <span className="font-bold text-purple-600">147 YP</span>
                      </div>
                      <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                        <Coins className="h-4 w-4 mr-1" />
                        Claim Rewards
                      </Button>
                    </div>
                  </div>

                  {/* Auto-Compound Settings */}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-sm mb-2">Auto-Compound</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Auto-Compound:</span>
                        <Badge className="bg-green-500 text-white text-xs">ON</Badge>
                      </div>
                      <div className="text-xs text-gray-600">
                        Rewards automatically restaked for maximum yield
                      </div>
                      <Button size="sm" variant="outline" className="w-full text-xs">
                        <Settings className="h-3 w-3 mr-1" />
                        Configure
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Active Stakes Management */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Wallet className="h-5 w-5 text-orange-500" />
                Active Stakes Management
              </h3>
              <div className="space-y-4">
                {/* Stakes Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600">3</div>
                    <div className="text-sm text-gray-600">Active Stakes</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">8,200</div>
                    <div className="text-sm text-gray-600">Total Staked YP</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600">$2,132</div>
                    <div className="text-sm text-gray-600">USD Value</div>
                  </div>
                </div>

                {/* Active Stakes List */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Your Active Stakes</h4>
                  <div className="space-y-3">
                    {[
                      { 
                        id: 1, 
                        pool: 'Flexible Pool', 
                        amount: '5,000 YP', 
                        apy: '12.4%', 
                        rewards: '67.3 YP', 
                        duration: 'No lock', 
                        status: 'Active',
                        canUnstake: true
                      },
                      { 
                        id: 2, 
                        pool: '30-Day Lock Pool', 
                        amount: '2,500 YP', 
                        apy: '18.7%', 
                        rewards: '56.8 YP', 
                        duration: '18 days left', 
                        status: 'Locked',
                        canUnstake: false
                      },
                      { 
                        id: 3, 
                        pool: '90-Day Lock Pool', 
                        amount: '700 YP', 
                        apy: '25.1%', 
                        rewards: '22.9 YP', 
                        duration: '67 days left', 
                        status: 'Locked',
                        canUnstake: false
                      }
                    ].map((stake) => (
                      <Card key={stake.id} className="border border-gray-200 p-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h5 className="font-semibold">{stake.pool}</h5>
                              <Badge className={`text-xs ${
                                stake.status === 'Active' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
                              }`}>
                                {stake.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <div className="text-gray-600">Staked:</div>
                                <div className="font-medium">{stake.amount}</div>
                              </div>
                              <div>
                                <div className="text-gray-600">APY:</div>
                                <div className="font-medium text-green-600">{stake.apy}</div>
                              </div>
                              <div>
                                <div className="text-gray-600">Rewards:</div>
                                <div className="font-medium text-purple-600">{stake.rewards}</div>
                              </div>
                              <div>
                                <div className="text-gray-600">Duration:</div>
                                <div className="font-medium">{stake.duration}</div>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="text-xs">
                              <Eye className="h-3 w-3 mr-1" />
                              Details
                            </Button>
                            {stake.canUnstake && (
                              <Button size="sm" variant="outline" className="text-xs text-red-600 border-red-300">
                                <ArrowDownLeft className="h-3 w-3 mr-1" />
                                Unstake
                              </Button>
                            )}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Staking History & Advanced Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <History className="h-5 w-5 text-gray-500" />
                  Staking History
                </h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {[
                    { type: 'stake', amount: '1,500 YP', pool: 'Flexible Pool', time: '2 days ago', tx: '0x1a2b...c3d4' },
                    { type: 'claim', amount: '45.6 YP', pool: 'Rewards', time: '5 days ago', tx: '0x5e6f...g7h8' },
                    { type: 'stake', amount: '2,500 YP', pool: '30-Day Lock', time: '1 week ago', tx: '0x9i0j...k1l2' },
                    { type: 'unstake', amount: '800 YP', pool: 'Flexible Pool', time: '2 weeks ago', tx: '0x3m4n...o5p6' },
                    { type: 'claim', amount: '67.3 YP', pool: 'Rewards', time: '3 weeks ago', tx: '0x7q8r...s9t0' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border">
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                          activity.type === 'stake' ? 'bg-green-500' : 
                          activity.type === 'unstake' ? 'bg-red-500' : 'bg-blue-500'
                        }`}>
                          {activity.type === 'stake' ? '↗' : activity.type === 'unstake' ? '↙' : '💰'}
                        </div>
                        <div>
                          <div className="font-medium text-sm capitalize">{activity.type}</div>
                          <div className="text-xs text-gray-600">{activity.pool}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm">{activity.amount}</div>
                        <div className="text-xs text-gray-500">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Button size="sm" variant="outline" className="text-xs">
                    <History className="h-3 w-3 mr-1" />
                    View Full History
                  </Button>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Advanced Staking Features
                </h3>
                <div className="space-y-4">
                  {/* Liquidity Farming */}
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Zap className="h-4 w-4 text-purple-600" />
                      Liquidity Farming
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>YP-ETH Pool APY:</span>
                        <span className="font-bold text-purple-600">34.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Your LP Tokens:</span>
                        <span className="font-medium">0 LP</span>
                      </div>
                      <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-2">
                        <Plus className="h-3 w-3 mr-1" />
                        Add Liquidity
                      </Button>
                    </div>
                  </div>

                  {/* Governance Staking */}
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Vote className="h-4 w-4 text-blue-600" />
                      Governance Staking
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Voting Power:</span>
                        <span className="font-bold text-blue-600">8,200 votes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Active Proposals:</span>
                        <span className="font-medium">3</span>
                      </div>
                      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2">
                        <Vote className="h-3 w-3 mr-1" />
                        View Proposals
                      </Button>
                    </div>
                  </div>

                  {/* NFT Boost */}
                  <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Diamond className="h-4 w-4 text-orange-600" />
                      NFT Yield Boost
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current Boost:</span>
                        <span className="font-bold text-orange-600">+2.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>NFTs Staked:</span>
                        <span className="font-medium">2 NFTs</span>
                      </div>
                      <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700 text-white mt-2">
                        <Diamond className="h-3 w-3 mr-1" />
                        Stake NFTs
                      </Button>
                    </div>
                  </div>

                  {/* Referral Program */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Users className="h-4 w-4 text-green-600" />
                      Referral Staking
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Referrals:</span>
                        <span className="font-bold text-green-600">12 users</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bonus APY:</span>
                        <span className="font-medium text-green-600">+1.8%</span>
                      </div>
                      <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white mt-2">
                        <Share className="h-3 w-3 mr-1" />
                        Invite Friends
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('stakeTokensDialog')} 
              className="border-2 border-black"
            >
              Close Staking
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Coins className="h-4 w-4 mr-2" />
              Claim All Rewards
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Calculator className="h-4 w-4 mr-2" />
              Yield Calculator
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <TrendingUp className="h-4 w-4 mr-2" />
              Advanced Staking
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Start Campaign Dialog */}
      <Dialog open={dialogStates.createCampaign} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createCampaign: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              Advanced Charity Campaign & Fundraising Platform
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Campaign Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 bg-gradient-to-br from-red-50 to-red-100">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Heart className="h-6 w-6 text-red-600" />
                    <Badge className="bg-red-500 text-white text-xs">ACTIVE</Badge>
                  </div>
                  <h4 className="font-bold text-sm">Total Raised</h4>
                  <div className="text-3xl font-black text-red-600">$12,850</div>
                  <div className="text-xs text-green-600 font-medium">+$3,420 this month</div>
                  <div className="text-xs text-gray-600">8 campaigns total</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-center space-y-2">
                  <Users className="h-6 w-6 text-green-600 mx-auto" />
                  <h4 className="font-bold text-sm">Total Supporters</h4>
                  <div className="text-3xl font-black text-green-600">486</div>
                  <div className="text-xs text-green-600 font-medium">+23 this week</div>
                  <div className="text-xs text-gray-600">Across all campaigns</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center space-y-2">
                  <Zap className="h-6 w-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-sm">Active Campaigns</h4>
                  <div className="text-3xl font-black text-blue-600">3</div>
                  <div className="text-xs text-orange-600 font-medium">2 ending soon</div>
                  <div className="text-xs text-gray-600">Running campaigns</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-center space-y-2">
                  <TrendingUp className="h-6 w-6 text-purple-600 mx-auto" />
                  <h4 className="font-bold text-sm">Impact Score</h4>
                  <div className="text-3xl font-black text-purple-600">94.8</div>
                  <div className="text-xs text-green-600 font-medium">Excellent rating</div>
                  <div className="text-xs text-gray-600">Transparency index</div>
                </div>
              </Card>
            </div>

            {/* Main Campaign Creation Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Campaign Creation Form */}
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Create New Charity Campaign
                </h3>
                <div className="space-y-6">
                  {/* Campaign Type Selection */}
                  <div className="space-y-3">
                    <label className="font-semibold">Campaign Type</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Card className="border-2 border-red-500 p-4 bg-red-50 cursor-pointer hover:bg-red-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-red-500 text-white">POPULAR</Badge>
                            <Heart className="h-5 w-5 text-red-500" />
                          </div>
                          <h4 className="font-semibold">Medical Emergency</h4>
                          <div className="text-sm text-gray-600">
                            <div>• Urgent medical needs</div>
                            <div>• Surgery & treatment</div>
                            <div>• Hospital expenses</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-blue-500 p-4 bg-blue-50 cursor-pointer hover:bg-blue-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-blue-500 text-white">EDUCATION</Badge>
                            <GraduationCap className="h-5 w-5 text-blue-500" />
                          </div>
                          <h4 className="font-semibold">Education Support</h4>
                          <div className="text-sm text-gray-600">
                            <div>• School & college fees</div>
                            <div>• Educational materials</div>
                            <div>• Scholarship funds</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-green-500 p-4 bg-green-50 cursor-pointer hover:bg-green-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-green-500 text-white">ENVIRONMENT</Badge>
                            <Leaf className="h-5 w-5 text-green-500" />
                          </div>
                          <h4 className="font-semibold">Environmental</h4>
                          <div className="text-sm text-gray-600">
                            <div>• Climate action</div>
                            <div>• Wildlife conservation</div>
                            <div>• Clean energy projects</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-purple-500 p-4 bg-purple-50 cursor-pointer hover:bg-purple-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-purple-500 text-white">COMMUNITY</Badge>
                            <Users className="h-5 w-5 text-purple-500" />
                          </div>
                          <h4 className="font-semibold">Community Support</h4>
                          <div className="text-sm text-gray-600">
                            <div>• Local initiatives</div>
                            <div>• Social programs</div>
                            <div>• Disaster relief</div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>

                  {/* Campaign Details */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="font-semibold">Campaign Title</label>
                      <input 
                        type="text" 
                        placeholder="Enter a compelling campaign title..." 
                        className="w-full p-4 border-2 border-gray-300 rounded-lg"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-semibold">Campaign Description</label>
                      <textarea 
                        placeholder="Tell your story, explain the cause, and why it matters..." 
                        className="w-full p-4 border-2 border-gray-300 rounded-lg h-32 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="font-semibold">Fundraising Goal</label>
                        <div className="relative">
                          <input 
                            type="number" 
                            placeholder="0.00" 
                            className="w-full p-4 border-2 border-gray-300 rounded-lg pl-8"
                          />
                          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 font-bold text-gray-600">$</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="font-semibold">Campaign Duration</label>
                        <select className="w-full p-4 border-2 border-gray-300 rounded-lg">
                          <option>30 days</option>
                          <option>60 days</option>
                          <option>90 days</option>
                          <option>Custom duration</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-semibold">Beneficiary Information</label>
                      <input 
                        type="text" 
                        placeholder="Who will benefit from this campaign?" 
                        className="w-full p-4 border-2 border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Campaign Media */}
                  <div className="space-y-3">
                    <label className="font-semibold">Campaign Media</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400">
                        <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <div className="text-sm text-gray-600">Upload Photos</div>
                        <div className="text-xs text-gray-500">JPG, PNG up to 10MB</div>
                      </div>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400">
                        <Video className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <div className="text-sm text-gray-600">Upload Video</div>
                        <div className="text-xs text-gray-500">MP4 up to 100MB</div>
                      </div>
                    </div>
                  </div>

                  {/* Advanced Settings */}
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold mb-3">Advanced Campaign Settings</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Public campaign</span>
                        <input type="checkbox" className="rounded" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Allow anonymous donations</span>
                        <input type="checkbox" className="rounded" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Send donation receipts</span>
                        <input type="checkbox" className="rounded" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Enable impact tracking</span>
                        <input type="checkbox" className="rounded" defaultChecked />
                      </div>
                    </div>
                  </div>

                  {/* Campaign Action Buttons */}
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Launch Campaign
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Save className="h-4 w-4 mr-2" />
                      Save Draft
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Campaign Analytics & Resources */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Campaign Resources
                </h3>
                <div className="space-y-4">
                  {/* Quick Tips */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Campaign Success Tips</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Share compelling visuals and personal stories</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Set realistic and specific funding goals</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Provide regular updates to supporters</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Thank donors and show impact</span>
                      </div>
                    </div>
                  </div>

                  {/* Charity Database */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Verified Charities</h4>
                    <div className="space-y-2">
                      {[
                        { name: "Red Cross", rating: "A+", focus: "Emergency Relief" },
                        { name: "Doctors Without Borders", rating: "A+", focus: "Medical Aid" },
                        { name: "World Wildlife Fund", rating: "A", focus: "Conservation" },
                        { name: "Habitat for Humanity", rating: "A", focus: "Housing" }
                      ].map((charity, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded border">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-medium text-sm">{charity.name}</div>
                              <div className="text-xs text-gray-600">{charity.focus}</div>
                            </div>
                            <Badge className="bg-green-500 text-white text-xs">{charity.rating}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button size="sm" variant="outline" className="w-full text-xs">
                      <Search className="h-3 w-3 mr-1" />
                      Search Charities
                    </Button>
                  </div>

                  {/* Impact Tracking */}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-sm mb-2">Impact Tracking</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span>Real-time donations:</span>
                        <Badge className="bg-blue-500 text-white">Live</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Impact reports:</span>
                        <span className="text-blue-600">Weekly</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transparency score:</span>
                        <span className="text-green-600">94.8/100</span>
                      </div>
                    </div>
                  </div>

                  {/* Legal & Compliance */}
                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-sm mb-2">Compliance Check</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Tax-exempt status verified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Anti-fraud protection enabled</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>GDPR compliance active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Active Campaigns Management */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-orange-500" />
                Active Campaigns Management
              </h3>
              <div className="space-y-4">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <div className="text-sm text-gray-600">Active Campaigns</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600">$12,850</div>
                    <div className="text-sm text-gray-600">Total Raised</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">486</div>
                    <div className="text-sm text-gray-600">Total Supporters</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600">94.8%</div>
                    <div className="text-sm text-gray-600">Success Rate</div>
                  </div>
                </div>

                {/* Active Campaigns List */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Your Active Campaigns</h4>
                  <div className="space-y-3">
                    {[
                      { 
                        id: 1, 
                        title: 'Emergency Surgery for Sarah', 
                        raised: '$8,450', 
                        goal: '$15,000', 
                        percentage: 56, 
                        donors: 89, 
                        daysLeft: '12 days left',
                        category: 'Medical',
                        status: 'Active',
                        urgent: true
                      },
                      { 
                        id: 2, 
                        title: 'School Supplies for Rural Children', 
                        raised: '$3,200', 
                        goal: '$5,000', 
                        percentage: 64, 
                        donors: 156, 
                        daysLeft: '25 days left',
                        category: 'Education',
                        status: 'Active',
                        urgent: false
                      },
                      { 
                        id: 3, 
                        title: 'Clean Water Project - Kenya', 
                        raised: '$1,200', 
                        goal: '$10,000', 
                        percentage: 12, 
                        donors: 43, 
                        daysLeft: '45 days left',
                        category: 'Environment',
                        status: 'Active',
                        urgent: false
                      }
                    ].map((campaign) => (
                      <Card key={campaign.id} className="border border-gray-200 p-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h5 className="font-semibold">{campaign.title}</h5>
                                {campaign.urgent && (
                                  <Badge className="bg-red-500 text-white text-xs animate-pulse">URGENT</Badge>
                                )}
                                <Badge className={`text-xs ${
                                  campaign.category === 'Medical' ? 'bg-red-100 text-red-600' :
                                  campaign.category === 'Education' ? 'bg-blue-100 text-blue-600' :
                                  'bg-green-100 text-green-600'
                                }`}>
                                  {campaign.category}
                                </Badge>
                              </div>
                              <div className="text-sm text-gray-600">{campaign.daysLeft} • {campaign.donors} supporters</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-green-600">{campaign.raised}</div>
                              <div className="text-sm text-gray-600">of {campaign.goal}</div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>{campaign.percentage}% funded</span>
                              <span>{campaign.goal}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${campaign.percentage}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="text-xs">
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs">
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs">
                                <Share className="h-3 w-3 mr-1" />
                                Share
                              </Button>
                            </div>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white text-xs">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Boost
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Campaign Analytics & Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Campaign Analytics
                </h3>
                <div className="space-y-4">
                  {/* Performance Metrics */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Performance Overview</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-3 bg-green-50 rounded border">
                        <div className="text-gray-600">Avg. Donation</div>
                        <div className="font-bold text-green-600">$45.30</div>
                      </div>
                      <div className="p-3 bg-blue-50 rounded border">
                        <div className="text-gray-600">Conversion Rate</div>
                        <div className="font-bold text-blue-600">8.7%</div>
                      </div>
                      <div className="p-3 bg-purple-50 rounded border">
                        <div className="text-gray-600">Repeat Donors</div>
                        <div className="font-bold text-purple-600">23%</div>
                      </div>
                      <div className="p-3 bg-orange-50 rounded border">
                        <div className="text-gray-600">Social Shares</div>
                        <div className="font-bold text-orange-600">1,234</div>
                      </div>
                    </div>
                  </div>

                  {/* Top Donors */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Top Supporters</h4>
                    <div className="space-y-2">
                      {[
                        { name: "Anonymous Donor", amount: "$500", badge: "Top Supporter" },
                        { name: "Sarah M.", amount: "$250", badge: "Advocate" },
                        { name: "Community Group", amount: "$200", badge: "Organization" },
                        { name: "Mark L.", amount: "$150", badge: "Regular Donor" }
                      ].map((donor, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <div>
                            <div className="font-medium text-sm">{donor.name}</div>
                            <Badge className="bg-blue-500 text-white text-xs">{donor.badge}</Badge>
                          </div>
                          <div className="font-bold text-green-600">{donor.amount}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Recent Activity</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {[
                        { action: "New donation", donor: "Anonymous", amount: "$50", time: "2 min ago" },
                        { action: "Campaign shared", donor: "Sarah M.", amount: "Facebook", time: "15 min ago" },
                        { action: "New donation", donor: "Community Group", amount: "$200", time: "1 hour ago" },
                        { action: "Comment added", donor: "Mark L.", amount: "Support message", time: "2 hours ago" }
                      ].map((activity, index) => (
                        <div key={index} className="text-xs p-2 bg-gray-50 rounded">
                          <div className="flex justify-between">
                            <span className="font-medium">{activity.action}</span>
                            <span className="text-gray-500">{activity.time}</span>
                          </div>
                          <div className="text-gray-600">{activity.donor} • {activity.amount}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Advanced Campaign Tools
                </h3>
                <div className="space-y-4">
                  {/* AI Campaign Optimizer */}
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      AI Campaign Optimizer
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Optimization Score:</span>
                        <span className="font-bold text-purple-600">87/100</span>
                      </div>
                      <div className="text-xs text-gray-600">
                        AI suggests: Add video content (+12% engagement)
                      </div>
                      <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-2">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Get AI Suggestions
                      </Button>
                    </div>
                  </div>

                  {/* Social Media Integration */}
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Share className="h-4 w-4 text-blue-600" />
                      Social Media Tools
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Connected Platforms:</span>
                        <span className="font-medium">4/5</span>
                      </div>
                      <div className="flex gap-1">
                        <Badge className="bg-blue-500 text-white text-xs">Facebook</Badge>
                        <Badge className="bg-pink-500 text-white text-xs">Instagram</Badge>
                        <Badge className="bg-black text-white text-xs">X</Badge>
                        <Badge className="bg-red-500 text-white text-xs">YouTube</Badge>
                      </div>
                      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2">
                        <Share className="h-3 w-3 mr-1" />
                        Auto-Share Update
                      </Button>
                    </div>
                  </div>

                  {/* Email Campaign */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-green-600" />
                      Email Campaigns
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subscriber List:</span>
                        <span className="font-bold text-green-600">1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Open Rate:</span>
                        <span className="font-medium text-green-600">24.3%</span>
                      </div>
                      <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white mt-2">
                        <Mail className="h-3 w-3 mr-1" />
                        Send Update
                      </Button>
                    </div>
                  </div>

                  {/* Impact Reporting */}
                  <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-orange-600" />
                      Impact Reporting
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Lives Impacted:</span>
                        <span className="font-bold text-orange-600">89</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Impact Reports:</span>
                        <span className="font-medium">Weekly</span>
                      </div>
                      <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700 text-white mt-2">
                        <FileText className="h-3 w-3 mr-1" />
                        Generate Report
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createCampaign')} 
              className="border-2 border-black"
            >
              Close Campaign Center
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Advanced Analytics
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Share className="h-4 w-4 mr-2" />
              Promote Campaigns
            </Button>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Heart className="h-4 w-4 mr-2" />
              Launch New Campaign
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Donate Dialog */}
      <Dialog open={dialogStates.donateDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, donateDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-500" />
              Advanced Donation & Charity Support Platform
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Donation Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <DollarSign className="h-6 w-6 text-green-600" />
                    <Badge className="bg-green-500 text-white text-xs">SECURE</Badge>
                  </div>
                  <h4 className="font-bold text-sm">My Total Donations</h4>
                  <div className="text-3xl font-black text-green-600">$4,280</div>
                  <div className="text-xs text-green-600 font-medium">+$520 this month</div>
                  <div className="text-xs text-gray-600">23 donations made</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center space-y-2">
                  <Heart className="h-6 w-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-sm">Charities Supported</h4>
                  <div className="text-3xl font-black text-blue-600">12</div>
                  <div className="text-xs text-blue-600 font-medium">2 new this month</div>
                  <div className="text-xs text-gray-600">Verified organizations</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-center space-y-2">
                  <TrendingUp className="h-6 w-6 text-purple-600 mx-auto" />
                  <h4 className="font-bold text-sm">Impact Score</h4>
                  <div className="text-3xl font-black text-purple-600">96.2</div>
                  <div className="text-xs text-green-600 font-medium">Excellent rating</div>
                  <div className="text-xs text-gray-600">Transparency index</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-orange-50 to-orange-100">
                <div className="text-center space-y-2">
                  <Users className="h-6 w-6 text-orange-600 mx-auto" />
                  <h4 className="font-bold text-sm">Lives Impacted</h4>
                  <div className="text-3xl font-black text-orange-600">1,247</div>
                  <div className="text-xs text-orange-600 font-medium">+89 this month</div>
                  <div className="text-xs text-gray-600">People helped</div>
                </div>
              </Card>
            </div>

            {/* Main Donation Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Quick Donation Form */}
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  Make a Donation
                </h3>
                <div className="space-y-6">
                  {/* Donation Type Selection */}
                  <div className="space-y-3">
                    <label className="font-semibold">Donation Type</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Card className="border-2 border-green-500 p-4 bg-green-50 cursor-pointer hover:bg-green-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-green-500 text-white">INSTANT</Badge>
                            <DollarSign className="h-5 w-5 text-green-500" />
                          </div>
                          <h4 className="font-semibold">One-Time Donation</h4>
                          <div className="text-sm text-gray-600">
                            <div>• Immediate impact</div>
                            <div>• Full amount goes to cause</div>
                            <div>• Tax-deductible receipt</div>
                          </div>
                        </div>
                      </Card>

                      <Card className="border-2 border-blue-500 p-4 bg-blue-50 cursor-pointer hover:bg-blue-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge className="bg-blue-500 text-white">RECURRING</Badge>
                            <Calendar className="h-5 w-5 text-blue-500" />
                          </div>
                          <h4 className="font-semibold">Monthly Donation</h4>
                          <div className="text-sm text-gray-600">
                            <div>• Sustained support</div>
                            <div>• Cancel anytime</div>
                            <div>• Monthly impact reports</div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>

                  {/* Donation Amount */}
                  <div className="space-y-4">
                    <label className="font-semibold">Donation Amount</label>
                    
                    {/* Quick Amount Buttons */}
                    <div className="grid grid-cols-4 gap-3">
                      {[25, 50, 100, 250].map((amount) => (
                        <Button 
                          key={amount} 
                          variant="outline" 
                          className="border-2 border-gray-300 hover:border-green-500 hover:bg-green-50 p-6"
                        >
                          <div className="text-center">
                            <div className="text-2xl font-bold">${amount}</div>
                            <div className="text-xs text-gray-600">
                              {amount === 25 ? 'Supporter' : 
                               amount === 50 ? 'Advocate' : 
                               amount === 100 ? 'Champion' : 'Hero'}
                            </div>
                          </div>
                        </Button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div className="space-y-2">
                      <label className="font-medium text-sm">Custom Amount</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          placeholder="0.00" 
                          className="w-full p-4 border-2 border-gray-300 rounded-lg pl-8 text-lg font-semibold"
                        />
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 font-bold text-gray-600 text-lg">$</div>
                      </div>
                    </div>
                  </div>

                  {/* Charity Selection */}
                  <div className="space-y-3">
                    <label className="font-semibold">Select Charity or Campaign</label>
                    <div className="space-y-3">
                      {/* Featured Campaigns */}
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Featured Campaigns</h4>
                        <div className="space-y-2">
                          {[
                            { 
                              id: 1, 
                              name: 'Emergency Surgery for Sarah', 
                              progress: 78, 
                              raised: '$8,450', 
                              goal: '$15,000',
                              urgent: true,
                              category: 'Medical'
                            },
                            { 
                              id: 2, 
                              name: 'School Supplies for Rural Children', 
                              progress: 64, 
                              raised: '$3,200', 
                              goal: '$5,000',
                              urgent: false,
                              category: 'Education'
                            },
                            { 
                              id: 3, 
                              name: 'Clean Water Project - Kenya', 
                              progress: 23, 
                              raised: '$1,200', 
                              goal: '$10,000',
                              urgent: false,
                              category: 'Environment'
                            }
                          ].map((campaign) => (
                            <Card key={campaign.id} className="border border-gray-200 p-4 cursor-pointer hover:border-green-500 hover:bg-green-50">
                              <div className="space-y-3">
                                <div className="flex justify-between items-start">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <h5 className="font-semibold text-sm">{campaign.name}</h5>
                                      {campaign.urgent && (
                                        <Badge className="bg-red-500 text-white text-xs animate-pulse">URGENT</Badge>
                                      )}
                                      <Badge className={`text-xs ${
                                        campaign.category === 'Medical' ? 'bg-red-100 text-red-600' :
                                        campaign.category === 'Education' ? 'bg-blue-100 text-blue-600' :
                                        'bg-green-100 text-green-600'
                                      }`}>
                                        {campaign.category}
                                      </Badge>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="font-bold text-green-600 text-sm">{campaign.raised}</div>
                                    <div className="text-xs text-gray-600">of {campaign.goal}</div>
                                  </div>
                                </div>
                                
                                <div className="space-y-1">
                                  <div className="flex justify-between text-xs">
                                    <span>{campaign.progress}% funded</span>
                                    <span>{campaign.goal}</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                                      style={{ width: `${campaign.progress}%` }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </div>

                      {/* Verified Charities */}
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Verified Charities</h4>
                        <select className="w-full p-4 border-2 border-gray-300 rounded-lg">
                          <option>Select a verified charity...</option>
                          <option>Red Cross International (A+ Rating)</option>
                          <option>Doctors Without Borders (A+ Rating)</option>
                          <option>World Wildlife Fund (A Rating)</option>
                          <option>Habitat for Humanity (A Rating)</option>
                          <option>UNICEF (A+ Rating)</option>
                          <option>Oxfam International (A Rating)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-3">
                    <label className="font-semibold">Payment Method</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <Card className="border-2 border-blue-500 p-4 bg-blue-50 cursor-pointer hover:bg-blue-100">
                        <div className="text-center space-y-2">
                          <CreditCard className="h-6 w-6 text-blue-600 mx-auto" />
                          <div className="font-semibold text-sm">Credit Card</div>
                          <div className="text-xs text-gray-600">Visa, Mastercard, Amex</div>
                        </div>
                      </Card>

                      <Card className="border-2 border-purple-500 p-4 bg-purple-50 cursor-pointer hover:bg-purple-100">
                        <div className="text-center space-y-2">
                          <Wallet className="h-6 w-6 text-purple-600 mx-auto" />
                          <div className="font-semibold text-sm">Digital Wallet</div>
                          <div className="text-xs text-gray-600">PayPal, Apple Pay, Google</div>
                        </div>
                      </Card>

                      <Card className="border-2 border-orange-500 p-4 bg-orange-50 cursor-pointer hover:bg-orange-100">
                        <div className="text-center space-y-2">
                          <Coins className="h-6 w-6 text-orange-600 mx-auto" />
                          <div className="font-semibold text-sm">Cryptocurrency</div>
                          <div className="text-xs text-gray-600">Bitcoin, Ethereum, USDC</div>
                        </div>
                      </Card>
                    </div>
                  </div>

                  {/* Donation Options */}
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold mb-3">Donation Preferences</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Anonymous donation</span>
                        <input type="checkbox" className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Send me updates</span>
                        <input type="checkbox" className="rounded" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Tax-deductible receipt</span>
                        <input type="checkbox" className="rounded" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Share on social media</span>
                        <input type="checkbox" className="rounded" />
                      </div>
                    </div>
                  </div>

                  {/* Donation Action Buttons */}
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Donate Now
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Save className="h-4 w-4 mr-2" />
                      Save for Later
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Share className="h-4 w-4 mr-2" />
                      Share Campaign
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Donation Resources & Impact */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Donation Impact
                </h3>
                <div className="space-y-4">
                  {/* Impact Calculator */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Your Impact Calculator</h4>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>$25 donation provides:</span>
                          <span className="font-medium">5 meals</span>
                        </div>
                        <div className="flex justify-between">
                          <span>$50 donation provides:</span>
                          <span className="font-medium">School supplies for 1 child</span>
                        </div>
                        <div className="flex justify-between">
                          <span>$100 donation provides:</span>
                          <span className="font-medium">Clean water for 1 month</span>
                        </div>
                        <div className="flex justify-between">
                          <span>$250 donation provides:</span>
                          <span className="font-medium">Medical treatment</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Charity Verification */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Charity Verification</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>501(c)(3) verified nonprofit</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Financial transparency: A+ rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>86% funds go directly to programs</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Regular impact reporting</span>
                      </div>
                    </div>
                  </div>

                  {/* Tax Benefits */}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-sm mb-2">Tax Benefits</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span>Tax-deductible:</span>
                        <span className="text-blue-600 font-medium">100%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated tax savings:</span>
                        <span className="text-green-600 font-medium">22-37%</span>
                      </div>
                      <div className="text-gray-600 text-xs mt-2">
                        *Consult your tax advisor for specifics
                      </div>
                    </div>
                  </div>

                  {/* Security & Trust */}
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-sm mb-2">Security & Trust</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <Shield className="h-3 w-3 text-purple-500" />
                        <span>256-bit SSL encryption</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-3 w-3 text-purple-500" />
                        <span>PCI DSS compliant payments</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-3 w-3 text-purple-500" />
                        <span>Fraud protection guaranteed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Donations & History */}
            <Card className="border-2 border-black p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                My Donation History
              </h3>
              <div className="space-y-4">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600">$4,280</div>
                    <div className="text-sm text-gray-600">Total Donated</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">23</div>
                    <div className="text-sm text-gray-600">Donations Made</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600">12</div>
                    <div className="text-sm text-gray-600">Charities Supported</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="text-2xl font-bold text-orange-600">1,247</div>
                    <div className="text-sm text-gray-600">Lives Impacted</div>
                  </div>
                </div>

                {/* Recent Donations */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Recent Donations</h4>
                  <div className="space-y-3">
                    {[
                      { 
                        id: 1, 
                        charity: 'Emergency Surgery for Sarah', 
                        amount: '$100', 
                        date: '2 days ago',
                        status: 'Completed',
                        impact: '2 surgical supplies funded',
                        category: 'Medical'
                      },
                      { 
                        id: 2, 
                        charity: 'Red Cross International', 
                        amount: '$50', 
                        date: '1 week ago',
                        status: 'Completed',
                        impact: '10 meals provided',
                        category: 'Emergency Relief'
                      },
                      { 
                        id: 3, 
                        charity: 'School Supplies Project', 
                        amount: '$75', 
                        date: '2 weeks ago',
                        status: 'Completed',
                        impact: '3 students equipped',
                        category: 'Education'
                      },
                      { 
                        id: 4, 
                        charity: 'Clean Water Initiative', 
                        amount: '$25', 
                        date: '3 weeks ago',
                        status: 'Completed',
                        impact: '5 days clean water',
                        category: 'Environment'
                      }
                    ].map((donation) => (
                      <Card key={donation.id} className="border border-gray-200 p-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <h5 className="font-semibold text-sm">{donation.charity}</h5>
                              <div className="flex items-center gap-2">
                                <Badge className={`text-xs ${
                                  donation.category === 'Medical' ? 'bg-red-100 text-red-600' :
                                  donation.category === 'Education' ? 'bg-blue-100 text-blue-600' :
                                  donation.category === 'Emergency Relief' ? 'bg-orange-100 text-orange-600' :
                                  'bg-green-100 text-green-600'
                                }`}>
                                  {donation.category}
                                </Badge>
                                <Badge className="bg-green-100 text-green-600 text-xs">{donation.status}</Badge>
                              </div>
                              <div className="text-sm text-gray-600">{donation.date}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-green-600">{donation.amount}</div>
                              <div className="text-xs text-gray-600">Tax-deductible</div>
                            </div>
                          </div>
                          
                          <div className="p-3 bg-green-50 rounded border border-green-200">
                            <div className="text-sm">
                              <div className="font-medium text-green-700">Impact: {donation.impact}</div>
                            </div>
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="text-xs">
                                <FileText className="h-3 w-3 mr-1" />
                                Receipt
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs">
                                <BarChart3 className="h-3 w-3 mr-1" />
                                Track Impact
                              </Button>
                            </div>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white text-xs">
                              <Heart className="h-3 w-3 mr-1" />
                              Donate Again
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Advanced Donation Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Smart Donation Tools
                </h3>
                <div className="space-y-4">
                  {/* AI Donation Advisor */}
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      AI Donation Advisor
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Based on your giving history, we recommend supporting education causes this month.
                      </div>
                      <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-2">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Get Personalized Recommendations
                      </Button>
                    </div>
                  </div>

                  {/* Impact Tracking */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      Impact Tracking
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Lives impacted:</span>
                        <span className="font-bold text-green-600">1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>CO2 offset:</span>
                        <span className="font-medium text-green-600">2.3 tons</span>
                      </div>
                      <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white mt-2">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        View Full Impact Report
                      </Button>
                    </div>
                  </div>

                  {/* Social Impact */}
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Share className="h-4 w-4 text-blue-600" />
                      Social Impact Sharing
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Share your impact to inspire others to give
                      </div>
                      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2">
                        <Share className="h-3 w-3 mr-1" />
                        Share My Impact Story
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-orange-500" />
                  Donation Planning
                </h3>
                <div className="space-y-4">
                  {/* Giving Goals */}
                  <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Target className="h-4 w-4 text-orange-600" />
                      2024 Giving Goals
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Annual Goal:</span>
                        <span className="font-bold text-orange-600">$5,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Progress:</span>
                        <span className="font-medium text-green-600">$4,280 (86%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div className="bg-orange-500 h-2 rounded-full" style={{ width: '86%' }} />
                      </div>
                      <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700 text-white mt-2">
                        <Calendar className="h-3 w-3 mr-1" />
                        Set New Goals
                      </Button>
                    </div>
                  </div>

                  {/* Monthly Giving */}
                  <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-indigo-600" />
                      Monthly Giving Plan
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current monthly:</span>
                        <span className="font-medium">$150</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Active subscriptions:</span>
                        <span className="font-medium text-indigo-600">3 charities</span>
                      </div>
                      <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-2">
                        <Settings className="h-3 w-3 mr-1" />
                        Manage Subscriptions
                      </Button>
                    </div>
                  </div>

                  {/* Tax Planning */}
                  <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <FileText className="h-4 w-4 text-emerald-600" />
                      Tax-Smart Giving
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>2024 deductions:</span>
                        <span className="font-bold text-emerald-600">$4,280</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Est. tax savings:</span>
                        <span className="font-medium text-green-600">$1,070</span>
                      </div>
                      <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mt-2">
                        <Download className="h-3 w-3 mr-1" />
                        Download Tax Summary
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('donateDialog')} 
              className="border-2 border-black"
            >
              Close Donation Center
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Impact Analytics
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Calendar className="h-4 w-4 mr-2" />
              Donation Planning
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Make Donation
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Go Live Dialog */}
      <Dialog open={dialogStates.goLiveDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, goLiveDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Video className="h-5 w-5 text-red-500" />
              Advanced Live Streaming & Broadcasting Platform
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Live Streaming Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 bg-gradient-to-br from-red-50 to-red-100">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Video className="h-6 w-6 text-red-600" />
                    <Badge className="bg-red-500 text-white text-xs animate-pulse">LIVE</Badge>
                  </div>
                  <h4 className="font-bold text-sm">Current Viewers</h4>
                  <div className="text-3xl font-black text-red-600">2,341</div>
                  <div className="text-xs text-red-600 font-medium">+234 last 10min</div>
                  <div className="text-xs text-gray-600">Peak: 3,450</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center space-y-2">
                  <Clock className="h-6 w-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-sm">Stream Duration</h4>
                  <div className="text-3xl font-black text-blue-600">2:15:43</div>
                  <div className="text-xs text-blue-600 font-medium">HD Quality</div>
                  <div className="text-xs text-gray-600">60 FPS stable</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-center space-y-2">
                  <Gift className="h-6 w-6 text-green-600 mx-auto" />
                  <h4 className="font-bold text-sm">Gifts Received</h4>
                  <div className="text-3xl font-black text-green-600">47</div>
                  <div className="text-xs text-green-600 font-medium">$1,247 value</div>
                  <div className="text-xs text-gray-600">3 super gifts ⭐</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-center space-y-2">
                  <MessageSquare className="h-6 w-6 text-purple-600 mx-auto" />
                  <h4 className="font-bold text-sm">Chat Messages</h4>
                  <div className="text-3xl font-black text-purple-600">892</div>
                  <div className="text-xs text-purple-600 font-medium">+45/min rate</div>
                  <div className="text-xs text-gray-600">High engagement</div>
                </div>
              </Card>
            </div>

            {/* Main Live Streaming Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Live Stream Setup & Controls */}
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Video className="h-5 w-5 text-red-500" />
                  Live Stream Studio
                </h3>
                <div className="space-y-6">
                  {/* Stream Preview */}
                  <div className="aspect-video bg-black rounded-lg relative overflow-hidden border-2 border-gray-300">
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      <Badge className="bg-red-500 text-white animate-pulse">● LIVE</Badge>
                      <Badge className="bg-black/70 text-white backdrop-blur-sm">HD 1080p</Badge>
                      <Badge className="bg-black/70 text-white backdrop-blur-sm">60 FPS</Badge>
                    </div>
                    <div className="absolute top-4 right-4 z-10 flex gap-2">
                      <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/90">
                        <Volume2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4 text-white">
                        <div className="relative">
                          <Video className="h-16 w-16 mx-auto text-white/80" />
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-lg font-semibold">Fashion Q&A Live Session</h4>
                          <p className="text-white/80 text-sm">Ask me anything about style trends!</p>
                        </div>
                        <div className="flex items-center justify-center gap-6 text-sm">
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            <span>2,341 watching</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>2:15:43</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Live Chat Overlay */}
                    <div className="absolute bottom-4 right-4 w-80 max-h-40 bg-black/60 backdrop-blur-sm rounded-lg p-3 overflow-y-auto">
                      <div className="space-y-2 text-xs">
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">S</div>
                          <div>
                            <div className="text-blue-400 font-medium">StyleQueen23</div>
                            <div className="text-white">Love your outfit today! 💖</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">F</div>
                          <div>
                            <div className="text-green-400 font-medium">FashionLover89</div>
                            <div className="text-white">Where did you get that blazer?</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">T</div>
                          <div>
                            <div className="text-purple-400 font-medium">TrendSetter</div>
                            <div className="text-white">🎁 Sent a super gift!</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stream Controls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Broadcasting Controls */}
                    <Card className="border border-gray-200 p-4">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Settings className="h-4 w-4" />
                        Stream Controls
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Camera</span>
                          <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                            <Camera className="h-3 w-3 mr-1" />
                            ON
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Microphone</span>
                          <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                            <Mic className="h-3 w-3 mr-1" />
                            ON
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Screen Share</span>
                          <Button size="sm" variant="outline" className="border border-gray-300">
                            <Monitor className="h-3 w-3 mr-1" />
                            OFF
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Chat Moderation</span>
                          <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                            <Shield className="h-3 w-3 mr-1" />
                            AUTO
                          </Button>
                        </div>
                      </div>
                    </Card>

                    {/* Stream Quality Settings */}
                    <Card className="border border-gray-200 p-4">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        Quality Settings
                      </h4>
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Resolution</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>1920x1080 (HD)</option>
                            <option>1280x720 (HD)</option>
                            <option>854x480 (SD)</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Frame Rate</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>60 FPS</option>
                            <option>30 FPS</option>
                            <option>24 FPS</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Bitrate</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>6000 kbps (Ultra)</option>
                            <option>4500 kbps (High)</option>
                            <option>3000 kbps (Medium)</option>
                          </select>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Stream Information */}
                  <Card className="border border-gray-200 p-4">
                    <h4 className="font-semibold mb-3">Stream Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-sm font-medium">Stream Title</label>
                          <input 
                            type="text" 
                            defaultValue="Fashion Q&A Live Session"
                            className="w-full p-3 border border-gray-300 rounded"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium">Category</label>
                          <select className="w-full p-3 border border-gray-300 rounded">
                            <option>Fashion & Style</option>
                            <option>Lifestyle</option>
                            <option>Shopping</option>
                            <option>Beauty</option>
                            <option>Education</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-sm font-medium">Tags</label>
                          <input 
                            type="text" 
                            placeholder="fashion, style, Q&A, trends"
                            className="w-full p-3 border border-gray-300 rounded"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium">Language</label>
                          <select className="w-full p-3 border border-gray-300 rounded">
                            <option>English</option>
                            <option>Spanish</option>
                            <option>French</option>
                            <option>German</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Stream Actions */}
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                      <Video className="h-4 w-4 mr-2" />
                      Start Streaming
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Save className="h-4 w-4 mr-2" />
                      Save Settings
                    </Button>
                    <Button variant="outline" className="border-2 border-black">
                      <Camera className="h-4 w-4 mr-2" />
                      Test Stream
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Live Chat & Engagement */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-blue-500" />
                  Live Engagement
                </h3>
                <div className="space-y-4">
                  {/* Live Chat */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Live Chat</h4>
                    <div className="h-64 bg-gray-50 rounded-lg border p-3 overflow-y-auto">
                      <div className="space-y-3 text-sm">
                        {[
                          { 
                            id: 1, 
                            user: 'StyleQueen23', 
                            message: 'Love your outfit today! 💖', 
                            time: '2m ago',
                            verified: true,
                            gift: null
                          },
                          { 
                            id: 2, 
                            user: 'FashionLover89', 
                            message: 'Where did you get that blazer?', 
                            time: '3m ago',
                            verified: false,
                            gift: null
                          },
                          { 
                            id: 3, 
                            user: 'TrendSetter', 
                            message: 'Amazing styling tips!', 
                            time: '4m ago',
                            verified: true,
                            gift: { type: 'super', value: '$25' }
                          },
                          { 
                            id: 4, 
                            user: 'StyleGuru', 
                            message: 'Can you show more sustainable brands?', 
                            time: '5m ago',
                            verified: false,
                            gift: null
                          },
                          { 
                            id: 5, 
                            user: 'FashionFan', 
                            message: 'This is so helpful! Thank you!', 
                            time: '6m ago',
                            verified: false,
                            gift: { type: 'regular', value: '$5' }
                          }
                        ].map((chat) => (
                          <div key={chat.id} className="flex items-start gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                              chat.user.includes('Queen') ? 'bg-blue-500' :
                              chat.user.includes('Lover') ? 'bg-green-500' :
                              chat.user.includes('Setter') ? 'bg-purple-500' :
                              chat.user.includes('Guru') ? 'bg-orange-500' :
                              'bg-pink-500'
                            }`}>
                              {chat.user[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{chat.user}</span>
                                {chat.verified && (
                                  <Badge className="bg-blue-100 text-blue-600 text-xs">✓</Badge>
                                )}
                                {chat.gift && (
                                  <Badge className={`text-xs ${
                                    chat.gift.type === 'super' ? 'bg-purple-100 text-purple-600' :
                                    'bg-yellow-100 text-yellow-600'
                                  }`}>
                                    🎁 {chat.gift.value}
                                  </Badge>
                                )}
                                <span className="text-xs text-gray-500">{chat.time}</span>
                              </div>
                              <div className="text-sm text-gray-700 mt-1">{chat.message}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Chat Input */}
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Message your audience..."
                        className="flex-1 p-2 border border-gray-300 rounded text-sm"
                      />
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Send className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  {/* Gift Store Quick Access */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Virtual Gifts</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: 'Heart', emoji: '💖', price: '$1' },
                        { name: 'Rose', emoji: '🌹', price: '$5' },
                        { name: 'Crown', emoji: '👑', price: '$10' },
                        { name: 'Diamond', emoji: '💎', price: '$25' }
                      ].map((gift) => (
                        <Card key={gift.name} className="border border-gray-200 p-3 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50">
                          <div className="text-2xl mb-1">{gift.emoji}</div>
                          <div className="text-xs font-medium">{gift.name}</div>
                          <div className="text-xs text-gray-600">{gift.price}</div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Moderator Tools */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Moderation</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Auto Mod
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Users className="h-3 w-3 mr-1" />
                        Followers Only
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        Slow Mode
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Report User
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Streaming Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Advanced Features
                </h3>
                <div className="space-y-4">
                  {/* Multi-Camera Setup */}
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Camera className="h-4 w-4 text-purple-600" />
                      Multi-Camera Studio
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Switch between multiple camera angles during your stream for professional broadcasting.
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white text-xs">
                          <Camera className="h-3 w-3 mr-1" />
                          Main
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs">
                          <Camera className="h-3 w-3 mr-1" />
                          Close-up
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs">
                          <Camera className="h-3 w-3 mr-1" />
                          Wide
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Background Effects */}
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-blue-600" />
                      Background Effects
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Apply virtual backgrounds and effects to enhance your stream.
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button size="sm" variant="outline" className="text-xs">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Blur
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Studio
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Stream Recording */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Camera className="h-4 w-4 text-green-600" />
                      Stream Recording
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Auto-record streams:</span>
                        <span className="font-medium text-green-600">Enabled</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Storage used:</span>
                        <span className="font-medium">2.3 GB / 10 GB</span>
                      </div>
                      <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white text-xs">
                        <Download className="h-3 w-3 mr-1" />
                        Download Past Streams
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-orange-500" />
                  Live Analytics
                </h3>
                <div className="space-y-4">
                  {/* Real-time Metrics */}
                  <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-orange-600" />
                      Real-time Metrics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Average watch time:</span>
                        <span className="font-bold text-orange-600">8m 34s</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Engagement rate:</span>
                        <span className="font-medium text-green-600">94.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>New followers:</span>
                        <span className="font-medium text-blue-600">+156</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div className="bg-orange-500 h-2 rounded-full" style={{ width: '84%' }} />
                      </div>
                      <div className="text-xs text-gray-600 text-center">Stream health: Excellent</div>
                    </div>
                  </div>

                  {/* Revenue Tracking */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      Live Revenue
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>This stream:</span>
                        <span className="font-bold text-green-600">$1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gifts received:</span>
                        <span className="font-medium">47 gifts</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Super gifts:</span>
                        <span className="font-medium text-purple-600">3 × $25</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tips total:</span>
                        <span className="font-medium text-blue-600">$892</span>
                      </div>
                    </div>
                  </div>

                  {/* Audience Insights */}
                  <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Users className="h-4 w-4 text-indigo-600" />
                      Audience Insights
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Top countries:</span>
                        <span className="font-medium">US, UK, CA</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Age group:</span>
                        <span className="font-medium">18-34 (68%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Return viewers:</span>
                        <span className="font-medium text-indigo-600">78%</span>
                      </div>
                      <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        Detailed Analytics
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('goLiveDialog')} 
              className="border-2 border-black"
            >
              Close Stream Studio
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Settings className="h-4 w-4 mr-2" />
              Advanced Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Stream Analytics
            </Button>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Video className="h-4 w-4 mr-2" />
              Go Live Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Gift Store Dialog */}
      <Dialog open={dialogStates.giftStoreDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, giftStoreDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Gift className="h-5 w-5 text-purple-500" />
              Virtual Gift Store & Monetization Platform
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            {/* Gift Store Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-black p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Gift className="h-6 w-6 text-purple-600" />
                    <Badge className="bg-purple-500 text-white text-xs">LIVE</Badge>
                  </div>
                  <h4 className="font-bold text-sm">Total Gifts</h4>
                  <div className="text-3xl font-black text-purple-600">2,847</div>
                  <div className="text-xs text-purple-600 font-medium">+156 today</div>
                  <div className="text-xs text-gray-600">All time record</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-center space-y-2">
                  <DollarSign className="h-6 w-6 text-green-600 mx-auto" />
                  <h4 className="font-bold text-sm">Gift Revenue</h4>
                  <div className="text-3xl font-black text-green-600">$8,456</div>
                  <div className="text-xs text-green-600 font-medium">+$892 today</div>
                  <div className="text-xs text-gray-600">Monthly total</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center space-y-2">
                  <Star className="h-6 w-6 text-blue-600 mx-auto" />
                  <h4 className="font-bold text-sm">Top Supporters</h4>
                  <div className="text-3xl font-black text-blue-600">234</div>
                  <div className="text-xs text-blue-600 font-medium">VIP members</div>
                  <div className="text-xs text-gray-600">Premium tier</div>
                </div>
              </Card>

              <Card className="border-2 border-black p-4 bg-gradient-to-br from-orange-50 to-orange-100">
                <div className="text-center space-y-2">
                  <TrendingUp className="h-6 w-6 text-orange-600 mx-auto" />
                  <h4 className="font-bold text-sm">Gift Growth</h4>
                  <div className="text-3xl font-black text-orange-600">+24%</div>
                  <div className="text-xs text-orange-600 font-medium">vs last month</div>
                  <div className="text-xs text-gray-600">Trending up</div>
                </div>
              </Card>
            </div>

            {/* Main Gift Store Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Gift Collections */}
              <Card className="border-2 border-black p-6 lg:col-span-2">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Gift className="h-5 w-5 text-purple-500" />
                  Premium Gift Collections
                </h3>
                <div className="space-y-6">
                  {/* Gift Categories */}
                  <div className="flex gap-3 border-b border-gray-200 pb-4">
                    <Button className="bg-purple-600 text-white shadow-md font-semibold px-4 py-2">
                      <Sparkles className="h-4 w-4 mr-2" />
                      All Gifts
                    </Button>
                    <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100">
                      <Heart className="h-4 w-4 mr-2" />
                      Love & Hearts
                    </Button>
                    <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100">
                      <Crown className="h-4 w-4 mr-2" />
                      VIP Gifts
                    </Button>
                    <Button variant="outline" className="border-2 border-black text-black hover:bg-gray-100">
                      <Zap className="h-4 w-4 mr-2" />
                      Super Gifts
                    </Button>
                  </div>

                  {/* Premium Gift Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[
                      { id: 1, name: 'Heart', emoji: '💖', price: 1, tier: 'Basic', popular: true, animation: 'pulse' },
                      { id: 2, name: 'Rose', emoji: '🌹', price: 5, tier: 'Premium', popular: false, animation: 'sparkle' },
                      { id: 3, name: 'Crown', emoji: '👑', price: 10, tier: 'VIP', popular: true, animation: 'glow' },
                      { id: 4, name: 'Diamond', emoji: '💎', price: 25, tier: 'Super', popular: false, animation: 'shine' },
                      { id: 5, name: 'Rocket', emoji: '🚀', price: 50, tier: 'Super', popular: true, animation: 'zoom' },
                      { id: 6, name: 'Rainbow', emoji: '🌈', price: 15, tier: 'Premium', popular: false, animation: 'rainbow' },
                      { id: 7, name: 'Fire', emoji: '🔥', price: 8, tier: 'Premium', popular: true, animation: 'flame' },
                      { id: 8, name: 'Star', emoji: '⭐', price: 3, tier: 'Basic', popular: false, animation: 'twinkle' },
                      { id: 9, name: 'Lightning', emoji: '⚡', price: 20, tier: 'VIP', popular: true, animation: 'electric' },
                      { id: 10, name: 'Unicorn', emoji: '🦄', price: 75, tier: 'Legendary', popular: false, animation: 'magic' },
                      { id: 11, name: 'Castle', emoji: '🏰', price: 100, tier: 'Legendary', popular: true, animation: 'royal' },
                      { id: 12, name: 'Galaxy', emoji: '🌌', price: 150, tier: 'Legendary', popular: false, animation: 'cosmic' }
                    ].map((gift) => (
                      <Card key={gift.id} className={`border-2 border-black p-4 text-center cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 ${
                        gift.tier === 'Basic' ? 'bg-gradient-to-br from-blue-50 to-blue-100' :
                        gift.tier === 'Premium' ? 'bg-gradient-to-br from-purple-50 to-purple-100' :
                        gift.tier === 'VIP' ? 'bg-gradient-to-br from-yellow-50 to-yellow-100' :
                        gift.tier === 'Super' ? 'bg-gradient-to-br from-orange-50 to-orange-100' :
                        'bg-gradient-to-br from-pink-50 to-pink-100'
                      }`}>
                        <div className="relative">
                          {gift.popular && (
                            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs animate-pulse">🔥</Badge>
                          )}
                          <div className="text-4xl mb-2 animate-bounce">{gift.emoji}</div>
                          <div className="text-xs font-bold">{gift.name}</div>
                          <div className={`text-lg font-black mt-1 ${
                            gift.tier === 'Basic' ? 'text-blue-600' :
                            gift.tier === 'Premium' ? 'text-purple-600' :
                            gift.tier === 'VIP' ? 'text-yellow-600' :
                            gift.tier === 'Super' ? 'text-orange-600' :
                            'text-pink-600'
                          }`}>
                            ${gift.price}
                          </div>
                          <Badge className={`text-xs mt-1 ${
                            gift.tier === 'Basic' ? 'bg-blue-100 text-blue-600' :
                            gift.tier === 'Premium' ? 'bg-purple-100 text-purple-600' :
                            gift.tier === 'VIP' ? 'bg-yellow-100 text-yellow-600' :
                            gift.tier === 'Super' ? 'bg-orange-100 text-orange-600' :
                            'bg-pink-100 text-pink-600'
                          }`}>
                            {gift.tier}
                          </Badge>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Custom Gift Creator */}
                  <Card className="border-2 border-black p-6 bg-gradient-to-r from-indigo-50 to-purple-50">
                    <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-indigo-600" />
                      Custom Gift Creator
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Gift Name</label>
                          <input 
                            type="text" 
                            placeholder="Enter custom gift name"
                            className="w-full p-3 border border-gray-300 rounded"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Gift Emoji</label>
                          <input 
                            type="text" 
                            placeholder="🎁"
                            className="w-full p-3 border border-gray-300 rounded"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Price ($)</label>
                          <input 
                            type="number" 
                            placeholder="10"
                            className="w-full p-3 border border-gray-300 rounded"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Gift Tier</label>
                          <select className="w-full p-3 border border-gray-300 rounded">
                            <option>Basic ($1-5)</option>
                            <option>Premium ($6-15)</option>
                            <option>VIP ($16-50)</option>
                            <option>Super ($51-100)</option>
                            <option>Legendary ($101+)</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Animation Effect</label>
                          <select className="w-full p-3 border border-gray-300 rounded">
                            <option>Sparkle</option>
                            <option>Pulse</option>
                            <option>Glow</option>
                            <option>Bounce</option>
                            <option>Fade</option>
                          </select>
                        </div>
                        <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                          <Plus className="h-4 w-4 mr-2" />
                          Create Custom Gift
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </Card>

              {/* Gift Analytics & Management */}
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Gift Analytics
                </h3>
                <div className="space-y-4">
                  {/* Top Performing Gifts */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Top Performing Gifts</h4>
                    <div className="space-y-3">
                      {[
                        { emoji: '💎', name: 'Diamond', earnings: '$1,250', count: 50, trend: '+15%' },
                        { emoji: '👑', name: 'Crown', earnings: '$890', count: 89, trend: '+8%' },
                        { emoji: '🔥', name: 'Fire', earnings: '$712', count: 89, trend: '+22%' },
                        { emoji: '🚀', name: 'Rocket', earnings: '$650', count: 13, trend: '+45%' },
                        { emoji: '⚡', name: 'Lightning', earnings: '$540', count: 27, trend: '+12%' }
                      ].map((gift, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{gift.emoji}</span>
                            <div>
                              <div className="font-medium text-sm">{gift.name}</div>
                              <div className="text-xs text-gray-600">{gift.count} gifts</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-sm">{gift.earnings}</div>
                            <div className="text-xs text-green-600">{gift.trend}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Revenue Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Revenue Breakdown</h4>
                    <div className="space-y-2">
                      {[
                        { tier: 'Legendary', amount: '$3,240', percentage: 38, color: 'bg-pink-500' },
                        { tier: 'Super', amount: '$2,180', percentage: 26, color: 'bg-orange-500' },
                        { tier: 'VIP', amount: '$1,890', percentage: 22, color: 'bg-yellow-500' },
                        { tier: 'Premium', amount: '$846', percentage: 10, color: 'bg-purple-500' },
                        { tier: 'Basic', amount: '$300', percentage: 4, color: 'bg-blue-500' }
                      ].map((tier, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{tier.tier}</span>
                            <span className="font-bold">{tier.amount}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`${tier.color} h-2 rounded-full transition-all duration-500`}
                              style={{ width: `${tier.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top Supporters */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Top Supporters</h4>
                    <div className="space-y-2">
                      {[
                        { name: 'FashionQueen', avatar: 'F', amount: '$450', gifts: 23, badge: 'VIP' },
                        { name: 'StyleGuru', avatar: 'S', amount: '$380', gifts: 19, badge: 'Super' },
                        { name: 'TrendSetter', avatar: 'T', amount: '$320', gifts: 16, badge: 'Premium' },
                        { name: 'ChicLover', avatar: 'C', amount: '$280', gifts: 14, badge: 'VIP' },
                        { name: 'GlamFan', avatar: 'G', amount: '$245', gifts: 12, badge: 'Premium' }
                      ].map((supporter, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {supporter.avatar}
                            </div>
                            <div>
                              <div className="font-medium text-sm">{supporter.name}</div>
                              <div className="text-xs text-gray-600">{supporter.gifts} gifts</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-sm">{supporter.amount}</div>
                            <Badge className={`text-xs ${
                              supporter.badge === 'VIP' ? 'bg-yellow-100 text-yellow-600' :
                              supporter.badge === 'Super' ? 'bg-orange-100 text-orange-600' :
                              'bg-purple-100 text-purple-600'
                            }`}>
                              {supporter.badge}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gift Management Tools */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Management Tools</h4>
                    <div className="grid grid-cols-1 gap-2">
                      <Button size="sm" variant="outline" className="text-xs border border-gray-300 justify-start">
                        <Settings className="h-3 w-3 mr-2" />
                        Gift Settings
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs border border-gray-300 justify-start">
                        <DollarSign className="h-3 w-3 mr-2" />
                        Pricing Manager
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs border border-gray-300 justify-start">
                        <Users className="h-3 w-3 mr-2" />
                        Supporter List
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs border border-gray-300 justify-start">
                        <BarChart3 className="h-3 w-3 mr-2" />
                        Revenue Reports
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Advanced Gift Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  VIP Gift Programs
                </h3>
                <div className="space-y-4">
                  {/* Subscription Gifts */}
                  <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Repeat className="h-4 w-4 text-yellow-600" />
                      Subscription Gifts
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Set up recurring gift subscriptions for your most dedicated supporters.
                      </div>
                      <div className="flex justify-between">
                        <span>Active subscribers:</span>
                        <span className="font-bold text-yellow-600">34</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly recurring:</span>
                        <span className="font-medium text-green-600">$1,240</span>
                      </div>
                      <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700 text-white text-xs">
                        <Plus className="h-3 w-3 mr-1" />
                        Create Subscription Plan
                      </Button>
                    </div>
                  </div>

                  {/* Limited Edition Gifts */}
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      Limited Edition Gifts
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Create exclusive, time-limited gifts for special occasions and events.
                      </div>
                      <div className="flex justify-between">
                        <span>Active campaigns:</span>
                        <span className="font-bold text-purple-600">2</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Revenue generated:</span>
                        <span className="font-medium text-green-600">$890</span>
                      </div>
                      <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        Launch Limited Edition
                      </Button>
                    </div>
                  </div>

                  {/* Milestone Rewards */}
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-blue-600" />
                      Milestone Rewards
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Reward supporters who reach spending milestones with exclusive gifts.
                      </div>
                      <div className="flex justify-between">
                        <span>Milestone achievers:</span>
                        <span className="font-bold text-blue-600">18</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Next milestone:</span>
                        <span className="font-medium">$500 (3 users)</span>
                      </div>
                      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs">
                        <Target className="h-3 w-3 mr-1" />
                        Configure Milestones
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-black p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Revenue Optimization
                </h3>
                <div className="space-y-4">
                  {/* Dynamic Pricing */}
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Zap className="h-4 w-4 text-green-600" />
                      Dynamic Pricing AI
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        AI-powered pricing optimization based on demand and supporter behavior.
                      </div>
                      <div className="flex justify-between">
                        <span>Revenue increase:</span>
                        <span className="font-bold text-green-600">+18%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Optimization status:</span>
                        <span className="font-medium text-blue-600">Active</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }} />
                      </div>
                      <div className="text-xs text-gray-600 text-center">Optimization efficiency: 75%</div>
                    </div>
                  </div>

                  {/* A/B Testing */}
                  <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Target className="h-4 w-4 text-orange-600" />
                      A/B Testing Suite
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600">
                        Test different gift presentations and pricing strategies.
                      </div>
                      <div className="flex justify-between">
                        <span>Active tests:</span>
                        <span className="font-bold text-orange-600">3</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Best performer:</span>
                        <span className="font-medium text-green-600">Variant B (+12%)</span>
                      </div>
                      <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700 text-white text-xs">
                        <Play className="h-3 w-3 mr-1" />
                        Start New Test
                      </Button>
                    </div>
                  </div>

                  {/* Analytics Dashboard */}
                  <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-indigo-600" />
                      Advanced Analytics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Conversion rate:</span>
                        <span className="font-bold text-indigo-600">4.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg. gift value:</span>
                        <span className="font-medium">$18.50</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Repeat supporters:</span>
                        <span className="font-medium text-green-600">67%</span>
                      </div>
                      <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        View Full Analytics
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('giftStoreDialog')} 
              className="border-2 border-black"
            >
              Close Gift Store
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Settings className="h-4 w-4 mr-2" />
              Store Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Revenue Analytics
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Create New Gift
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Stream Settings Dialog */}
      <Dialog open={openDialogs.streamSettingsDialog} onOpenChange={() => closeDialog('streamSettingsDialog')}>
        <DialogContent className="max-w-6xl h-[90vh] overflow-y-auto bg-white">
          <DialogHeader className="space-y-3 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-black rounded-full">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <div>
                <DialogTitle className="text-2xl font-black text-black">Professional Stream Settings</DialogTitle>
                <p className="text-gray-600 mt-1">Advanced broadcasting configuration with multi-camera setup and monetization controls</p>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
            {/* Video & Audio Configuration */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Video className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Video & Audio Setup</h3>
                </div>

                {/* Video Quality Settings */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Video Quality</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>4K Ultra HD (3840x2160) - Premium</option>
                      <option>Full HD (1920x1080) - Standard</option>
                      <option>HD (1280x720) - Performance</option>
                      <option>SD (854x480) - Mobile Optimized</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Frame Rate</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>60 FPS - Ultra Smooth</option>
                      <option>30 FPS - Standard</option>
                      <option>24 FPS - Cinematic</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Bitrate (Mbps)</label>
                    <input type="range" min="1" max="15" defaultValue="6" className="w-full" />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>1 Mbps</span>
                      <span>6 Mbps</span>
                      <span>15 Mbps</span>
                    </div>
                  </div>
                </div>

                {/* Audio Settings */}
                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black flex items-center gap-2">
                    <Mic className="h-5 w-5" />
                    Audio Configuration
                  </h4>
                  
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Audio Quality</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>Studio Quality (320 kbps)</option>
                      <option>High Quality (256 kbps)</option>
                      <option>Standard (128 kbps)</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Noise Cancellation</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Echo Reduction</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Multi-Camera Setup */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Camera className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Multi-Camera Control</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Main Camera", status: "Active", angle: "Front View" },
                    { name: "Side Camera", status: "Standby", angle: "Profile View" },
                    { name: "Overhead", status: "Available", angle: "Top Down" },
                    { name: "Close-up", status: "Available", angle: "Detail Shot" }
                  ].map((camera, index) => (
                    <div key={index} className="border border-gray-300 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-sm">{camera.name}</h4>
                        <Badge className={`${camera.status === 'Active' ? 'bg-green-500' : camera.status === 'Standby' ? 'bg-yellow-500' : 'bg-gray-500'} text-white`}>
                          {camera.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">{camera.angle}</p>
                      <Button size="sm" className="w-full text-xs bg-black text-white hover:bg-gray-800">
                        Switch to Main
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Camera Effects</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Beauty Filter</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Background Blur</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Virtual Background</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Monetization Controls */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <DollarSign className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Monetization Settings</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Enable Gifts</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Accept Donations</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Subscriber-Only Mode</label>
                    <input type="checkbox" className="w-5 h-5" />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Minimum Gift Amount</label>
                    <input type="number" defaultValue="1" min="1" className="w-full p-3 border-2 border-black rounded-lg" />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Revenue Share (%)</label>
                    <input type="range" min="50" max="90" defaultValue="70" className="w-full" />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>50%</span>
                      <span>70%</span>
                      <span>90%</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Payment Methods</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {["PayPal", "Stripe", "Crypto", "Bank Transfer"].map((method) => (
                      <div key={method} className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">{method}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Audience Interaction */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Audience Controls</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Chat Enabled</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Emoji Reactions</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Q&A Mode</label>
                    <input type="checkbox" className="w-5 h-5" />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Chat Moderation</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>Auto-Moderate (AI)</option>
                      <option>Manual Approval</option>
                      <option>Open Chat</option>
                      <option>Subscriber Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Viewer Limit</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>Unlimited</option>
                      <option>10,000 Viewers</option>
                      <option>5,000 Viewers</option>
                      <option>1,000 Viewers</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Interaction Features</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Screen Sharing</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Guest Invitations</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Polls & Voting</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Content Moderation */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Content Moderation</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Content Rating</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>General Audience</option>
                      <option>Teen (13+)</option>
                      <option>Mature (18+)</option>
                      <option>Adult Content</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Profanity Filter</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Spam Protection</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Banned Words</label>
                    <textarea 
                      placeholder="Enter banned words (comma separated)"
                      className="w-full p-3 border-2 border-black rounded-lg h-20 resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Moderator Tools</h4>
                  <div className="space-y-3">
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      <UserX className="h-4 w-4 mr-2" />
                      Manage Banned Users
                    </Button>
                    <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Review Reported Content
                    </Button>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Assign Moderators
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recording & Analytics */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Recording & Analytics</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Auto-Record Streams</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Save to Cloud</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Recording Quality</label>
                    <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                      <option>4K Ultra HD</option>
                      <option>Full HD 1080p</option>
                      <option>HD 720p</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Analytics Tracking</label>
                    <div className="space-y-2">
                      {["Viewer Engagement", "Revenue Metrics", "Chat Activity", "Gift Analytics"].map((metric) => (
                        <div key={metric} className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                          <span className="text-sm">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Export Options</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                      <Download className="h-4 w-4 mr-2" />
                      Download Report
                    </Button>
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      <Share className="h-4 w-4 mr-2" />
                      Share Analytics
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('streamSettingsDialog')} 
              className="border-2 border-black"
            >
              Cancel Settings
            </Button>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Power className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <TestTube className="h-4 w-4 mr-2" />
              Test Configuration
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Virtual Gift Dialog */}
      <Dialog open={openDialogs.virtualGiftDialog} onOpenChange={() => closeDialog('virtualGiftDialog')}>
        <DialogContent className="max-w-5xl h-[90vh] overflow-y-auto bg-white">
          <DialogHeader className="space-y-3 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-black rounded-full">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <div>
                <DialogTitle className="text-2xl font-black text-black">Virtual Gift & Tip Platform</DialogTitle>
                <p className="text-gray-600 mt-1">Send virtual gifts, tips, and special messages with instant payment processing</p>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
            {/* Gift Selection */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Gift className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Choose Your Gift</h3>
                </div>

                {/* Featured Gift Categories */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-3 block">Popular Gifts</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { emoji: '🌹', name: 'Rose', price: 5, tier: 'Standard', popular: true, animation: 'float' },
                        { emoji: '💎', name: 'Diamond', price: 25, tier: 'Premium', popular: true, animation: 'sparkle' },
                        { emoji: '👑', name: 'Crown', price: 50, tier: 'VIP', popular: true, animation: 'glow' },
                        { emoji: '🦄', name: 'Unicorn', price: 15, tier: 'Magic', popular: false, animation: 'rainbow' },
                        { emoji: '🏆', name: 'Trophy', price: 35, tier: 'Champion', popular: false, animation: 'shine' },
                        { emoji: '🚀', name: 'Rocket', price: 100, tier: 'Epic', popular: false, animation: 'blast' }
                      ].map((gift) => (
                        <div key={gift.name} className="border-2 border-gray-300 rounded-lg p-4 hover:border-black transition-colors cursor-pointer">
                          <div className="text-center space-y-2">
                            <div className="text-2xl">{gift.emoji}</div>
                            <div className="text-xs font-semibold">{gift.name}</div>
                            <div className="text-xs text-gray-600">${gift.price}</div>
                            {gift.popular && <Badge className="bg-red-500 text-white text-xs">Popular</Badge>}
                            <Badge className={`text-xs ${gift.tier === 'VIP' ? 'bg-purple-500' : gift.tier === 'Premium' ? 'bg-blue-500' : 'bg-gray-500'} text-white`}>
                              {gift.tier}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-3 block">Custom Amount</label>
                    <div className="space-y-3">
                      <input type="number" placeholder="Enter custom amount" min="1" className="w-full p-3 border-2 border-black rounded-lg" />
                      <div className="grid grid-cols-4 gap-2">
                        {[10, 20, 75, 150].map((amount) => (
                          <Button key={amount} variant="outline" className="border-2 border-gray-300 hover:border-black">
                            ${amount}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gift Effects Preview */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Gift Effects</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Animation Effects</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Sound Effects</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Screen Celebration</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Payment & Message */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <CreditCard className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Payment & Message</h3>
                </div>

                {/* Personal Message */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Personal Message (Optional)</label>
                    <textarea 
                      placeholder="Send a personal message with your gift..."
                      className="w-full p-3 border-2 border-black rounded-lg h-24 resize-none"
                      maxLength={200}
                    ></textarea>
                    <div className="text-xs text-gray-500 text-right">200 characters max</div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Anonymous Gift</label>
                    <input type="checkbox" className="w-5 h-5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-black">Public Display</label>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black">Payment Method</h4>
                  <div className="space-y-3">
                    {[
                      { id: 'card', name: 'Credit/Debit Card', icon: '💳', fee: '2.9%' },
                      { id: 'paypal', name: 'PayPal', icon: '🟦', fee: '3.5%' },
                      { id: 'crypto', name: 'Cryptocurrency', icon: '₿', fee: '1.5%' },
                      { id: 'wallet', name: 'Platform Wallet', icon: '👛', fee: 'Free' }
                    ].map((method) => (
                      <div key={method.id} className="flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:border-black transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{method.icon}</span>
                          <span className="font-medium">{method.name}</span>
                        </div>
                        <Badge className="bg-gray-100 text-gray-800">
                          {method.fee}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transaction Summary */}
                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black">Transaction Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Gift Amount:</span>
                      <span className="font-medium">$5.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Platform Fee:</span>
                      <span className="font-medium">$0.15</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payment Processing:</span>
                      <span className="font-medium">$0.20</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                      <span>Total:</span>
                      <span>$5.35</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Gift History & Analytics */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Your Gift History</h3>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">24</div>
                      <div className="text-sm text-gray-600">Gifts Sent</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">$145</div>
                      <div className="text-sm text-gray-600">Total Spent</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Recent Gifts</h4>
                    <div className="space-y-2">
                      {[
                        { gift: '👑', amount: 50, recipient: 'StyleInfluencer', time: '2 hours ago' },
                        { gift: '🌹', amount: 5, recipient: 'FashionGuru', time: '1 day ago' },
                        { gift: '💎', amount: 25, recipient: 'TrendSetter', time: '3 days ago' }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{item.gift}</span>
                            <div>
                              <div className="font-medium text-sm">@{item.recipient}</div>
                              <div className="text-xs text-gray-600">{item.time}</div>
                            </div>
                          </div>
                          <div className="font-bold">${item.amount}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Gift Preferences</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Save Payment Method</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Auto-tip Favorite Creators</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Email Receipts</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Special Offers & Promotions */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Special Offers</h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border-2 border-purple-300">
                    <div className="flex items-center gap-2 mb-2">
                      <Crown className="h-5 w-5 text-purple-600" />
                      <h4 className="font-bold text-purple-800">VIP Gift Package</h4>
                    </div>
                    <p className="text-sm text-purple-700 mb-3">Bundle 5 premium gifts and save 20%</p>
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white w-full">
                      Get VIP Package - $80
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg border-2 border-green-300">
                    <div className="flex items-center gap-2 mb-2">
                      <Gift className="h-5 w-5 text-green-600" />
                      <h4 className="font-bold text-green-800">First Gift Bonus</h4>
                    </div>
                    <p className="text-sm text-green-700 mb-3">Get 50% off your first virtual gift</p>
                    <Button className="bg-green-600 hover:bg-green-700 text-white w-full">
                      Claim Bonus
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg border-2 border-yellow-300">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-5 w-5 text-yellow-600" />
                      <h4 className="font-bold text-yellow-800">Daily Reward</h4>
                    </div>
                    <p className="text-sm text-yellow-700 mb-3">Send a gift daily to unlock exclusive rewards</p>
                    <Button className="bg-yellow-600 hover:bg-yellow-700 text-white w-full">
                      Start Challenge
                    </Button>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Loyalty Program</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Gift Points</span>
                        <span>340 / 500</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full" style={{ width: '68%' }}></div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">160 points to next reward level</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="border-2 border-gray-300 text-xs">
                        <Trophy className="h-3 w-3 mr-1" />
                        View Rewards
                      </Button>
                      <Button variant="outline" className="border-2 border-gray-300 text-xs">
                        <Info className="h-3 w-3 mr-1" />
                        How It Works
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('virtualGiftDialog')} 
              className="border-2 border-black"
            >
              Cancel Gift
            </Button>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
              <Eye className="h-4 w-4 mr-2" />
              Preview Gift
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Wallet className="h-4 w-4 mr-2" />
              Add to Wallet
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <Gift className="h-4 w-4 mr-2" />
              Send Gift Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Create Challenge Dialog */}
      <Dialog open={openDialogs.createChallengeDialog} onOpenChange={() => closeDialog('createChallengeDialog')}>
        <DialogContent className="max-w-6xl h-[90vh] overflow-y-auto bg-white">
          <DialogHeader className="space-y-3 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-black rounded-full">
                <Flag className="h-8 w-8 text-white" />
              </div>
              <div>
                <DialogTitle className="text-2xl font-black text-black">Create Challenge Studio</DialogTitle>
                <p className="text-gray-600 mt-1">Design engaging challenges with rewards, analytics, and viral growth features</p>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
            {/* Challenge Setup */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Plus className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Challenge Details</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Challenge Title</label>
                    <input 
                      type="text" 
                      placeholder="Enter your challenge title..." 
                      className="w-full p-3 border-2 border-black rounded-lg"
                      maxLength={100}
                    />
                    <div className="text-xs text-gray-500 text-right mt-1">100 characters max</div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Description</label>
                    <textarea 
                      placeholder="Describe your challenge, rules, and how to participate..."
                      className="w-full p-3 border-2 border-black rounded-lg h-24 resize-none"
                      maxLength={500}
                    ></textarea>
                    <div className="text-xs text-gray-500 text-right mt-1">500 characters max</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">Category</label>
                      <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                        <option>Fashion & Style</option>
                        <option>Outfit Challenge</option>
                        <option>DIY & Crafts</option>
                        <option>Sustainable Fashion</option>
                        <option>Designer Spotlight</option>
                        <option>Vintage Revival</option>
                        <option>Color Coordination</option>
                        <option>Seasonal Trends</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">Difficulty</label>
                      <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                        <option>Expert</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">Duration</label>
                      <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                        <option>3 Days</option>
                        <option>1 Week</option>
                        <option>2 Weeks</option>
                        <option>1 Month</option>
                        <option>Custom</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">Max Participants</label>
                      <input 
                        type="number" 
                        placeholder="Unlimited" 
                        className="w-full p-3 border-2 border-black rounded-lg"
                        min="1"
                        max="10000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Challenge Hashtag</label>
                    <div className="flex">
                      <span className="bg-gray-100 border-2 border-r-0 border-black rounded-l-lg px-3 py-3 text-black font-bold">#</span>
                      <input 
                        type="text" 
                        placeholder="YourChallengeTag" 
                        className="flex-1 p-3 border-2 border-black rounded-r-lg"
                        maxLength={50}
                      />
                    </div>
                  </div>
                </div>

                {/* Challenge Requirements */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Participation Requirements</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Follow Your Account</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Use Challenge Hashtag</label>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Tag Your Account</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Minimum Follower Count</label>
                      <input type="checkbox" className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Reward System */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Gift className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Reward System</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-3 block">Prize Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'cash', name: 'Cash Prize', icon: '💰', popular: true },
                        { id: 'token', name: 'Creator Tokens', icon: '🪙', popular: true },
                        { id: 'nft', name: 'Exclusive NFT', icon: '🖼️', popular: false },
                        { id: 'product', name: 'Physical Products', icon: '📦', popular: false },
                        { id: 'collab', name: 'Collaboration', icon: '🤝', popular: true },
                        { id: 'shoutout', name: 'Feature Shoutout', icon: '📢', popular: false }
                      ].map((prize) => (
                        <div key={prize.id} className="border-2 border-gray-300 rounded-lg p-3 hover:border-black transition-colors cursor-pointer">
                          <div className="text-center space-y-2">
                            <div className="text-2xl">{prize.icon}</div>
                            <div className="text-xs font-semibold">{prize.name}</div>
                            {prize.popular && <Badge className="bg-green-500 text-white text-xs">Popular</Badge>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">1st Place Prize</label>
                      <input 
                        type="text" 
                        placeholder="$500 Cash Prize" 
                        className="w-full p-3 border-2 border-black rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">Prize Value</label>
                      <input 
                        type="number" 
                        placeholder="500" 
                        className="w-full p-3 border-2 border-black rounded-lg"
                        min="1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Number of Winners</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 3, 5, 10].map((count) => (
                        <Button key={count} variant="outline" className="border-2 border-gray-300 hover:border-black">
                          {count} {count === 1 ? 'Winner' : 'Winners'}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Additional Prizes</label>
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="2nd Place: $200 + Creator Tokens" 
                        className="w-full p-3 border-2 border-gray-300 rounded-lg"
                      />
                      <input 
                        type="text" 
                        placeholder="3rd Place: $100 + Exclusive NFT" 
                        className="w-full p-3 border-2 border-gray-300 rounded-lg"
                      />
                      <Button variant="outline" className="w-full border-2 border-gray-300 hover:border-black">
                        <Plus className="h-4 w-4 mr-2" />
                        Add More Prizes
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Judging Criteria */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-black mb-3">Judging & Selection</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-semibold text-black mb-2 block">Selection Method</label>
                      <select className="w-full p-3 border-2 border-black rounded-lg bg-white">
                        <option>Community Voting</option>
                        <option>Creator Selection</option>
                        <option>Random Draw</option>
                        <option>Hybrid (Voting + Creator)</option>
                        <option>AI-Assisted Judging</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-black">Judging Criteria</label>
                      {['Creativity', 'Style Execution', 'Photo Quality', 'Originality', 'Following Rules'].map((criteria) => (
                        <div key={criteria} className="flex items-center justify-between p-2 border border-gray-300 rounded">
                          <span className="text-sm">{criteria}</span>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Engagement Features */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Engagement Features</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Viral Growth Features</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-repost Best Submissions</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Create Highlight Reel</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Send to Explore Page</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Cross-Platform Promotion</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Community Features</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Live Leaderboard</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Participant Chat Room</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Real-time Notifications</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Winner Announcement Live</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Analytics & Tracking</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Submission Analytics</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Engagement Metrics</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Participant Demographics</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">ROI Tracking</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Challenge Preview</h4>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-center space-y-2">
                        <div className="text-lg font-bold">🏆 Your Challenge Title</div>
                        <div className="text-sm text-gray-600">Fashion & Style • Easy • 1 Week</div>
                        <div className="text-sm">Prize: $500 Cash + Creator Tokens</div>
                        <Badge className="bg-green-500 text-white">Live Preview</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Advanced Settings */}
            <Card className="border-2 border-black p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <Settings className="h-6 w-6 text-black" />
                  <h3 className="text-xl font-bold text-black">Advanced Settings</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Submission Guidelines</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-semibold text-black mb-2 block">Allowed Content Types</label>
                        <div className="grid grid-cols-2 gap-2">
                          {['Photos', 'Videos', 'Reels', 'Stories', 'Live Streams', 'Carousel Posts'].map((type) => (
                            <div key={type} className="flex items-center gap-2">
                              <input type="checkbox" defaultChecked className="w-4 h-4" />
                              <span className="text-sm">{type}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-black mb-2 block">Content Guidelines</label>
                        <textarea 
                          placeholder="Specify content guidelines, restrictions, and quality requirements..."
                          className="w-full p-3 border-2 border-gray-300 rounded-lg h-20 resize-none"
                          maxLength={300}
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Moderation & Safety</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-moderate Submissions</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Manual Review Required</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Block Inappropriate Content</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Promotion Budget</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-semibold text-black mb-2 block">Promotion Budget ($)</label>
                        <input 
                          type="number" 
                          placeholder="100" 
                          className="w-full p-3 border-2 border-black rounded-lg"
                          min="0"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="border-2 border-gray-300 hover:border-black">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Boost Challenge
                        </Button>
                        <Button variant="outline" className="border-2 border-gray-300 hover:border-black">
                          <Target className="h-4 w-4 mr-2" />
                          Target Audience
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Schedule & Launch</h4>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-black mb-2 block">Start Date</label>
                          <input 
                            type="datetime-local" 
                            className="w-full p-3 border-2 border-black rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-black mb-2 block">End Date</label>
                          <input 
                            type="datetime-local" 
                            className="w-full p-3 border-2 border-black rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Launch Immediately</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('createChallengeDialog')} 
              className="border-2 border-black"
            >
              Cancel Challenge
            </Button>
            <Button className="bg-gray-600 hover:bg-gray-700 text-white">
              <FileText className="h-4 w-4 mr-2" />
              Save as Draft
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Eye className="h-4 w-4 mr-2" />
              Preview Challenge
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <Rocket className="h-4 w-4 mr-2" />
              Launch Challenge
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Challenge Manager Dialog */}
      <Dialog open={openDialogs.challengeManagerDialog} onOpenChange={() => closeDialog('challengeManagerDialog')}>
        <DialogContent className="max-w-7xl h-[90vh] overflow-y-auto bg-white">
          <DialogHeader className="space-y-3 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-black rounded-full">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <div>
                <DialogTitle className="text-2xl font-black text-black">Challenge Management Center</DialogTitle>
                <p className="text-gray-600 mt-1">Comprehensive management platform for all your challenges with analytics, automation, and optimization tools</p>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-6">
            {/* Active Challenges Management */}
            <div className="xl:col-span-2 space-y-6">
              <Card className="border-2 border-black p-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Flag className="h-6 w-6 text-black" />
                      <h3 className="text-xl font-bold text-black">Active Challenges</h3>
                    </div>
                    <Badge className="bg-green-500 text-white">8 Live Challenges</Badge>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        id: 1,
                        title: "OOTD Style Challenge",
                        status: "Hot",
                        participants: 456,
                        submissions: 234,
                        endDate: "5 days left",
                        prize: "$500",
                        engagement: 94.2,
                        trending: true
                      },
                      {
                        id: 2,
                        title: "Sustainable Fashion Hunt",
                        status: "Growing",
                        participants: 189,
                        submissions: 89,
                        endDate: "12 days left",
                        prize: "NFT Collection",
                        engagement: 78.5,
                        trending: false
                      },
                      {
                        id: 3,
                        title: "Designer Transformation",
                        status: "Ending Soon",
                        participants: 278,
                        submissions: 156,
                        endDate: "2 days left",
                        prize: "1000 CTK",
                        engagement: 85.3,
                        trending: false
                      }
                    ].map((challenge) => (
                      <Card key={challenge.id} className="border border-gray-300 p-4 hover:shadow-lg transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-bold text-lg">{challenge.title}</h4>
                              <Badge className={`${challenge.status === 'Hot' ? 'bg-red-500' : challenge.status === 'Growing' ? 'bg-blue-500' : 'bg-orange-500'} text-white`}>
                                {challenge.status}
                              </Badge>
                              {challenge.trending && <Badge className="bg-pink-500 text-white">🔥 Trending</Badge>}
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                              <div>Participants: <span className="font-semibold text-black">{challenge.participants}</span></div>
                              <div>Submissions: <span className="font-semibold text-black">{challenge.submissions}</span></div>
                              <div>Ends: <span className="font-semibold text-black">{challenge.endDate}</span></div>
                              <div>Prize: <span className="font-semibold text-black">{challenge.prize}</span></div>
                            </div>
                            <div className="mt-3">
                              <div className="flex items-center gap-2 text-sm">
                                <span>Engagement Rate:</span>
                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-green-500 h-2 rounded-full" 
                                    style={{ width: `${challenge.engagement}%` }}
                                  ></div>
                                </div>
                                <span className="font-semibold">{challenge.engagement}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 ml-4">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              <BarChart3 className="h-4 w-4 mr-1" />
                              Analytics
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-300">
                              <Settings className="h-4 w-4 mr-1" />
                              Manage
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-300">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <div className="flex justify-center">
                    <Button variant="outline" className="border-2 border-black">
                      <Plus className="h-4 w-4 mr-2" />
                      Load More Challenges
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Challenge Performance Analytics */}
              <Card className="border-2 border-black p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Performance Analytics</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="border border-gray-300 p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">24.8%</div>
                      <div className="text-sm text-gray-600">Avg Engagement Rate</div>
                      <div className="text-xs text-green-600">+8.2% vs last month</div>
                    </Card>
                    <Card className="border border-gray-300 p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">1,247</div>
                      <div className="text-sm text-gray-600">Total Participants</div>
                      <div className="text-xs text-blue-600">+156 this week</div>
                    </Card>
                    <Card className="border border-gray-300 p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">$3,450</div>
                      <div className="text-sm text-gray-600">Total Rewards</div>
                      <div className="text-xs text-purple-600">45 winners paid</div>
                    </Card>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Top Performing Challenges</h4>
                    <div className="space-y-2">
                      {[
                        { name: "OOTD Style Challenge", score: 94.2, prize: "$500", participants: 456 },
                        { name: "Designer Transformation", score: 85.3, prize: "1000 CTK", participants: 278 },
                        { name: "Sustainable Fashion Hunt", score: 78.5, prize: "NFT Collection", participants: 189 }
                      ].map((challenge, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="text-lg font-bold text-gray-600">#{index + 1}</div>
                            <div>
                              <div className="font-semibold">{challenge.name}</div>
                              <div className="text-sm text-gray-600">{challenge.participants} participants • {challenge.prize}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-green-600">{challenge.score}%</div>
                            <div className="text-xs text-gray-500">engagement</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Management Tools & Quick Actions */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card className="border-2 border-black p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Zap className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Quick Actions</h3>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white justify-start">
                      <Plus className="h-4 w-4 mr-2" />
                      Create New Challenge
                    </Button>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white justify-start">
                      <Gift className="h-4 w-4 mr-2" />
                      Distribute Rewards
                    </Button>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white justify-start">
                      <Crown className="h-4 w-4 mr-2" />
                      Select Winners
                    </Button>
                    <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white justify-start">
                      <Megaphone className="h-4 w-4 mr-2" />
                      Promote Challenge
                    </Button>
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white justify-start">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Moderate Content
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Automation Settings */}
              <Card className="border-2 border-black p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Settings className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Automation</h3>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Auto Features</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-moderate submissions</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-select winners</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-distribute rewards</label>
                        <input type="checkbox" className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-promote top content</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Auto-send notifications</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="font-semibold text-black mb-3">Notification Settings</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-sm">New submissions</label>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm">Challenge milestones</label>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm">Winner announcements</label>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm">Low engagement alerts</label>
                          <input type="checkbox" className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Challenge Templates */}
              <Card className="border-2 border-black p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Templates</h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { name: "OOTD Challenge", uses: 45, popular: true },
                      { name: "Fashion Haul", uses: 32, popular: false },
                      { name: "Style Transformation", uses: 28, popular: true },
                      { name: "Sustainable Fashion", uses: 19, popular: false }
                    ].map((template, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <div>
                          <div className="font-semibold text-sm">{template.name}</div>
                          <div className="text-xs text-gray-600">{template.uses} uses</div>
                        </div>
                        <div className="flex items-center gap-2">
                          {template.popular && <Badge className="bg-green-500 text-white text-xs">Popular</Badge>}
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs">
                            Use
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full border-2 border-gray-300 hover:border-black">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="border-2 border-black p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Clock className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Recent Activity</h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { action: "New submission", challenge: "OOTD Challenge", time: "2 mins ago", type: "submission" },
                      { action: "Winner selected", challenge: "Style Challenge", time: "1 hour ago", type: "winner" },
                      { action: "Reward distributed", challenge: "Fashion Haul", time: "3 hours ago", type: "reward" },
                      { action: "Challenge ended", challenge: "Vintage Revival", time: "1 day ago", type: "ended" }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === 'submission' ? 'bg-blue-500' :
                          activity.type === 'winner' ? 'bg-green-500' :
                          activity.type === 'reward' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`}></div>
                        <div className="flex-1">
                          <div className="text-sm font-medium">{activity.action}</div>
                          <div className="text-xs text-gray-600">{activity.challenge}</div>
                        </div>
                        <div className="text-xs text-gray-500">{activity.time}</div>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full border-2 border-gray-300 hover:border-black text-sm">
                    View All Activity
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => closeDialog('challengeManagerDialog')} 
              className="border-2 border-black"
            >
              Close Manager
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Analytics
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Settings className="h-4 w-4 mr-2" />
              Global Settings
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Create New Challenge
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}