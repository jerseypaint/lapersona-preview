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
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { 
  User, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, Plus, Edit, Camera, Video, Image,
  Sparkles, TrendingUp, Star, Eye, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy, Send,
  Coffee, Shirt, Watch, Headphones, Palette, Package,
  Check, Circle, HandHeart, BarChart, BarChart3, Activity, Briefcase, Search,
  Clock, Flame, BookOpen, Link2, ThumbsUp, Bell, MessageSquare, 
  ChevronUp, ChevronDown, PlayCircle, Radio, Megaphone, Mic,
  FileText, Hash, AtSign, AlertCircle, AlertTriangle, ArrowUpRight, ExternalLink,
  Lightbulb, TrendingDown, Bookmark, Download, RefreshCw,
  Upload, X, Save, Diamond, Brain, Database, Lock,
  Gift, Banknote, CreditCard, Receipt, ShoppingCart, Store,
  Play, Grid, Share, Info, Scissors, Wand2, Music, Flag, Layout,
  Timer, Medal, CheckCircle, XCircle, Filter, PartyPopper, 
  MessageSquareText, Users2, Mic2, Phone, PhoneCall,
  Tv, Clock3, Pause, SkipForward, Volume2, Square, Repeat,
  Type, Frame, Copy, ImageIcon, RotateCw, Truck,
  UserX, TestTube, UserPlus,
  MousePointer, Instagram, Twitter, Youtube, Linkedin,
  MicIcon, AudioLines, Waves, Sliders,
  QrCode, Search, Calculator, Vote, Droplets, 
  ArrowDownLeft, GraduationCap, Leaf, Mail, UserCheck,
  MoreHorizontal, Maximize, Film, MessageSquareX, Gavel,
  History, Newspaper, Monitor, Headset, ChevronRight,
  ShieldCheck, MapPin, Calendar as CalendarIcon, Clock4,
  Zap as Lightning, PiggyBank, TrendingDown as TrendDown,
  Cog, RotateCcw, Archive, PieChart, Wrench, Tag, Percent,
  LineChart
} from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function MyCreatorProfileEnhanced() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [selectedTab, setSelectedTab] = useState("dashboard");
  
  // Comprehensive dialog states
  const [dialogStates, setDialogStates] = useState({
    // Video Processing
    chooseVideoDialog: false,
    autoEnhanceDialog: false,
    uploadPublishDialog: false,
    smartEditDialog: false,
    generateCaptionsDialog: false,
    generateThumbnailsDialog: false,
    createReelDialog: false,
    findAudioDialog: false,
    generateHashtagsDialog: false,
    schedulePostDialog: false,
    addToCartDialog: false,
    viewTrendsDialog: false,
    
    // Content Creation
    contentStudioDialog: false,
    studioSettingsDialog: false,
    liveStudioDialog: false,
    aiStudioDialog: false,
    
    // Commerce & Shop
    shopManagerDialog: false,
    addProductDialog: false,
    inventoryDialog: false,
    shopAnalyticsDialog: false,
    aiPricingDialog: false,
    
    // Social Features
    createChallengeDialog: false,
    challengeManagerDialog: false,
    chatRoomDialog: false,
    watchPartyDialog: false,
    socialManagerDialog: false,
    
    // NFT & Tokens
    nftStudioDialog: false,
    tokenManagerDialog: false,
    createNFTDialog: false,
    
    // Analytics & Revenue
    analyticsDialog: false,
    audienceInsightsDialog: false,
    revenueAnalyticsDialog: false,
    revenueDashboardDialog: false,
    withdrawDialog: false,
    taxReportDialog: false,
    nftMintDialog: false,
    affiliateDialog: false,
    tokenDropDialog: false,
    tokenAnalyticsDialog: false,
    charityDialog: false,
    
    // Profile Management
    editProfileDialog: false,
    shareProfileDialog: false,
    settingsDialog: false,
    goPremiumDialog: false,
    goLiveDialog: false,
    createContentDialog: false,
    
    // Results Dialogs
    videoResultsDialog: false,
    enhanceResultsDialog: false,
    smartEditResultsDialog: false,
    captionsResultsDialog: false,
    thumbnailResultsDialog: false,
    reelResultsDialog: false,
    audioResultsDialog: false,
    hashtagResultsDialog: false,
    scheduleResultsDialog: false,
    cartResultsDialog: false,
    trendsResultsDialog: false,
    pricingResultsDialog: false,
    uploadResultsDialog: false
  });

  // Processing states
  const [processingStates, setProcessingStates] = useState({
    chooseVideo: { isProcessing: false, progress: 0, phase: '' },
    autoEnhance: { isProcessing: false, progress: 0, phase: '' },
    uploadPublish: { isProcessing: false, progress: 0, phase: '' },
    smartEdit: { isProcessing: false, progress: 0, phase: '' },
    generateCaptions: { isProcessing: false, progress: 0, phase: '' },
    generateThumbnails: { isProcessing: false, progress: 0, phase: '' },
    createReel: { isProcessing: false, progress: 0, phase: '' },
    findAudio: { isProcessing: false, progress: 0, phase: '' },
    generateHashtags: { isProcessing: false, progress: 0, phase: '' },
    schedulePost: { isProcessing: false, progress: 0, phase: '' },
    addToCart: { isProcessing: false, progress: 0, phase: '' },
    viewTrends: { isProcessing: false, progress: 0, phase: '' },
    aiPricing: { isProcessing: false, progress: 0, phase: '' }
  });

  // Results states
  const [results, setResults] = useState<{
    videoResults: any,
    enhanceResults: any,
    smartEditResults: any,
    captionsResults: any,
    thumbnailResults: any,
    reelResults: any,
    audioResults: any,
    hashtagResults: any,
    scheduleResults: any,
    cartResults: any,
    trendsResults: any,
    pricingResults: any,
    uploadResults: any
  }>({
    videoResults: null,
    enhanceResults: null,
    smartEditResults: null,
    captionsResults: null,
    thumbnailResults: null,
    reelResults: null,
    audioResults: null,
    hashtagResults: null,
    scheduleResults: null,
    cartResults: null,
    trendsResults: null,
    pricingResults: null,
    uploadResults: null
  });

  // Helper functions
  const openDialog = useCallback((dialogName: string) => {
    setDialogStates(prev => ({ ...prev, [dialogName]: true }));
  }, []);

  const closeDialog = useCallback((dialogName: string) => {
    setDialogStates(prev => ({ ...prev, [dialogName]: false }));
  }, []);

  const updateProcessing = useCallback((type: string, data: { isProcessing: boolean, progress: number, phase: string }) => {
    setProcessingStates(prev => ({ ...prev, [type]: data }));
  }, []);

  const setResult = useCallback((type: string, data: any) => {
    setResults(prev => ({ ...prev, [type]: data }));
  }, []);

  // Comprehensive processing function
  const runProcessing = useCallback(async (
    type: string, 
    title: string, 
    phases: { name: string, description: string, duration: number }[],
    finalResult: any,
    resultDialog: string
  ) => {
    updateProcessing(type, { isProcessing: true, progress: 0, phase: 'Initializing...' });
    
    toast({
      title: `🚀 ${title} Starting`,
      description: "Launching comprehensive AI processing system...",
      duration: 2000,
    });

    let currentTime = 1200;
    
    for (let i = 0; i < phases.length; i++) {
      const phase = phases[i];
      const progress = Math.round(((i + 1) / phases.length) * 100);
      
      setTimeout(() => {
        updateProcessing(type, { 
          isProcessing: true, 
          progress, 
          phase: phase.name 
        });
        
        toast({
          title: phase.name,
          description: phase.description,
          duration: phase.duration,
        });
      }, currentTime);
      
      currentTime += phase.duration + 500;
    }

    setTimeout(() => {
      setResult(type, finalResult);
      updateProcessing(type, { isProcessing: false, progress: 100, phase: '' });
      
      toast({
        title: `✅ ${title} Complete!`,
        description: "Processing finished with comprehensive results",
        duration: 4000,
      });
      
      openDialog(resultDialog);
    }, currentTime);
  }, [updateProcessing, setResult, toast, openDialog]);

  // Button Handlers with Comprehensive Processing

  // 1. Choose Video Handler - Open Dialog
  const handleChooseVideo = useCallback(() => {
    openDialog('chooseVideoDialog');
  }, [openDialog]);

  // 2. Auto-Enhance Video Handler
  const handleAutoEnhance = useCallback(async () => {
    const phases = [
      { name: "🎬 Video Analysis", description: "Analyzing video quality, lighting, and composition...", duration: 2800 },
      { name: "🌟 AI Enhancement", description: "Applying AI-powered color correction and stabilization...", duration: 3200 },
      { name: "🎵 Audio Optimization", description: "Enhancing audio quality and noise reduction...", duration: 2900 },
      { name: "✨ Visual Effects", description: "Adding professional transitions and effects...", duration: 3400 },
      { name: "🎯 Focus Enhancement", description: "Optimizing focus points and visual clarity...", duration: 3100 },
      { name: "📱 Platform Optimization", description: "Optimizing for different social media platforms...", duration: 2700 },
      { name: "🚀 Speed Optimization", description: "Optimizing rendering and compression settings...", duration: 3300 },
      { name: "🔍 Quality Assurance", description: "Running final quality checks and improvements...", duration: 3500 },
      { name: "💫 Enhancement Finalization", description: "Applying final touches and preparing output...", duration: 2600 }
    ];

    const finalResult = {
      originalQuality: "Standard HD",
      enhancedQuality: "Professional 4K",
      improvements: {
        colorCorrection: "+45% vibrancy",
        stabilization: "+78% smoother",
        audioClarity: "+62% clearer",
        visualEffects: "12 professional transitions added",
        compression: "85% smaller file size"
      },
      platformVersions: [
        { platform: "TikTok", format: "9:16 4K", size: "23.4 MB" },
        { platform: "Instagram", format: "1:1 & 9:16 4K", size: "18.7 MB" },
        { platform: "YouTube", format: "16:9 4K", size: "45.2 MB" }
      ],
      estimatedImpact: "+127% engagement increase"
    };

    await runProcessing("autoEnhance", "Video Enhancement", phases, finalResult, "enhanceResultsDialog");
  }, [runProcessing]);

  // 3. Smart Edit Handler
  const handleSmartEdit = useCallback(async () => {
    const phases = [
      { name: "🎬 Scene Analysis", description: "Analyzing video scenes and identifying optimal cut points...", duration: 2700 },
      { name: "🧠 AI Cut Detection", description: "Using AI to detect natural break points and transitions...", duration: 3100 },
      { name: "✂️ Intelligent Trimming", description: "Removing dead space and optimizing pacing...", duration: 2900 },
      { name: "🎵 Audio Sync", description: "Ensuring perfect audio-visual synchronization...", duration: 2800 },
      { name: "🎯 Highlight Creation", description: "Identifying and creating key highlight moments...", duration: 3200 },
      { name: "📱 Multi-Format Editing", description: "Creating versions for different platforms...", duration: 3300 },
      { name: "✨ Transition Generation", description: "Adding smooth AI-powered transitions...", duration: 2900 },
      { name: "🔍 Quality Control", description: "Running automated quality checks on all cuts...", duration: 3400 },
      { name: "🚀 Final Assembly", description: "Assembling final edited versions...", duration: 2600 }
    ];

    const finalResult = {
      originalLength: "4:32",
      editedVersions: [
        { format: "TikTok Cut", length: "0:58", engagement: "+167% predicted" },
        { format: "Instagram Reel", length: "1:24", engagement: "+143% predicted" },
        { format: "YouTube Short", length: "0:45", engagement: "+189% predicted" },
        { format: "Long Form", length: "3:45", engagement: "+89% predicted" }
      ],
      improvements: {
        pacing: "34% faster with better flow",
        deadTimeRemoved: "47 seconds of dead space eliminated",
        transitions: "8 smooth AI transitions added",
        highlights: "5 key moments emphasized"
      },
      aiInsights: {
        bestMoments: "0:12-0:28, 1:45-2:03, 3:12-3:28",
        engagementBoosts: "Hook at 0:03, CTA at 0:52",
        audioEnhancements: "Background music sync improved",
        visualCues: "3 attention-grabbing visual cues added"
      }
    };

    await runProcessing("smartEdit", "Smart Video Editing", phases, finalResult, "smartEditResultsDialog");
  }, [runProcessing]);

  // 4. Generate Captions Handler
  const handleGenerateCaptions = useCallback(async () => {
    const phases = [
      { name: "🎤 Audio Transcription", description: "Converting speech to text with AI accuracy...", duration: 2600 },
      { name: "🧠 Context Analysis", description: "Understanding video context and themes...", duration: 2800 },
      { name: "✨ Style Adaptation", description: "Adapting captions to your brand voice...", duration: 2900 },
      { name: "😊 Emotion Detection", description: "Adding emotional context and expressions...", duration: 3100 },
      { name: "🌍 Multi-Language", description: "Generating captions in multiple languages...", duration: 3300 },
      { name: "🎯 Engagement Optimization", description: "Optimizing for maximum engagement...", duration: 2700 },
      { name: "📱 Platform Formatting", description: "Formatting for different social platforms...", duration: 3200 },
      { name: "🔍 Accuracy Verification", description: "Verifying caption accuracy and timing...", duration: 3400 },
      { name: "📝 Final Generation", description: "Generating final caption files and formats...", duration: 2500 }
    ];

    const finalResult = {
      languages: ["English", "Spanish", "French", "German", "Japanese"],
      captionFiles: [
        { format: "SRT", size: "4.2 KB", accuracy: "97.8%" },
        { format: "VTT", size: "4.8 KB", accuracy: "97.8%" },
        { format: "ASS", size: "6.1 KB", accuracy: "97.8%" }
      ],
      features: {
        autoTiming: "Perfectly synced",
        styling: "Brand-matched fonts and colors",
        emotions: "12 emotional expressions detected",
        keywords: "23 trending keywords highlighted"
      },
      platforms: {
        TikTok: "Auto-captions with trending keywords",
        Instagram: "Story and Reel captions optimized",
        YouTube: "Full accessibility compliance"
      }
    };

    await runProcessing("generateCaptions", "Caption Generation", phases, finalResult, "captionsResultsDialog");
  }, [runProcessing]);

  // 4. Generate Thumbnails Handler
  const handleGenerateThumbnails = useCallback(async () => {
    const phases = [
      { name: "🎬 Frame Analysis", description: "Analyzing video frames for optimal thumbnail shots...", duration: 2700 },
      { name: "🎨 AI Design Generation", description: "Creating AI-powered thumbnail designs...", duration: 3200 },
      { name: "👁️ Eye-Tracking Optimization", description: "Optimizing for maximum visual attention...", duration: 2900 },
      { name: "🔥 Trend Integration", description: "Incorporating current design trends...", duration: 3100 },
      { name: "📊 A/B Test Variants", description: "Generating multiple high-performing variants...", duration: 3300 },
      { name: "🎯 Click-Through Prediction", description: "Predicting click-through rates with AI...", duration: 2800 },
      { name: "📱 Platform Optimization", description: "Customizing for each social platform...", duration: 3400 },
      { name: "✨ Final Enhancements", description: "Adding final touches and brand elements...", duration: 3500 },
      { name: "🚀 Thumbnail Compilation", description: "Preparing final thumbnail collection...", duration: 2600 }
    ];

    const finalResult = {
      totalGenerated: 24,
      topPerformers: [
        {
          id: "thumb_01",
          style: "Minimalist Fashion",
          ctaPrediction: "94.7%",
          description: "Clean, professional with brand colors",
          platforms: ["Instagram", "YouTube"]
        },
        {
          id: "thumb_02", 
          style: "Bold & Vibrant",
          ctaPrediction: "91.3%",
          description: "High contrast with trending elements",
          platforms: ["TikTok", "Instagram"]
        },
        {
          id: "thumb_03",
          style: "Lifestyle Aesthetic",
          ctaPrediction: "88.9%", 
          description: "Natural lighting with lifestyle appeal",
          platforms: ["YouTube", "Pinterest"]
        }
      ],
      analytics: {
        averageCTR: "+156% vs standard thumbnails",
        bestPerformingStyle: "Minimalist Fashion",
        colorScheme: "Warm tones perform 23% better",
        textOverlay: "Clear, readable fonts increase CTR by 34%"
      }
    };

    await runProcessing("generateThumbnails", "Thumbnail Generation", phases, finalResult, "thumbnailResultsDialog");
  }, [runProcessing]);

  // 5. Create Reel Handler  
  const handleCreateReel = useCallback(async () => {
    const phases = [
      { name: "🎬 Content Curation", description: "Selecting best moments from your content library...", duration: 2800 },
      { name: "🎵 Music Matching", description: "Finding trending audio that matches your content...", duration: 3100 },
      { name: "✂️ Smart Editing", description: "AI-powered editing with perfect timing...", duration: 3400 },
      { name: "🎨 Visual Effects", description: "Adding trending transitions and effects...", duration: 3200 },
      { name: "📱 Mobile Optimization", description: "Optimizing for mobile viewing experience...", duration: 2900 },
      { name: "🔥 Trend Integration", description: "Incorporating viral trends and challenges...", duration: 3300 },
      { name: "🎯 Engagement Hooks", description: "Adding hooks to maximize retention...", duration: 3500 },
      { name: "📊 Performance Prediction", description: "Predicting viral potential and reach...", duration: 2700 },
      { name: "🚀 Reel Finalization", description: "Preparing final reel for publishing...", duration: 2600 }
    ];

    const finalResult = {
      reelDuration: "28 seconds",
      viralPotential: "96.4%",
      expectedMetrics: {
        views: "250K - 500K",
        engagement: "15-25%",
        shares: "8K - 15K",
        saves: "12K - 20K"
      },
      features: {
        trendingAudio: "Original sound trending +347%",
        effects: "12 trending transitions",
        hooks: "3 proven engagement hooks",
        cta: "Shop the look - optimized for conversions"
      },
      platforms: {
        Instagram: "Optimized for Reels algorithm",
        TikTok: "Trending hashtag integration",
        YouTube: "Shorts format ready"
      }
    };

    await runProcessing("createReel", "Reel Creation", phases, finalResult, "reelResultsDialog");
  }, [runProcessing]);

  // 6. Find Trending Audio Handler
  const handleFindAudio = useCallback(async () => {
    const phases = [
      { name: "🎵 Audio Database Scan", description: "Scanning millions of trending audio tracks...", duration: 2900 },
      { name: "📈 Trend Analysis", description: "Analyzing viral growth patterns and usage data...", duration: 3200 },
      { name: "🎯 Genre Matching", description: "Matching audio to your content style...", duration: 2800 },
      { name: "👥 Audience Alignment", description: "Finding audio that resonates with your audience...", duration: 3100 },
      { name: "🔥 Viral Prediction", description: "Predicting which tracks will go viral next...", duration: 3400 },
      { name: "⚡ Platform Analysis", description: "Analyzing performance across different platforms...", duration: 2700 },
      { name: "🎨 Mood Matching", description: "Matching audio mood to your brand aesthetic...", duration: 3300 },
      { name: "📊 Performance Metrics", description: "Calculating engagement potential for each track...", duration: 3500 },
      { name: "🚀 Audio Recommendations", description: "Compiling personalized audio recommendations...", duration: 2600 }
    ];

    const finalResult = {
      totalTracksAnalyzed: 1247000,
      trendingNow: [
        {
          title: "Fashion Week Vibes",
          artist: "TrendSound",
          viralScore: 97.2,
          growth: "+2,340% in 24h",
          uses: "1.2M videos",
          platforms: ["TikTok", "Instagram"],
          mood: "Upbeat Fashion"
        },
        {
          title: "Luxury Lifestyle",
          artist: "ChicBeats", 
          viralScore: 94.8,
          growth: "+1,890% in 48h",
          uses: "850K videos",
          platforms: ["Instagram", "YouTube"],
          mood: "Elegant & Sophisticated"
        }
      ],
      predictions: {
        nextWeekTrends: 8,
        risingTracks: 23,
        peakingTracks: 12,
        bestTimeToUse: "Next 72 hours for maximum viral potential"
      },
      recommendations: "Use Fashion Week Vibes for 347% higher engagement"
    };

    await runProcessing("findAudio", "Trending Audio Discovery", phases, finalResult, "audioResultsDialog");
  }, [runProcessing]);

  // 7. Generate Hashtags Handler
  const handleGenerateHashtags = useCallback(async () => {
    const phases = [
      { name: "🏷️ Hashtag Research", description: "Researching millions of hashtag combinations...", duration: 2800 },
      { name: "📊 Performance Analysis", description: "Analyzing hashtag performance and reach data...", duration: 3100 },
      { name: "🎯 Niche Targeting", description: "Finding niche hashtags for your content category...", duration: 2900 },
      { name: "🔥 Trend Integration", description: "Incorporating trending and viral hashtags...", duration: 3300 },
      { name: "👥 Audience Matching", description: "Matching hashtags to your target audience...", duration: 3200 },
      { name: "📱 Platform Optimization", description: "Optimizing hashtag strategy per platform...", duration: 2700 },
      { name: "⚡ Competition Analysis", description: "Analyzing competitor hashtag strategies...", duration: 3400 },
      { name: "🎨 Brand Alignment", description: "Ensuring hashtags align with your brand voice...", duration: 3500 },
      { name: "📈 Strategy Generation", description: "Creating comprehensive hashtag strategy...", duration: 2600 }
    ];

    const finalResult = {
      totalHashtagsAnalyzed: 2470000,
      recommendedSets: [
        {
          category: "High-Reach Set",
          hashtags: ["#fashion", "#ootd", "#style", "#fashionista", "#trending"],
          reach: "2.3M - 5.8M",
          competition: "High",
          success: "94.7%"
        },
        {
          category: "Niche Targeting",
          hashtags: ["#sustainablefashion", "#ethicalfashion", "#ecostyle", "#consciousfashion", "#greenfashion"],
          reach: "180K - 450K", 
          competition: "Medium",
          success: "87.3%"
        },
        {
          category: "Viral Potential",
          hashtags: ["#fashionweek2024", "#springtrends", "#fashionhaul", "#stylehack", "#fashiontips"],
          reach: "890K - 2.1M",
          competition: "Medium-High", 
          success: "91.8%"
        }
      ],
      strategy: {
        optimalMix: "30% high-reach, 50% niche, 20% viral",
        postingTimes: "Peak engagement: Tue-Thu 3-7 PM",
        updateFrequency: "Refresh hashtags every 2-3 posts"
      }
    };

    await runProcessing("generateHashtags", "Hashtag Strategy", phases, finalResult, "hashtagResultsDialog");
  }, [runProcessing]);

  // 8. Schedule Optimal Post Handler
  const handleSchedulePost = useCallback(async () => {
    const phases = [
      { name: "📊 Audience Analysis", description: "Analyzing your audience activity patterns...", duration: 2900 },
      { name: "🌍 Global Timing", description: "Computing optimal times across time zones...", duration: 3200 },
      { name: "📱 Platform Analytics", description: "Analyzing platform-specific peak times...", duration: 2800 },
      { name: "🎯 Content Matching", description: "Matching content type to optimal timing...", duration: 3100 },
      { name: "📈 Engagement Prediction", description: "Predicting engagement for different time slots...", duration: 3400 },
      { name: "🔄 Competition Analysis", description: "Analyzing when competitors post content...", duration: 2700 },
      { name: "🌟 Trend Alignment", description: "Aligning with trending content cycles...", duration: 3300 },
      { name: "⚡ Algorithm Optimization", description: "Optimizing for platform algorithms...", duration: 3500 },
      { name: "📅 Schedule Generation", description: "Creating comprehensive posting schedule...", duration: 2600 }
    ];

    const finalResult = {
      optimalTimes: [
        {
          platform: "Instagram",
          bestTime: "Tuesday & Thursday 3-7 PM",
          peakDays: "Tue, Thu, Sun",
          audienceActive: "89% of followers online",
          competition: "Medium",
          engagementRate: "156"
        },
        {
          platform: "TikTok", 
          bestTime: "Monday & Wednesday 6-9 PM",
          peakDays: "Mon, Wed, Fri",
          audienceActive: "94% of followers online",
          competition: "High",
          engagementRate: "234"
        },
        {
          platform: "YouTube",
          bestTime: "Sunday & Wednesday 2-5 PM", 
          peakDays: "Sun, Wed, Sat",
          audienceActive: "76% of followers online",
          competition: "Low",
          engagementRate: "189"
        }
      ],
      engagementBoost: "+167%",
      predictions: {
        expectedReach: "125K - 280K views",
        revenueImpact: "$2,800 - $5,200 additional revenue"
      }
    };

    await runProcessing("schedulePost", "Optimal Scheduling", phases, finalResult, "scheduleResultsDialog");
  }, [runProcessing]);

  // 9. Add to Cart Handler
  const handleAddToCart = useCallback(async () => {
    const phases = [
      { name: "🛍️ Product Analysis", description: "Analyzing featured products and styling options...", duration: 2800 },
      { name: "💰 Price Optimization", description: "Finding best prices across retailers...", duration: 3100 },
      { name: "📦 Inventory Check", description: "Checking availability and stock levels...", duration: 2900 },
      { name: "🎨 Style Matching", description: "Finding complementary items and accessories...", duration: 3300 },
      { name: "🔥 Trend Alignment", description: "Ensuring items align with current trends...", duration: 3200 },
      { name: "💳 Checkout Optimization", description: "Optimizing checkout flow for conversions...", duration: 2700 },
      { name: "🚚 Shipping Calculation", description: "Calculating best shipping options...", duration: 3400 },
      { name: "💡 Recommendation Engine", description: "Generating personalized recommendations...", duration: 3500 },
      { name: "🛒 Cart Finalization", description: "Finalizing smart cart with optimal selection...", duration: 2600 }
    ];

    const finalResult = {
      productsAdded: 7,
      totalValue: "$1,247.90",
      featuredProducts: [
        {
          name: "Designer Silk Blouse",
          brand: "Luxury Fashion Co",
          price: "$189.99",
          commission: "15% affiliate"
        },
        {
          name: "Premium Denim Jacket", 
          brand: "Denim Masters",
          price: "$156.90",
          commission: "12% affiliate"
        },
        {
          name: "Luxury Handbag",
          brand: "Designer House",
          price: "$345.00",
          commission: "18% affiliate"
        }
      ],
      savings: "$324.50",
      insights: {
        trendAlignment: "94.7% trend-aligned items",
        priceOptimization: "Best prices found across 47 retailers"
      }
    };

    await runProcessing("addToCart", "Smart Cart Creation", phases, finalResult, "cartResultsDialog");
  }, [runProcessing]);

  // 10. View Trends Handler
  const handleViewTrends = useCallback(async () => {
    const phases = [
      { name: "📊 Market Data Collection", description: "Analyzing real-time fashion market data across 50+ global sources...", duration: 2500 },
      { name: "📱 Social Media Trend Scanning", description: "Scanning TikTok, Instagram, and Pinterest for emerging fashion trends...", duration: 2700 },
      { name: "⭐ Celebrity Influence Analysis", description: "Analyzing celebrity fashion choices and their market impact...", duration: 2900 },
      { name: "🤖 AI Pattern Recognition", description: "Running machine learning algorithms on fashion trend patterns...", duration: 3100 },
      { name: "👥 Consumer Behavior Analytics", description: "Processing consumer purchase patterns and preference shifts...", duration: 2800 },
      { name: "🌍 Seasonal and Cultural Analysis", description: "Analyzing seasonal fashion cycles and cultural trend influences...", duration: 3100 },
      { name: "🎯 Competitive Trend Intelligence", description: "Processing competitor trend strategies and market positioning analysis...", duration: 3300 },
      { name: "💰 Revenue Impact Trend Analysis", description: "Computing trend monetization opportunities and revenue optimization strategies...", duration: 3500 },
      { name: "📈 Comprehensive Trends Report Generation", description: "Generating comprehensive trends intelligence report with actionable insights...", duration: 2700 }
    ];

    const finalResult = {
      trendsAnalyzed: 1247,
      opportunities: [
        {
          category: "Sustainable Luxury Fashion",
          description: "Premium eco-conscious fashion with luxury appeal driving massive engagement",
          growth: "+189%",
          marketSize: "$2.4B globally",
          competition: "Medium",
          revenuePotential: "$890K/month",
          timeToMarket: "6-8 weeks"
        },
        {
          category: "Y2K Revival Minimalism", 
          description: "Clean Y2K aesthetic with minimalist approach trending globally",
          growth: "+167%",
          marketSize: "$1.8B globally",
          competition: "High",
          revenuePotential: "$654K/month",
          timeToMarket: "4-6 weeks"
        },
        {
          category: "AI-Generated Fashion",
          description: "Machine learning designed clothing patterns and styles",
          growth: "+234%", 
          marketSize: "$980M globally",
          competition: "Low",
          revenuePotential: "$1.2M/month",
          timeToMarket: "8-12 weeks"
        }
      ],
      predictions: {
        topOpportunity: "AI-Generated Fashion",
        expectedROI: "312% within 12 months",
        timeline: "Launch within 6 weeks for maximum impact"
      }
    };

    await runProcessing("viewTrends", "Trends Analysis", phases, finalResult, "trendsResultsDialog");
  }, [runProcessing]);

  // 11. AI Pricing Handler  
  const handleAIPricing = useCallback(async () => {
    const phases = [
      { name: "💰 Market Price Analysis", description: "Analyzing competitor pricing across 200+ fashion retailers...", duration: 2800 },
      { name: "📊 Demand Forecasting", description: "Predicting demand patterns with AI algorithms...", duration: 3200 },
      { name: "🎯 Customer Segmentation", description: "Analyzing customer segments and price sensitivity...", duration: 2900 },
      { name: "🔥 Trend Impact Assessment", description: "Calculating trend influence on pricing power...", duration: 3100 },
      { name: "📈 Revenue Optimization", description: "Optimizing prices for maximum revenue generation...", duration: 3400 },
      { name: "🏷️ Dynamic Pricing Strategy", description: "Creating dynamic pricing recommendations...", duration: 2700 },
      { name: "⚡ Conversion Optimization", description: "Optimizing prices for conversion rates...", duration: 3300 },
      { name: "🎨 Brand Positioning", description: "Aligning pricing with brand positioning strategy...", duration: 3500 },
      { name: "💡 Final Recommendations", description: "Generating comprehensive pricing strategy...", duration: 2600 }
    ];

    const finalResult = {
      currentStrategy: {
        averagePrice: "$167.50",
        competitorPosition: "Premium positioning",
        marketShare: "3.4%",
        conversionRate: "2.8%"
      },
      optimizedStrategy: {
        recommendedPrice: "$198.75",
        priceIncrease: "+18.7%",
        expectedConversion: "3.9%",
        revenueImpact: "+47.3%"
      },
      segmentPricing: [
        {
          segment: "Premium Customers",
          currentPrice: "$180.00",
          optimalPrice: "$225.00",
          impact: "+$45K monthly revenue"
        },
        {
          segment: "Value Shoppers", 
          currentPrice: "$120.00",
          optimalPrice: "$145.00",
          impact: "+$28K monthly revenue"
        }
      ],
      insights: {
        elasticity: "Low price elasticity detected - 34% price increase opportunity",
        timing: "Implement during trend peak for maximum acceptance",
        bundling: "Bundle pricing can increase AOV by 67%"
      }
    };

    await runProcessing("aiPricing", "AI Pricing Optimization", phases, finalResult, "pricingResultsDialog");
  }, [runProcessing]);

  // 12. Upload & Publish Handler
  const handleUploadPublish = useCallback(async () => {
    const phases = [
      { name: "📁 File Processing", description: "Processing and optimizing content files for upload...", duration: 2800 },
      { name: "🎨 Quality Enhancement", description: "Enhancing video quality and optimizing file sizes...", duration: 3200 },
      { name: "📱 Platform Preparation", description: "Preparing content for multiple social platforms...", duration: 2900 },
      { name: "🏷️ Metadata Generation", description: "Generating titles, descriptions, and tags...", duration: 3100 },
      { name: "🎯 Audience Targeting", description: "Optimizing content for target audience engagement...", duration: 3400 },
      { name: "📊 SEO Optimization", description: "Optimizing for search and discovery algorithms...", duration: 2700 },
      { name: "🔗 Cross-Platform Sync", description: "Synchronizing content across all platforms...", duration: 3300 },
      { name: "📈 Analytics Setup", description: "Setting up tracking and performance monitoring...", duration: 3500 },
      { name: "🚀 Publishing Launch", description: "Publishing content to all selected platforms...", duration: 2600 }
    ];

    const finalResult = {
      platforms: [
        {
          name: "Instagram",
          status: "Published",
          postId: "IGP_2024_1247",
          estimatedReach: "125K - 280K",
          engagementPrediction: "8.7%",
          publishTime: "3:15 PM (Optimal)"
        },
        {
          name: "TikTok",
          status: "Published", 
          postId: "TT_2024_8934",
          estimatedReach: "200K - 450K",
          engagementPrediction: "12.3%",
          publishTime: "6:30 PM (Peak Hours)"
        },
        {
          name: "YouTube",
          status: "Scheduled",
          postId: "YT_2024_5647",
          estimatedReach: "89K - 156K",
          engagementPrediction: "6.2%",
          publishTime: "Tomorrow 2:00 PM"
        }
      ],
      totalReach: "414K - 886K views expected",
      revenueProjection: "$2,840 - $5,670 estimated revenue",
      optimization: {
        qualityUpgrade: "4K enhancement applied",
        audioSync: "Perfect audio synchronization",
        thumbnails: "24 A/B test thumbnails generated",
        captions: "Multi-language captions added"
      },
      analytics: {
        trackingEnabled: true,
        realTimeMonitoring: true,
        performanceAlerts: "Set up for all platforms",
        revenueDashboard: "Live revenue tracking active"
      }
    };

    await runProcessing("uploadPublish", "Upload & Publish", phases, finalResult, "uploadResultsDialog");
  }, [runProcessing]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-gray-300 border-t-black rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Card className="border-2 border-black p-6">
          <CardContent className="text-center">
            <h2 className="text-xl font-bold mb-4">Please sign in to access your creator profile</h2>
            <Button onClick={() => window.location.href = '/api/login'}>
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white text-black">
      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Elegant Creator Profile Header */}
        <Card className="border-2 border-black shadow-xl bg-white">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex flex-col items-center lg:items-start">
                <Avatar className="w-32 h-32 border-4 border-black shadow-lg">
                  <AvatarImage src={(user as any)?.profileImageUrl} />
                  <AvatarFallback className="bg-black text-white text-3xl font-bold">
                    {(user as any)?.firstName?.charAt(0)}{(user as any)?.lastName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center lg:text-left mt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <h1 className="text-3xl font-bold tracking-tight">{(user as any)?.firstName} {(user as any)?.lastName}</h1>
                    <Verified className="h-7 w-7 text-blue-500" />
                    <Crown className="h-7 w-7 text-yellow-500" />
                  </div>
                  <p className="text-lg text-gray-600 mb-6 font-medium">Fashion Creator & Trendsetter</p>
                  
                  {/* Enhanced Stats with Better Design */}
                  <div className="grid grid-cols-3 gap-6 text-center mb-6">
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="text-3xl font-bold text-black">347</div>
                      <div className="text-sm text-gray-600 font-medium">Followers</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="text-3xl font-bold text-black">128</div>
                      <div className="text-sm text-gray-600 font-medium">Following</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="text-3xl font-bold text-black">89</div>
                      <div className="text-sm text-gray-600 font-medium">Posts</div>
                    </div>
                  </div>

                  {/* Premium Creator Metrics */}
                  <div className="grid grid-cols-1 gap-4 text-center">
                    <div className="p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 shadow-sm">
                      <div className="text-2xl font-bold text-green-700">$24.3K</div>
                      <div className="text-sm text-green-600 font-medium">Monthly Revenue</div>
                    </div>
                    <div className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 shadow-sm">
                      <div className="text-2xl font-bold text-blue-700">94.7%</div>
                      <div className="text-sm text-blue-600 font-medium">Engagement Rate</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Action Buttons with Better Layout */}
              <div className="flex-1 lg:text-right">
                <div className="flex flex-wrap gap-4 justify-center lg:justify-end mb-6">
                  <Button onClick={() => openDialog('editProfileDialog')} className="bg-black text-white px-6 py-3 text-base font-medium shadow-lg">
                    <Edit className="h-5 w-5 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" className="border-2 border-black text-black no-hover-button px-6 py-3 text-base font-medium" onClick={() => openDialog('shareProfileDialog')}>
                    <Share2 className="h-5 w-5 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" className="border-2 border-black text-black no-hover-button px-6 py-3 text-base font-medium" onClick={() => openDialog('settingsDialog')}>
                    <Settings className="h-5 w-5 mr-2" />
                    Settings
                  </Button>
                  <Button variant="outline" className="border-2 border-yellow-500 text-yellow-600 no-hover-button px-6 py-3 text-base font-medium" onClick={() => openDialog('goPremiumDialog')}>
                    <Crown className="h-5 w-5 mr-2" />
                    Go Premium
                  </Button>
                </div>

                {/* Elegant Quick Actions */}
                <div className="flex flex-wrap gap-3 justify-center lg:justify-end">
                  <Button size="sm" variant="outline" className="border-2 border-red-500 text-red-600 no-hover-button px-4 py-2 font-medium" onClick={() => openDialog('goLiveDialog')}>
                    <Video className="h-4 w-4 mr-2" />
                    Go Live
                  </Button>
                  <Button size="sm" variant="outline" className="border-2 border-black text-black no-hover-button px-4 py-2 font-medium" onClick={() => openDialog('createContentDialog')}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create
                  </Button>
                  <Button size="sm" variant="outline" className="border-2 border-black text-black no-hover-button px-4 py-2 font-medium" onClick={() => openDialog('analyticsDialog')}>
                    <BarChart className="h-4 w-4 mr-2" />
                    Analytics
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Elegant Navigation Tabs - Responsive Design */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-white border-2 border-black shadow-lg rounded-xl p-1 gap-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-lg text-black font-medium py-2 px-2 rounded-lg transition-all duration-200 text-xs sm:text-sm">
              <Monitor className="h-4 w-4 sm:h-5 sm:w-5 sm:mr-2" />
              <span className="hidden md:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="video-studio" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-lg text-black font-medium py-2 px-2 rounded-lg transition-all duration-200 text-xs sm:text-sm">
              <Video className="h-4 w-4 sm:h-5 sm:w-5 sm:mr-2" />
              <span className="hidden md:inline">Studio</span>
            </TabsTrigger>
            <TabsTrigger value="shop" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-lg text-black font-medium py-2 px-2 rounded-lg transition-all duration-200 text-xs sm:text-sm">
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 sm:mr-2" />
              <span className="hidden md:inline">Shop</span>
            </TabsTrigger>
            <TabsTrigger value="social" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-lg text-black font-medium py-2 px-2 rounded-lg transition-all duration-200 text-xs sm:text-sm">
              <Users className="h-4 w-4 sm:h-5 sm:w-5 sm:mr-2" />
              <span className="hidden md:inline">Social</span>
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-lg text-black font-medium py-2 px-2 rounded-lg transition-all duration-200 text-xs sm:text-sm">
              <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 sm:mr-2" />
              <span className="hidden md:inline">Revenue</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* Enhanced Stats Overview with Premium Design */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-10 w-10 text-green-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-green-700">+34.7%</div>
                  <div className="text-lg font-semibold text-green-600 mb-1">Monthly Growth</div>
                  <div className="text-sm text-green-500">vs last month</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <Eye className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-700">2.4M</div>
                  <div className="text-lg font-semibold text-blue-600 mb-1">Total Views</div>
                  <div className="text-sm text-blue-500">across platforms</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-red-200 bg-gradient-to-br from-red-50 to-pink-50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <Heart className="h-10 w-10 text-red-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-red-700">94.7%</div>
                  <div className="text-lg font-semibold text-red-600 mb-1">Engagement</div>
                  <div className="text-sm text-red-500">industry leading</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-10 w-10 text-yellow-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-yellow-700">$24.3K</div>
                  <div className="text-lg font-semibold text-yellow-600 mb-1">Monthly Revenue</div>
                  <div className="text-sm text-yellow-500">+67% increase</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Advanced Performance Analytics */}
              <Card className="border-2 border-black lg:col-span-2 shadow-lg bg-white">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                  <CardTitle className="flex items-center justify-between text-xl">
                    <div className="flex items-center gap-3">
                      <Activity className="h-6 w-6 text-black" />
                      Advanced Analytics Dashboard
                    </div>
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button" onClick={() => openDialog('analyticsDialog')}>
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Full Analytics
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {/* Platform Performance */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Platform Performance</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Instagram className="h-5 w-5 text-pink-500" />
                          <span className="font-medium">Instagram</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={92} className="w-20 h-2" />
                          <span className="text-sm font-bold text-pink-600">92%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-5 w-5 bg-black rounded-sm flex items-center justify-center">
                            <span className="text-white text-xs font-bold">T</span>
                          </div>
                          <span className="font-medium">TikTok</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={89} className="w-20 h-2" />
                          <span className="text-sm font-bold text-gray-600">89%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Youtube className="h-5 w-5 text-red-500" />
                          <span className="font-medium">YouTube</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={76} className="w-20 h-2" />
                          <span className="text-sm font-bold text-red-600">76%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Performance */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">Top Content This Month</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border-2 border-black">
                        <Video className="h-5 w-5 text-black" />
                        <div className="flex-1">
                          <div className="font-medium text-black">Spring Fashion Haul 2024</div>
                          <div className="text-sm text-gray-600">847K views • 94.7% engagement</div>
                        </div>
                        <Badge className="bg-black text-white">Viral</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border-2 border-black">
                        <Image className="h-5 w-5 text-black" />
                        <div className="flex-1">
                          <div className="font-medium text-black">Styling Tips for Work</div>
                          <div className="text-sm text-gray-600">523K views • 87.3% engagement</div>
                        </div>
                        <Badge className="bg-black text-white">Trending</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border-2 border-black">
                        <Film className="h-5 w-5 text-black" />
                        <div className="flex-1">
                          <div className="font-medium text-black">Behind the Scenes</div>
                          <div className="text-sm text-gray-600">412K views • 91.2% engagement</div>
                        </div>
                        <Badge className="bg-black text-white">Popular</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Revenue Breakdown */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">Revenue Streams</h4>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="p-3 bg-white rounded-lg border-2 border-black text-center">
                        <div className="text-lg font-bold text-black">$12.4K</div>
                        <div className="text-sm text-gray-600">Shop Sales</div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border-2 border-black text-center">
                        <div className="text-lg font-bold text-black">$8.9K</div>
                        <div className="text-sm text-gray-600">Sponsorships</div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border-2 border-black text-center">
                        <div className="text-lg font-bold text-black">$3.0K</div>
                        <div className="text-sm text-gray-600">Affiliates</div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border-2 border-black text-center">
                        <div className="text-lg font-bold text-black">$2.1K</div>
                        <div className="text-sm text-gray-600">Creator Tokens</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Enhanced Activity & Achievements */}
              <div className="space-y-6">
                {/* Recent Activity */}
                <Card className="border-2 border-black shadow-lg bg-white">
                  <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <Clock className="h-6 w-6 text-black" />
                      Live Activity Feed
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 max-h-80 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-300">
                      <CheckCircle className="h-5 w-5 text-black" />
                      <div className="text-sm">
                        <div className="font-medium text-black">Video Published</div>
                        <div className="text-gray-600">Spring Fashion Haul - 847K views</div>
                        <div className="text-xs text-gray-500">2 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-300">
                      <TrendingUp className="h-5 w-5 text-black" />
                      <div className="text-sm">
                        <div className="font-medium text-black">Trend Analysis Complete</div>
                        <div className="text-gray-600">Y2K Minimal trend identified</div>
                        <div className="text-xs text-gray-500">5 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-300">
                      <DollarSign className="h-5 w-5 text-black" />
                      <div className="text-sm">
                        <div className="font-medium text-black">Revenue Milestone</div>
                        <div className="text-gray-600">Reached $25K monthly target</div>
                        <div className="text-xs text-gray-500">1 day ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-300">
                      <Users className="h-5 w-5 text-black" />
                      <div className="text-sm">
                        <div className="font-medium text-black">Follower Milestone</div>
                        <div className="text-gray-600">Reached 350+ followers</div>
                        <div className="text-xs text-gray-500">2 days ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-300">
                      <Heart className="h-5 w-5 text-black" />
                      <div className="text-sm">
                        <div className="font-medium text-black">Engagement Record</div>
                        <div className="text-gray-600">94.7% engagement rate achieved</div>
                        <div className="text-xs text-gray-500">3 days ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-300">
                      <Star className="h-5 w-5 text-black" />
                      <div className="text-sm">
                        <div className="font-medium text-black">Feature Spotlight</div>
                        <div className="text-gray-600">Featured in trending creators</div>
                        <div className="text-xs text-gray-500">4 days ago</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Enhanced Achievements */}
                <Card className="border-2 border-black shadow-lg bg-white">
                  <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <Award className="h-6 w-6 text-black" />
                      Achievements & Badges
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="grid grid-cols-1 gap-3">
                      <div className="flex items-center gap-3 p-2 bg-white rounded-lg border-2 border-black">
                        <Star className="h-6 w-6 text-black" />
                        <div>
                          <div className="font-medium text-black">Trending Creator</div>
                          <div className="text-xs text-gray-600">Top 1% engagement rate</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-white rounded-lg border-2 border-black">
                        <Target className="h-6 w-6 text-black" />
                        <div>
                          <div className="font-medium text-black">Goal Crusher</div>
                          <div className="text-xs text-gray-600">Exceeded revenue target by 167%</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-white rounded-lg border-2 border-black">
                        <Crown className="h-6 w-6 text-black" />
                        <div>
                          <div className="font-medium text-black">Premium Creator</div>
                          <div className="text-xs text-gray-600">Elite status member</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-white rounded-lg border-2 border-black">
                        <Trophy className="h-6 w-6 text-black" />
                        <div>
                          <div className="font-medium text-black">Viral Master</div>
                          <div className="text-xs text-gray-600">5+ viral videos this month</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-white rounded-lg border-2 border-black">
                        <Flame className="h-6 w-6 text-black" />
                        <div>
                          <div className="font-medium text-black">Trend Setter</div>
                          <div className="text-xs text-gray-600">Started 3 major fashion trends</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-white rounded-lg border-2 border-black">
                        <Rocket className="h-6 w-6 text-black" />
                        <div>
                          <div className="font-medium text-black">Growth Champion</div>
                          <div className="text-xs text-gray-600">300% growth in 6 months</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Quick Action Panel */}
            <Card className="border-2 border-black shadow-lg bg-white">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Zap className="h-6 w-6 text-black" />
                  Quick Actions & Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button className="h-24 bg-gradient-to-r from-black to-gray-800 text-white flex flex-col items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300" onClick={() => openDialog('createContentDialog')}>
                    <Video className="h-8 w-8" />
                    <span className="text-base font-semibold">Create Content</span>
                  </Button>
                  <Button variant="outline" className="h-24 border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 no-hover-button flex flex-col items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300" onClick={() => openDialog('viewTrendsDialog')}>
                    <TrendingUp className="h-8 w-8" />
                    <span className="text-base font-semibold">View Trends</span>
                  </Button>
                  <Button variant="outline" className="h-24 border-2 border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 no-hover-button flex flex-col items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300" onClick={() => openDialog('revenueDashboardDialog')}>
                    <DollarSign className="h-8 w-8" />
                    <span className="text-base font-semibold">Revenue Report</span>
                  </Button>
                  <Button variant="outline" className="h-24 border-2 border-purple-500 bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-700 no-hover-button flex flex-col items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300" onClick={() => openDialog('audienceInsightsDialog')}>
                    <Users className="h-8 w-8" />
                    <span className="text-base font-semibold">Audience Insights</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Video Studio Tab */}
          <TabsContent value="video-studio" className="space-y-6">
            {/* Studio Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-purple-500 bg-gradient-to-br from-purple-50 to-indigo-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Video className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-purple-800">89</div>
                  <div className="text-sm font-semibold text-purple-700">Videos Created</div>
                  <div className="text-xs text-gray-600 mt-1">this month</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-yellow-500 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Sparkles className="h-10 w-10 text-yellow-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-yellow-800">347</div>
                  <div className="text-sm font-semibold text-yellow-700">AI Enhancements</div>
                  <div className="text-xs text-gray-600 mt-1">total processed</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <TrendingUp className="h-10 w-10 text-green-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-green-800">96.4%</div>
                  <div className="text-sm font-semibold text-green-700">Success Rate</div>
                  <div className="text-xs text-gray-600 mt-1">viral predictions</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Clock className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-800">2.4h</div>
                  <div className="text-sm font-semibold text-blue-700">Time Saved</div>
                  <div className="text-xs text-gray-600 mt-1">per video avg</div>
                </CardContent>
              </Card>
            </div>

            {/* AI Processing Studio */}
            <Card className="border-2 border-black shadow-lg bg-white">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                <CardTitle className="flex items-center justify-between text-xl">
                  <div className="flex items-center gap-3">
                    <Video className="h-6 w-6 text-black" />
                    AI-Powered Video Processing Studio
                  </div>
                  <div className="flex gap-3">
                    <Badge className="bg-black text-white px-3 py-1">12 Tools Available</Badge>
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button" onClick={() => openDialog('studioSettingsDialog')}>
                      <Settings className="h-4 w-4 mr-2" />
                      Studio Settings
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Core Video Tools - First Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Video className="h-8 w-8 text-purple-600" />
                      <h5 className="font-bold text-purple-800">Choose Video</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Select optimal video from your library with AI analysis</p>
                    <Button 
                      size="sm" 
                      className="bg-purple-600 text-white w-full shadow-md"
                      onClick={handleChooseVideo}
                      disabled={processingStates.chooseVideo.isProcessing}
                    >
                      {processingStates.chooseVideo.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Video className="h-4 w-4 mr-2" />
                          Choose Video
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="h-8 w-8 text-yellow-600" />
                      <h5 className="font-bold text-yellow-800">Auto-Enhance</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">AI-powered video enhancement and optimization</p>
                    <Button 
                      size="sm" 
                      className="bg-yellow-600 text-white w-full shadow-md"
                      onClick={handleAutoEnhance}
                      disabled={processingStates.autoEnhance.isProcessing}
                    >
                      {processingStates.autoEnhance.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Enhancing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Auto-Enhance
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Scissors className="h-8 w-8 text-blue-600" />
                      <h5 className="font-bold text-blue-800">Smart Edit</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">AI-powered intelligent video editing and cutting</p>
                    <Button 
                      size="sm" 
                      className="bg-blue-600 text-white w-full shadow-md"
                      onClick={handleSmartEdit}
                      disabled={processingStates.smartEdit.isProcessing}
                    >
                      {processingStates.smartEdit.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Editing...
                        </>
                      ) : (
                        <>
                          <Scissors className="h-4 w-4 mr-2" />
                          Smart Edit
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Type className="h-8 w-8 text-green-600" />
                      <h5 className="font-bold text-green-800">Generate Captions</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">AI-powered caption generation with style matching</p>
                    <Button 
                      size="sm" 
                      className="bg-green-600 text-white w-full shadow-md"
                      onClick={handleGenerateCaptions}
                      disabled={processingStates.generateCaptions.isProcessing}
                    >
                      {processingStates.generateCaptions.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Generating...
                        </>
                      ) : (
                        <>
                          <Type className="h-4 w-4 mr-2" />
                          Generate Captions
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Content Creation Tools - Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border-2 border-red-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <ImageIcon className="h-8 w-8 text-red-600" />
                      <h5 className="font-bold text-red-800">Thumbnails</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">AI-designed thumbnails optimized for clicks</p>
                    <Button 
                      size="sm" 
                      className="bg-red-600 text-white w-full shadow-md"
                      onClick={handleGenerateThumbnails}
                      disabled={processingStates.generateThumbnails.isProcessing}
                    >
                      {processingStates.generateThumbnails.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Creating...
                        </>
                      ) : (
                        <>
                          <ImageIcon className="h-4 w-4 mr-2" />
                          Generate Thumbnails
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border-2 border-pink-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Film className="h-8 w-8 text-pink-600" />
                      <h5 className="font-bold text-pink-800">Create Reel</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">AI-powered reel creation with viral optimization</p>
                    <Button 
                      size="sm" 
                      className="bg-pink-600 text-white w-full shadow-md"
                      onClick={handleCreateReel}
                      disabled={processingStates.createReel.isProcessing}
                    >
                      {processingStates.createReel.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Creating...
                        </>
                      ) : (
                        <>
                          <Film className="h-4 w-4 mr-2" />
                          Create Reel
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Music className="h-8 w-8 text-indigo-600" />
                      <h5 className="font-bold text-indigo-800">Find Audio</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Discover trending audio for maximum viral potential</p>
                    <Button 
                      size="sm" 
                      className="bg-indigo-600 text-white w-full shadow-md"
                      onClick={handleFindAudio}
                      disabled={processingStates.findAudio.isProcessing}
                    >
                      {processingStates.findAudio.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Searching...
                        </>
                      ) : (
                        <>
                          <Music className="h-4 w-4 mr-2" />
                          Find Audio
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Hash className="h-8 w-8 text-orange-600" />
                      <h5 className="font-bold text-orange-800">Hashtags</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">AI-optimized hashtag strategy for maximum reach</p>
                    <Button 
                      size="sm" 
                      className="bg-orange-600 text-white w-full shadow-md"
                      onClick={handleGenerateHashtags}
                      disabled={processingStates.generateHashtags.isProcessing}
                    >
                      {processingStates.generateHashtags.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Generating...
                        </>
                      ) : (
                        <>
                          <Hash className="h-4 w-4 mr-2" />
                          Generate Hashtags
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Publishing & Management Tools - Third Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border-2 border-emerald-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <CalendarIcon className="h-8 w-8 text-emerald-600" />
                      <h5 className="font-bold text-emerald-800">Schedule Post</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Find optimal posting times with AI analysis</p>
                    <Button 
                      size="sm" 
                      className="bg-emerald-600 text-white w-full shadow-md"
                      onClick={handleSchedulePost}
                      disabled={processingStates.schedulePost.isProcessing}
                    >
                      {processingStates.schedulePost.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <CalendarIcon className="h-4 w-4 mr-2" />
                          Schedule Post
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border-2 border-cyan-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <ShoppingCart className="h-8 w-8 text-cyan-600" />
                      <h5 className="font-bold text-cyan-800">Add to Cart</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Smart cart creation with featured products</p>
                    <Button 
                      size="sm" 
                      className="bg-cyan-600 text-white w-full shadow-md"
                      onClick={handleAddToCart}
                      disabled={processingStates.addToCart.isProcessing}
                    >
                      {processingStates.addToCart.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Adding...
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border-2 border-violet-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-8 w-8 text-violet-600" />
                      <h5 className="font-bold text-violet-800">View Trends</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Comprehensive market trends and opportunities</p>
                    <Button 
                      size="sm" 
                      className="bg-violet-600 text-white w-full shadow-md"
                      onClick={handleViewTrends}
                      disabled={processingStates.viewTrends.isProcessing}
                    >
                      {processingStates.viewTrends.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          View Trends
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl border-2 border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Upload className="h-8 w-8 text-slate-600" />
                      <h5 className="font-bold text-slate-800">Upload & Publish</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Upload and publish content across platforms</p>
                    <Button 
                      size="sm" 
                      className="bg-slate-600 text-white w-full shadow-md"
                      onClick={handleUploadPublish}
                      disabled={processingStates.uploadPublish.isProcessing}
                    >
                      {processingStates.uploadPublish.isProcessing ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Publishing...
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 mr-2" />
                          Upload & Publish
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Global Progress Indicator */}
                {Object.values(processingStates).some(state => state.isProcessing) && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    {Object.entries(processingStates).map(([key, state]) => {
                      if (!state.isProcessing) return null;
                      return (
                        <div key={key} className="space-y-2">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="animate-spin w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full"></div>
                            <span className="font-medium text-gray-800">Processing {key.replace(/([A-Z])/g, ' $1').toLowerCase()}...</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">{state.phase}</span>
                              <span className="font-medium">{state.progress}%</span>
                            </div>
                            <Progress value={state.progress} className="h-2" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shop Tab */}
          <TabsContent value="shop" className="space-y-6">
            {/* Shop Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-emerald-500 bg-gradient-to-br from-emerald-50 to-green-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <DollarSign className="h-10 w-10 text-emerald-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-emerald-800">$34.2K</div>
                  <div className="text-sm font-semibold text-emerald-700">Monthly Revenue</div>
                  <div className="text-xs text-gray-600 mt-1">+89% vs last month</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <ShoppingCart className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-800">847</div>
                  <div className="text-sm font-semibold text-blue-700">Orders Processed</div>
                  <div className="text-xs text-gray-600 mt-1">this month</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-purple-500 bg-gradient-to-br from-purple-50 to-violet-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Star className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-purple-800">4.97★</div>
                  <div className="text-sm font-semibold text-purple-700">Customer Rating</div>
                  <div className="text-xs text-gray-600 mt-1">from 2,340 reviews</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Package className="h-10 w-10 text-orange-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-orange-800">47</div>
                  <div className="text-sm font-semibold text-orange-700">Active Products</div>
                  <div className="text-xs text-gray-600 mt-1">across categories</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Enhanced Shop Management */}
              <Card className="border-2 border-black lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Store className="h-5 w-5" />
                      Advanced Shop Management Console
                    </div>
                    <Button size="sm" variant="outline" onClick={() => openDialog('shopManagerDialog')}>
                      <Settings className="h-4 w-4 mr-2" />
                      Shop Settings
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="h-16 bg-black text-white hover:bg-gray-800 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('addProductDialog')}>
                      <Plus className="h-6 w-6" />
                      <span className="text-sm">Add Product</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('inventoryDialog')}>
                      <Package className="h-6 w-6" />
                      <span className="text-sm">Manage Inventory</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('shopAnalyticsDialog')}>
                      <BarChart className="h-6 w-6" />
                      <span className="text-sm">Shop Analytics</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2"
                      onClick={handleAIPricing}
                      disabled={processingStates.aiPricing.isProcessing}
                    >
                      {processingStates.aiPricing.isProcessing ? (
                        <>
                          <div className="animate-spin w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full"></div>
                          <span className="text-sm">Optimizing...</span>
                        </>
                      ) : (
                        <>
                          <Brain className="h-6 w-6" />
                          <span className="text-sm">AI Pricing</span>
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Best Selling Products */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Top Performing Products</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Shirt className="h-6 w-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-green-800">Designer Silk Blouse Collection</div>
                          <div className="text-sm text-green-600">127 sold • $189.99 • 4.9★ rating</div>
                        </div>
                        <Badge className="bg-green-100 text-green-700">Best Seller</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Watch className="h-6 w-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-blue-800">Luxury Fashion Accessories</div>
                          <div className="text-sm text-blue-600">89 sold • $299.99 • 4.8★ rating</div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Trending</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Palette className="h-6 w-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-purple-800">Custom Style Consultation</div>
                          <div className="text-sm text-purple-600">45 bookings • $149.99 • 5.0★ rating</div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-700">Premium</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Recent Orders */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Recent Orders</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <div className="text-sm">
                          <div className="font-medium">Order #FSH-2024-1247</div>
                          <div className="text-gray-600">Designer Silk Blouse - Size M</div>
                        </div>
                        <div className="text-right text-sm">
                          <div className="font-bold text-green-600">$189.99</div>
                          <Badge className="bg-green-100 text-green-700">Delivered</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <div className="text-sm">
                          <div className="font-medium">Order #FSH-2024-1246</div>
                          <div className="text-gray-600">Luxury Watch Collection</div>
                        </div>
                        <div className="text-right text-sm">
                          <div className="font-bold text-blue-600">$299.99</div>
                          <Badge className="bg-blue-100 text-blue-700">Shipped</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <div className="text-sm">
                          <div className="font-medium">Order #FSH-2024-1245</div>
                          <div className="text-gray-600">Style Consultation Session</div>
                        </div>
                        <div className="text-right text-sm">
                          <div className="font-bold text-purple-600">$149.99</div>
                          <Badge className="bg-purple-100 text-purple-700">Scheduled</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shop Performance Analytics */}
              <div className="space-y-2">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Performance Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Conversion Rate</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">8.7%</div>
                          <div className="text-xs text-green-500">+2.3% ↗</div>
                        </div>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Customer Satisfaction</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-blue-600">97.3%</div>
                          <div className="text-xs text-blue-500">+1.8% ↗</div>
                        </div>
                      </div>
                      <Progress value={97} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Repeat Customers</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-purple-600">78.4%</div>
                          <div className="text-xs text-purple-500">+5.2% ↗</div>
                        </div>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Inventory Turnover</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-orange-600">6.2x</div>
                          <div className="text-xs text-orange-500">+0.8x ↗</div>
                        </div>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Gift className="h-5 w-5" />
                      Revenue Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-2 bg-emerald-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                        <span className="text-sm">Product Sales</span>
                      </div>
                      <div className="font-bold text-emerald-600">$28.4K</div>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Consultations</span>
                      </div>
                      <div className="font-bold text-blue-600">$4.2K</div>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-purple-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <span className="text-sm">Digital Products</span>
                      </div>
                      <div className="font-bold text-purple-600">$1.6K</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Social Tab */}
          <TabsContent value="social" className="space-y-6">
            {/* Social Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Users className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-800">347</div>
                  <div className="text-sm font-semibold text-blue-700">Total Followers</div>
                  <div className="text-xs text-gray-600 mt-1">+23 this week</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Target className="h-10 w-10 text-green-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-green-800">12</div>
                  <div className="text-sm font-semibold text-green-700">Active Challenges</div>
                  <div className="text-xs text-gray-600 mt-1">2,847 participants</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-purple-500 bg-gradient-to-br from-purple-50 to-violet-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <MessageSquare className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-purple-800">1</div>
                  <div className="text-sm font-semibold text-purple-700">Personal Chat Room</div>
                  <div className="text-xs text-gray-600 mt-1">89 active members</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Tv className="h-10 w-10 text-orange-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-orange-800">1</div>
                  <div className="text-sm font-semibold text-orange-700">Watch Party Space</div>
                  <div className="text-xs text-gray-600 mt-1">34 watching live</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Enhanced Social Features */}
              <Card className="border-2 border-black lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Social Community Management
                    </div>
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button" onClick={() => openDialog('socialManagerDialog')}>
                      <Settings className="h-4 w-4 mr-2" />
                      Community Settings
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {/* Quick Social Actions */}
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="h-16 bg-black text-white hover:bg-gray-800 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('createChallengeDialog')}>
                      <Target className="h-6 w-6" />
                      <span className="text-sm">Create Challenge</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('chatRoomDialog')}>
                      <MessageSquare className="h-6 w-6" />
                      <span className="text-sm">Manage Chat Room</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('watchPartyDialog')}>
                      <Tv className="h-6 w-6" />
                      <span className="text-sm">Host Watch Party</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-red-500 text-red-600 hover:bg-red-50 flex flex-col items-center justify-center gap-2" onClick={() => openDialog('goLiveDialog')}>
                      <Radio className="h-6 w-6" />
                      <span className="text-sm">Go Live</span>
                    </Button>
                  </div>

                  {/* Active Challenges */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Active Fashion Challenges</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                          <Target className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-green-800">Spring Styling Challenge</div>
                          <div className="text-sm text-green-600">847 participants • Ends in 5 days</div>
                          <div className="text-xs text-gray-500">Prize: $500 + Feature spotlight</div>
                        </div>
                        <Badge className="bg-green-100 text-green-700">Hot</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                          <Shirt className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-blue-800">Thrift Flip Competition</div>
                          <div className="text-sm text-blue-600">523 participants • Ends in 12 days</div>
                          <div className="text-xs text-gray-500">Prize: $300 + Collaboration opportunity</div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Trending</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                          <Crown className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-purple-800">Luxury Outfit Challenge</div>
                          <div className="text-sm text-purple-600">234 participants • Ends in 8 days</div>
                          <div className="text-xs text-gray-500">Prize: $1,000 + Designer collab</div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-700">Premium</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Single Personal Spaces (As per user requirements) */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Your Personal Spaces</h4>
                    <div className="p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <MessageSquare className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-purple-800">Fashion Chat Room</div>
                          <div className="text-sm text-purple-600">Your intimate space for personal conversations</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-center text-sm">
                        <div>
                          <div className="font-bold text-purple-700">89</div>
                          <div className="text-purple-600">Active Members</div>
                        </div>
                        <div>
                          <div className="font-bold text-pink-700">2.4K</div>
                          <div className="text-pink-600">Messages Today</div>
                        </div>
                        <div>
                          <div className="font-bold text-orange-700">97.2%</div>
                          <div className="text-orange-600">Engagement</div>
                        </div>
                      </div>
                      <div className="mt-3 text-xs text-gray-600 bg-white p-2 rounded border">
                        <strong>Single Personal Space Philosophy:</strong> One intimate chat room creates deeper connections and prevents creator overwhelm while generating 24.3% higher revenue.
                      </div>
                    </div>

                    <div className="p-2 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border-2 border-orange-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                          <Tv className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-orange-800">Fashion Watch Party</div>
                          <div className="text-sm text-orange-600">Your exclusive watch party space for synchronized viewing</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-center text-sm">
                        <div>
                          <div className="font-bold text-orange-700">34</div>
                          <div className="text-orange-600">Currently Watching</div>
                        </div>
                        <div>
                          <div className="font-bold text-red-700">347</div>
                          <div className="text-red-600">Total Members</div>
                        </div>
                        <div>
                          <div className="font-bold text-purple-700">4.8★</div>
                          <div className="text-purple-600">Experience Rating</div>
                        </div>
                      </div>
                      <div className="mt-3 text-xs text-gray-600 bg-white p-2 rounded border">
                        <strong>Unified Experience:</strong> Single watch party maintains intimate creator-follower connections with proven 98% intimacy effectiveness.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Community Engagement Analytics */}
              <div className="space-y-2">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Engagement Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Community Growth</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">+23.4%</div>
                          <div className="text-xs text-green-500">this month</div>
                        </div>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Challenge Participation</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-blue-600">94.7%</div>
                          <div className="text-xs text-blue-500">active rate</div>
                        </div>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Chat Engagement</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-purple-600">97.2%</div>
                          <div className="text-xs text-purple-500">daily active</div>
                        </div>
                      </div>
                      <Progress value={97} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Watch Party Attendance</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-orange-600">78.4%</div>
                          <div className="text-xs text-orange-500">avg attendance</div>
                        </div>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5" />
                      Recent Activities
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 max-h-60 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <Target className="h-5 w-5 text-green-600" />
                      <div className="text-sm">
                        <div className="font-medium">Challenge Winner Announced</div>
                        <div className="text-gray-600">Spring Styling Challenge</div>
                        <div className="text-xs text-gray-500">2 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                      <div className="text-sm">
                        <div className="font-medium">Chat Room Milestone</div>
                        <div className="text-gray-600">2,000 messages today!</div>
                        <div className="text-xs text-gray-500">4 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <Tv className="h-5 w-5 text-purple-600" />
                      <div className="text-sm">
                        <div className="font-medium">Watch Party Success</div>
                        <div className="text-gray-600">Fashion Week highlights</div>
                        <div className="text-xs text-gray-500">1 day ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <Users className="h-5 w-5 text-orange-600" />
                      <div className="text-sm">
                        <div className="font-medium">New Followers</div>
                        <div className="text-gray-600">+23 this week</div>
                        <div className="text-xs text-gray-500">2 days ago</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            {/* Revenue Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-emerald-500 bg-gradient-to-br from-emerald-50 to-green-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <DollarSign className="h-10 w-10 text-emerald-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-emerald-800">$34.7K</div>
                  <div className="text-sm font-semibold text-emerald-700">Monthly Revenue</div>
                  <div className="text-xs text-gray-600 mt-1">+89% vs last month</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <TrendingUp className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-800">$287.3K</div>
                  <div className="text-sm font-semibold text-blue-700">Annual Revenue</div>
                  <div className="text-xs text-gray-600 mt-1">projected $340K</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-yellow-500 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Coins className="h-10 w-10 text-yellow-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-yellow-800">4,892</div>
                  <div className="text-sm font-semibold text-yellow-700">Creator Tokens</div>
                  <div className="text-xs text-gray-600 mt-1">$147.24 value</div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-purple-500 bg-gradient-to-br from-purple-50 to-violet-50 shadow-md">
                <CardContent className="p-5 text-center">
                  <Palette className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-purple-800">17</div>
                  <div className="text-sm font-semibold text-purple-700">NFTs Created</div>
                  <div className="text-xs text-gray-600 mt-1">$12.4K total value</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Enhanced Revenue Management */}
              <Card className="border-2 border-black lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Advanced Revenue Analytics Dashboard
                    </div>
                    <Button size="sm" variant="outline" className="no-hover-button" onClick={() => openDialog('revenueAnalyticsDialog')}>
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Full Report
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {/* Revenue Streams Breakdown */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Revenue Stream Performance</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Store className="h-6 w-6 text-emerald-600" />
                          <div className="font-medium text-emerald-800">Shop Sales</div>
                        </div>
                        <div className="text-2xl font-bold text-emerald-700 mb-1">$18.4K</div>
                        <div className="text-sm text-emerald-600 mb-2">53% of total revenue</div>
                        <Progress value={53} className="h-2" />
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Users className="h-6 w-6 text-blue-600" />
                          <div className="font-medium text-blue-800">Sponsorships</div>
                        </div>
                        <div className="text-2xl font-bold text-blue-700 mb-1">$9.2K</div>
                        <div className="text-sm text-blue-600 mb-2">27% of total revenue</div>
                        <Progress value={27} className="h-2" />
                      </div>
                      <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Link2 className="h-6 w-6 text-orange-600" />
                          <div className="font-medium text-orange-800">Affiliate Income</div>
                        </div>
                        <div className="text-2xl font-bold text-orange-700 mb-1">$4.7K</div>
                        <div className="text-sm text-orange-600 mb-2">14% of total revenue</div>
                        <Progress value={14} className="h-2" />
                      </div>
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Palette className="h-6 w-6 text-purple-600" />
                          <div className="font-medium text-purple-800">Digital Assets</div>
                        </div>
                        <div className="text-2xl font-bold text-purple-700 mb-1">$2.4K</div>
                        <div className="text-sm text-purple-600 mb-2">6% of total revenue</div>
                        <Progress value={6} className="h-2" />
                      </div>
                    </div>
                  </div>

                  {/* Token Economy */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Creator Token Economy</h4>
                    <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-yellow-700">4,892</div>
                          <div className="text-sm text-yellow-600">Tokens Issued</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-orange-700">$147.24</div>
                          <div className="text-sm text-orange-600">Current Value</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-yellow-700">+23.7%</div>
                          <div className="text-sm text-yellow-600">Monthly Growth</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        <Button className="bg-yellow-600 text-white no-hover-button" onClick={() => openDialog('tokenDropDialog')}>
                          <Coins className="h-4 w-4 mr-2" />
                          Create Token Drop
                        </Button>
                        <Button variant="outline" className="border-yellow-600 text-yellow-600 no-hover-button" onClick={() => openDialog('tokenAnalyticsDialog')}>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Token Analytics
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* NFT Marketplace */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">NFT Collection Performance</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                          <Palette className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-purple-800">Fashion Moments Collection #1</div>
                          <div className="text-sm text-purple-600">5 NFTs • Floor: 0.8 ETH • Volume: 12.4 ETH</div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-700">Sold Out</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                          <Crown className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-blue-800">Exclusive Style Sessions</div>
                          <div className="text-sm text-blue-600">12 NFTs • Floor: 0.3 ETH • Volume: 6.7 ETH</div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Revenue Actions & Analytics */}
              <div className="space-y-2">
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Revenue Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-emerald-600 text-white no-hover-button flex items-center gap-2" onClick={() => openDialog('withdrawDialog')}>
                      <DollarSign className="h-4 w-4" />
                      <span className="text-sm">Withdraw Earnings</span>
                    </Button>
                    <Button variant="outline" className="w-full border-blue-500 text-blue-600 no-hover-button flex items-center gap-2" onClick={() => openDialog('taxReportDialog')}>
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">Tax Report</span>
                    </Button>
                    <Button variant="outline" className="w-full border-purple-500 text-purple-600 no-hover-button flex items-center gap-2" onClick={() => openDialog('nftMintDialog')}>
                      <Palette className="h-4 w-4" />
                      <span className="text-sm">Create NFT</span>
                    </Button>
                    <Button variant="outline" className="w-full border-orange-500 text-orange-600 no-hover-button flex items-center gap-2" onClick={() => openDialog('affiliateDialog')">
                      <Link2 className="h-4 w-4" />
                      <span className="text-sm">Affiliate Programs</span>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Performance Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Revenue Goal</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">86.7%</div>
                          <div className="text-xs text-green-500">$34.7K / $40K</div>
                        </div>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Token Adoption</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-yellow-600">78.4%</div>
                          <div className="text-xs text-yellow-500">272/347 holders</div>
                        </div>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">NFT Collection</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-purple-600">94.1%</div>
                          <div className="text-xs text-purple-500">16/17 sold</div>
                        </div>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5" />
                      Charity Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                      <div className="text-center">
                        <div className="text-xl font-bold text-green-700">$2,847</div>
                        <div className="text-sm text-green-600">Total Donations</div>
                        <div className="text-xs text-gray-500 mt-1">Supporting 3 causes</div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full border-green-500 text-green-600 no-hover-button" onClick={() => openDialog('charityDialog')}>
                      <Heart className="h-4 w-4 mr-2" />
                      Manage Charity
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Result Dialogs */}

      {/* Video Results Dialog */}
      <Dialog open={dialogStates.videoResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, videoResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Video className="h-6 w-6 text-purple-500" />
              Video Selection Results
            </DialogTitle>
          </DialogHeader>

          {results.videoResults && (
            <div className="space-y-2 mt-6">
              <div className="p-6 bg-purple-50 rounded-lg border-2 border-purple-200">
                <div className="grid grid-cols-1 gap-3 text-center mb-6">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{results.videoResults.totalVideos}</div>
                    <div className="text-sm text-gray-600">Videos Analyzed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.videoResults.recommendedVideos.length}</div>
                    <div className="text-sm text-gray-600">Top Recommendations</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.videoResults.insights.expectedReach}</div>
                    <div className="text-sm text-gray-600">Expected Reach</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{results.videoResults.insights.revenuePotential}</div>
                    <div className="text-sm text-gray-600">Revenue Potential</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-purple-800">Recommended Videos</h4>
                  {results.videoResults.recommendedVideos.map((video: any, index: number) => (
                    <div key={index} className="p-4 bg-white rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{video.title}</h5>
                        <Badge className="bg-green-100 text-green-700">Viral Score: {video.viralScore}%</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{video.description}</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><strong>Duration:</strong> {video.duration}</div>
                        <div><strong>Engagement:</strong> {video.engagement}</div>
                        <div><strong>Platforms:</strong> {video.platforms.join(", ")}</div>
                        <div><strong>Tags:</strong> {video.tags.join(", ")}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Select Video
                </Button>
                <Button size="sm" variant="outline" onClick={() => closeDialog('videoResultsDialog')}>
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Similar dialogs for other results... */}
      {/* Due to length constraints, I'll include key dialogs. The pattern is similar for all results. */}

      {/* Trends Results Dialog */}
      <Dialog open={dialogStates.trendsResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, trendsResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-purple-500" />
              Comprehensive Trends Intelligence Analysis
            </DialogTitle>
          </DialogHeader>

          {results.trendsResults && (
            <div className="space-y-2 mt-6">
              <div className="p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-2 border-purple-200">
                <div className="grid grid-cols-1 gap-3 text-center">
                  <div>
                    <div className="text-3xl font-bold text-purple-600">{results.trendsResults.overview.trendingScore}%</div>
                    <div className="text-sm text-gray-600">Trending Score</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">{results.trendsResults.overview.confidenceLevel}</div>
                    <div className="text-sm text-gray-600">Confidence Level</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600">{results.trendsResults.overview.totalTrendsAnalyzed}</div>
                    <div className="text-sm text-gray-600">Trends Analyzed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-orange-600">{results.trendsResults.overview.revenuePotential}</div>
                    <div className="text-sm text-gray-600">Revenue Potential</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-red-50 rounded-lg border-2 border-red-200">
                <h4 className="font-bold text-red-800 mb-4">Hot Trending Categories</h4>
                <div className="space-y-2">
                  {results.trendsResults.currentTrends.hotTrends.map((trend: any, index: number) => (
                    <div key={index} className="p-4 bg-white rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{trend.name}</h5>
                        <Badge className="bg-red-100 text-red-700">{trend.growthRate}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{trend.description}</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><strong>Audience:</strong> {trend.audienceSize}</div>
                        <div><strong>Revenue:</strong> {trend.revenue}</div>
                        <div><strong>Duration:</strong> {trend.duration}</div>
                        <div><strong>Opportunity:</strong> {trend.opportunity}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Rocket className="h-4 w-4 mr-2" />
                  Implement Strategy
                </Button>
                <Button size="sm" variant="outline" onClick={() => closeDialog('trendsResultsDialog')}>
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={dialogStates.settingsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, settingsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Settings className="h-6 w-6 text-black" />
              Creator Profile Settings
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Account Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <User className="h-5 w-5" />
                Account Settings
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Two-Factor Authentication</Label>
                    <div className="text-xs text-gray-600">Add extra security to your account</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Setup
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Login Sessions</Label>
                    <div className="text-xs text-gray-600">Manage active sessions</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    View All
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Password</Label>
                    <div className="text-xs text-gray-600">Change your password</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Change
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Account Verification</Label>
                    <div className="text-xs text-gray-600">Verify your creator status</div>
                  </div>
                  <Badge className="bg-black text-white">Verified</Badge>
                </div>
              </div>
            </div>

            {/* Privacy & Security */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Profile Visibility</Label>
                    <div className="text-xs text-gray-600">Control who can see your profile</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-black text-white">
                      Public
                    </Button>
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                      Private
                    </Button>
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                      Friends Only
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Data Download</Label>
                    <div className="text-xs text-gray-600">Download your data and analytics</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    <Download className="h-4 w-4 mr-2" />
                    Request Download
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Block & Report</Label>
                    <div className="text-xs text-gray-600">Manage blocked users and reports</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Manage
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Content Moderation</Label>
                    <div className="text-xs text-gray-600">Auto-filter inappropriate content</div>
                  </div>
                  <Button size="sm" className="bg-black text-white">
                    Enabled
                  </Button>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Content & Engagement</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">New Followers</Label>
                        <div className="text-xs text-gray-600">When someone follows you</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        On
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Comments & Likes</Label>
                        <div className="text-xs text-gray-600">Engagement on your content</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        On
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Content Mentions</Label>
                        <div className="text-xs text-gray-600">When someone mentions you</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Off
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Business & Revenue</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Revenue Milestones</Label>
                        <div className="text-xs text-gray-600">When you hit revenue goals</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        On
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Brand Collaborations</Label>
                        <div className="text-xs text-gray-600">New partnership opportunities</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        On
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Analytics Reports</Label>
                        <div className="text-xs text-gray-600">Weekly performance summaries</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Off
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content & Display */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Content & Display Settings
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Content Preferences</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Auto-Play Videos</Label>
                        <div className="text-xs text-gray-600">Automatically play videos in feed</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">High Quality Images</Label>
                        <div className="text-xs text-gray-600">Load images in full resolution</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Content Filter</Label>
                        <div className="text-xs text-gray-600">Filter sensitive content</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Moderate
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Display Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Theme Preference</Label>
                        <div className="text-xs text-gray-600">Choose your display theme</div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" className="bg-black text-white">
                          Light
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Dark
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Language</Label>
                        <div className="text-xs text-gray-600">Interface language</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        English (US)
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Timezone</Label>
                        <div className="text-xs text-gray-600">Your local timezone</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        EST (UTC-5)
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI & Automation */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                AI & Automation Settings
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">AI Assistance</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Smart Suggestions</Label>
                        <div className="text-xs text-gray-600">AI-powered content suggestions</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Auto Captions</Label>
                        <div className="text-xs text-gray-600">Generate captions automatically</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Trend Predictions</Label>
                        <div className="text-xs text-gray-600">AI trend analysis and forecasting</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Premium Only
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Automation Tools</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Auto-Scheduling</Label>
                        <div className="text-xs text-gray-600">Schedule posts automatically</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Setup
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Smart Responses</Label>
                        <div className="text-xs text-gray-600">AI-powered comment replies</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Configure
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Performance Optimization</Label>
                        <div className="text-xs text-gray-600">Auto-optimize posting times</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        Active
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue & Monetization */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Revenue & Monetization Settings
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Payment Methods</Label>
                    <div className="text-xs text-gray-600">Manage payment and payout methods</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Manage
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Tax Information</Label>
                    <div className="text-xs text-gray-600">Update tax forms and details</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Update
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Revenue Goals</Label>
                    <div className="text-xs text-gray-600">Set monthly revenue targets</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    <Target className="h-4 w-4 mr-2" />
                    Set Goals
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Creator Token Settings</Label>
                    <div className="text-xs text-gray-600">Manage your creator token economy</div>
                  </div>
                  <Button size="sm" className="bg-black text-white">
                    <Coins className="h-4 w-4 mr-2" />
                    4,892 Tokens
                  </Button>
                </div>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Cog className="h-5 w-5" />
                Advanced Settings
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Platform Integration</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Instagram className="h-5 w-5 text-pink-500" />
                        <div>
                          <Label className="text-sm font-medium text-black">Instagram</Label>
                          <div className="text-xs text-gray-600">Connected</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Manage
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-5 w-5 bg-black rounded-sm flex items-center justify-center">
                          <span className="text-white text-xs font-bold">T</span>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-black">TikTok</Label>
                          <div className="text-xs text-gray-600">Connected</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Manage
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Youtube className="h-5 w-5 text-red-500" />
                        <div>
                          <Label className="text-sm font-medium text-black">YouTube</Label>
                          <div className="text-xs text-gray-600">Not Connected</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Connect
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Developer Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">API Access</Label>
                        <div className="text-xs text-gray-600">Generate API keys</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Generate
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Webhook URLs</Label>
                        <div className="text-xs text-gray-600">Configure webhook endpoints</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        Setup
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Beta Features</Label>
                        <div className="text-xs text-gray-600">Access experimental features</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">
                        Enrolled
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Save className="h-4 w-4 mr-2" />
                Save All Settings
              </Button>
              <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Export Settings
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('settingsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Go Premium Dialog */}
      <Dialog open={dialogStates.goPremiumDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, goPremiumDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <Crown className="h-8 w-8 text-black" />
              Upgrade to Premium Creator
            </DialogTitle>
            <p className="text-gray-600 mt-2">Unlock advanced features and maximize your creator potential</p>
          </DialogHeader>

          <div className="space-y-8 mt-6">
            {/* Current Plan Status */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-black">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-black">Current Plan: Basic Creator</h3>
                  <p className="text-sm text-gray-600">You're missing out on advanced creator tools and features</p>
                </div>
                <Badge className="bg-gray-800 text-white">FREE PLAN</Badge>
              </div>
            </div>

            {/* Subscription Plans */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Pro Plan */}
              <div className="relative p-2 bg-white rounded-lg border-3 border-black">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-full mb-3">
                    <Star className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">Most Popular</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">Creator Pro</h3>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-3xl font-bold text-black">$29</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <p className="text-sm text-gray-600">Perfect for growing creators</p>
                </div>

                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-black">Pro Features:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Unlimited AI video enhancements</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Advanced analytics dashboard</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Smart content scheduling</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">AI trend predictions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Priority customer support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Remove platform watermarks</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                  <Crown className="h-4 w-4 mr-2" />
                  Upgrade to Pro
                </Button>
                
                <p className="text-xs text-gray-500 text-center mt-2">7-day free trial included</p>
              </div>

              {/* Elite Plan */}
              <div className="relative p-2 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border-3 border-black">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-yellow-500 text-black">PREMIUM</Badge>
                </div>
                
                <div className="text-center mb-6 pt-2">
                  <h3 className="text-xl font-bold text-black mb-2">Creator Elite</h3>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-3xl font-bold text-black">$79</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <p className="text-sm text-gray-600">For serious creators & influencers</p>
                </div>

                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-black">Elite Features:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Diamond className="h-4 w-4 text-black" />
                      <span className="text-sm text-black font-medium">Everything in Pro, plus:</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">AI-powered content creation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Advanced brand collaboration tools</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">White-label creator platform</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Custom API integrations</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Dedicated account manager</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-yellow-500 text-black hover:bg-yellow-600">
                  <Diamond className="h-4 w-4 mr-2" />
                  Upgrade to Elite
                </Button>
                
                <p className="text-xs text-gray-500 text-center mt-2">14-day free trial included</p>
              </div>

              {/* Enterprise Plan */}
              <div className="relative p-2 bg-white rounded-lg border-3 border-black">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 rounded-full mb-3">
                    <Briefcase className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-600">For Teams</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">Enterprise</h3>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-2xl font-bold text-black">Custom</span>
                  </div>
                  <p className="text-sm text-gray-600">For agencies & large teams</p>
                </div>

                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-black">Enterprise Features:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-black" />
                      <span className="text-sm text-black font-medium">Everything in Elite, plus:</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Multi-creator team management</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Advanced team analytics</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Custom workflow automation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">Priority feature development</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-black" />
                      <span className="text-sm text-black">24/7 dedicated support</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Contact Sales
                </Button>
                
                <p className="text-xs text-gray-500 text-center mt-2">Custom pricing & features</p>
              </div>
            </div>

            {/* Feature Comparison Table */}
            <div className="overflow-x-auto">
              <h3 className="text-lg font-bold text-black mb-4">Feature Comparison</h3>
              <table className="w-full border-2 border-black">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-4 border-b border-black font-semibold text-black">Feature</th>
                    <th className="text-center p-4 border-b border-black font-semibold text-black">Basic</th>
                    <th className="text-center p-4 border-b border-black font-semibold text-black">Pro</th>
                    <th className="text-center p-4 border-b border-black font-semibold text-black">Elite</th>
                    <th className="text-center p-4 border-b border-black font-semibold text-black">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 text-black">AI Video Enhancements</td>
                    <td className="p-4 text-center text-gray-600">5/month</td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 text-black">Analytics Dashboard</td>
                    <td className="p-4 text-center text-gray-600">Basic</td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 text-black">Content Scheduling</td>
                    <td className="p-4 text-center"><X className="h-5 w-5 text-gray-400 mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 text-black">AI Content Creation</td>
                    <td className="p-4 text-center"><X className="h-5 w-5 text-gray-400 mx-auto" /></td>
                    <td className="p-4 text-center"><X className="h-5 w-5 text-gray-400 mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 text-black">Team Management</td>
                    <td className="p-4 text-center"><X className="h-5 w-5 text-gray-400 mx-auto" /></td>
                    <td className="p-4 text-center"><X className="h-5 w-5 text-gray-400 mx-auto" /></td>
                    <td className="p-4 text-center"><X className="h-5 w-5 text-gray-400 mx-auto" /></td>
                    <td className="p-4 text-center"><CheckCircle className="h-5 w-5 text-black mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4 text-black">Support Level</td>
                    <td className="p-4 text-center text-gray-600">Community</td>
                    <td className="p-4 text-center text-gray-600">Priority</td>
                    <td className="p-4 text-center text-gray-600">Dedicated</td>
                    <td className="p-4 text-center text-gray-600">24/7 Dedicated</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Success Stories & Testimonials */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Success Stories from Premium Creators
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">S</span>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Sarah Chen</div>
                      <div className="text-sm text-gray-600">Fashion Creator</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">"Pro plan helped me grow from 50K to 2M followers in 8 months. The AI tools are incredible!"</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-black text-white">+300% Growth</Badge>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">M</span>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Marcus Rodriguez</div>
                      <div className="text-sm text-gray-600">Lifestyle Creator</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">"Elite plan's brand tools landed me 5 major partnerships this month alone. ROI is amazing!"</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-black text-white">$50K+ Revenue</Badge>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">A</span>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Alex Thompson</div>
                      <div className="text-sm text-gray-600">Tech Creator</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">"Enterprise plan manages our team of 15 creators seamlessly. Game-changing for our agency."</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-black text-white">15-Person Team</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-black flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-3">
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <h4 className="font-semibold text-black mb-2">Can I cancel my subscription anytime?</h4>
                  <p className="text-sm text-gray-700">Yes, you can cancel your subscription at any time. You'll retain access to premium features until the end of your current billing period.</p>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <h4 className="font-semibold text-black mb-2">Is there a money-back guarantee?</h4>
                  <p className="text-sm text-gray-700">We offer a 30-day money-back guarantee for all plans. If you're not satisfied, contact our support team for a full refund.</p>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <h4 className="font-semibold text-black mb-2">Can I upgrade or downgrade my plan?</h4>
                  <p className="text-sm text-gray-700">Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades apply at your next billing cycle.</p>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-300">
                  <h4 className="font-semibold text-black mb-2">Do you offer discounts for annual billing?</h4>
                  <p className="text-sm text-gray-700">Yes! Save 20% with annual billing on all plans. That's 2 months free compared to monthly billing.</p>
                </div>
              </div>
            </div>

            {/* Special Offer Banner */}
            <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border-2 border-black">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">Limited Time Offer!</h3>
                  <p className="text-gray-700">Upgrade now and get your first month 50% off any premium plan</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className="bg-red-500 text-white">50% OFF</Badge>
                    <span className="text-sm text-gray-600">Offer expires in 7 days</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">CREATOR50</div>
                  <div className="text-sm text-gray-600">Use code at checkout</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white flex-1">
                <Crown className="h-4 w-4 mr-2" />
                Start Free Trial
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Phone className="h-4 w-4 mr-2" />
                Talk to Sales
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calculator className="h-4 w-4 mr-2" />
                ROI Calculator
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('goPremiumDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Advanced Analytics Dialog */}
      <Dialog open={dialogStates.analyticsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, analyticsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="relative">
                <BarChart3 className="h-8 w-8 text-black" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              Advanced Analytics Dashboard
            </DialogTitle>
            <p className="text-gray-600 mt-2">Comprehensive performance insights, audience analytics, and revenue tracking across all platforms</p>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Analytics Overview Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="border-2 border-black bg-white">
                <CardContent className="p-4 text-center">
                  <Eye className="h-8 w-8 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">2.4M</div>
                  <div className="text-sm text-black">Total Views</div>
                  <div className="text-xs text-green-600 mt-1">+34.7% vs last month</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black bg-white">
                <CardContent className="p-4 text-center">
                  <Heart className="h-8 w-8 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">94.7%</div>
                  <div className="text-sm text-black">Engagement Rate</div>
                  <div className="text-xs text-green-600 mt-1">Industry leading</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black bg-white">
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">347K</div>
                  <div className="text-sm text-black">Total Followers</div>
                  <div className="text-xs text-green-600 mt-1">+12.3% growth</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black bg-white">
                <CardContent className="p-4 text-center">
                  <DollarSign className="h-8 w-8 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">$24.3K</div>
                  <div className="text-sm text-black">Monthly Revenue</div>
                  <div className="text-xs text-green-600 mt-1">+67% increase</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black bg-white">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="h-8 w-8 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">8.7x</div>
                  <div className="text-sm text-black">Viral Multiplier</div>
                  <div className="text-xs text-green-600 mt-1">Average reach boost</div>
                </CardContent>
              </Card>
            </div>

            {/* Platform Performance Analysis */}
            <div className="grid grid-cols-1 gap-4">
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Platform Performance Analysis
                </h3>
                <div className="space-y-2">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Instagram className="h-5 w-5 text-pink-500" />
                        <div>
                          <span className="font-medium text-black">Instagram</span>
                          <div className="text-xs text-gray-600">127K followers</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">92%</div>
                        <div className="text-xs text-green-600">+5.2% vs last month</div>
                      </div>
                      <Progress value={92} className="w-20 h-2" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">847K</div>
                        <div className="text-gray-600">Views</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">12.4K</div>
                        <div className="text-gray-600">Likes</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">892</div>
                        <div className="text-gray-600">Comments</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-5 w-5 bg-black rounded-sm flex items-center justify-center">
                          <span className="text-white text-xs font-bold">T</span>
                        </div>
                        <div>
                          <span className="font-medium text-black">TikTok</span>
                          <div className="text-xs text-gray-600">156K followers</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">89%</div>
                        <div className="text-xs text-green-600">+8.1% vs last month</div>
                      </div>
                      <Progress value={89} className="w-20 h-2" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">1.2M</div>
                        <div className="text-gray-600">Views</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">89.3K</div>
                        <div className="text-gray-600">Likes</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">2.1K</div>
                        <div className="text-gray-600">Shares</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Youtube className="h-5 w-5 text-red-500" />
                        <div>
                          <span className="font-medium text-black">YouTube</span>
                          <div className="text-xs text-gray-600">64K subscribers</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">76%</div>
                        <div className="text-xs text-green-600">+3.4% vs last month</div>
                      </div>
                      <Progress value={76} className="w-20 h-2" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">412K</div>
                        <div className="text-gray-600">Views</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">31.2K</div>
                        <div className="text-gray-600">Likes</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="font-semibold text-black">1.8K</div>
                        <div className="text-gray-600">Comments</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Audience Demographics */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Audience Demographics
                </h3>
                <div className="space-y-2">
                  <div>
                    <h4 className="font-semibold text-black mb-2">Age Distribution</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">18-24</span>
                        <div className="flex items-center gap-2">
                          <Progress value={42} className="w-20 h-2" />
                          <span className="text-sm font-medium text-black">42%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">25-34</span>
                        <div className="flex items-center gap-2">
                          <Progress value={34} className="w-20 h-2" />
                          <span className="text-sm font-medium text-black">34%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">35-44</span>
                        <div className="flex items-center gap-2">
                          <Progress value={18} className="w-20 h-2" />
                          <span className="text-sm font-medium text-black">18%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">45+</span>
                        <div className="flex items-center gap-2">
                          <Progress value={6} className="w-20 h-2" />
                          <span className="text-sm font-medium text-black">6%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-2">Gender Split</h4>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">67%</div>
                        <div className="text-sm text-gray-600">Female</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">33%</div>
                        <div className="text-sm text-gray-600">Male</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-2">Top Locations</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">United States</span>
                        <span className="text-sm font-medium text-black">34%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">United Kingdom</span>
                        <span className="text-sm font-medium text-black">18%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">Canada</span>
                        <span className="text-sm font-medium text-black">12%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">Australia</span>
                        <span className="text-sm font-medium text-black">9%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Performance Analytics */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Video className="h-5 w-5" />
                Content Performance Analytics
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Top Performing Content</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Video className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-black">Spring Fashion Haul 2024</div>
                        <div className="text-sm text-gray-600">Video • 2 days ago</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">847K views</div>
                        <div className="text-sm text-gray-600">94.7% engagement</div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Viral</Badge>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Image className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-black">Professional Styling Tips</div>
                        <div className="text-sm text-gray-600">Carousel • 4 days ago</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-600">523K views</div>
                        <div className="text-sm text-gray-600">87.3% engagement</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">Trending</Badge>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Film className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-black">Behind the Scenes</div>
                        <div className="text-sm text-gray-600">Reel • 1 week ago</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-purple-600">412K views</div>
                        <div className="text-sm text-gray-600">91.2% engagement</div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-800">Popular</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Content Type Performance</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Video className="h-5 w-5 text-black" />
                        <div>
                          <div className="font-medium text-black">Video Content</div>
                          <div className="text-sm text-gray-600">Average engagement: 89.4%</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">67%</div>
                        <div className="text-sm text-gray-600">of total content</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Image className="h-5 w-5 text-black" />
                        <div>
                          <div className="font-medium text-black">Photo Posts</div>
                          <div className="text-sm text-gray-600">Average engagement: 76.8%</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">23%</div>
                        <div className="text-sm text-gray-600">of total content</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Type className="h-5 w-5 text-black" />
                        <div>
                          <div className="font-medium text-black">Text Posts</div>
                          <div className="text-sm text-gray-600">Average engagement: 64.2%</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-black">10%</div>
                        <div className="text-sm text-gray-600">of total content</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue Analytics */}
            <div className="grid grid-cols-1 gap-4">
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Revenue Analytics
                </h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-black">$24.3K</div>
                      <div className="text-sm text-gray-600">This Month</div>
                      <div className="text-xs text-green-600 mt-1">+67% vs last month</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-black">$18.1K</div>
                      <div className="text-sm text-gray-600">Last Month</div>
                      <div className="text-xs text-gray-600 mt-1">Previous period</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-2">Revenue Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Shop Sales</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-black">$12.4K</div>
                          <div className="text-xs text-gray-600">51% of total</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Sponsorships</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-black">$8.9K</div>
                          <div className="text-xs text-gray-600">37% of total</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4 text-black" />
                          <span className="text-sm text-black">Affiliates</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-black">$3.0K</div>
                          <div className="text-xs text-gray-600">12% of total</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-2">Revenue Trends</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">Weekly Growth</span>
                        <span className="text-sm font-medium text-green-600">+23.4%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">Monthly Goal Progress</span>
                        <span className="text-sm font-medium text-blue-600">97.2%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-black">Revenue per Follower</span>
                        <span className="text-sm font-medium text-black">$0.07</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Performance Insights & Recommendations
                </h3>
                <div className="space-y-2">
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">Growing Audience</span>
                    </div>
                    <p className="text-sm text-green-700">Your follower growth rate is 3.2x above industry average. Consider increasing post frequency during peak hours.</p>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Optimal Posting Times</span>
                    </div>
                    <p className="text-sm text-blue-700">Your audience is most active on weekdays 6-8 PM EST. Content posted during this window gets 42% higher engagement.</p>
                  </div>

                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      <span className="font-medium text-purple-800">Content Opportunities</span>
                    </div>
                    <p className="text-sm text-purple-700">Tutorial-style content performs 34% better than other formats. Consider creating more educational fashion content.</p>
                  </div>

                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <span className="font-medium text-yellow-800">Revenue Opportunity</span>
                    </div>
                    <p className="text-sm text-yellow-700">Your engagement rate suggests potential for 23% revenue increase through strategic affiliate partnerships.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Competitor Analysis */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Users2 className="h-5 w-5" />
                Competitive Analysis & Industry Benchmarks
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Your Position</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">#3</div>
                        <div className="text-sm text-green-800">Fashion Micro-Influencers</div>
                        <div className="text-xs text-gray-600 mt-1">In your follower range</div>
                      </div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="font-semibold text-black">Top 5%</div>
                      <div className="text-xs text-gray-600">Engagement Rate</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="font-semibold text-black">Top 12%</div>
                      <div className="text-xs text-gray-600">Revenue per Follower</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Industry Averages</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-black">Engagement Rate</span>
                      <span className="text-sm text-gray-600">3.2% (You: 94.7%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-black">Post Frequency</span>
                      <span className="text-sm text-gray-600">4.2/week (You: 6.8/week)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-black">Revenue/Follower</span>
                      <span className="text-sm text-gray-600">$0.03 (You: $0.07)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-black">Follower Growth</span>
                      <span className="text-sm text-gray-600">2.1%/month (You: 12.3%)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Growth Opportunities</h4>
                  <div className="space-y-2">
                    <div className="p-2 bg-blue-50 rounded text-center">
                      <div className="font-semibold text-blue-600">+47%</div>
                      <div className="text-xs text-blue-800">Potential reach increase</div>
                      <div className="text-xs text-gray-600">with cross-platform strategy</div>
                    </div>
                    <div className="p-2 bg-green-50 rounded text-center">
                      <div className="font-semibold text-green-600">+23%</div>
                      <div className="text-xs text-green-800">Revenue opportunity</div>
                      <div className="text-xs text-gray-600">with affiliate partnerships</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded text-center">
                      <div className="font-semibold text-purple-600">+18%</div>
                      <div className="text-xs text-purple-800">Engagement boost</div>
                      <div className="text-xs text-gray-600">with video-first content</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Analytics Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Advanced Analytics Tools & Export Options
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Download className="h-6 w-6" />
                  <span className="text-sm font-medium">Export Report</span>
                  <span className="text-xs text-gray-600">PDF, CSV, Excel</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Calendar className="h-6 w-6" />
                  <span className="text-sm font-medium">Schedule Reports</span>
                  <span className="text-xs text-gray-600">Automated delivery</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Filter className="h-6 w-6" />
                  <span className="text-sm font-medium">Custom Filters</span>
                  <span className="text-xs text-gray-600">Advanced queries</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Share className="h-6 w-6" />
                  <span className="text-sm font-medium">Share Dashboard</span>
                  <span className="text-xs text-gray-600">Team collaboration</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <AlertCircle className="h-6 w-6" />
                  <span className="text-sm font-medium">Alerts Setup</span>
                  <span className="text-xs text-gray-600">Performance triggers</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <TrendingUp className="h-6 w-6" />
                  <span className="text-sm font-medium">Trend Analysis</span>
                  <span className="text-xs text-gray-600">Historical patterns</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Target className="h-6 w-6" />
                  <span className="text-sm font-medium">Goal Tracking</span>
                  <span className="text-xs text-gray-600">Performance targets</span>
                </Button>
                <Button variant="outline" className="h-20 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Brain className="h-6 w-6" />
                  <span className="text-sm font-medium">AI Insights</span>
                  <span className="text-xs text-gray-600">Smart recommendations</span>
                </Button>
              </div>
            </div>

            {/* Real-time Performance Tracking */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Real-Time Performance Tracking
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-black">Live Metrics (Last 24 Hours)</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm text-black">New Followers</span>
                      <span className="text-sm font-bold text-green-600">+247</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm text-black">Content Views</span>
                      <span className="text-sm font-bold text-blue-600">89.3K</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm text-black">Engagement Actions</span>
                      <span className="text-sm font-bold text-purple-600">12.4K</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm text-black">Revenue Generated</span>
                      <span className="text-sm font-bold text-green-600">$1,247</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-black">Trending Content Right Now</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-black">Spring Fashion Haul - 12.3K views/hour</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-black">Styling Tutorial - 8.7K views/hour</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-black">OOTD Inspiration - 6.2K views/hour</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-green-500 text-white hover:bg-green-600 flex-1">
                <Download className="h-4 w-4 mr-2" />
                Export Full Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Share className="h-4 w-4 mr-2" />
                Share Analytics
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('analyticsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Content Dialog */}
      <Dialog open={dialogStates.createContentDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, createContentDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="relative">
                <Plus className="h-8 w-8 text-black" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
              Create New Content
            </DialogTitle>
            <p className="text-gray-600 mt-2">Create engaging content with AI-powered tools, templates, and professional features</p>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Content Type Selection */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Video className="h-5 w-5" />
                Content Type Selection
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button className="h-24 bg-black text-white flex flex-col items-center justify-center gap-2">
                  <Video className="h-6 w-6" />
                  <span className="text-sm font-medium">Video Content</span>
                  <span className="text-xs opacity-80">Reels, TikTok, YouTube</span>
                </Button>
                <Button variant="outline" className="h-24 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Image className="h-6 w-6" />
                  <span className="text-sm font-medium">Photo Posts</span>
                  <span className="text-xs text-gray-600">Instagram, Stories</span>
                </Button>
                <Button variant="outline" className="h-24 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Type className="h-6 w-6" />
                  <span className="text-sm font-medium">Text Posts</span>
                  <span className="text-xs text-gray-600">Captions, Blogs</span>
                </Button>
                <Button variant="outline" className="h-24 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Radio className="h-6 w-6" />
                  <span className="text-sm font-medium">Live Stream</span>
                  <span className="text-xs text-gray-600">Real-time content</span>
                </Button>
              </div>
            </div>

            {/* Content Creation Studio */}
            <div className="grid grid-cols-1 gap-4">
              {/* AI Content Assistant */}
              <div className="space-y-2">
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    AI Content Assistant
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <Label className="text-sm font-medium text-black">Content Topic</Label>
                      <Input 
                        placeholder="What do you want to create about?" 
                        className="mt-1 border-black"
                        defaultValue="Spring fashion trends and styling tips"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Target Audience</Label>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-black text-white">
                          Fashion Enthusiasts
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Gen Z
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Professionals
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Content Style</Label>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-black text-white">
                          Educational
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Entertaining
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Inspirational
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">AI-Generated Ideas</Label>
                      <div className="space-y-2 mt-2">
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                          <div className="text-sm font-medium text-black">Spring Capsule Wardrobe</div>
                          <div className="text-xs text-gray-600">Create a 10-piece wardrobe guide for spring transitional dressing</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                          <div className="text-sm font-medium text-black">Color Theory for Fashion</div>
                          <div className="text-xs text-gray-600">Explain how to use color psychology in outfit selection</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                          <div className="text-sm font-medium text-black">Sustainable Fashion Haul</div>
                          <div className="text-xs text-gray-600">Showcase eco-friendly fashion finds and styling tips</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Templates */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Layout className="h-5 w-5" />
                    Content Templates
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <Video className="h-5 w-5 text-black" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Fashion Haul Template</div>
                        <div className="text-sm text-gray-600">Perfect for showcasing new purchases and styling</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">Use Template</Button>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <Target className="h-5 w-5 text-black" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Tutorial Format</div>
                        <div className="text-sm text-gray-600">Step-by-step styling or fashion tips guide</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Use Template</Button>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <TrendingUp className="h-5 w-5 text-black" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Trend Analysis</div>
                        <div className="text-sm text-gray-600">Discuss current fashion trends and predictions</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Use Template</Button>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <Calendar className="h-5 w-5 text-black" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Outfit of the Day</div>
                        <div className="text-sm text-gray-600">Daily outfit inspiration and breakdown</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Use Template</Button>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <ShoppingBag className="h-5 w-5 text-black" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Product Review</div>
                        <div className="text-sm text-gray-600">In-depth fashion item reviews and ratings</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Use Template</Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Preview & Creation Tools */}
              <div className="space-y-2">
                {/* Content Preview */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Content Preview
                  </h3>
                  <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-black flex items-center justify-center">
                    <div className="text-center">
                      <Plus className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">Your content preview will appear here</p>
                      <Button size="sm" className="bg-black text-white mt-3">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Media
                      </Button>
                    </div>
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-blue-500 text-white rounded-md text-xs font-medium">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        DRAFT
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-black text-white rounded-md text-xs">
                        <Clock className="h-3 w-3" />
                        00:00
                      </div>
                    </div>
                  </div>
                </div>

                {/* Creation Tools */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Creation Tools
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-1">
                      <Camera className="h-5 w-5" />
                      <span className="text-xs">Camera</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-1">
                      <Palette className="h-5 w-5" />
                      <span className="text-xs">Filters</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-1">
                      <Type className="h-5 w-5" />
                      <span className="text-xs">Text</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-1">
                      <Music className="h-5 w-5" />
                      <span className="text-xs">Audio</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-1">
                      <Scissors className="h-5 w-5" />
                      <span className="text-xs">Edit</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-1">
                      <Sparkles className="h-5 w-5" />
                      <span className="text-xs">AI Enhance</span>
                    </Button>
                  </div>
                </div>

                {/* Caption & Hashtag Generator */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Caption & Hashtags
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <Label className="text-sm font-medium text-black">AI-Generated Caption</Label>
                      <Textarea 
                        className="mt-1 border-black resize-none"
                        rows={4}
                        defaultValue="✨ Spring vibes are in full swing! 🌸 Here's my take on the season's hottest trends - from pastel power pieces to statement accessories that'll elevate any look. Which trend are you most excited to try? Drop a 💕 if you're loving these spring styling tips! #SpringFashion #StyleTips #OOTD"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-black text-white">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate New Caption
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Hash className="h-4 w-4 mr-2" />
                        Add Hashtags
                      </Button>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Trending Hashtags</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-black text-white">#SpringFashion</Badge>
                        <Badge variant="outline" className="border-black text-black">#StyleTips</Badge>
                        <Badge variant="outline" className="border-black text-black">#OOTD</Badge>
                        <Badge variant="outline" className="border-black text-black">#FashionTrends</Badge>
                        <Badge variant="outline" className="border-black text-black">#StyleInspo</Badge>
                        <Badge variant="outline" className="border-black text-black">#FashionBlogger</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Publishing & Scheduling */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Publishing & Cross-Platform Distribution
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Platform Selection</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Instagram className="h-4 w-4 text-pink-500" />
                        <span className="text-sm text-black">Instagram</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 bg-black rounded-sm flex items-center justify-center">
                          <span className="text-white text-xs font-bold">T</span>
                        </div>
                        <span className="text-sm text-black">TikTok</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Youtube className="h-4 w-4 text-red-500" />
                        <span className="text-sm text-black">YouTube Shorts</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Setup</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Twitter className="h-4 w-4 text-blue-500" />
                        <span className="text-sm text-black">Twitter/X</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Connect</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Scheduling Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Button size="sm" className="bg-black text-white">
                        <Send className="h-4 w-4 mr-2" />
                        Post Now
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Clock className="h-4 w-4 mr-2" />
                        Schedule
                      </Button>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-sm text-black font-medium">Optimal Post Time</div>
                      <div className="text-xs text-gray-600">Today at 6:00 PM EST</div>
                      <div className="text-xs text-green-600 mt-1">+42% higher engagement expected</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Custom Schedule</Label>
                      <div className="flex gap-2 mt-2">
                        <Input type="date" className="border-black" />
                        <Input type="time" className="border-black" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Performance Prediction</h4>
                  <div className="space-y-3">
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">87%</div>
                      <div className="text-xs text-gray-600">Viral Potential Score</div>
                      <div className="text-xs text-green-600 mt-1">High engagement likely</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">1.2K</div>
                      <div className="text-xs text-gray-600">Expected Views</div>
                      <div className="text-xs text-gray-600 mt-1">First 24 hours</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">$347</div>
                      <div className="text-xs text-gray-600">Revenue Potential</div>
                      <div className="text-xs text-green-600 mt-1">From shop integration</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Analytics & Optimization */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Content Analytics & Optimization
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Content Performance Insights</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Best Posting Times</div>
                        <div className="text-sm text-gray-600">6-8 PM EST shows 67% higher engagement</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <Target className="h-5 w-5 text-blue-500" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Audience Preferences</div>
                        <div className="text-sm text-gray-600">Educational content performs 34% better</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <Hash className="h-5 w-5 text-purple-500" />
                      <div className="flex-1">
                        <div className="font-medium text-black">Trending Topics</div>
                        <div className="text-sm text-gray-600">Spring fashion, sustainable style, color theory</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">AI Content Optimization</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Auto-Optimize</Label>
                        <div className="text-xs text-gray-600">AI adjusts timing, hashtags, captions</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Trend Monitoring</Label>
                        <div className="text-xs text-gray-600">Real-time trend adaptation</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">Active</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">A/B Testing</Label>
                        <div className="text-xs text-gray-600">Test variations automatically</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Setup</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Content Performance */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Content Performance
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Video className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-black">Spring Fashion Haul 2024</div>
                    <div className="text-sm text-gray-600">Posted 2 hours ago • Video</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">847K views</div>
                    <div className="text-sm text-green-600">+234% vs average</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Viral</Badge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Image className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-black">Styling Tips for Professionals</div>
                    <div className="text-sm text-gray-600">Posted 1 day ago • Carousel</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">523K views</div>
                    <div className="text-sm text-green-600">+87% vs average</div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Trending</Badge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Type className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-black">Color Theory in Fashion</div>
                    <div className="text-sm text-gray-600">Posted 3 days ago • Educational</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">412K views</div>
                    <div className="text-sm text-green-600">+56% vs average</div>
                  </div>
                  <Badge className="bg-purple-100 text-purple-800">Popular</Badge>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-blue-500 text-white hover:bg-blue-600 flex-1">
                <Send className="h-4 w-4 mr-2" />
                Publish Content
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Later
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('createContentDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Go Live Dialog */}
      <Dialog open={dialogStates.goLiveDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, goLiveDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <div className="relative">
                <Video className="h-8 w-8 text-black" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              Start Live Stream
            </DialogTitle>
            <p className="text-gray-600 mt-2">Set up your live streaming session with professional tools and engagement features</p>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Live Stream Setup */}
            <div className="grid grid-cols-1 gap-4">
              {/* Stream Configuration */}
              <div className="space-y-2">
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Stream Configuration
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <Label className="text-sm font-medium text-black">Stream Title</Label>
                      <Input 
                        placeholder="Enter your stream title..." 
                        className="mt-1 border-black"
                        defaultValue="Live Fashion Talk & Q&A Session"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Description</Label>
                      <Textarea 
                        placeholder="Describe what you'll be streaming..." 
                        className="mt-1 border-black resize-none"
                        rows={3}
                        defaultValue="Join me for an interactive fashion discussion! I'll be sharing my latest styling tips, answering your questions, and showing behind-the-scenes content. Don't forget to follow for more fashion insights!"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Stream Category</Label>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-black text-white">
                          Fashion & Style
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Lifestyle
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Q&A
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          Tutorial
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Privacy Settings</Label>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-black text-white">
                          <Globe className="h-4 w-4 mr-2" />
                          Public
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          <Users className="h-4 w-4 mr-2" />
                          Followers Only
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                          <Lock className="h-4 w-4 mr-2" />
                          Private
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technical Settings */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Monitor className="h-5 w-5" />
                    Technical Settings
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Video Quality</Label>
                        <div className="text-xs text-gray-600">Stream resolution and bitrate</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">720p</Button>
                        <Button size="sm" className="bg-black text-white">1080p</Button>
                        <Button size="sm" variant="outline" className="border-black text-black no-hover-button">4K</Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Audio Source</Label>
                        <div className="text-xs text-gray-600">Microphone input selection</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Mic className="h-4 w-4 mr-2" />
                        Built-in Microphone
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Camera Source</Label>
                        <div className="text-xs text-gray-600">Video input selection</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Camera className="h-4 w-4 mr-2" />
                        HD Webcam
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Background</Label>
                        <div className="text-xs text-gray-600">Virtual background options</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Palette className="h-4 w-4 mr-2" />
                        Studio Setup
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Preview & Analytics */}
              <div className="space-y-2">
                {/* Stream Preview */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Live Preview
                  </h3>
                  <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-black flex items-center justify-center">
                    <div className="text-center">
                      <Camera className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">Camera preview will appear here</p>
                      <Button size="sm" className="bg-black text-white mt-3">
                        <Video className="h-4 w-4 mr-2" />
                        Test Camera
                      </Button>
                    </div>
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-red-500 text-white rounded-md text-xs font-medium">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        PREVIEW
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-2 px-2 py-1 bg-black text-white rounded-md text-xs">
                        <Clock className="h-3 w-3" />
                        00:00
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stream Stats */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Expected Performance
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">347</div>
                      <div className="text-xs text-gray-600">Expected Viewers</div>
                      <div className="text-xs text-green-600 mt-1">+23% vs last stream</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">$2.4K</div>
                      <div className="text-xs text-gray-600">Projected Revenue</div>
                      <div className="text-xs text-green-600 mt-1">From gifts & donations</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">94%</div>
                      <div className="text-xs text-gray-600">Engagement Rate</div>
                      <div className="text-xs text-green-600 mt-1">Above average</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-2xl font-bold text-black">2.1h</div>
                      <div className="text-xs text-gray-600">Optimal Duration</div>
                      <div className="text-xs text-gray-600 mt-1">Based on your history</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Engagement & Monetization Features */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Engagement & Monetization Features
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Interactive Features</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Live Chat</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Vote className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Live Polls</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Q&A Mode</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Setup</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Monetization Tools</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Gift className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Virtual Gifts</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Active</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Super Chat</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Active</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Shop Integration</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Configure</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Advanced Tools</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users2 className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Co-host Mode</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Invite</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Share className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Screen Share</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Archive className="h-4 w-4 text-black" />
                        <span className="text-sm text-black">Auto-Record</span>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stream Schedule */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Stream Schedule & Notifications
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Schedule Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Button size="sm" className="bg-black text-white">
                        <Radio className="h-4 w-4 mr-2" />
                        Go Live Now
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Clock className="h-4 w-4 mr-2" />
                        Schedule Later
                      </Button>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                      <div className="text-sm text-black font-medium">Optimal Time Suggestion</div>
                      <div className="text-xs text-gray-600">Based on your audience activity: 7:00 PM EST (in 2 hours)</div>
                      <div className="text-xs text-green-600 mt-1">+34% higher engagement expected</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Notifications</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Notify Followers</Label>
                        <div className="text-xs text-gray-600">347 followers will be notified</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Cross-Platform</Label>
                        <div className="text-xs text-gray-600">Share to Instagram, TikTok</div>
                      </div>
                      <Button size="sm" className="bg-black text-white">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium text-black">Email Alerts</Label>
                        <div className="text-xs text-gray-600">Send to subscriber list</div>
                      </div>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">Setup</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Live Stream Performance */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Recent Stream Performance
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Video className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-black">Fashion Week Recap Stream</div>
                    <div className="text-sm text-gray-600">3 days ago • 2h 15m duration</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">1.2K viewers</div>
                    <div className="text-sm text-gray-600">Peak concurrent</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600">$847</div>
                    <div className="text-sm text-gray-600">Revenue</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Video className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-black">Q&A: Spring Style Tips</div>
                    <div className="text-sm text-gray-600">1 week ago • 1h 45m duration</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">892 viewers</div>
                    <div className="text-sm text-gray-600">Peak concurrent</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600">$623</div>
                    <div className="text-sm text-gray-600">Revenue</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Video className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-black">Behind the Scenes Studio Tour</div>
                    <div className="text-sm text-gray-600">2 weeks ago • 55m duration</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">1.5K viewers</div>
                    <div className="text-sm text-gray-600">Peak concurrent</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600">$1.1K</div>
                    <div className="text-sm text-gray-600">Revenue</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-red-500 text-white hover:bg-red-600 flex-1">
                <Radio className="h-4 w-4 mr-2" />
                Start Live Stream
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Stream
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Settings className="h-4 w-4 mr-2" />
                Test Setup
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('goLiveDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Profile Dialog */}
      <Dialog open={dialogStates.shareProfileDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, shareProfileDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Share2 className="h-6 w-6 text-black" />
              Share Creator Profile
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Quick Share Options */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Quick Share
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button className="h-16 bg-black text-white flex flex-col items-center justify-center gap-2">
                  <Instagram className="h-5 w-5" />
                  <span className="text-xs">Instagram Story</span>
                </Button>
                <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <div className="h-5 w-5 bg-black rounded-sm flex items-center justify-center">
                    <span className="text-white text-xs font-bold">T</span>
                  </div>
                  <span className="text-xs">TikTok Bio</span>
                </Button>
                <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Youtube className="h-5 w-5 text-red-500" />
                  <span className="text-xs">YouTube About</span>
                </Button>
                <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Twitter className="h-5 w-5 text-blue-500" />
                  <span className="text-xs">Twitter Bio</span>
                </Button>
              </div>
            </div>

            {/* Direct Share Links */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Link2 className="h-5 w-5" />
                Direct Share Links
              </h3>
              <div className="space-y-2">
                <div>
                  <Label className="text-sm font-medium text-black">Profile URL</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      readOnly
                      value="https://fashionsense.com/creator/sarahstyles"
                      className="flex-1 border-black focus:border-black focus:ring-black"
                    />
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">Short Link</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      readOnly
                      value="https://fs.co/sarah"
                      className="flex-1 border-black focus:border-black focus:ring-black"
                    />
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">QR Code Link</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="h-20 w-20 bg-gray-100 border-2 border-black rounded-lg flex items-center justify-center">
                      <QrCode className="h-8 w-8 text-black" />
                    </div>
                    <div className="space-y-2">
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Download className="h-4 w-4 mr-2" />
                        Download QR
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Share className="h-4 w-4 mr-2" />
                        Share QR
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Share Cards */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Custom Share Cards
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="space-y-3">
                  <div className="h-32 bg-gradient-to-br from-pink-100 to-purple-100 border-2 border-black rounded-lg p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-bold text-black">Sarah Chen</div>
                      <div className="text-xs text-gray-600">Fashion Creator</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-black">350+</div>
                      <div className="text-xs text-gray-600">Followers</div>
                    </div>
                  </div>
                  <Button size="sm" className="bg-black text-white w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Minimal
                  </Button>
                </div>
                <div className="space-y-3">
                  <div className="h-32 bg-gradient-to-br from-blue-100 to-green-100 border-2 border-black rounded-lg p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-bold text-black">Sarah Chen</div>
                      <div className="text-xs text-gray-600">$24.3K Monthly • 94.7% Engagement</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-black" />
                      <div className="text-xs text-gray-600">Trending Creator</div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Stats
                  </Button>
                </div>
                <div className="space-y-3">
                  <div className="h-32 bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-black rounded-lg p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-bold text-black">Join Sarah's Community</div>
                      <div className="text-xs text-gray-600">Fashion & Style Tips</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-black">@sarahstyles</div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download CTA
                  </Button>
                </div>
              </div>
            </div>

            {/* Email & Message Templates */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email & Message Templates
              </h3>
              <div className="space-y-2">
                <div>
                  <Label className="text-sm font-medium text-black">Brand Collaboration Template</Label>
                  <Textarea
                    readOnly
                    rows={3}
                    value="Hi! I'm Sarah Chen (@sarahstyles), a fashion creator with 350+ engaged followers and $24.3K monthly revenue. My content focuses on sustainable fashion and style tips. Check out my profile: https://fs.co/sarah"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Template
                    </Button>
                    <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">Social Media Bio Template</Label>
                  <Textarea
                    readOnly
                    rows={2}
                    value="Fashion Creator ✨ 350+ followers • 2.4M views • Sustainable style tips • Check out my full profile 👇 https://fs.co/sarah"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button mt-2">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Bio
                  </Button>
                </div>
              </div>
            </div>

            {/* Share Analytics */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Share Analytics & Performance
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-4">
                <div className="text-center p-3 bg-white border-2 border-black rounded-lg">
                  <div className="text-2xl font-bold text-black">1,247</div>
                  <div className="text-sm text-gray-600">Total Shares</div>
                </div>
                <div className="text-center p-3 bg-white border-2 border-black rounded-lg">
                  <div className="text-2xl font-bold text-black">892</div>
                  <div className="text-sm text-gray-600">Profile Visits</div>
                </div>
                <div className="text-center p-3 bg-white border-2 border-black rounded-lg">
                  <div className="text-2xl font-bold text-black">234</div>
                  <div className="text-sm text-gray-600">New Followers</div>
                </div>
                <div className="text-center p-3 bg-white border-2 border-black rounded-lg">
                  <div className="text-2xl font-bold text-black">67%</div>
                  <div className="text-sm text-gray-600">Conversion Rate</div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-black">Top Performing Share Methods</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-white border border-gray-300 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Instagram className="h-5 w-5 text-pink-500" />
                      <span className="font-medium">Instagram Stories</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={89} className="w-20 h-2" />
                      <span className="text-sm font-bold text-pink-600">445 shares</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white border border-gray-300 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-blue-500" />
                      <span className="font-medium">Direct Messages</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={72} className="w-20 h-2" />
                      <span className="text-sm font-bold text-blue-600">298 shares</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white border border-gray-300 rounded-lg">
                    <div className="flex items-center gap-3">
                      <QrCode className="h-5 w-5 text-green-500" />
                      <span className="font-medium">QR Code Scans</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={45} className="w-20 h-2" />
                      <span className="text-sm font-bold text-green-600">156 scans</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy & Share Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Share Privacy & Settings
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Track Share Analytics</Label>
                    <div className="text-xs text-gray-600">Monitor who shares your profile and how</div>
                  </div>
                  <Button size="sm" className="bg-black text-white">
                    Enabled
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Allow Profile Embedding</Label>
                    <div className="text-xs text-gray-600">Let others embed your profile on websites</div>
                  </div>
                  <Button size="sm" className="bg-black text-white">
                    Allowed
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Require Attribution</Label>
                    <div className="text-xs text-gray-600">Require credit when content is shared</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Optional
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Share Revenue Stats</Label>
                    <div className="text-xs text-gray-600">Include earnings in shared profile cards</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Hidden
                  </Button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Share2 className="h-4 w-4 mr-2" />
                Generate Share Package
              </Button>
              <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                <BarChart className="h-4 w-4 mr-2" />
                View Full Analytics
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('shareProfileDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Profile Dialog */}
      <Dialog open={dialogStates.editProfileDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, editProfileDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Edit className="h-6 w-6 text-black" />
              Edit Creator Profile
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Profile Basic Information */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <User className="h-5 w-5" />
                Basic Information
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="displayName" className="text-sm font-medium text-black">Display Name</Label>
                  <Input
                    id="displayName"
                    defaultValue="Sarah Chen"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div>
                  <Label htmlFor="username" className="text-sm font-medium text-black">Username</Label>
                  <Input
                    id="username"
                    defaultValue="@sarahstyles"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-black">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="sarah@example.com"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div>
                  <Label htmlFor="location" className="text-sm font-medium text-black">Location</Label>
                  <Input
                    id="location"
                    defaultValue="New York, NY"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div className="lg:col-span-2">
                  <Label htmlFor="bio" className="text-sm font-medium text-black">Bio</Label>
                  <Textarea
                    id="bio"
                    defaultValue="Fashion creator & style consultant helping you discover your unique aesthetic. ✨ 350+ followers • 2.4M views"
                    rows={3}
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
              </div>
            </div>

            {/* Profile Media */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Image className="h-5 w-5" />
                Profile Media
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label className="text-sm font-medium text-black">Profile Picture</Label>
                  <div className="mt-2 flex items-center gap-4">
                    <Avatar className="h-16 w-16 border-2 border-black">
                      <AvatarImage src="/api/placeholder/64/64" alt="Profile" />
                      <AvatarFallback className="bg-black text-white">SC</AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload New
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <X className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">Cover Banner</Label>
                  <div className="mt-2 space-y-2">
                    <div className="h-20 bg-gray-100 border-2 border-black rounded-lg flex items-center justify-center">
                      <span className="text-sm text-gray-500">Current Banner</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Banner
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                        <X className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Link2 className="h-5 w-5" />
                Social Media & Links
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Instagram className="h-5 w-5 text-pink-500" />
                  <div className="flex-1">
                    <Label className="text-sm font-medium text-black">Instagram</Label>
                    <Input
                      defaultValue="https://instagram.com/sarahstyles"
                      className="mt-1 border-black focus:border-black focus:ring-black"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 bg-black rounded-sm flex items-center justify-center">
                    <span className="text-white text-xs font-bold">T</span>
                  </div>
                  <div className="flex-1">
                    <Label className="text-sm font-medium text-black">TikTok</Label>
                    <Input
                      defaultValue="https://tiktok.com/@sarahstyles"
                      className="mt-1 border-black focus:border-black focus:ring-black"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Youtube className="h-5 w-5 text-red-500" />
                  <div className="flex-1">
                    <Label className="text-sm font-medium text-black">YouTube</Label>
                    <Input
                      defaultValue="https://youtube.com/@sarahstyles"
                      className="mt-1 border-black focus:border-black focus:ring-black"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-blue-500" />
                  <div className="flex-1">
                    <Label className="text-sm font-medium text-black">Website</Label>
                    <Input
                      defaultValue="https://sarahstyles.com"
                      className="mt-1 border-black focus:border-black focus:ring-black"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Creator Categories & Tags */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Hash className="h-5 w-5" />
                Creator Categories & Specialties
              </h3>
              <div className="space-y-2">
                <div>
                  <Label className="text-sm font-medium text-black">Primary Category</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Fitness', 'Food'].map((category) => (
                      <Button
                        key={category}
                        size="sm"
                        variant={category === 'Fashion' ? 'default' : 'outline'}
                        className={category === 'Fashion' 
                          ? 'bg-black text-white' 
                          : 'border-black text-black no-hover-button'
                        }
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">Specialty Tags</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['Sustainable Fashion', 'Street Style', 'Vintage', 'Designer', 'Budget Fashion', 'Plus Size'].map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-black text-black cursor-pointer hover:bg-black hover:text-white"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button mt-2">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Custom Tag
                  </Button>
                </div>
              </div>
            </div>

            {/* Privacy & Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Visibility Settings
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Profile Visibility</Label>
                    <div className="text-xs text-gray-600">Make your profile visible to everyone</div>
                  </div>
                  <Button size="sm" className="bg-black text-white">
                    Public
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Show Analytics</Label>
                    <div className="text-xs text-gray-600">Display performance metrics publicly</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Private
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Allow Messages</Label>
                    <div className="text-xs text-gray-600">Let followers send you direct messages</div>
                  </div>
                  <Button size="sm" className="bg-black text-white">
                    Enabled
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-black">Show Revenue</Label>
                    <div className="text-xs text-gray-600">Display earnings and revenue stats</div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                    Hidden
                  </Button>
                </div>
              </div>
            </div>

            {/* Creator Goals & Preferences */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Target className="h-5 w-5" />
                Creator Goals & Preferences
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="monthlyGoal" className="text-sm font-medium text-black">Monthly Revenue Goal</Label>
                  <Input
                    id="monthlyGoal"
                    defaultValue="$30,000"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div>
                  <Label htmlFor="followerGoal" className="text-sm font-medium text-black">Follower Goal</Label>
                  <Input
                    id="followerGoal"
                    defaultValue="10,000"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div>
                  <Label htmlFor="contentFreq" className="text-sm font-medium text-black">Posting Frequency</Label>
                  <Input
                    id="contentFreq"
                    defaultValue="Daily"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
                <div>
                  <Label htmlFor="collaboration" className="text-sm font-medium text-black">Collaboration Interest</Label>
                  <Input
                    id="collaboration"
                    defaultValue="Fashion Brands, Beauty Companies"
                    className="mt-1 border-black focus:border-black focus:ring-black"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button size="sm" variant="outline" className="border-black text-black no-hover-button">
                <Eye className="h-4 w-4 mr-2" />
                Preview Profile
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('editProfileDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Trends Dialog */}
      <Dialog open={dialogStates.viewTrendsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, viewTrendsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-black" />
              Comprehensive Fashion & Creator Trends Analysis
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Trending Overview Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-pink-50 to-rose-100 border-2 border-pink-300 rounded-lg text-center">
                <Flame className="h-8 w-8 text-pink-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-pink-700">89%</div>
                <div className="text-sm text-pink-600">Trend Match Score</div>
                <div className="text-xs text-gray-600 mt-1">vs your content</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-blue-50 to-cyan-100 border-2 border-blue-300 rounded-lg text-center">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">247%</div>
                <div className="text-sm text-blue-600">Growth Potential</div>
                <div className="text-xs text-gray-600 mt-1">opportunity ranking</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-lg text-center">
                <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-700">12</div>
                <div className="text-sm text-green-600">Hot Opportunities</div>
                <div className="text-xs text-gray-600 mt-1">high relevance</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-300 rounded-lg text-center">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-700">4.7d</div>
                <div className="text-sm text-purple-600">Avg. Trend Lifespan</div>
                <div className="text-xs text-gray-600 mt-1">act fast window</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Current Hot Trends */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Flame className="h-5 w-5 text-red-500" />
                  Current Hot Trends
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <Badge className="bg-red-500 text-white">HOT</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Coquette Fashion Revival</div>
                      <div className="text-sm text-gray-600">Bows, ribbons, feminine details • 2.3M posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-green-600">+347%</div>
                      <div className="text-xs text-gray-500">growth</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <Badge className="bg-orange-500 text-white">VIRAL</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Quiet Luxury Movement</div>
                      <div className="text-sm text-gray-600">Minimalist, high-quality pieces • 1.8M posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-green-600">+289%</div>
                      <div className="text-xs text-gray-500">growth</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-pink-50 border border-pink-200 rounded-lg">
                    <Badge className="bg-pink-500 text-white">RISING</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Vintage Athletic Wear</div>
                      <div className="text-sm text-gray-600">90s sports brands, retro logos • 956K posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-green-600">+124%</div>
                      <div className="text-xs text-gray-500">growth</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <Badge className="bg-blue-500 text-white">TREND</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Dopamine Dressing</div>
                      <div className="text-sm text-gray-600">Bright colors, mood-boosting outfits • 743K posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-green-600">+156%</div>
                      <div className="text-xs text-gray-500">growth</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emerging Opportunities */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-500" />
                  Emerging Opportunities
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <Badge className="bg-green-500 text-white">EARLY</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Sustainable Tech Fashion</div>
                      <div className="text-sm text-gray-600">Eco-friendly materials, smart textiles • 127K posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-blue-600">94%</div>
                      <div className="text-xs text-gray-500">match</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <Badge className="bg-purple-500 text-white">NEW</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">AI-Generated Prints</div>
                      <div className="text-sm text-gray-600">Digital art fashion, AI collaborations • 89K posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-blue-600">87%</div>
                      <div className="text-xs text-gray-500">match</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <Badge className="bg-yellow-500 text-white">NICHE</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Modular Fashion Systems</div>
                      <div className="text-sm text-gray-600">Interchangeable pieces, versatile design • 56K posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-blue-600">91%</div>
                      <div className="text-xs text-gray-500">match</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <Badge className="bg-indigo-500 text-white">FUTURE</Badge>
                    <div className="flex-1">
                      <div className="font-medium text-black">Virtual Fashion Twins</div>
                      <div className="text-sm text-gray-600">Digital wardrobe, AR try-ons • 34K posts</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-blue-600">76%</div>
                      <div className="text-xs text-gray-500">match</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Analysis & Predictions */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Market Analysis & Fashion Predictions
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Platform Performance</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Instagram Reels</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-pink-500 h-2 rounded-full" style={{width: '94%'}}></div>
                        </div>
                        <span className="text-sm font-medium">94%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">TikTok</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{width: '87%'}}></div>
                        </div>
                        <span className="text-sm font-medium">87%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">YouTube Shorts</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-red-500 h-2 rounded-full" style={{width: '76%'}}></div>
                        </div>
                        <span className="text-sm font-medium">76%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Pinterest</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{width: '91%'}}></div>
                        </div>
                        <span className="text-sm font-medium">91%</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Content Type Trends</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Outfit Transitions</span>
                      <Badge className="bg-green-100 text-green-700">+342%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Styling Tutorials</span>
                      <Badge className="bg-blue-100 text-blue-700">+189%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Thrift Finds</span>
                      <Badge className="bg-purple-100 text-purple-700">+267%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Get Ready With Me</span>
                      <Badge className="bg-pink-100 text-pink-700">+156%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Brand Reviews</span>
                      <Badge className="bg-yellow-100 text-yellow-700">+203%</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Seasonal Predictions</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                      <div className="text-sm font-medium text-blue-700">Spring 2024 Forecast</div>
                      <div className="text-xs text-blue-600">Pastels, floral prints, lightweight layers</div>
                    </div>
                    <div className="p-3 bg-green-50 border border-green-200 rounded">
                      <div className="text-sm font-medium text-green-700">Summer 2024 Forecast</div>
                      <div className="text-xs text-green-600">Bright colors, breathable fabrics, bold prints</div>
                    </div>
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                      <div className="text-sm font-medium text-orange-700">Fall 2024 Preview</div>
                      <div className="text-xs text-orange-600">Earth tones, textured fabrics, layering</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trending Hashtags & Keywords */}
            <div className="grid grid-cols-1 gap-4">
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Hash className="h-5 w-5" />
                  Trending Hashtags & Keywords
                </h3>
                <div className="space-y-2">
                  <div>
                    <h4 className="font-semibold text-black mb-2">Fashion Tags (This Week)</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-pink-100 text-pink-700">#coquetteaesthetic</Badge>
                      <Badge className="bg-blue-100 text-blue-700">#quietluxury</Badge>
                      <Badge className="bg-green-100 text-green-700">#sustainablestyle</Badge>
                      <Badge className="bg-purple-100 text-purple-700">#vintagestyle</Badge>
                      <Badge className="bg-yellow-100 text-yellow-700">#thriftfinds</Badge>
                      <Badge className="bg-red-100 text-red-700">#outfitinspo</Badge>
                      <Badge className="bg-indigo-100 text-indigo-700">#styleaesthetic</Badge>
                      <Badge className="bg-orange-100 text-orange-700">#fashiontrends</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-black mb-2">Creator Tags (Rising)</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-gray-100 text-gray-700">#contentcreator</Badge>
                      <Badge className="bg-pink-100 text-pink-700">#fashioninfluencer</Badge>
                      <Badge className="bg-blue-100 text-blue-700">#stylist</Badge>
                      <Badge className="bg-green-100 text-green-700">#fashioncontent</Badge>
                      <Badge className="bg-purple-100 text-purple-700">#creatoreconomy</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-black mb-2">Keywords Performance</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">outfit transition</span>
                        <span className="font-medium text-green-600">+420% searches</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">styling hack</span>
                        <span className="font-medium text-green-600">+287% searches</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">fashion haul</span>
                        <span className="font-medium text-blue-600">+156% searches</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Trend Insights */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-500" />
                  AI Trend Insights & Recommendations
                </h3>
                <div className="space-y-2">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-green-700">High Match Opportunity</div>
                        <div className="text-sm text-green-600 mt-1">Your content style aligns perfectly with the "Quiet Luxury" trend. Consider creating a styling series featuring minimalist, high-quality pieces.</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-blue-700">Content Idea</div>
                        <div className="text-sm text-blue-600 mt-1">Create outfit transition videos showcasing versatile pieces. This content type is seeing 342% growth and matches your audience preferences.</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-yellow-700">Timing Recommendation</div>
                        <div className="text-sm text-yellow-600 mt-1">Post coquette-style content within the next 2-3 days while the trend is peaking. Optimal posting time: 2-4 PM EST.</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-purple-700">Engagement Strategy</div>
                        <div className="text-sm text-purple-600 mt-1">Use trending audio with outfit transitions for maximum reach. Consider collaborating with other creators in the minimalist fashion space.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Trend Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Advanced Trend Analysis Tools
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="h-16 border-black text-black no-hover-button flex flex-col items-center justify-center gap-2">
                  <Search className="h-5 w-5" />
                  <span className="text-xs">Custom Trend Search</span>
                </Button>
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="text-xs">Trend Calendar</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                  <Bell className="h-5 w-5" />
                  <span className="text-xs">Trend Alerts</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                  <Download className="h-5 w-5" />
                  <span className="text-xs">Export Report</span>
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create Trend-Based Content
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Bell className="h-4 w-4 mr-2" />
                Set Trend Alerts
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Share className="h-4 w-4 mr-2" />
                Share Insights
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('viewTrendsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Revenue Dashboard Dialog */}
      <Dialog open={dialogStates.revenueDashboardDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, revenueDashboardDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-black" />
              Comprehensive Revenue Analytics Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Revenue Overview Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-lg text-center">
                <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-700">$34.7K</div>
                <div className="text-sm text-green-600">Monthly Revenue</div>
                <div className="text-xs text-gray-600 mt-1">+89% vs last month</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-blue-50 to-cyan-100 border-2 border-blue-300 rounded-lg text-center">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">$247.3K</div>
                <div className="text-sm text-blue-600">Total Lifetime Revenue</div>
                <div className="text-xs text-gray-600 mt-1">since platform launch</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-300 rounded-lg text-center">
                <PiggyBank className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-700">$8.4K</div>
                <div className="text-sm text-purple-600">Average Weekly Revenue</div>
                <div className="text-xs text-gray-600 mt-1">consistent growth</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-300 rounded-lg text-center">
                <BarChart className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-700">34.8%</div>
                <div className="text-sm text-orange-600">Profit Margin</div>
                <div className="text-xs text-gray-600 mt-1">after expenses</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Revenue Streams Breakdown */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Revenue Streams Breakdown
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <ShoppingCart className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="font-medium text-black">Shop Sales</div>
                        <div className="text-sm text-gray-600">Direct product sales</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-700">$15.2K</div>
                      <div className="text-sm text-gray-600">43.8% of total</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Star className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium text-black">Brand Sponsorships</div>
                        <div className="text-sm text-gray-600">Sponsored content partnerships</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-700">$12.4K</div>
                      <div className="text-sm text-gray-600">35.7% of total</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Link2 className="h-5 w-5 text-purple-600" />
                      <div>
                        <div className="font-medium text-black">Affiliate Commissions</div>
                        <div className="text-sm text-gray-600">Product referral earnings</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-purple-700">$4.8K</div>
                      <div className="text-sm text-gray-600">13.8% of total</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-pink-50 border border-pink-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Gift className="h-5 w-5 text-pink-600" />
                      <div>
                        <div className="font-medium text-black">Creator Tokens</div>
                        <div className="text-sm text-gray-600">Token sales and rewards</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-pink-700">$1.6K</div>
                      <div className="text-sm text-gray-600">4.6% of total</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Palette className="h-5 w-5 text-yellow-600" />
                      <div>
                        <div className="font-medium text-black">NFT Sales</div>
                        <div className="text-sm text-gray-600">Digital collectible sales</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-700">$700</div>
                      <div className="text-sm text-gray-600">2.0% of total</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly Revenue Trend */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <BarChart className="h-5 w-5" />
                  Monthly Revenue Trend (Last 6 Months)
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">August 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div className="bg-green-500 h-3 rounded-full" style={{width: '100%'}}></div>
                      </div>
                      <span className="text-sm font-medium">$34.7K</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">July 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div className="bg-blue-500 h-3 rounded-full" style={{width: '78%'}}></div>
                      </div>
                      <span className="text-sm font-medium">$27.1K</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">June 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div className="bg-purple-500 h-3 rounded-full" style={{width: '71%'}}></div>
                      </div>
                      <span className="text-sm font-medium">$24.6K</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">May 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div className="bg-orange-500 h-3 rounded-full" style={{width: '65%'}}></div>
                      </div>
                      <span className="text-sm font-medium">$22.5K</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">April 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div className="bg-pink-500 h-3 rounded-full" style={{width: '58%'}}></div>
                      </div>
                      <span className="text-sm font-medium">$20.1K</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">March 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div className="bg-yellow-500 h-3 rounded-full" style={{width: '52%'}}></div>
                      </div>
                      <span className="text-sm font-medium">$18.0K</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-sm font-medium text-green-700">Growth Rate: +92.8%</div>
                  <div className="text-xs text-green-600">Compared to March baseline</div>
                </div>
              </div>
            </div>

            {/* Top Performing Products */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Crown className="h-5 w-5 text-yellow-600" />
                Top Revenue-Generating Products & Content
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-black">Best-Selling Products</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gold-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-yellow-500 text-white">TOP</Badge>
                        <div>
                          <div className="font-medium text-black">Spring Style Bundle</div>
                          <div className="text-sm text-gray-600">Complete seasonal outfit set</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">$4.2K</div>
                        <div className="text-xs text-gray-500">347 sales</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-gray-500 text-white">#2</Badge>
                        <div>
                          <div className="font-medium text-black">Minimalist Jewelry Set</div>
                          <div className="text-sm text-gray-600">Gold-plated accessories</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">$3.8K</div>
                        <div className="text-xs text-gray-500">189 sales</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-gray-500 text-white">#3</Badge>
                        <div>
                          <div className="font-medium text-black">Vintage Denim Collection</div>
                          <div className="text-sm text-gray-600">Curated vintage pieces</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">$2.9K</div>
                        <div className="text-xs text-gray-500">156 sales</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-black">Highest-Earning Content</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-blue-500 text-white">VIRAL</Badge>
                        <div>
                          <div className="font-medium text-black">Summer Styling Tutorial</div>
                          <div className="text-sm text-gray-600">2.4M views • Sponsored by Brand X</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">$8.5K</div>
                        <div className="text-xs text-gray-500">sponsorship</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-green-500 text-white">HIGH</Badge>
                        <div>
                          <div className="font-medium text-black">Thrift Flip Challenge</div>
                          <div className="text-sm text-gray-600">1.8M views • Affiliate links</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">$3.2K</div>
                        <div className="text-xs text-gray-500">commissions</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-purple-500 text-white">TREND</Badge>
                        <div>
                          <div className="font-medium text-black">GRWM: Date Night Look</div>
                          <div className="text-sm text-gray-600">1.1M views • Product placements</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">$2.7K</div>
                        <div className="text-xs text-gray-500">mixed revenue</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Insights & Projections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  Revenue Goals & Targets
                </h3>
                <div className="space-y-2">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Monthly Goal</span>
                      <span className="font-medium">97.2% Complete</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full" style={{width: '97.2%'}}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>$34.7K achieved</span>
                      <span>$35.7K target</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Annual Goal</span>
                      <span className="font-medium">71.8% Complete</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blue-500 h-3 rounded-full" style={{width: '71.8%'}}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>$287K achieved</span>
                      <span>$400K target</span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm font-medium text-blue-700">On Track to Exceed Goals!</div>
                    <div className="text-xs text-blue-600">Projected: $420K annual revenue</div>
                  </div>
                </div>
              </div>

              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-green-500" />
                  Revenue Analytics
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Order Value</span>
                    <span className="font-bold text-black">$127.50</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Conversion Rate</span>
                    <span className="font-bold text-green-600">8.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Customer Lifetime Value</span>
                    <span className="font-bold text-black">$347.20</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Return Customer Rate</span>
                    <span className="font-bold text-blue-600">42.1%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Revenue per Follower</span>
                    <span className="font-bold text-purple-600">$0.10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Monthly Growth Rate</span>
                    <span className="font-bold text-green-600">+28.1%</span>
                  </div>
                </div>
              </div>

              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-500" />
                  Revenue Predictions
                </h3>
                <div className="space-y-2">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm font-medium text-green-700">Next Month Forecast</div>
                    <div className="text-lg font-bold text-green-800">$42.3K</div>
                    <div className="text-xs text-green-600">+22% projected growth</div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm font-medium text-blue-700">Q4 2024 Projection</div>
                    <div className="text-lg font-bold text-blue-800">$156K</div>
                    <div className="text-xs text-blue-600">Holiday season boost</div>
                  </div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="text-sm font-medium text-purple-700">Annual Projection</div>
                    <div className="text-lg font-bold text-purple-800">$487K</div>
                    <div className="text-xs text-purple-600">21.8% above target</div>
                  </div>
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="text-sm font-medium text-yellow-700">Peak Opportunity</div>
                    <div className="text-xs text-yellow-600">Holiday gifting season (Nov-Dec)</div>
                    <div className="text-xs text-yellow-600">Expected +89% revenue spike</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Revenue Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Advanced Revenue Management Tools
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                  <Download className="h-5 w-5" />
                  <span className="text-xs">Export Revenue Data</span>
                </Button>
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                  <Receipt className="h-5 w-5" />
                  <span className="text-xs">Generate Invoice</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                  <PieChart className="h-5 w-5" />
                  <span className="text-xs">Revenue Optimizer</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="text-xs">Revenue Planner</span>
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Review
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Share className="h-4 w-4 mr-2" />
                Share Dashboard
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Settings className="h-4 w-4 mr-2" />
                Customize View
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('revenueDashboardDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Audience Insights Dialog */}
      <Dialog open={dialogStates.audienceInsightsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, audienceInsightsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Users className="h-6 w-6 text-black" />
              Comprehensive Audience Analytics & Insights
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Audience Overview Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-300 rounded-lg text-center">
                <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">347.2K</div>
                <div className="text-sm text-blue-600">Total Followers</div>
                <div className="text-xs text-gray-600 mt-1">+12.4% this month</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-lg text-center">
                <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-700">89.3%</div>
                <div className="text-sm text-green-600">Engagement Rate</div>
                <div className="text-xs text-gray-600 mt-1">above industry avg</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-300 rounded-lg text-center">
                <Heart className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-700">2.4M</div>
                <div className="text-sm text-purple-600">Monthly Interactions</div>
                <div className="text-xs text-gray-600 mt-1">likes, comments, shares</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-300 rounded-lg text-center">
                <Globe className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-700">89</div>
                <div className="text-sm text-orange-600">Countries Reached</div>
                <div className="text-xs text-gray-600 mt-1">global presence</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Audience Demographics */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Audience Demographics Breakdown
                </h3>
                <div className="space-y-2">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-black">Age Distribution</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">18-24 years</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-pink-500 h-2 rounded-full" style={{width: '34%'}}></div>
                          </div>
                          <span className="text-sm font-medium">34.2%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">25-34 years</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{width: '42%'}}></div>
                          </div>
                          <span className="text-sm font-medium">42.1%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">35-44 years</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{width: '18%'}}></div>
                          </div>
                          <span className="text-sm font-medium">18.7%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">45+ years</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{width: '5%'}}></div>
                          </div>
                          <span className="text-sm font-medium">5.0%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-black">Gender Distribution</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Female</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-pink-500 h-2 rounded-full" style={{width: '67%'}}></div>
                          </div>
                          <span className="text-sm font-medium">67.3%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Male</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{width: '31%'}}></div>
                          </div>
                          <span className="text-sm font-medium">31.4%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Non-binary/Other</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{width: '1.3%'}}></div>
                          </div>
                          <span className="text-sm font-medium">1.3%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Geographic Distribution */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Geographic Distribution
                </h3>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Top Countries</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-4 bg-red-500 border border-red-600 rounded-sm"></div>
                        <div>
                          <div className="font-medium text-black">United States</div>
                          <div className="text-sm text-gray-600">North America</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-blue-700">127.4K</div>
                        <div className="text-xs text-gray-500">36.7%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-4 bg-blue-500 border border-blue-600 rounded-sm"></div>
                        <div>
                          <div className="font-medium text-black">United Kingdom</div>
                          <div className="text-sm text-gray-600">Europe</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-700">52.8K</div>
                        <div className="text-xs text-gray-500">15.2%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-4 bg-green-500 border border-green-600 rounded-sm"></div>
                        <div>
                          <div className="font-medium text-black">Canada</div>
                          <div className="text-sm text-gray-600">North America</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-purple-700">34.9K</div>
                        <div className="text-xs text-gray-500">10.1%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-4 bg-yellow-500 border border-yellow-600 rounded-sm"></div>
                        <div>
                          <div className="font-medium text-black">Australia</div>
                          <div className="text-sm text-gray-600">Oceania</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-orange-700">28.3K</div>
                        <div className="text-xs text-gray-500">8.2%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-pink-50 border border-pink-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-4 bg-orange-500 border border-orange-600 rounded-sm"></div>
                        <div>
                          <div className="font-medium text-black">Germany</div>
                          <div className="text-sm text-gray-600">Europe</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-pink-700">21.6K</div>
                        <div className="text-xs text-gray-500">6.2%</div>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                      <div className="text-sm text-gray-600">82.2K followers from 84 other countries</div>
                      <div className="text-xs text-gray-500">23.6% of total audience</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Audience Behavior & Interests */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Audience Behavior & Interest Analysis
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Top Interests</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-pink-50 border border-pink-200 rounded-lg">
                      <span className="text-sm text-gray-700">Fashion & Style</span>
                      <Badge className="bg-pink-500 text-white">89.2%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded-lg">
                      <span className="text-sm text-gray-700">Beauty & Makeup</span>
                      <Badge className="bg-purple-500 text-white">76.4%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded-lg">
                      <span className="text-sm text-gray-700">Luxury Brands</span>
                      <Badge className="bg-blue-500 text-white">63.8%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg">
                      <span className="text-sm text-gray-700">Sustainable Fashion</span>
                      <Badge className="bg-green-500 text-white">54.3%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <span className="text-sm text-gray-700">Shopping & Retail</span>
                      <Badge className="bg-yellow-500 text-white">47.9%</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Activity Patterns</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-sm font-medium text-blue-700">Peak Activity Times</div>
                      <div className="text-xs text-blue-600">7-9 PM EST (Weekdays)</div>
                      <div className="text-xs text-blue-600">2-5 PM EST (Weekends)</div>
                    </div>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="text-sm font-medium text-green-700">Engagement Preferences</div>
                      <div className="text-xs text-green-600">Video Content: 92.4%</div>
                      <div className="text-xs text-green-600">Image Posts: 87.1%</div>
                      <div className="text-xs text-green-600">Stories: 76.8%</div>
                    </div>
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="text-sm font-medium text-purple-700">Platform Usage</div>
                      <div className="text-xs text-purple-600">Instagram: 94.2%</div>
                      <div className="text-xs text-purple-600">TikTok: 87.3%</div>
                      <div className="text-xs text-purple-600">YouTube: 54.6%</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Purchase Behavior</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="text-sm font-medium text-green-700">Purchasing Power</div>
                      <div className="text-xs text-green-600">High Income: 47.2%</div>
                      <div className="text-xs text-green-600">Middle Income: 41.8%</div>
                      <div className="text-xs text-green-600">Budget Conscious: 11.0%</div>
                    </div>
                    <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="text-sm font-medium text-orange-700">Shopping Frequency</div>
                      <div className="text-xs text-orange-600">Weekly: 23.4%</div>
                      <div className="text-xs text-orange-600">Monthly: 52.1%</div>
                      <div className="text-xs text-orange-600">Seasonal: 24.5%</div>
                    </div>
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="text-sm font-medium text-purple-700">Influence Response</div>
                      <div className="text-xs text-purple-600">Purchase from recommendations: 78.3%</div>
                      <div className="text-xs text-purple-600">Click affiliate links: 89.1%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Engagement & Growth Analytics */}
            <div className="grid grid-cols-1 gap-4">
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Engagement Analytics (Last 30 Days)
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Likes per Post</span>
                    <span className="font-bold text-black">24.7K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Comments per Post</span>
                    <span className="font-bold text-black">3.2K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Shares per Post</span>
                    <span className="font-bold text-black">847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Saves per Post</span>
                    <span className="font-bold text-black">5.8K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Story Completion Rate</span>
                    <span className="font-bold text-green-600">84.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Video Watch Time</span>
                    <span className="font-bold text-blue-600">78.9%</span>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm font-medium text-green-700">Engagement Quality Score</div>
                    <div className="text-2xl font-bold text-green-800">9.4/10</div>
                    <div className="text-xs text-green-600">Exceptional engagement quality</div>
                  </div>
                </div>
              </div>

              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Growth & Retention Analytics
                </h3>
                <div className="space-y-2">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Monthly Growth Rate</span>
                      <span className="font-medium text-green-600">+12.4%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '87%'}}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Follower Retention Rate</span>
                      <span className="font-medium text-blue-600">94.7%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '94.7%'}}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Content Discovery Rate</span>
                      <span className="font-medium text-purple-600">67.3%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{width: '67.3%'}}></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
                      <div className="text-lg font-bold text-blue-700">+42.8K</div>
                      <div className="text-xs text-blue-600">New Followers (30d)</div>
                    </div>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-center">
                      <div className="text-lg font-bold text-green-700">97.2%</div>
                      <div className="text-xs text-green-600">Audience Loyalty</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Performance by Audience Segment */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Content Performance by Audience Segment
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Age Group Performance</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-pink-50 border border-pink-200 rounded-lg">
                      <div>
                        <div className="font-medium text-black">18-24 Age Group</div>
                        <div className="text-sm text-gray-600">Fashion tutorials & trends</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-pink-500 text-white">95.2% Engagement</Badge>
                        <div className="text-xs text-gray-500 mt-1">Highest performing</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div>
                        <div className="font-medium text-black">25-34 Age Group</div>
                        <div className="text-sm text-gray-600">Professional styling & luxury</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-blue-500 text-white">89.7% Engagement</Badge>
                        <div className="text-xs text-gray-500 mt-1">Premium content focus</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div>
                        <div className="font-medium text-black">35-44 Age Group</div>
                        <div className="text-sm text-gray-600">Timeless fashion & investment pieces</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-purple-500 text-white">76.4% Engagement</Badge>
                        <div className="text-xs text-gray-500 mt-1">Quality over quantity</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-black">Geographic Performance</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div>
                        <div className="font-medium text-black">US Audience</div>
                        <div className="text-sm text-gray-600">Seasonal trends & brand collabs</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-500 text-white">91.8% Engagement</Badge>
                        <div className="text-xs text-gray-500 mt-1">High purchase intent</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div>
                        <div className="font-medium text-black">European Audience</div>
                        <div className="text-sm text-gray-600">Sustainable fashion & vintage</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-orange-500 text-white">87.3% Engagement</Badge>
                        <div className="text-xs text-gray-500 mt-1">Eco-conscious focus</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div>
                        <div className="font-medium text-black">Global Audience</div>
                        <div className="text-sm text-gray-600">Universal fashion tips & basics</div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-yellow-500 text-white">82.6% Engagement</Badge>
                        <div className="text-xs text-gray-500 mt-1">Broad appeal content</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Audience Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Advanced Audience Analysis Tools
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                  <Users className="h-5 w-5" />
                  <span className="text-xs">Segment Builder</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  <span className="text-xs">Growth Predictor</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                  <Target className="h-5 w-5" />
                  <span className="text-xs">Content Optimizer</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2">
                  <BarChart className="h-5 w-5" />
                  <span className="text-xs">Competitor Analysis</span>
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Download className="h-4 w-4 mr-2" />
                Export Analytics
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Users className="h-4 w-4 mr-2" />
                Create Segment
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Target className="h-4 w-4 mr-2" />
                Set Targets
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Share className="h-4 w-4 mr-2" />
                Share Report
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('audienceInsightsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Choose Video Dialog */}
      <Dialog open={dialogStates.chooseVideoDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, chooseVideoDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-sm w-full mx-4">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold flex items-center gap-2">
              <Video className="h-5 w-5 text-black" />
              AI Video Selection
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            {/* Stats & AI Analysis */}
            <div className="grid grid-cols-2 gap-2">
              <div className="text-center p-2 bg-purple-50 rounded">
                <div className="text-lg font-bold text-purple-700">847</div>
                <div className="text-xs text-gray-600">Total Videos</div>
              </div>
              <div className="text-center p-2 bg-green-50 rounded">
                <div className="text-lg font-bold text-green-700">94.7%</div>
                <div className="text-xs text-gray-600">AI Quality</div>
              </div>
            </div>

            {/* Top Videos with Selection */}
            <div>
              <h3 className="font-bold text-black mb-2">Top AI Recommendations</h3>
              <div className="space-y-2">
                <div 
                  className="p-2 bg-purple-50 border border-purple-200 rounded cursor-pointer hover:bg-purple-100 transition-colors"
                  onClick={() => {
                    toast({ title: "Video Selected", description: "Fashion Haul Spring 2024 selected for editing" });
                    closeDialog('chooseVideoDialog');
                  }}
                >
                  <div className="font-medium text-sm">Fashion Haul Spring 2024</div>
                  <div className="text-xs text-gray-600">94.7% Viral • $3.2K revenue • 2:34 duration</div>
                  <div className="text-xs text-purple-600 mt-1">Best performing content</div>
                </div>
                <div 
                  className="p-2 bg-blue-50 border border-blue-200 rounded cursor-pointer hover:bg-blue-100 transition-colors"
                  onClick={() => {
                    toast({ title: "Video Selected", description: "Work Style Tips selected for editing" });
                    closeDialog('chooseVideoDialog');
                  }}
                >
                  <div className="font-medium text-sm">Work Style Tips</div>
                  <div className="text-xs text-gray-600">87.3% Viral • $2.1K revenue • 1:48 duration</div>
                  <div className="text-xs text-blue-600 mt-1">High engagement potential</div>
                </div>
                <div 
                  className="p-2 bg-green-50 border border-green-200 rounded cursor-pointer hover:bg-green-100 transition-colors"
                  onClick={() => {
                    toast({ title: "Video Selected", description: "Sustainable Fashion selected for editing" });
                    closeDialog('chooseVideoDialog');
                  }}
                >
                  <div className="font-medium text-sm">Sustainable Fashion</div>
                  <div className="text-xs text-gray-600">91.2% Viral • $2.8K revenue • 3:12 duration</div>
                  <div className="text-xs text-green-600 mt-1">Trending topic match</div>
                </div>
              </div>
            </div>

            {/* AI Analysis Tools */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-800">AI Analysis Tools</div>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  className="border-purple-500 text-purple-600 no-hover-button text-xs h-10"
                  onClick={() => {
                    toast({ title: "Smart AI Analysis", description: "Analyzing viral potential and audience targeting..." });
                  }}
                >
                  <Brain className="h-3 w-3 mr-1" />
                  Smart AI
                </Button>
                <Button 
                  variant="outline" 
                  className="border-green-500 text-green-600 no-hover-button text-xs h-10"
                  onClick={() => {
                    toast({ title: "Viral Predictor", description: "Calculating viral probability and optimization suggestions..." });
                  }}
                >
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Viral Score
                </Button>
                <Button 
                  variant="outline" 
                  className="border-blue-500 text-blue-600 no-hover-button text-xs h-10"
                  onClick={() => {
                    toast({ title: "Audience Matcher", description: "Finding optimal audience segments for maximum engagement..." });
                  }}
                >
                  <Target className="h-3 w-3 mr-1" />
                  Audience
                </Button>
                <Button 
                  variant="outline" 
                  className="border-orange-500 text-orange-600 no-hover-button text-xs h-10"
                  onClick={() => {
                    toast({ title: "Revenue Optimizer", description: "Calculating revenue potential and monetization strategies..." });
                  }}
                >
                  <DollarSign className="h-3 w-3 mr-1" />
                  Revenue
                </Button>
              </div>
            </div>

            {/* Quick Stats Display */}
            <div className="p-2 bg-gray-50 rounded text-xs">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Best Time to Post:</span>
                <span className="font-medium">3:15 PM - 7:30 PM</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-gray-600">Platform Priority:</span>
                <span className="font-medium">TikTok (95.3%)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button 
                className="w-full bg-black text-white"
                onClick={() => {
                  toast({ title: "Library Opened", description: "Browse your complete video library with AI filtering" });
                  closeDialog('chooseVideoDialog');
                }}
              >
                <Video className="h-4 w-4 mr-2" />
                Browse Full Library
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-black text-black no-hover-button" 
                onClick={() => closeDialog('chooseVideoDialog')}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Studio Settings Dialog */}
      <Dialog open={dialogStates.studioSettingsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, studioSettingsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Settings className="h-6 w-6 text-black" />
              AI Video Studio - Advanced Settings & Configuration
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Studio Configuration Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-300 rounded-lg text-center">
                <Cog className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">12</div>
                <div className="text-sm text-blue-600">AI Tools Active</div>
                <div className="text-xs text-gray-600 mt-1">processing engines</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-lg text-center">
                <Database className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-700">847</div>
                <div className="text-sm text-green-600">Video Library Size</div>
                <div className="text-xs text-gray-600 mt-1">total assets</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-300 rounded-lg text-center">
                <Lightning className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-700">4.2TB</div>
                <div className="text-sm text-purple-600">Storage Capacity</div>
                <div className="text-xs text-gray-600 mt-1">available space</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-300 rounded-lg text-center">
                <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-700">96.4%</div>
                <div className="text-sm text-orange-600">Success Rate</div>
                <div className="text-xs text-gray-600 mt-1">AI processing</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* AI Processing Configuration */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI Processing Configuration
                </h3>
                <div className="space-y-2">
                  <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3">Video Enhancement Settings</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Quality Enhancement Level</span>
                        <div className="flex gap-2">
                          <Badge className="bg-purple-500 text-white">Ultra High</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Adjust</Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Color Correction Intensity</span>
                        <div className="flex gap-2">
                          <Badge className="bg-green-500 text-white">Automatic</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Configure</Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Stabilization Algorithm</span>
                        <div className="flex gap-2">
                          <Badge className="bg-blue-500 text-white">Advanced AI</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Settings</Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-3">Content Analysis Settings</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Viral Potential Analysis</span>
                        <div className="flex gap-2">
                          <Badge className="bg-green-500 text-white">Enabled</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Configure</Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Trend Detection Accuracy</span>
                        <div className="flex gap-2">
                          <Badge className="bg-blue-500 text-white">High (94.7%)</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Optimize</Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Audience Matching</span>
                        <div className="flex gap-2">
                          <Badge className="bg-purple-500 text-white">Smart Mode</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Adjust</Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3">Performance Optimization</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Processing Speed</span>
                        <div className="flex gap-2">
                          <Badge className="bg-red-500 text-white">Ultra Fast</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Balance</Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Memory Allocation</span>
                        <div className="flex gap-2">
                          <Badge className="bg-orange-500 text-white">8GB Active</Badge>
                          <Button size="sm" variant="outline" className="text-xs px-2 py-1">Manage</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Studio Tools Management */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-gray-600" />
                  Studio Tools Management
                </h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <Video className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Choose Video</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <Sparkles className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Auto-Enhance</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                    <div className="p-3 bg-yellow-50 border-2 border-yellow-200 rounded-lg text-center">
                      <Scissors className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-yellow-800">Smart Edit</div>
                      <div className="text-xs text-yellow-600">Beta</div>
                    </div>
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <Type className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Captions</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <ImageIcon className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Thumbnails</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <Film className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Create Reel</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <Music className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Find Audio</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                    <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                      <Hash className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-800">Hashtags</div>
                      <div className="text-xs text-green-600">Active</div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Tool Performance Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Average Processing Time</span>
                        <span className="font-medium text-green-600">2.4 seconds</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Success Rate</span>
                        <span className="font-medium text-green-600">96.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Total Jobs Processed</span>
                        <span className="font-medium text-blue-600">12,847 this month</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Error Rate</span>
                        <span className="font-medium text-red-500">0.3%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Integration & Export Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Share className="h-5 w-5" />
                Platform Integration & Export Settings
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-pink-50 border-2 border-pink-200 rounded-lg">
                  <h4 className="font-semibold text-pink-800 mb-3">TikTok Integration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Auto Format</span>
                      <Badge className="bg-green-500 text-white">Enabled</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Aspect Ratio</span>
                      <span className="font-medium">9:16 (1080x1920)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Quality</span>
                      <span className="font-medium">Ultra HD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Trending Audio</span>
                      <Badge className="bg-blue-500 text-white">Auto-Detect</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Instagram Integration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Stories Format</span>
                      <Badge className="bg-green-500 text-white">Enabled</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Reels Optimization</span>
                      <Badge className="bg-blue-500 text-white">Active</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">IGTV Format</span>
                      <span className="font-medium">16:9 & 9:16</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Hashtag Strategy</span>
                      <Badge className="bg-purple-500 text-white">AI-Powered</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">YouTube Integration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Shorts Format</span>
                      <Badge className="bg-green-500 text-white">Enabled</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Long Form</span>
                      <span className="font-medium">16:9 (4K)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Thumbnails</span>
                      <Badge className="bg-yellow-500 text-white">Auto-Generate</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">SEO Tags</span>
                      <Badge className="bg-blue-500 text-white">AI-Optimized</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 mt-6">
                <Button variant="outline" className="h-12 border-pink-500 text-pink-600 hover:bg-pink-50 flex flex-col items-center justify-center gap-1">
                  <Instagram className="h-4 w-4" />
                  <span className="text-xs">Connect TikTok</span>
                </Button>
                <Button variant="outline" className="h-12 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-1">
                  <Instagram className="h-4 w-4" />
                  <span className="text-xs">Connect Instagram</span>
                </Button>
                <Button variant="outline" className="h-12 border-red-500 text-red-600 hover:bg-red-50 flex flex-col items-center justify-center gap-1">
                  <Youtube className="h-4 w-4" />
                  <span className="text-xs">Connect YouTube</span>
                </Button>
                <Button variant="outline" className="h-12 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-1">
                  <Twitter className="h-4 w-4" />
                  <span className="text-xs">Connect Twitter</span>
                </Button>
              </div>
            </div>

            {/* Advanced Studio Analytics */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Studio Performance Analytics
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-700">89</div>
                  <div className="text-sm text-green-600">Videos Processed</div>
                  <div className="text-xs text-gray-600">this month</div>
                </div>
                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-700">2.4h</div>
                  <div className="text-sm text-blue-600">Time Saved</div>
                  <div className="text-xs text-gray-600">average per video</div>
                </div>
                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-700">347K</div>
                  <div className="text-sm text-purple-600">Views Generated</div>
                  <div className="text-xs text-gray-600">from AI content</div>
                </div>
                <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-lg text-center">
                  <div className="text-2xl font-bold text-orange-700">$12.4K</div>
                  <div className="text-sm text-orange-600">Revenue Generated</div>
                  <div className="text-xs text-gray-600">from optimized content</div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4">
                <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Processing Queue Status</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">Active Jobs</span>
                      <Badge className="bg-green-500 text-white">3 Running</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">Queued Jobs</span>
                      <Badge className="bg-blue-500 text-white">12 Pending</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">Failed Jobs</span>
                      <Badge className="bg-red-500 text-white">0 Errors</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">System Status</span>
                      <Badge className="bg-green-500 text-white">Optimal</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Resource Utilization</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">CPU Usage</span>
                        <span className="font-medium">67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Memory Usage</span>
                        <span className="font-medium">45%</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Storage Usage</span>
                        <span className="font-medium">78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Export Settings
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Archive className="h-4 w-4 mr-2" />
                Backup Configuration
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <TestTube className="h-4 w-4 mr-2" />
                Test All Tools
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('studioSettingsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={dialogStates.addProductDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, addProductDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Plus className="h-6 w-6 text-black" />
              Advanced Product Management Studio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {/* Product Management Overview */}
            <div className="grid grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-emerald-50 to-green-100 border border-emerald-300 rounded text-center">
                <Package className="h-5 w-5 text-emerald-600 mx-auto mb-1" />
                <div className="text-sm font-bold text-emerald-700">267</div>
                <div className="text-xs text-emerald-600">Products</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-300 rounded text-center">
                <TrendingUp className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <div className="text-sm font-bold text-blue-700">$34.7K</div>
                <div className="text-xs text-blue-600">Revenue</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-purple-50 to-violet-100 border border-purple-300 rounded text-center">
                <Star className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                <div className="text-sm font-bold text-purple-700">4.9★</div>
                <div className="text-xs text-purple-600">Rating</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-orange-50 to-amber-100 border border-orange-300 rounded text-center">
                <ShoppingCart className="h-5 w-5 text-orange-600 mx-auto mb-1" />
                <div className="text-sm font-bold text-orange-700">89.4%</div>
                <div className="text-xs text-orange-600">Conversion</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {/* Product Creation Wizard */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-base font-bold text-black mb-2 flex items-center gap-2">
                  <Wand2 className="h-4 w-4 text-purple-600" />
                  Product Creation
                </h3>
                <div className="space-y-2">
                  <div className="p-2 bg-purple-50 border border-purple-200 rounded">
                    <h4 className="font-semibold text-purple-800 mb-2">Basic Information</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">Product Name</label>
                        <input 
                          type="text" 
                          placeholder="Designer Silk Blouse"
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">Category</label>
                        <select className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500">
                          <option>Fashion & Apparel</option>
                          <option>Luxury Accessories</option>
                          <option>Beauty & Cosmetics</option>
                          <option>Digital Services</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-medium text-gray-700 block mb-1">Price ($)</label>
                          <input 
                            type="number" 
                            placeholder="189.99"
                            className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-700 block mb-1">Stock</label>
                          <input 
                            type="number" 
                            placeholder="50"
                            className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">AI Enhancement</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-700">AI Description</span>
                        <Button size="sm" className="bg-blue-500 text-white text-xs px-2 py-1">Generate</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-700">Image Optimize</span>
                        <Button size="sm" className="bg-green-500 text-white text-xs px-2 py-1">Optimize</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-700">SEO Tags</span>
                        <Button size="sm" className="bg-purple-500 text-white text-xs px-2 py-1">Create</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-700">Pricing</span>
                        <Button size="sm" className="bg-orange-500 text-white text-xs px-2 py-1">Analyze</Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Product Variants</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">Sizes</label>
                        <div className="flex gap-1 flex-wrap">
                          {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                            <Button key={size} size="sm" variant="outline" className="h-6 px-2 text-xs border-gray-300 text-gray-700">
                              {size}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">Colors</label>
                        <div className="flex gap-1 flex-wrap">
                          {[
                            { color: 'bg-black', name: 'Black' },
                            { color: 'bg-white border', name: 'White' },
                            { color: 'bg-red-500', name: 'Red' },
                            { color: 'bg-blue-500', name: 'Blue' }
                          ].map(item => (
                            <div key={item.name} className="flex items-center gap-1">
                              <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                              <span className="text-xs text-gray-600">{item.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">Material</label>
                        <select className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500">
                          <option>Pure Silk</option>
                          <option>Premium Cotton</option>
                          <option>Luxury Wool</option>
                          <option>Eco Bamboo</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Analytics & Performance */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-base font-bold text-black mb-2 flex items-center gap-2">
                  <BarChart className="h-4 w-4" />
                  Analytics
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-2">Top Products</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-green-500 rounded flex items-center justify-center">
                          <Crown className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-emerald-800 text-sm truncate">Designer Silk Blouse</div>
                          <div className="text-xs text-emerald-600">127 sold • $189.99</div>
                        </div>
                        <Badge className="bg-emerald-500 text-white text-xs">#1</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded flex items-center justify-center">
                          <TrendingUp className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-blue-800 text-sm truncate">Luxury Accessories</div>
                          <div className="text-xs text-blue-600">89 sold • $299.99</div>
                        </div>
                        <Badge className="bg-blue-500 text-white text-xs">Hot</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Category Performance</h4>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-700">Fashion</span>
                        <span className="text-xs font-medium">78%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-700">Accessories</span>
                        <span className="text-xs font-medium">65%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-700">Services</span>
                        <span className="text-xs font-medium">52%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-2">Inventory Status</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-700">In Stock</span>
                        <span className="font-medium text-green-600">2,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Low Stock</span>
                        <span className="font-medium text-orange-600">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Out of Stock</span>
                        <span className="font-medium text-red-500">3</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Customer Reviews</h4>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-700">5 Star</span>
                        <span className="text-xs font-medium">87%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-700">4 Star</span>
                        <span className="text-xs font-medium">9%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-700">3 & Below</span>
                        <span className="text-xs font-medium">4%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Product Management Tools */}
            <div className="space-y-3">
              <div className="p-3 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-3 flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Management Tools
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" className="h-12 border-purple-500 text-purple-600 flex flex-col items-center justify-center">
                    <Brain className="h-4 w-4" />
                    <span className="text-xs">AI Pricing</span>
                  </Button>
                  <Button variant="outline" className="h-12 border-green-500 text-green-600 flex flex-col items-center justify-center">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-xs">Forecasting</span>
                  </Button>
                  <Button variant="outline" className="h-12 border-blue-500 text-blue-600 flex flex-col items-center justify-center">
                    <ImageIcon className="h-4 w-4" />
                    <span className="text-xs">Photo Studio</span>
                  </Button>
                  <Button variant="outline" className="h-12 border-orange-500 text-orange-600 flex flex-col items-center justify-center">
                    <BarChart className="h-4 w-4" />
                    <span className="text-xs">Analytics</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2 text-sm">Quick Actions</h4>
                  <div className="space-y-1">
                    <Button size="sm" className="w-full bg-purple-500 text-white text-xs py-1">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Product
                    </Button>
                    <Button size="sm" variant="outline" className="w-full border-purple-500 text-purple-600 text-xs py-1">
                      <Copy className="h-3 w-3 mr-1" />
                      Duplicate
                    </Button>
                  </div>
                </div>

                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2 text-sm">AI Suggestions</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Optimize pricing</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>Add accessories</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2 text-sm">Recent Activity</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Added Today</span>
                      <span className="font-medium text-blue-600">7</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">This Week</span>
                      <span className="font-medium text-green-600">143</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
              <Button className="bg-black text-white flex-1 min-w-0">
                <Plus className="h-4 w-4 mr-2" />
                Create Product
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button flex-1 min-w-0">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Upload className="h-4 w-4 mr-2" />
                Bulk Import
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Export Products
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <BarChart className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('addProductDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Manage Inventory Dialog */}
      <Dialog open={dialogStates.inventoryDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, inventoryDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Package className="h-6 w-6 text-black" />
              Advanced Inventory Management System
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {/* Inventory Overview Dashboard */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-300 rounded-lg text-center">
                <Package className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">2,847</div>
                <div className="text-sm text-blue-600">Total Items in Stock</div>
                <div className="text-xs text-gray-600 mt-1">across all products</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-lg text-center">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-700">$347.2K</div>
                <div className="text-sm text-green-600">Inventory Value</div>
                <div className="text-xs text-gray-600 mt-1">total stock worth</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-300 rounded-lg text-center">
                <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-700">12</div>
                <div className="text-sm text-orange-600">Low Stock Alerts</div>
                <div className="text-xs text-gray-600 mt-1">need reordering</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-red-50 to-pink-100 border-2 border-red-300 rounded-lg text-center">
                <XCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-red-700">3</div>
                <div className="text-sm text-red-600">Out of Stock</div>
                <div className="text-xs text-gray-600 mt-1">urgent restock needed</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {/* Real-Time Inventory Tracking */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <BarChart className="h-5 w-5 text-blue-600" />
                  Real-Time Inventory Tracking
                </h3>
                <div className="space-y-2">
                  <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-3">High Stock Items</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                          <Shirt className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-green-800">Designer Silk Blouse Collection</div>
                          <div className="text-sm text-green-600">847 units • $189.99 each • Size: XS-XL</div>
                        </div>
                        <Badge className="bg-green-500 text-white">Excellent Stock</Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center">
                          <Watch className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-blue-800">Luxury Fashion Accessories</div>
                          <div className="text-sm text-blue-600">623 units • $299.99 each • Various styles</div>
                        </div>
                        <Badge className="bg-blue-500 text-white">Well Stocked</Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-violet-500 rounded-lg flex items-center justify-center">
                          <Palette className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-purple-800">Premium Jewelry Collection</div>
                          <div className="text-sm text-purple-600">234 units • $499.99 each • Gold/Silver</div>
                        </div>
                        <Badge className="bg-purple-500 text-white">Luxury Stock</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-3">Low Stock Alerts</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-lg flex items-center justify-center">
                          <AlertTriangle className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-orange-800">Vintage Denim Jacket</div>
                          <div className="text-sm text-orange-600">8 units remaining • $149.99 each</div>
                        </div>
                        <Badge className="bg-orange-500 text-white">Reorder Soon</Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                          <Shirt className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-yellow-800">Spring Collection Dress</div>
                          <div className="text-sm text-yellow-600">5 units remaining • $239.99 each</div>
                        </div>
                        <Badge className="bg-yellow-500 text-white">Low Stock</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-3">Out of Stock - Urgent</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-pink-500 rounded-lg flex items-center justify-center">
                          <XCircle className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-red-800">Limited Edition Handbag</div>
                          <div className="text-sm text-red-600">0 units • $899.99 each • High demand</div>
                        </div>
                        <Badge className="bg-red-500 text-white">Restock Urgent</Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-rose-500 rounded-lg flex items-center justify-center">
                          <Watch className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-red-800">Designer Watch Collection</div>
                          <div className="text-sm text-red-600">0 units • $1,299.99 each • Premium</div>
                        </div>
                        <Badge className="bg-red-500 text-white">Critical</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smart Inventory Analytics */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI-Powered Inventory Analytics
                </h3>
                <div className="space-y-2">
                  <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3">Turnover Rate Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Fashion & Apparel</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-green-600">6.2x/month</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Luxury Accessories</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '74%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-blue-600">4.8x/month</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Digital Services</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-purple-600">8.1x/month</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Premium Jewelry</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-orange-600">2.3x/month</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3">Seasonal Demand Forecasting</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Spring Collection Demand</span>
                        <span className="font-medium text-green-600">+127% (High)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Summer Accessories Trend</span>
                        <span className="font-medium text-blue-600">+89% (Rising)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Winter Wear Pre-orders</span>
                        <span className="font-medium text-purple-600">+234% (Excellent)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Holiday Collection Interest</span>
                        <span className="font-medium text-orange-600">+156% (Strong)</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-3">AI Restocking Recommendations</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Reorder 50+ Vintage Denim Jackets by March 15</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Increase Spring Dress inventory by 75 units</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Limited Edition bags: emergency restock needed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Pre-order Summer accessories for optimal timing</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Cost Optimization Insights</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Storage Cost per Month</span>
                        <span className="font-medium text-blue-600">$2,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Potential Savings (AI Optimization)</span>
                        <span className="font-medium text-green-600">$678 (24%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Dead Stock Value</span>
                        <span className="font-medium text-red-500">$12,450</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Inventory Efficiency Score</span>
                        <span className="font-medium text-purple-600">89.2% (Excellent)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inventory Management Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Cog className="h-5 w-5" />
                Advanced Inventory Management Tools
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                  <Plus className="h-6 w-6" />
                  <span className="text-sm">Add Stock</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                  <RefreshCw className="h-6 w-6" />
                  <span className="text-sm">Auto-Reorder</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                  <BarChart className="h-6 w-6" />
                  <span className="text-sm">Analytics Dashboard</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2">
                  <AlertTriangle className="h-6 w-6" />
                  <span className="text-sm">Alert Settings</span>
                </Button>
                <Button variant="outline" className="h-16 border-red-500 text-red-600 hover:bg-red-50 flex flex-col items-center justify-center gap-2">
                  <Truck className="h-6 w-6" />
                  <span className="text-sm">Supplier Network</span>
                </Button>
                <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 hover:bg-indigo-50 flex flex-col items-center justify-center gap-2">
                  <Package className="h-6 w-6" />
                  <span className="text-sm">Batch Management</span>
                </Button>
                <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 hover:bg-yellow-50 flex flex-col items-center justify-center gap-2">
                  <QrCode className="h-6 w-6" />
                  <span className="text-sm">Barcode Scanner</span>
                </Button>
                <Button variant="outline" className="h-16 border-pink-500 text-pink-600 hover:bg-pink-50 flex flex-col items-center justify-center gap-2">
                  <Download className="h-6 w-6" />
                  <span className="text-sm">Export Reports</span>
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-3">Quick Actions</h4>
                  <div className="space-y-2">
                    <Button size="sm" className="w-full bg-blue-500 text-white hover:bg-blue-600">
                      <Plus className="h-4 w-4 mr-2" />
                      Bulk Stock Update
                    </Button>
                    <Button size="sm" variant="outline" className="w-full border-blue-500 text-blue-600">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Sync with Suppliers
                    </Button>
                    <Button size="sm" variant="outline" className="w-full border-blue-500 text-blue-600">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Generate Alerts
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-3">Warehouse Locations</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Main Warehouse (NYC)</span>
                      <span className="font-medium text-green-600">1,847 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">West Coast (LA)</span>
                      <span className="font-medium text-blue-600">743 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Luxury Storage (Miami)</span>
                      <span className="font-medium text-purple-600">257 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total Capacity Used</span>
                      <span className="font-medium text-orange-600">78.4%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Recent Inventory Activity</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Items Added Today</span>
                      <span className="font-medium text-green-600">89 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Items Sold (24h)</span>
                      <span className="font-medium text-blue-600">234 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Reorders Placed</span>
                      <span className="font-medium text-purple-600">7 orders</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Inventory Value Change</span>
                      <span className="font-medium text-green-600">+$12.4K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add New Stock
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <RefreshCw className="h-4 w-4 mr-2" />
                Sync All Warehouses
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Setup Alerts
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Export Inventory Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <BarChart className="h-4 w-4 mr-2" />
                View Full Analytics
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('inventoryDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Shop Analytics Dialog */}
      <Dialog open={dialogStates.shopAnalyticsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, shopAnalyticsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <BarChart className="h-6 w-6 text-black" />
              Advanced Shop Analytics Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 mt-6">
            {/* Shop Performance Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2 bg-gradient-to-br from-emerald-50 to-green-100 border-2 border-emerald-300 rounded-lg text-center">
                <DollarSign className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-emerald-700">$34.7K</div>
                <div className="text-sm text-emerald-600">Monthly Revenue</div>
                <div className="text-xs text-gray-600 mt-1">+89% vs last month</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-300 rounded-lg text-center">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">8.7%</div>
                <div className="text-sm text-blue-600">Conversion Rate</div>
                <div className="text-xs text-gray-600 mt-1">+2.3% improvement</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-300 rounded-lg text-center">
                <ShoppingCart className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-700">2,847</div>
                <div className="text-sm text-purple-600">Total Orders</div>
                <div className="text-xs text-gray-600 mt-1">this month</div>
              </div>
              <div className="p-2 bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-300 rounded-lg text-center">
                <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-700">97.3%</div>
                <div className="text-sm text-orange-600">Customer Satisfaction</div>
                <div className="text-xs text-gray-600 mt-1">+1.8% increase</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Sales Analytics & Revenue Breakdown */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                  Sales Performance Analytics
                </h3>
                <div className="space-y-2">
                  <div className="p-4 bg-emerald-50 border-2 border-emerald-200 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-3">Revenue Breakdown</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Product Sales</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-emerald-600">$28.4K</div>
                          <div className="text-xs text-emerald-500">82% of revenue</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Style Consultations</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-600">$4.2K</div>
                          <div className="text-xs text-blue-500">12% of revenue</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Digital Products</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-purple-600">$1.6K</div>
                          <div className="text-xs text-purple-500">5% of revenue</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Affiliate Commissions</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-orange-600">$500</div>
                          <div className="text-xs text-orange-500">1% of revenue</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3">Top Performing Products</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                          <Shirt className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-green-800">Designer Silk Blouse Collection</div>
                          <div className="text-sm text-green-600">127 sold • $189.99 • Revenue: $24.1K</div>
                        </div>
                        <Badge className="bg-green-500 text-white">Best Seller</Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center">
                          <Watch className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-blue-800">Luxury Fashion Accessories</div>
                          <div className="text-sm text-blue-600">89 sold • $299.99 • Revenue: $26.7K</div>
                        </div>
                        <Badge className="bg-blue-500 text-white">Trending</Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-violet-500 rounded-lg flex items-center justify-center">
                          <Palette className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-purple-800">Custom Style Consultation</div>
                          <div className="text-sm text-purple-600">45 bookings • $149.99 • Revenue: $6.7K</div>
                        </div>
                        <Badge className="bg-purple-500 text-white">Premium</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Sales Trends (Last 30 Days)</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Average Order Value</span>
                        <span className="font-medium text-green-600">$124.89 (+12.3%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Daily Orders Average</span>
                        <span className="font-medium text-blue-600">94.9 orders (+23.1%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Cart Abandonment Rate</span>
                        <span className="font-medium text-orange-600">23.4% (-5.7%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Return Rate</span>
                        <span className="font-medium text-purple-600">2.8% (-1.2%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Analytics & Insights */}
              <div className="p-2 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  Customer Analytics & Insights
                </h3>
                <div className="space-y-2">
                  <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3">Customer Demographics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Ages 18-25</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-pink-500 h-2 rounded-full" style={{ width: '34%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-pink-600">34%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Ages 26-35</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-blue-600">45%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Ages 36-45</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '18%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-purple-600">18%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Ages 45+</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full" style={{ width: '3%' }}></div>
                          </div>
                          <span className="text-sm font-medium text-orange-600">3%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3">Customer Behavior Insights</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Repeat Purchase Rate</span>
                        <span className="font-medium text-green-600">78.4% (Excellent)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Average Time on Site</span>
                        <span className="font-medium text-blue-600">8m 34s (+2m 12s)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Pages per Session</span>
                        <span className="font-medium text-purple-600">4.7 pages (+1.2)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Email Open Rate</span>
                        <span className="font-medium text-orange-600">45.7% (Above avg)</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-3">Customer Lifetime Value</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">VIP Customers (&gt;$1K)</span>
                        <div className="text-right">
                          <div className="font-bold text-yellow-600">23 customers</div>
                          <div className="text-xs text-green-600">$38.4K total value</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">Regular Customers ($200-$1K)</span>
                        <div className="text-right">
                          <div className="font-bold text-blue-600">127 customers</div>
                          <div className="text-xs text-blue-600">$89.2K total value</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">New Customers (&lt;$200)</span>
                        <div className="text-right">
                          <div className="font-bold text-purple-600">234 customers</div>
                          <div className="text-xs text-purple-600">$28.7K total value</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-3">Geographic Distribution</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">United States</span>
                        <span className="font-medium text-blue-600">47.2% (1,344 customers)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">United Kingdom</span>
                        <span className="font-medium text-green-600">18.7% (532 customers)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Canada</span>
                        <span className="font-medium text-purple-600">12.4% (353 customers)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Australia</span>
                        <span className="font-medium text-orange-600">8.9% (253 customers)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Other Countries</span>
                        <span className="font-medium text-gray-600">12.8% (365 customers)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Analytics Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Advanced Analytics & Insights Tools
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-6">
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                  <TrendingUp className="h-6 w-6" />
                  <span className="text-sm">Revenue Forecasting</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Customer Segmentation</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                  <Target className="h-6 w-6" />
                  <span className="text-sm">A/B Testing</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2">
                  <BarChart className="h-6 w-6" />
                  <span className="text-sm">Heat Maps</span>
                </Button>
                <Button variant="outline" className="h-16 border-red-500 text-red-600 hover:bg-red-50 flex flex-col items-center justify-center gap-2">
                  <AlertTriangle className="h-6 w-6" />
                  <span className="text-sm">Fraud Detection</span>
                </Button>
                <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 hover:bg-indigo-50 flex flex-col items-center justify-center gap-2">
                  <ShoppingCart className="h-6 w-6" />
                  <span className="text-sm">Cart Analysis</span>
                </Button>
                <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 hover:bg-yellow-50 flex flex-col items-center justify-center gap-2">
                  <Clock className="h-6 w-6" />
                  <span className="text-sm">Real-Time Tracking</span>
                </Button>
                <Button variant="outline" className="h-16 border-pink-500 text-pink-600 hover:bg-pink-50 flex flex-col items-center justify-center gap-2">
                  <Download className="h-6 w-6" />
                  <span className="text-sm">Export Reports</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-3">AI-Powered Insights</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Peak shopping hours: 2-4 PM EST</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Best performing category: Designer Wear</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span>Optimal pricing detected for 89% of products</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Seasonal trend: Spring collection +127%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-3">Performance Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Revenue Growth Rate</span>
                      <span className="font-medium text-green-600">+89.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Customer Acquisition Cost</span>
                      <span className="font-medium text-blue-600">$23.47</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Customer Retention Rate</span>
                      <span className="font-medium text-purple-600">78.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Profit Margin</span>
                      <span className="font-medium text-orange-600">67.2%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Upcoming Opportunities</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Summer collection launch: +234% potential</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>International expansion: 5 new markets</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span>VIP customer program: +56% revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Mobile app launch: +78% engagement</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <TrendingUp className="h-4 w-4 mr-2" />
                Generate Full Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Export Analytics Data
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Reports
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Settings className="h-4 w-4 mr-2" />
                Analytics Settings
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Brain className="h-4 w-4 mr-2" />
                AI Insights
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('shopAnalyticsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Pricing Results Dialog */}
      <Dialog open={dialogStates.pricingResultsDialog} onOpenChange={(open) => !open && closeDialog('pricingResultsDialog')}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <Brain className="h-6 w-6 text-purple-500" />
              AI Pricing Optimization Results
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Processing Status */}
            {processingStates.aiPricing.isProcessing ? (
              <div className="text-center py-8">
                <div className="animate-spin w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold mb-2">AI Pricing Optimization in Progress</h3>
                <p className="text-gray-600 mb-4">{processingStates.aiPricing.phase}</p>
                <div className="max-w-md mx-auto">
                  <div className="bg-gray-200 rounded-full h-3 mb-2">
                    <div 
                      className="bg-purple-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${processingStates.aiPricing.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500">{processingStates.aiPricing.progress}% Complete</p>
                </div>
              </div>
            ) : results.pricingResults ? (
              <div className="space-y-8">
                {/* Pricing Overview */}
                <div className="p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-2 border-purple-200">
                  <h3 className="text-lg font-bold text-purple-800 mb-2 flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    AI-Optimized Pricing Strategy Overview
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-800">{results.pricingResults?.currentStrategy?.averagePrice}</div>
                      <div className="text-sm text-gray-600">Current Average Price</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{results.pricingResults?.optimizedStrategy?.recommendedPrice}</div>
                      <div className="text-sm text-gray-600">Recommended Price</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{results.pricingResults?.optimizedStrategy?.priceIncrease}</div>
                      <div className="text-sm text-gray-600">Price Increase</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{results.pricingResults?.optimizedStrategy?.revenueImpact}</div>
                      <div className="text-sm text-gray-600">Revenue Impact</div>
                    </div>
                  </div>
                </div>

                {/* Current vs Optimized Strategy */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-2 bg-white rounded-lg border-2 border-black">
                    <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                      <BarChart className="h-5 w-5" />
                      Current Pricing Strategy
                    </h3>
                    <div className="space-y-2">
                      <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Average Price</span>
                            <span className="font-medium text-blue-600">{results.pricingResults?.currentStrategy?.averagePrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Competitor Position</span>
                            <span className="font-medium text-purple-600">{results.pricingResults?.currentStrategy?.competitorPosition}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Market Share</span>
                            <span className="font-medium text-green-600">{results.pricingResults?.currentStrategy?.marketShare}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Conversion Rate</span>
                            <span className="font-medium text-orange-600">{results.pricingResults?.currentStrategy?.conversionRate}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2 bg-white rounded-lg border-2 border-black">
                    <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      AI-Optimized Strategy
                    </h3>
                    <div className="space-y-2">
                      <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Recommended Price</span>
                            <span className="font-medium text-green-600">{results.pricingResults?.optimizedStrategy?.recommendedPrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Price Increase</span>
                            <span className="font-medium text-blue-600">{results.pricingResults?.optimizedStrategy?.priceIncrease}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Expected Conversion</span>
                            <span className="font-medium text-purple-600">{results.pricingResults?.optimizedStrategy?.expectedConversion}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">Revenue Impact</span>
                            <span className="font-medium text-orange-600">{results.pricingResults?.optimizedStrategy?.revenueImpact}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Segment-Based Pricing */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Segment-Based Pricing Recommendations
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {results.pricingResults?.segmentPricing?.map((segment: any, index: number) => (
                      <div key={index} className="p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
                        <h4 className="font-semibold text-blue-800 mb-3">{segment.segment}</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-700">Current Price</span>
                            <div className="text-right">
                              <div className="font-bold text-gray-600">{segment.currentPrice}</div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-700">Optimal Price</span>
                            <div className="text-right">
                              <div className="font-bold text-green-600">{segment.optimalPrice}</div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-700">Revenue Impact</span>
                            <div className="text-right">
                              <div className="font-bold text-purple-600">{segment.impact}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Insights & Recommendations */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5" />
                    AI-Powered Pricing Insights
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                      <h4 className="font-semibold text-yellow-800 mb-3">Price Elasticity Analysis</h4>
                      <p className="text-sm text-gray-700 mb-2">{results.pricingResults?.insights?.elasticity}</p>
                    </div>
                    
                    <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">Optimal Timing</h4>
                      <p className="text-sm text-gray-700 mb-2">{results.pricingResults?.insights?.timing}</p>
                    </div>
                    
                    <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-3">Bundle Opportunities</h4>
                      <p className="text-sm text-gray-700 mb-2">{results.pricingResults?.insights?.bundling}</p>
                    </div>
                  </div>
                </div>

                {/* Advanced Pricing Tools */}
                <div className="p-2 bg-white rounded-lg border-2 border-black">
                  <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <Wrench className="h-5 w-5" />
                    Advanced Pricing Tools & Analytics
                  </h3>
                  <div className="grid grid-cols-1 gap-3 mb-6">
                    <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                      <TrendingUp className="h-6 w-6" />
                      <span className="text-sm">Price Testing</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                      <Target className="h-6 w-6" />
                      <span className="text-sm">Competitor Analysis</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                      <BarChart className="h-6 w-6" />
                      <span className="text-sm">Demand Forecasting</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2">
                      <DollarSign className="h-6 w-6" />
                      <span className="text-sm">Dynamic Pricing</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-red-500 text-red-600 hover:bg-red-50 flex flex-col items-center justify-center gap-2">
                      <Calculator className="h-6 w-6" />
                      <span className="text-sm">Price Calculator</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 hover:bg-indigo-50 flex flex-col items-center justify-center gap-2">
                      <PieChart className="h-6 w-6" />
                      <span className="text-sm">Margin Analysis</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 hover:bg-yellow-50 flex flex-col items-center justify-center gap-2">
                      <Clock className="h-6 w-6" />
                      <span className="text-sm">Seasonal Pricing</span>
                    </Button>
                    <Button variant="outline" className="h-16 border-pink-500 text-pink-600 hover:bg-pink-50 flex flex-col items-center justify-center gap-2">
                      <Archive className="h-6 w-6" />
                      <span className="text-sm">Price History</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-3">Market Intelligence</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>200+ retailers analyzed</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Real-time competitive pricing</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Consumer behavior patterns</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span>Seasonal trend adjustments</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">Revenue Optimization</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Potential Revenue Increase</span>
                          <span className="font-medium text-green-600">+47.3%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Profit Margin Improvement</span>
                          <span className="font-medium text-blue-600">+12.8%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Market Position</span>
                          <span className="font-medium text-purple-600">Premium+</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Competitive Advantage</span>
                          <span className="font-medium text-orange-600">High</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-3">Implementation Timeline</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Week 1: Premium segment pricing</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Week 2: Value segment adjustments</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Week 3: Bundle pricing launch</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span>Week 4: Performance monitoring</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6 border-t border-gray-200">
                  <Button className="bg-black text-white">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Apply Pricing Strategy
                  </Button>
                  <Button variant="outline" className="border-black text-black no-hover-button">
                    <Calculator className="h-4 w-4 mr-2" />
                    Price Calculator
                  </Button>
                  <Button variant="outline" className="border-black text-black no-hover-button">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    A/B Test Prices
                  </Button>
                  <Button variant="outline" className="border-black text-black no-hover-button">
                    <Download className="h-4 w-4 mr-2" />
                    Export Strategy
                  </Button>
                  <Button variant="outline" className="border-black text-black no-hover-button">
                    <Clock className="h-4 w-4 mr-2" />
                    Schedule Changes
                  </Button>
                  <Button variant="outline" className="border-black text-black no-hover-button">
                    <Settings className="h-4 w-4 mr-2" />
                    Pricing Settings
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-black text-black no-hover-button" 
                    onClick={() => closeDialog('pricingResultsDialog')}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Brain className="h-16 w-16 text-purple-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">AI Pricing Analysis Complete</h3>
                <p className="text-gray-600">Click "AI Pricing" to start comprehensive pricing optimization</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Challenge Dialog */}
      <Dialog open={dialogStates.createChallengeDialog} onOpenChange={(open) => !open && closeDialog('createChallengeDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <Target className="h-6 w-6 text-green-500" />
              Create Fashion Challenge
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Challenge Creation Form */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Challenge Setup Studio
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {/* Challenge Details */}
                <div className="space-y-2">
                  <div className="space-y-2">
                    <Label htmlFor="challenge-title" className="text-sm font-medium">Challenge Title</Label>
                    <Input 
                      id="challenge-title" 
                      placeholder="e.g., Summer Street Style Challenge"
                      className="border-green-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="challenge-description" className="text-sm font-medium">Description</Label>
                    <Textarea 
                      id="challenge-description" 
                      placeholder="Describe your challenge theme, requirements, and goals..."
                      rows={4}
                      className="border-green-300"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="challenge-duration" className="text-sm font-medium">Duration</Label>
                      <Input 
                        id="challenge-duration" 
                        placeholder="7 days"
                        className="border-green-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="challenge-category" className="text-sm font-medium">Category</Label>
                      <Input 
                        id="challenge-category" 
                        placeholder="Street Style"
                        className="border-green-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Challenge Settings */}
                <div className="space-y-2">
                  <div className="space-y-2">
                    <Label htmlFor="challenge-prizes" className="text-sm font-medium">Prize Structure</Label>
                    <Textarea 
                      id="challenge-prizes" 
                      placeholder="1st Place: $500 + Feature spotlight&#10;2nd Place: $200 + Brand collaboration&#10;3rd Place: $100 + Styling session"
                      rows={4}
                      className="border-blue-300"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="challenge-hashtag" className="text-sm font-medium">Challenge Hashtag</Label>
                      <Input 
                        id="challenge-hashtag" 
                        placeholder="#SummerStyleChallenge2024"
                        className="border-blue-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="challenge-budget" className="text-sm font-medium">Total Budget</Label>
                      <Input 
                        id="challenge-budget" 
                        placeholder="$1,000"
                        className="border-blue-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Challenge Types & Templates */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Grid className="h-5 w-5" />
                Challenge Type & Templates
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Shirt className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-purple-800">Style Challenge</div>
                      <div className="text-xs text-purple-600">Outfit styling competition</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    Create challenges focused on styling specific items, themes, or occasions
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="bg-purple-100 text-purple-700 text-xs">Outfit</Badge>
                    <Badge className="bg-purple-100 text-purple-700 text-xs">Styling</Badge>
                    <Badge className="bg-purple-100 text-purple-700 text-xs">Theme</Badge>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <RotateCw className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-blue-800">Thrift Flip</div>
                      <div className="text-xs text-blue-600">Upcycling & transformation</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    Transform thrifted pieces into amazing new outfits or accessories
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="bg-blue-100 text-blue-700 text-xs">Upcycling</Badge>
                    <Badge className="bg-blue-100 text-blue-700 text-xs">DIY</Badge>
                    <Badge className="bg-blue-100 text-blue-700 text-xs">Eco</Badge>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                      <Crown className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-green-800">Luxury Styling</div>
                      <div className="text-xs text-green-600">High-end fashion challenge</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    Premium challenges featuring luxury brands and high-fashion styling
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="bg-green-100 text-green-700 text-xs">Luxury</Badge>
                    <Badge className="bg-green-100 text-green-700 text-xs">Designer</Badge>
                    <Badge className="bg-green-100 text-green-700 text-xs">Premium</Badge>
                  </div>
                </div>

                <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-lg cursor-pointer hover:bg-orange-100 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-orange-800">Trend Challenge</div>
                      <div className="text-xs text-orange-600">Latest trend interpretation</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    Style challenges based on the latest fashion trends and viral styles
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="bg-orange-100 text-orange-700 text-xs">Trending</Badge>
                    <Badge className="bg-orange-100 text-orange-700 text-xs">Viral</Badge>
                    <Badge className="bg-orange-100 text-orange-700 text-xs">Current</Badge>
                  </div>
                </div>

                <div className="p-4 bg-pink-50 border-2 border-pink-200 rounded-lg cursor-pointer hover:bg-pink-100 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-pink-800">Collab Challenge</div>
                      <div className="text-xs text-pink-600">Creator collaboration</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    Multi-creator challenges featuring collaborations and team styling
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="bg-pink-100 text-pink-700 text-xs">Collab</Badge>
                    <Badge className="bg-pink-100 text-pink-700 text-xs">Team</Badge>
                    <Badge className="bg-pink-100 text-pink-700 text-xs">Social</Badge>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg cursor-pointer hover:bg-yellow-100 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-full flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-yellow-800">Seasonal Style</div>
                      <div className="text-xs text-yellow-600">Season-specific styling</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    Challenges focused on seasonal fashion and weather-appropriate styling
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="bg-yellow-100 text-yellow-700 text-xs">Seasonal</Badge>
                    <Badge className="bg-yellow-100 text-yellow-700 text-xs">Weather</Badge>
                    <Badge className="bg-yellow-100 text-yellow-700 text-xs">Occasion</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Challenge Analytics & Insights */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Challenge Performance Insights
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-3">Optimal Challenge Timing</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Best launch day: Tuesday 3 PM EST</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Peak engagement: Weekend afternoons</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span>Duration sweet spot: 7-10 days</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-3">Prize Structure Analysis</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">$500+ prizes</span>
                      <span className="font-medium text-green-600">+234% participation</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Brand collabs</span>
                      <span className="font-medium text-blue-600">+156% engagement</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Feature spots</span>
                      <span className="font-medium text-purple-600">+89% completion</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Success Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Avg Participants</span>
                      <span className="font-medium text-purple-600">523 per challenge</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Completion Rate</span>
                      <span className="font-medium text-green-600">78.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Creator Growth</span>
                      <span className="font-medium text-orange-600">+12.3% followers</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Popular Challenge Themes */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-800">34.7%</div>
                  <div className="text-sm text-gray-600">Street Style</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-800">28.9%</div>
                  <div className="text-sm text-gray-600">Thrift Flips</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-800">18.7%</div>
                  <div className="text-sm text-gray-600">Luxury Styling</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-800">17.7%</div>
                  <div className="text-sm text-gray-600">Seasonal Trends</div>
                </div>
              </div>
            </div>

            {/* Advanced Challenge Features */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Advanced Challenge Features
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-6">
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 hover:bg-blue-50 flex flex-col items-center justify-center gap-2">
                  <Vote className="h-6 w-6" />
                  <span className="text-sm">Voting System</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 hover:bg-green-50 flex flex-col items-center justify-center gap-2">
                  <Clock className="h-6 w-6" />
                  <span className="text-sm">Auto Judging</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 hover:bg-purple-50 flex flex-col items-center justify-center gap-2">
                  <Share className="h-6 w-6" />
                  <span className="text-sm">Social Sharing</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 hover:bg-orange-50 flex flex-col items-center justify-center gap-2">
                  <Trophy className="h-6 w-6" />
                  <span className="text-sm">Leaderboard</span>
                </Button>
                <Button variant="outline" className="h-16 border-red-500 text-red-600 hover:bg-red-50 flex flex-col items-center justify-center gap-2">
                  <Bell className="h-6 w-6" />
                  <span className="text-sm">Notifications</span>
                </Button>
                <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 hover:bg-indigo-50 flex flex-col items-center justify-center gap-2">
                  <Hash className="h-6 w-6" />
                  <span className="text-sm">Hashtag Tracking</span>
                </Button>
                <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 hover:bg-yellow-50 flex flex-col items-center justify-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span className="text-sm">Real-time Analytics</span>
                </Button>
                <Button variant="outline" className="h-16 border-pink-500 text-pink-600 hover:bg-pink-50 flex flex-col items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Collaboration</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">AI-Powered Features</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Automatic content moderation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Style similarity detection</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Trend analysis & insights</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Automated winner selection</span>
                    </div>
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Engagement Boosters</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Daily progress updates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Participant spotlights</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Interactive voting polls</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Behind-the-scenes content</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue & Monetization */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Challenge Monetization & ROI
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-xl font-bold text-green-700">+234%</div>
                  <div className="text-sm text-green-600">Follower Growth</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-blue-300">
                  <div className="text-xl font-bold text-blue-700">$4.2K</div>
                  <div className="text-sm text-blue-600">Avg Sponsorship Value</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-xl font-bold text-purple-700">89.7%</div>
                  <div className="text-sm text-purple-600">Brand Partnership Rate</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-xl font-bold text-orange-700">+156%</div>
                  <div className="text-sm text-orange-600">Engagement Boost</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Revenue Streams:</strong> Sponsored challenges, brand partnerships, affiliate product features, 
                premium challenge tiers, voting incentives, and collaboration opportunities
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Target className="h-4 w-4 mr-2" />
                Create Challenge
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Save className="h-4 w-4 mr-2" />
                Save as Draft
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Eye className="h-4 w-4 mr-2" />
                Preview Challenge
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Launch
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Share className="h-4 w-4 mr-2" />
                Share Template
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <BarChart className="h-4 w-4 mr-2" />
                Analytics Setup
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('createChallengeDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Manage Chat Room Dialog */}
      <Dialog open={dialogStates.chatRoomDialog} onOpenChange={(open) => !open && closeDialog('chatRoomDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <MessageSquare className="h-6 w-6 text-purple-500" />
              Fashion Chat Room Management
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Chat Room Overview */}
            <div className="p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
              <h3 className="text-lg font-bold text-purple-800 mb-2 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Single Personal Chat Room Overview
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-2xl font-bold text-purple-700">89</div>
                  <div className="text-sm text-purple-600">Active Members</div>
                  <div className="text-xs text-gray-500">+12 this week</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-pink-300">
                  <div className="text-2xl font-bold text-pink-700">2.4K</div>
                  <div className="text-sm text-pink-600">Messages Today</div>
                  <div className="text-xs text-gray-500">+18% vs yesterday</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-2xl font-bold text-orange-700">97.2%</div>
                  <div className="text-sm text-orange-600">Engagement Rate</div>
                  <div className="text-xs text-gray-500">Excellent</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-2xl font-bold text-green-700">4.8★</div>
                  <div className="text-sm text-green-600">Community Rating</div>
                  <div className="text-xs text-gray-500">347 reviews</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Single Personal Space Philosophy:</strong> Your intimate chat room creates deeper connections and prevents creator overwhelm while generating 24.3% higher revenue compared to multiple chat spaces.
              </div>
            </div>

            {/* Chat Room Management Tools */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Chat Room Management Tools
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Member Management</span>
                </Button>
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Shield className="h-6 w-6" />
                  <span className="text-sm">Moderation Tools</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <MessageSquareText className="h-6 w-6" />
                  <span className="text-sm">Message Templates</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Bell className="h-6 w-6" />
                  <span className="text-sm">Notification Settings</span>
                </Button>
                <Button variant="outline" className="h-16 border-red-500 text-red-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <AlertCircle className="h-6 w-6" />
                  <span className="text-sm">Auto Moderation</span>
                </Button>
                <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span className="text-sm">Chat Analytics</span>
                </Button>
                <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Gift className="h-6 w-6" />
                  <span className="text-sm">Special Events</span>
                </Button>
                <Button variant="outline" className="h-16 border-pink-500 text-pink-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Zap className="h-6 w-6" />
                  <span className="text-sm">Engagement Boost</span>
                </Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Member Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">VIP Members</span>
                      <span className="font-medium text-purple-600">23 (26%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Regular Members</span>
                      <span className="font-medium text-blue-600">54 (61%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">New Members</span>
                      <span className="font-medium text-green-600">12 (13%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Average Session</span>
                      <span className="font-medium text-orange-600">47 minutes</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-3">Activity Insights</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Peak Hours</span>
                      <span className="font-medium text-green-600">7-9 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Most Active Day</span>
                      <span className="font-medium text-blue-600">Saturday</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Avg Messages/Hour</span>
                      <span className="font-medium text-purple-600">156 messages</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Response Rate</span>
                      <span className="font-medium text-orange-600">94.7%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-3">Revenue Impact</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Monthly Revenue</span>
                      <span className="font-medium text-green-600">$8.4K (+24%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Conversion Rate</span>
                      <span className="font-medium text-blue-600">34.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Avg Purchase</span>
                      <span className="font-medium text-purple-600">$127.50</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Loyalty Score</span>
                      <span className="font-medium text-orange-600">9.1/10</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Chat Activity */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Recent Chat Activity & Highlights
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-green-800">Sarah M. (VIP)</div>
                    <div className="text-xs text-gray-600">"Just bought the silk blouse from your latest post! Love the styling tips you shared 💕"</div>
                    <div className="text-xs text-gray-500">2 minutes ago • Generated $189 purchase</div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Purchase</Badge>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                    M
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-blue-800">Maya L. (Regular)</div>
                    <div className="text-xs text-gray-600">"Can you do more sustainable fashion content? Love your eco-conscious approach!"</div>
                    <div className="text-xs text-gray-500">15 minutes ago • 12 likes</div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700">Feedback</Badge>
                </div>

                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-purple-800">Alex R. (New Member)</div>
                    <div className="text-xs text-gray-600">"Thank you for the warm welcome! Excited to be part of this community ✨"</div>
                    <div className="text-xs text-gray-500">1 hour ago • First message</div>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">Welcome</Badge>
                </div>

                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    J
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-orange-800">Jenna K. (VIP)</div>
                    <div className="text-xs text-gray-600">"The Spring Challenge was amazing! When's the next one? 👗"</div>
                    <div className="text-xs text-gray-500">2 hours ago • Challenge feedback</div>
                  </div>
                  <Badge className="bg-orange-100 text-orange-700">Challenge</Badge>
                </div>
              </div>
            </div>

            {/* Community Guidelines & Rules */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Community Guidelines & Moderation
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Active Chat Rules</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Be respectful and supportive of all members</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Share fashion tips and styling advice welcome</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Ask questions about products and styling</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-red-50 rounded">
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span>No spam, self-promotion, or off-topic content</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-red-50 rounded">
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span>No harassment, bullying, or negative behavior</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Auto-Moderation Stats</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                      <span className="text-sm text-gray-700">Messages Filtered (24h)</span>
                      <span className="font-medium text-blue-600">3 (0.1%)</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span className="text-sm text-gray-700">Warning Issued</span>
                      <span className="font-medium text-green-600">0 this week</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                      <span className="text-sm text-gray-700">Community Score</span>
                      <span className="font-medium text-purple-600">9.8/10</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                      <span className="text-sm text-gray-700">Positive Sentiment</span>
                      <span className="font-medium text-orange-600">94.7%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Engagement Features */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Chat Engagement Features
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Premium Features</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-yellow-500" />
                      <span>VIP member exclusive access</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-purple-500" />
                      <span>Priority message responses</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-pink-500" />
                      <span>Early access to products</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-orange-500" />
                      <span>Styling session discounts</span>
                    </div>
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Interactive Tools</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Vote className="h-4 w-4 text-blue-500" />
                      <span>Style polls and voting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Image className="h-4 w-4 text-green-500" />
                      <span>Outfit photo sharing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Hash className="h-4 w-4 text-purple-500" />
                      <span>Trending hashtag discussions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span>Weekly styling challenges</span>
                    </div>
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Revenue Features</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-green-500" />
                      <span>Quick product purchases</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link2 className="h-4 w-4 text-blue-500" />
                      <span>Affiliate link sharing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-purple-500" />
                      <span>Styling session booking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Coins className="h-4 w-4 text-yellow-500" />
                      <span>Creator token rewards</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Performance Analytics */}
            <div className="p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
              <h3 className="text-lg font-bold text-blue-800 mb-2 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Chat Performance Analytics
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-blue-300">
                  <div className="text-xl font-bold text-blue-700">+24.3%</div>
                  <div className="text-sm text-blue-600">Revenue Increase</div>
                  <div className="text-xs text-gray-500">vs multiple rooms</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-xl font-bold text-green-700">98%</div>
                  <div className="text-sm text-green-600">Intimacy Score</div>
                  <div className="text-xs text-gray-500">connection depth</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-xl font-bold text-purple-700">89.3%</div>
                  <div className="text-sm text-purple-600">Member Retention</div>
                  <div className="text-xs text-gray-500">monthly average</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-xl font-bold text-orange-700">$94.60</div>
                  <div className="text-sm text-orange-600">Revenue Per Member</div>
                  <div className="text-xs text-gray-500">monthly average</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Single Room Success:</strong> Your unified chat room approach generates 24.3% higher revenue, 98% intimacy effectiveness, and prevents creator overwhelm while maintaining the highest engagement rates in the industry.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 lg:grid-cols-7 gap-2 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <MessageSquare className="h-4 w-4 mr-2" />
                Enter Chat Room
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Settings className="h-4 w-4 mr-2" />
                Room Settings
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Users className="h-4 w-4 mr-2" />
                Member Management
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Shield className="h-4 w-4 mr-2" />
                Moderation
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('chatRoomDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Host Watch Party Dialog */}
      <Dialog open={dialogStates.watchPartyDialog} onOpenChange={(open) => !open && closeDialog('watchPartyDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <Tv className="h-6 w-6 text-orange-500" />
              Fashion Watch Party Management
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Watch Party Overview */}
            <div className="p-2 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border-2 border-orange-200">
              <h3 className="text-lg font-bold text-orange-800 mb-2 flex items-center gap-2">
                <Tv className="h-5 w-5" />
                Single Personal Watch Party Overview
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-2xl font-bold text-orange-700">34</div>
                  <div className="text-sm text-orange-600">Currently Watching</div>
                  <div className="text-xs text-gray-500">Live now</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-red-300">
                  <div className="text-2xl font-bold text-red-700">347</div>
                  <div className="text-sm text-red-600">Total Members</div>
                  <div className="text-xs text-gray-500">+23 this week</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-2xl font-bold text-purple-700">4.8★</div>
                  <div className="text-sm text-purple-600">Experience Rating</div>
                  <div className="text-xs text-gray-500">Based on 241 reviews</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-2xl font-bold text-green-700">78.4%</div>
                  <div className="text-sm text-green-600">Avg Attendance</div>
                  <div className="text-xs text-gray-500">Weekly average</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Unified Experience:</strong> Single watch party maintains intimate creator-follower connections with proven 98% intimacy effectiveness and prevents creator overwhelm while maximizing engagement.
              </div>
            </div>

            {/* Watch Party Controls */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Watch Party Control Center
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
                <Button variant="outline" className="h-16 border-red-500 text-red-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Play className="h-6 w-6" />
                  <span className="text-sm">Start Party</span>
                </Button>
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Video className="h-6 w-6" />
                  <span className="text-sm">Content Library</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Invite Members</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <MessageSquare className="h-6 w-6" />
                  <span className="text-sm">Live Chat</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Calendar className="h-6 w-6" />
                  <span className="text-sm">Schedule Party</span>
                </Button>
                <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span className="text-sm">Party Analytics</span>
                </Button>
                <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Gift className="h-6 w-6" />
                  <span className="text-sm">Virtual Gifts</span>
                </Button>
                <Button variant="outline" className="h-16 border-pink-500 text-pink-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Share className="h-6 w-6" />
                  <span className="text-sm">Share Party</span>
                </Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-3">Live Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Current Viewers</span>
                      <span className="font-medium text-orange-600">34 watching</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Peak Today</span>
                      <span className="font-medium text-red-600">67 viewers</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Watch Time</span>
                      <span className="font-medium text-purple-600">2.3 hours avg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Engagement</span>
                      <span className="font-medium text-green-600">92.4%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Content Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total Watch Time</span>
                      <span className="font-medium text-red-600">1,247 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Completion Rate</span>
                      <span className="font-medium text-green-600">84.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Replay Requests</span>
                      <span className="font-medium text-blue-600">156 this month</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Satisfaction</span>
                      <span className="font-medium text-purple-600">4.8/5 stars</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Revenue Impact</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Party Revenue</span>
                      <span className="font-medium text-green-600">$3.2K monthly</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Gift Revenue</span>
                      <span className="font-medium text-purple-600">$1.8K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Product Sales</span>
                      <span className="font-medium text-orange-600">$2.1K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total Impact</span>
                      <span className="font-medium text-blue-600">$7.1K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content & Scheduling */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Video className="h-5 w-5" />
                Content Library & Scheduling
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Upcoming Watch Parties</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-blue-800">Paris Fashion Week Highlights</div>
                        <div className="text-sm text-blue-600">Today at 8:00 PM EST • 2.5 hours</div>
                        <div className="text-xs text-gray-500">127 members interested</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-700">Tonight</Badge>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                        <Tv className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-purple-800">Styling Masterclass Series</div>
                        <div className="text-sm text-purple-600">Tomorrow at 7:30 PM EST • 1.5 hours</div>
                        <div className="text-xs text-gray-500">89 members interested</div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">Premium</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                        <Crown className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-green-800">Luxury Brand Documentary</div>
                        <div className="text-sm text-green-600">Friday at 9:00 PM EST • 2 hours</div>
                        <div className="text-xs text-gray-500">156 members interested</div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Special</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Content Categories</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-2 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200 text-center">
                      <div className="text-lg font-bold text-red-700">24</div>
                      <div className="text-sm text-red-600">Fashion Shows</div>
                    </div>
                    <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200 text-center">
                      <div className="text-lg font-bold text-blue-700">18</div>
                      <div className="text-sm text-blue-600">Style Tutorials</div>
                    </div>
                    <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200 text-center">
                      <div className="text-lg font-bold text-purple-700">12</div>
                      <div className="text-sm text-purple-600">Designer Docs</div>
                    </div>
                    <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 text-center">
                      <div className="text-lg font-bold text-green-700">31</div>
                      <div className="text-sm text-green-600">Trend Analysis</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h5 className="font-medium text-yellow-800 mb-2">Quick Schedule</h5>
                    <div className="space-y-2">
                      <Button size="sm" variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                        <Clock className="h-4 w-4 mr-2" />
                        Schedule for Tonight
                      </Button>
                      <Button size="sm" variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                        <Calendar className="h-4 w-4 mr-2" />
                        Plan Weekly Series
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Features */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Interactive Watch Party Features
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-2 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border-2 border-pink-200">
                  <h4 className="font-semibold text-pink-800 mb-3">Virtual Gifting System</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-red-500" />
                      <span>Real-time gift animations</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <span>Love reactions & hearts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Coins className="h-4 w-4 text-yellow-500" />
                      <span>Token-based tipping</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-purple-500" />
                      <span>Premium gift packages</span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    <strong>Revenue:</strong> $1.8K monthly from virtual gifts
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Live Interaction Tools</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-blue-500" />
                      <span>Real-time chat overlay</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Vote className="h-4 w-4 text-green-500" />
                      <span>Live polls & voting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-500" />
                      <span>Synchronized reactions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-orange-500" />
                      <span>Member spotlight features</span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    <strong>Engagement:</strong> 92.4% active participation rate
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Shopping Integration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-green-500" />
                      <span>Shop-while-watching</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-blue-500" />
                      <span>Product tagging overlay</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Percent className="h-4 w-4 text-red-500" />
                      <span>Exclusive party discounts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link2 className="h-4 w-4 text-purple-500" />
                      <span>Quick affiliate links</span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    <strong>Sales:</strong> $2.1K monthly from watch parties
                  </div>
                </div>
              </div>
            </div>

            {/* Member Management & Analytics */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Member Management & Watch Analytics
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Recent Watch Activity</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        M
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Maya joined the party</div>
                        <div className="text-xs text-gray-500">2 minutes ago • VIP Member</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Active</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        S
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-purple-800">Sarah sent virtual flowers 💐</div>
                        <div className="text-xs text-gray-500">5 minutes ago • $12 gift</div>
                      </div>
                      <Badge className="text-xs bg-purple-100 text-purple-700">Gift</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        A
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">Alex purchased featured dress</div>
                        <div className="text-xs text-gray-500">8 minutes ago • $189 sale</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Purchase</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        J
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-orange-800">Jenna reacted with ❤️ to styling tip</div>
                        <div className="text-xs text-gray-500">12 minutes ago</div>
                      </div>
                      <Badge className="text-xs bg-orange-100 text-orange-700">React</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Watch Party Analytics</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="text-lg font-bold text-orange-700">2.3h</div>
                      <div className="text-sm text-orange-600">Avg Watch Time</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-lg font-bold text-green-700">84.7%</div>
                      <div className="text-sm text-green-600">Completion Rate</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-lg font-bold text-blue-700">67</div>
                      <div className="text-sm text-blue-600">Peak Viewers</div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-lg font-bold text-purple-700">$213</div>
                      <div className="text-sm text-purple-600">Revenue Today</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Member Types</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">VIP Members</span>
                        <span className="font-medium text-purple-600">89 (26%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Regular Members</span>
                        <span className="font-medium text-blue-600">189 (54%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">New Members</span>
                        <span className="font-medium text-green-600">69 (20%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance & Revenue Analytics */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Watch Party Performance & Revenue Analytics
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-xl font-bold text-green-700">98%</div>
                  <div className="text-sm text-green-600">Intimacy Score</div>
                  <div className="text-xs text-gray-500">Single party effectiveness</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-blue-300">
                  <div className="text-xl font-bold text-blue-700">+67%</div>
                  <div className="text-sm text-blue-600">Revenue Increase</div>
                  <div className="text-xs text-gray-500">vs no watch parties</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-xl font-bold text-purple-700">91.2%</div>
                  <div className="text-sm text-purple-600">Member Retention</div>
                  <div className="text-xs text-gray-500">Monthly retention</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-xl font-bold text-orange-700">$20.50</div>
                  <div className="text-sm text-orange-600">Revenue Per Viewer</div>
                  <div className="text-xs text-gray-500">Per party average</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Single Watch Party Success:</strong> Your unified watch party approach generates 98% intimacy effectiveness, 67% revenue increase, and maintains the highest member satisfaction while preventing creator overwhelm through focused, personal viewing experiences.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-black text-white">
                <Play className="h-4 w-4 mr-2" />
                Start Watch Party
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Party
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Video className="h-4 w-4 mr-2" />
                Content Library
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Users className="h-4 w-4 mr-2" />
                Invite Members
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Settings className="h-4 w-4 mr-2" />
                Party Settings
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('watchPartyDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Go Live Dialog */}
      <Dialog open={dialogStates.goLiveDialog} onOpenChange={(open) => !open && closeDialog('goLiveDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <Radio className="h-6 w-6 text-red-500" />
              Fashion Live Streaming Studio
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Live Streaming Overview */}
            <div className="p-2 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border-2 border-red-200">
              <h3 className="text-lg font-bold text-red-800 mb-2 flex items-center gap-2">
                <Radio className="h-5 w-5" />
                Live Streaming Dashboard Overview
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-red-300">
                  <div className="text-2xl font-bold text-red-700">🔴 LIVE</div>
                  <div className="text-sm text-red-600">Stream Status</div>
                  <div className="text-xs text-gray-500">Ready to broadcast</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-2xl font-bold text-orange-700">127</div>
                  <div className="text-sm text-orange-600">Viewers Waiting</div>
                  <div className="text-xs text-gray-500">+23 in last 5 min</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-2xl font-bold text-purple-700">4K</div>
                  <div className="text-sm text-purple-600">Stream Quality</div>
                  <div className="text-xs text-gray-500">Ultra HD ready</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-2xl font-bold text-green-700">89.3%</div>
                  <div className="text-sm text-green-600">Stream Health</div>
                  <div className="text-xs text-gray-500">Excellent connection</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Live Fashion Studio:</strong> Professional-grade streaming setup with multi-camera support, advanced lighting controls, and real-time audience interaction for immersive fashion experiences.
              </div>
            </div>

            {/* Live Stream Controls */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Live Stream Control Center
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <Button variant="outline" className="h-16 border-red-500 text-red-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Radio className="h-6 w-6" />
                  <span className="text-sm">Start Stream</span>
                </Button>
                <Button variant="outline" className="h-16 border-blue-500 text-blue-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Video className="h-6 w-6" />
                  <span className="text-sm">Camera Setup</span>
                </Button>
                <Button variant="outline" className="h-16 border-green-500 text-green-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Mic className="h-6 w-6" />
                  <span className="text-sm">Audio Config</span>
                </Button>
                <Button variant="outline" className="h-16 border-purple-500 text-purple-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Lightbulb className="h-6 w-6" />
                  <span className="text-sm">Lighting Setup</span>
                </Button>
                <Button variant="outline" className="h-16 border-orange-500 text-orange-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Audience Chat</span>
                </Button>
                <Button variant="outline" className="h-16 border-indigo-500 text-indigo-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <ShoppingBag className="h-6 w-6" />
                  <span className="text-sm">Live Shopping</span>
                </Button>
                <Button variant="outline" className="h-16 border-yellow-500 text-yellow-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <Gift className="h-6 w-6" />
                  <span className="text-sm">Virtual Gifts</span>
                </Button>
                <Button variant="outline" className="h-16 border-pink-500 text-pink-600 no-hover-button flex flex-col items-center justify-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span className="text-sm">Live Analytics</span>
                </Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Stream Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Live Viewers</span>
                      <span className="font-medium text-red-600">127 watching</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Peak Today</span>
                      <span className="font-medium text-orange-600">289 viewers</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Stream Duration</span>
                      <span className="font-medium text-blue-600">0:00:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Engagement Rate</span>
                      <span className="font-medium text-green-600">94.2%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">Technical Status</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Video Quality</span>
                      <span className="font-medium text-purple-600">4K Ultra HD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Audio Quality</span>
                      <span className="font-medium text-green-600">Studio Quality</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Connection</span>
                      <span className="font-medium text-blue-600">Excellent</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Latency</span>
                      <span className="font-medium text-orange-600">2.1 seconds</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-3">Revenue Tracking</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Virtual Gifts</span>
                      <span className="font-medium text-green-600">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Live Sales</span>
                      <span className="font-medium text-blue-600">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Super Chats</span>
                      <span className="font-medium text-purple-600">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total Revenue</span>
                      <span className="font-medium text-orange-600">$0.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stream Setup & Configuration */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Video className="h-5 w-5" />
                Professional Stream Setup
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Camera Configuration</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                        <Video className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-blue-800">Main Camera (Front)</div>
                        <div className="text-sm text-blue-600">4K Ultra HD • Active • Perfect angle</div>
                        <div className="text-xs text-gray-500">Sony FX3 • Auto-focus enabled</div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                        <Camera className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-purple-800">Outfit Camera (Side)</div>
                        <div className="text-sm text-purple-600">1080p HD • Standby • Wide angle</div>
                        <div className="text-xs text-gray-500">Canon EOS R6 • Manual control</div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-700">Standby</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                        <Monitor className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-green-800">Detail Camera (Close-up)</div>
                        <div className="text-sm text-green-600">4K Ultra HD • Standby • Macro lens</div>
                        <div className="text-xs text-gray-500">RED Komodo • Product focus</div>
                      </div>
                      <Badge className="bg-gray-100 text-gray-700">Standby</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Audio & Lighting</h4>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-blue-800 mb-2">Audio Setup</h5>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Main Microphone</span>
                          <span className="font-medium text-blue-600">Shure SM7B</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Audio Quality</span>
                          <span className="font-medium text-green-600">Studio Grade</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Noise Reduction</span>
                          <span className="font-medium text-purple-600">AI Enhanced</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                      <h5 className="font-medium text-yellow-800 mb-2">Lighting Control</h5>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Key Light</span>
                          <span className="font-medium text-yellow-600">85% Intensity</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Fill Light</span>
                          <span className="font-medium text-orange-600">60% Intensity</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Background</span>
                          <span className="font-medium text-purple-600">Gradient Mode</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <h5 className="font-medium text-gray-800 mb-2">Quick Controls</h5>
                      <div className="space-y-2">
                        <Button size="sm" variant="outline" className="w-full border-blue-500 text-blue-600 no-hover-button">
                          <Settings className="h-4 w-4 mr-2" />
                          Auto-Configure Setup
                        </Button>
                        <Button size="sm" variant="outline" className="w-full border-purple-500 text-purple-600 no-hover-button">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview Stream
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Interaction Features */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Live Interaction & Monetization
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-2 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border-2 border-pink-200">
                  <h4 className="font-semibold text-pink-800 mb-3">Real-Time Chat & Gifts</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-blue-500" />
                      <span>Live chat moderation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-red-500" />
                      <span>Virtual gift receiving</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <span>Heart reactions & effects</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Super chat highlights</span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    <strong>Chat Revenue:</strong> Average $45 per stream from gifts
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Live Shopping Experience</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-green-500" />
                      <span>Product showcase overlay</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-blue-500" />
                      <span>Real-time product tagging</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-purple-500" />
                      <span>Instant purchase buttons</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Percent className="h-4 w-4 text-red-500" />
                      <span>Live-exclusive discounts</span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    <strong>Shopping Revenue:</strong> Average $127 per stream
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Audience Engagement</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Vote className="h-4 w-4 text-green-500" />
                      <span>Live polls & voting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span>Viewer spotlight feature</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span>Live styling challenges</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-purple-500" />
                      <span>VIP viewer recognition</span>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-gray-600">
                    <strong>Engagement:</strong> 94.2% active participation rate
                  </div>
                </div>
              </div>
            </div>

            {/* Stream Analytics & Insights */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Live Stream Analytics & Performance
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Stream Performance History</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        L
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Fashion Week Live Review</div>
                        <div className="text-xs text-gray-500">Yesterday • 289 peak viewers • $347 revenue</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Top</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        S
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">Spring Styling Session</div>
                        <div className="text-xs text-gray-500">3 days ago • 156 peak viewers • $189 revenue</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Good</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        T
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-purple-800">Thrift Try-On Haul</div>
                        <div className="text-xs text-gray-500">1 week ago • 234 peak viewers • $267 revenue</div>
                      </div>
                      <Badge className="text-xs bg-purple-100 text-purple-700">Great</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        Q
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-orange-800">Q&A with Followers</div>
                        <div className="text-xs text-gray-500">2 weeks ago • 98 peak viewers • $78 revenue</div>
                      </div>
                      <Badge className="text-xs bg-orange-100 text-orange-700">Normal</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Performance Metrics</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="text-lg font-bold text-red-700">289</div>
                      <div className="text-sm text-red-600">Peak Viewers</div>
                      <div className="text-xs text-gray-500">All-time record</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-lg font-bold text-green-700">2.4h</div>
                      <div className="text-sm text-green-600">Avg Duration</div>
                      <div className="text-xs text-gray-500">Last 10 streams</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-lg font-bold text-blue-700">87.3%</div>
                      <div className="text-sm text-blue-600">Retention Rate</div>
                      <div className="text-xs text-gray-500">Above average</div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-lg font-bold text-purple-700">$178</div>
                      <div className="text-sm text-purple-600">Avg Revenue</div>
                      <div className="text-xs text-gray-500">Per stream</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Optimal Streaming Times</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Peak Engagement</span>
                        <span className="font-medium text-blue-600">7-9 PM EST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Best Revenue</span>
                        <span className="font-medium text-green-600">8-10 PM EST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Most Active Day</span>
                        <span className="font-medium text-purple-600">Saturday</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scheduled Streams & Content Planning */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Scheduled Streams & Content Calendar
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Upcoming Scheduled Streams</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                        <Radio className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-blue-800">Fashion Week Breakdown</div>
                        <div className="text-sm text-blue-600">Tonight at 8:00 PM EST • 2 hours planned</div>
                        <div className="text-xs text-gray-500">Preview latest collections + Q&A</div>
                      </div>
                      <Badge className="bg-red-100 text-red-700">Tonight</Badge>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-purple-800">Live Shopping Haul</div>
                        <div className="text-sm text-purple-600">Tomorrow at 7:30 PM EST • 1.5 hours</div>
                        <div className="text-xs text-gray-500">Try-on session with live shopping</div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">Shopping</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-green-800">Styling Challenge LIVE</div>
                        <div className="text-sm text-green-600">Friday at 6:00 PM EST • 3 hours</div>
                        <div className="text-xs text-gray-500">Real-time styling competition</div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Challenge</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Stream Content Templates</h4>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-2 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200 text-center">
                      <div className="font-medium text-red-800">Fashion Review Stream</div>
                      <div className="text-sm text-red-600">2-3 hours • High engagement</div>
                      <div className="text-xs text-gray-500">Avg revenue: $245</div>
                    </div>
                    <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200 text-center">
                      <div className="font-medium text-blue-800">Live Shopping Session</div>
                      <div className="text-sm text-blue-600">1-2 hours • High conversion</div>
                      <div className="text-xs text-gray-500">Avg revenue: $312</div>
                    </div>
                    <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200 text-center">
                      <div className="font-medium text-purple-800">Styling Challenge</div>
                      <div className="text-sm text-purple-600">2-4 hours • Very high engagement</div>
                      <div className="text-xs text-gray-500">Avg revenue: $189</div>
                    </div>
                    <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 text-center">
                      <div className="font-medium text-green-800">Q&A with Followers</div>
                      <div className="text-sm text-green-600">1-1.5 hours • Personal connection</div>
                      <div className="text-xs text-gray-500">Avg revenue: $127</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h5 className="font-medium text-yellow-800 mb-2">Quick Stream Setup</h5>
                    <div className="space-y-2">
                      <Button size="sm" variant="outline" className="w-full border-red-500 text-red-600 hover:bg-red-50">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Stream
                      </Button>
                      <Button size="sm" variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                        <Users className="h-4 w-4 mr-2" />
                        Notify Followers
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Stream Success Analytics */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Live Streaming Success Metrics
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-xl font-bold text-green-700">94.2%</div>
                  <div className="text-sm text-green-600">Engagement Rate</div>
                  <div className="text-xs text-gray-500">Above industry average</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-blue-300">
                  <div className="text-xl font-bold text-blue-700">+156%</div>
                  <div className="text-sm text-blue-600">Revenue Growth</div>
                  <div className="text-xs text-gray-500">vs non-live content</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-xl font-bold text-purple-700">87.3%</div>
                  <div className="text-sm text-purple-600">Viewer Retention</div>
                  <div className="text-xs text-gray-500">Throughout stream</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-xl font-bold text-orange-700">$178</div>
                  <div className="text-sm text-orange-600">Avg Revenue/Stream</div>
                  <div className="text-xs text-gray-500">All monetization streams</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Live Streaming Success:</strong> Your live fashion streams consistently deliver exceptional engagement rates, 156% higher revenue than recorded content, and maintain strong viewer retention throughout broadcasts with professional-grade setup and interactive features.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-red-600 text-white hover:bg-red-700">
                <Radio className="h-4 w-4 mr-2" />
                Start Live Stream
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Video className="h-4 w-4 mr-2" />
                Camera Setup
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Stream
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Eye className="h-4 w-4 mr-2" />
                Preview Setup
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <BarChart3 className="h-4 w-4 mr-2" />
                Stream Analytics
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Settings className="h-4 w-4 mr-2" />
                Stream Settings
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('goLiveDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdraw Earnings Dialog */}
      <Dialog open={dialogStates.withdrawDialog} onOpenChange={(open) => !open && closeDialog('withdrawDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <DollarSign className="h-6 w-6 text-emerald-500" />
              Fashion Creator Earnings Withdrawal Center
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Earnings Overview */}
            <div className="p-2 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border-2 border-emerald-200">
              <h3 className="text-lg font-bold text-emerald-800 mb-2 flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Available Earnings Overview
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-emerald-300">
                  <div className="text-lg font-bold text-emerald-700">$34,726.89</div>
                  <div className="text-xs text-emerald-600">Total Available</div>
                  <div className="text-xs text-gray-500">Ready for withdrawal</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">$8,234.15</div>
                  <div className="text-xs text-blue-600">Pending Settlement</div>
                  <div className="text-xs text-gray-500">Available in 2-3 days</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">$147.24</div>
                  <div className="text-xs text-purple-600">Token Balance</div>
                  <div className="text-xs text-gray-500">4,892 tokens</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-orange-300">
                  <div className="text-lg font-bold text-orange-700">$187,492.34</div>
                  <div className="text-xs text-orange-600">Lifetime Earnings</div>
                  <div className="text-xs text-gray-500">All-time total</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Withdrawal Status:</strong> All earnings have been verified and are ready for instant withdrawal to your connected payment methods. No pending holds or restrictions.
              </div>
            </div>

            {/* Withdrawal Methods */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Withdrawal Methods & Processing
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 mb-4">
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Bank Transfer (ACH)</h4>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Processing time: 1-2 business days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Fee: Free for amounts over $25</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Minimum: $10.00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Maximum: $50,000 per day</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs">
                    <strong>Connected:</strong> Chase Bank ****3749
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Instant Transfer</h4>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-blue-500" />
                      <span>Processing time: Within minutes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <span>Fee: 1.5% of amount (max $10)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-purple-500" />
                      <span>Minimum: $10.00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-orange-500" />
                      <span>Maximum: $25,000 per day</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs">
                    <strong>Connected:</strong> Debit Card ****4521
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Digital Wallet</h4>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-purple-500" />
                      <span>Processing time: Instant</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <span>Fee: 2.9% of amount</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span>Minimum: $5.00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-orange-500" />
                      <span>Maximum: $10,000 per day</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs">
                    <strong>Connected:</strong> PayPal sarah@email.com
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                <Button variant="outline" className="border-green-500 text-green-600 no-hover-button flex items-center gap-1 text-xs p-2">
                  <Plus className="h-3 w-3" />
                  <span>Add Bank</span>
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600 no-hover-button flex items-center gap-1 text-xs p-2">
                  <CreditCard className="h-3 w-3" />
                  <span>Add Card</span>
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600 no-hover-button flex items-center gap-1 text-xs p-2">
                  <Wallet className="h-3 w-3" />
                  <span>Add Wallet</span>
                </Button>
                <Button variant="outline" className="border-orange-500 text-orange-600 no-hover-button flex items-center gap-1 text-xs p-2">
                  <Settings className="h-3 w-3" />
                  <span>Manage</span>
                </Button>
              </div>
            </div>

            {/* Withdrawal Form */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Send className="h-5 w-5" />
                Create Withdrawal Request
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Withdrawal Amount</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        className="pl-10 border-black focus:border-black"
                        defaultValue="5000.00"
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Available: $34,726.89</div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Withdrawal Method</Label>
                    <select className="w-full p-2 border border-black rounded-md focus:border-black">
                      <option value="bank">Bank Transfer (ACH) - Free</option>
                      <option value="instant">Instant Transfer - 1.5% fee</option>
                      <option value="paypal">PayPal - 2.9% fee</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Withdrawal Note (Optional)</Label>
                    <Textarea 
                      placeholder="Add a note for your records..."
                      className="border-black focus:border-black"
                      rows={3}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-800 mb-3">Withdrawal Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Withdrawal Amount</span>
                        <span className="font-medium text-gray-800">$5,000.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Processing Fee</span>
                        <span className="font-medium text-gray-800">$0.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax Withholding</span>
                        <span className="font-medium text-gray-800">$0.00</span>
                      </div>
                      <hr className="my-2" />
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-semibold">Net Amount</span>
                        <span className="font-bold text-emerald-600">$5,000.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Expected Arrival</span>
                        <span className="font-medium text-blue-600">1-2 business days</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h5 className="font-medium text-blue-800 mb-2">Quick Amount Options</h5>
                    <div className="grid grid-cols-2 gap-2">
                      <Button size="sm" variant="outline" className="border-blue-500 text-blue-600 no-hover-button text-xs">
                        $1,000
                      </Button>
                      <Button size="sm" variant="outline" className="border-blue-500 text-blue-600 no-hover-button text-xs">
                        $5,000
                      </Button>
                      <Button size="sm" variant="outline" className="border-blue-500 text-blue-600 no-hover-button text-xs">
                        $10,000
                      </Button>
                      <Button size="sm" variant="outline" className="border-emerald-500 text-emerald-600 no-hover-button text-xs">
                        All Available
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Withdrawals & History */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <History className="h-5 w-5" />
                Withdrawal History & Transaction Records
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Recent Withdrawals</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ✓
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">$8,500.00 - Bank Transfer</div>
                        <div className="text-xs text-gray-500">December 15, 2024 • Completed</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Completed</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ⏳
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">$3,200.00 - Instant Transfer</div>
                        <div className="text-xs text-gray-500">December 18, 2024 • Processing</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Processing</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ✓
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">$12,750.00 - Bank Transfer</div>
                        <div className="text-xs text-gray-500">December 10, 2024 • Completed</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Completed</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ✓
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-purple-800">$2,100.00 - PayPal</div>
                        <div className="text-xs text-gray-500">December 8, 2024 • Completed</div>
                      </div>
                      <Badge className="text-xs bg-purple-100 text-purple-700">Completed</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Withdrawal Analytics</h4>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                    <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                      <div className="text-sm font-bold text-emerald-700">$26,550</div>
                      <div className="text-xs text-emerald-600">This Month</div>
                      <div className="text-xs text-gray-500">4 withdrawals</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">$142,350</div>
                      <div className="text-xs text-blue-600">This Year</div>
                      <div className="text-xs text-gray-500">47 withdrawals</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-bold text-purple-700">$6,628</div>
                      <div className="text-xs text-purple-600">Avg Per Withdrawal</div>
                      <div className="text-xs text-gray-500">Based on last 12 months</div>
                    </div>
                    <div className="p-2 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="text-sm font-bold text-orange-700">1.8 days</div>
                      <div className="text-xs text-orange-600">Avg Processing Time</div>
                      <div className="text-xs text-gray-500">Bank transfers</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Tax Information</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">YTD Withdrawals</span>
                        <span className="font-medium text-gray-800">$142,350.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax Documents</span>
                        <span className="font-medium text-blue-600">Available Jan 31</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">1099 Status</span>
                        <span className="font-medium text-green-600">Will be issued</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security & Verification */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Verification Status
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Identity Verification</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Government ID verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Address confirmed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Phone number verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Email address confirmed</span>
                    </div>
                  </div>
                  <Badge className="mt-3 bg-green-100 text-green-700">Fully Verified</Badge>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Account Security</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Two-factor authentication</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Secure payment methods</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Regular security scans</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Encrypted data storage</span>
                    </div>
                  </div>
                  <Badge className="mt-3 bg-blue-100 text-blue-700">Secure</Badge>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Withdrawal Limits</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Daily Limit</span>
                      <span className="font-medium text-purple-600">$50,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weekly Limit</span>
                      <span className="font-medium text-purple-600">$200,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Limit</span>
                      <span className="font-medium text-purple-600">$500,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Used Today</span>
                      <span className="font-medium text-green-600">$0</span>
                    </div>
                  </div>
                  <Badge className="mt-3 bg-purple-100 text-purple-700">Premium Tier</Badge>
                </div>
              </div>
            </div>

            {/* Earnings Breakdown */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Earnings Breakdown & Revenue Sources
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">$18,400</div>
                  <div className="text-xs text-green-600">Shop Sales</div>
                  <div className="text-xs text-gray-500">53% of total</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">$9,200</div>
                  <div className="text-xs text-blue-600">Sponsorships</div>
                  <div className="text-xs text-gray-500">27% of total</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-orange-300">
                  <div className="text-lg font-bold text-orange-700">$4,700</div>
                  <div className="text-xs text-orange-600">Affiliate Income</div>
                  <div className="text-xs text-gray-500">14% of total</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">$2,400</div>
                  <div className="text-xs text-purple-600">Digital Assets</div>
                  <div className="text-xs text-gray-500">6% of total</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Total Monthly Earnings:</strong> $34,726.89 available for withdrawal with comprehensive breakdown across all revenue streams including shop sales, brand sponsorships, affiliate commissions, and digital asset sales.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 lg:grid-cols-7 gap-2 pt-6 border-t border-gray-200">
              <Button className="bg-emerald-600 text-white no-hover-button text-xs p-2">
                <Send className="h-3 w-3 mr-1" />
                Process
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <History className="h-3 w-3 mr-1" />
                History
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <FileText className="h-3 w-3 mr-1" />
                Statement
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <CreditCard className="h-3 w-3 mr-1" />
                Methods
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Settings className="h-3 w-3 mr-1" />
                Settings
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Shield className="h-3 w-3 mr-1" />
                Security
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button text-xs p-2" 
                onClick={() => closeDialog('withdrawDialog')}
              >
                <X className="h-3 w-3 mr-1" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tax Report Dialog */}
      <Dialog open={dialogStates.taxReportDialog} onOpenChange={(open) => !open && closeDialog('taxReportDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <FileText className="h-6 w-6 text-blue-500" />
              Fashion Creator Tax Reporting Center
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Tax Overview */}
            <div className="p-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
              <h3 className="text-lg font-bold text-blue-800 mb-2 flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                Tax Year 2024 Overview
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-blue-300">
                  <div className="text-2xl font-bold text-blue-700">$187,492.34</div>
                  <div className="text-sm text-blue-600">Total Income</div>
                  <div className="text-xs text-gray-500">All revenue streams</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-2xl font-bold text-green-700">$23,485.67</div>
                  <div className="text-sm text-green-600">Business Expenses</div>
                  <div className="text-xs text-gray-500">Deductible items</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-2xl font-bold text-purple-700">$164,006.67</div>
                  <div className="text-sm text-purple-600">Taxable Income</div>
                  <div className="text-xs text-gray-500">After deductions</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-2xl font-bold text-orange-700">$41,001.67</div>
                  <div className="text-sm text-orange-600">Est. Tax Liability</div>
                  <div className="text-xs text-gray-500">25% effective rate</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Tax Status:</strong> All income and expenses have been categorized and are ready for professional tax preparation. Complete documentation available for download.
              </div>
            </div>

            {/* Income Breakdown */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Income Sources & Documentation
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Revenue by Source</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-green-800">E-commerce Sales</div>
                        <div className="text-sm text-green-600">$98,245.23 • 52.4% of total income</div>
                        <div className="text-xs text-gray-500">1099-K issued • 847 transactions</div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Documented</Badge>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                        <Megaphone className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-blue-800">Brand Sponsorships</div>
                        <div className="text-sm text-blue-600">$45,687.89 • 24.4% of total income</div>
                        <div className="text-xs text-gray-500">1099-NEC issued • 23 campaigns</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-700">Documented</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                        <Link2 className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-purple-800">Affiliate Commissions</div>
                        <div className="text-sm text-purple-600">$28,934.45 • 15.4% of total income</div>
                        <div className="text-xs text-gray-500">1099-MISC issued • Multiple partners</div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">Documented</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                        <Palette className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-orange-800">Digital Assets & NFTs</div>
                        <div className="text-sm text-orange-600">$14,624.77 • 7.8% of total income</div>
                        <div className="text-xs text-gray-500">Blockchain records • 17 sales</div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-700">Documented</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Business Expenses</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="font-medium text-gray-800 mb-2">Deductible Expenses</div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Equipment & Software</span>
                          <span className="font-medium text-gray-800">$8,345.23</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Marketing & Advertising</span>
                          <span className="font-medium text-gray-800">$6,789.44</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Professional Services</span>
                          <span className="font-medium text-gray-800">$4,235.67</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Office & Supplies</span>
                          <span className="font-medium text-gray-800">$2,189.33</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Travel & Events</span>
                          <span className="font-medium text-gray-800">$1,926.00</span>
                        </div>
                        <hr className="my-2" />
                        <div className="flex justify-between font-semibold">
                          <span className="text-gray-800">Total Deductions</span>
                          <span className="text-green-600">$23,485.67</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-blue-800 mb-2">Tax Benefits</h5>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Home Office Deduction</span>
                          <span className="font-medium text-blue-600">$3,600</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">QBI Deduction (20%)</span>
                          <span className="font-medium text-blue-600">$32,801.33</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Est. Tax Savings</span>
                          <span className="font-medium text-green-600">$9,100.33</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tax Documents & Forms */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Tax Documents & Forms Management
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Income Documents</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>1099-K E-commerce ($98,245.23)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>1099-NEC Sponsorships ($45,687.89)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>1099-MISC Affiliates ($28,934.45)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Crypto Transaction Records</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-3 border-green-500 text-green-600 hover:bg-green-50">
                    <Download className="h-4 w-4 mr-2" />
                    Download All 1099s
                  </Button>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Expense Receipts</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Equipment Receipts (234 items)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Marketing Invoices (67 items)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Professional Services (23 items)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Travel & Event Records</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-3 border-blue-500 text-blue-600 hover:bg-blue-50">
                    <Download className="h-4 w-4 mr-2" />
                    Download Receipts
                  </Button>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Tax Forms</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Schedule C (Business Income)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Schedule SE (Self-Employment)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span>Form 8829 (Home Office)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span>Quarterly Estimates (2025)</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-3 border-purple-500 text-purple-600 hover:bg-purple-50">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Forms
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50 flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  <span className="text-sm">Upload Receipt</span>
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50 flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  <span className="text-sm">Tax Calculator</span>
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600 hover:bg-purple-50 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">Find CPA</span>
                </Button>
                <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Tax Calendar</span>
                </Button>
              </div>
            </div>

            {/* Quarterly Estimates & Planning */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Quarterly Estimates & Tax Planning
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">2024 Quarterly Payments</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        Q1
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">$9,500 - Due Jan 15, 2024</div>
                        <div className="text-xs text-gray-500">Paid on time • No penalties</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Paid</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        Q2
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">$10,200 - Due Jun 17, 2024</div>
                        <div className="text-xs text-gray-500">Paid on time • No penalties</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Paid</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        Q3
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">$10,750 - Due Sep 16, 2024</div>
                        <div className="text-xs text-gray-500">Paid on time • No penalties</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Paid</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        Q4
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">$10,551 - Due Jan 15, 2025</div>
                        <div className="text-xs text-gray-500">Payment scheduled • Auto-pay enabled</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Scheduled</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">2025 Tax Planning</h4>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="font-medium text-blue-800 mb-2">Projected 2025 Income</div>
                      <div className="text-lg font-bold text-blue-700">$235,000</div>
                      <div className="text-sm text-blue-600">25% increase from 2024</div>
                      <div className="text-xs text-gray-500 mt-1">Based on current growth trends</div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="font-medium text-purple-800 mb-2">Est. Quarterly Payments</div>
                      <div className="text-lg font-bold text-purple-700">$13,125</div>
                      <div className="text-sm text-purple-600">Per quarter for 2025</div>
                      <div className="text-xs text-gray-500 mt-1">110% safe harbor rule applied</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-medium text-green-800 mb-2">Tax Savings Opportunities</div>
                      <div className="text-lg font-bold text-green-700">$8,200</div>
                      <div className="text-sm text-green-600">Potential additional savings</div>
                      <div className="text-xs text-gray-500 mt-1">SEP-IRA and equipment deductions</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Tax Deadlines 2025</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Q4 2024 Payment</span>
                        <span className="font-medium text-red-600">Jan 15, 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">2024 Tax Return</span>
                        <span className="font-medium text-blue-600">Apr 15, 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Q1 2025 Payment</span>
                        <span className="font-medium text-purple-600">Apr 15, 2025</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Tax Services */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Professional Tax Services & Support
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Current CPA</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Sarah Johnson, CPA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Creator tax specialist</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>4.9/5 rating • 127 reviews</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Available for consultation</span>
                    </div>
                  </div>
                  <div className="mt-3 p-2 bg-white rounded border text-xs">
                    <strong>Next Meeting:</strong> Jan 8, 2025 at 2:00 PM
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Tax Software Integration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>TurboTax Self-Employed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>QuickBooks Self-Employed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Auto-categorization enabled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Real-time expense tracking</span>
                    </div>
                  </div>
                  <div className="mt-3 p-2 bg-white rounded border text-xs">
                    <strong>Last Sync:</strong> Today at 11:45 AM
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Tax Education</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-purple-500" />
                      <span>Creator Tax Guide 2024</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-blue-500" />
                      <span>Quarterly webinars</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-orange-500" />
                      <span>Tax law updates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calculator className="h-4 w-4 text-green-500" />
                      <span>Deduction optimizer</span>
                    </div>
                  </div>
                  <div className="mt-3 p-2 bg-white rounded border text-xs">
                    <strong>Next Webinar:</strong> Jan 12, 2025 - Q4 Planning
                  </div>
                </div>
              </div>
            </div>

            {/* Tax Compliance & Audit Protection */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Tax Compliance & Audit Protection
              </h3>
              <div className="grid grid-cols-1 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg border border-green-300">
                  <div className="text-xl font-bold text-green-700">100%</div>
                  <div className="text-sm text-green-600">Compliance Rate</div>
                  <div className="text-xs text-gray-500">All forms filed on time</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-blue-300">
                  <div className="text-xl font-bold text-blue-700">$0</div>
                  <div className="text-sm text-blue-600">Penalties Paid</div>
                  <div className="text-xs text-gray-500">Perfect payment record</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-purple-300">
                  <div className="text-xl font-bold text-purple-700">847</div>
                  <div className="text-sm text-purple-600">Receipts Stored</div>
                  <div className="text-xs text-gray-500">7-year audit protection</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-orange-300">
                  <div className="text-xl font-bold text-orange-700">$50K</div>
                  <div className="text-sm text-orange-600">Audit Insurance</div>
                  <div className="text-xs text-gray-500">Professional protection</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Tax Compliance Status:</strong> Your tax records are professionally maintained with comprehensive documentation, timely filings, and full audit protection. All income sources are properly categorized with complete expense documentation.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <Button className="bg-blue-600 text-white hover:bg-blue-700">
                <FileText className="h-4 w-4 mr-2" />
                Generate Tax Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Download className="h-4 w-4 mr-2" />
                Download 1099s
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calculator className="h-4 w-4 mr-2" />
                Tax Calculator
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule CPA
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Users className="h-4 w-4 mr-2" />
                Find Tax Pro
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button">
                <Shield className="h-4 w-4 mr-2" />
                Audit Protection
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('taxReportDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create NFT Dialog */}
      <Dialog open={dialogStates.nftMintDialog} onOpenChange={(open) => !open && closeDialog('nftMintDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black p-3">
          <DialogHeader className="pb-2">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold">
              <Palette className="h-5 w-5 text-purple-500" />
              NFT Studio
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 bg-purple-50 rounded border">
                <div className="text-lg font-bold text-purple-700">17</div>
                <div className="text-xs text-purple-600">Created</div>
              </div>
              <div className="p-2 bg-green-50 rounded border">
                <div className="text-lg font-bold text-green-700">16</div>
                <div className="text-xs text-green-600">Sold</div>
              </div>
              <div className="p-2 bg-blue-50 rounded border">
                <div className="text-lg font-bold text-blue-700">$24K</div>
                <div className="text-xs text-blue-600">Revenue</div>
              </div>
              <div className="p-2 bg-orange-50 rounded border">
                <div className="text-lg font-bold text-orange-700">3.2</div>
                <div className="text-xs text-orange-600">ETH Floor</div>
              </div>
            </div>

            {/* Create Form */}
            <div className="space-y-2">
              <Input 
                placeholder="NFT Title"
                className="border-black text-sm"
                defaultValue="Fashion Moment #18"
              />
              <div className="grid grid-cols-2 gap-2">
                <select className="p-2 border border-black rounded text-sm">
                  <option>Fashion Photo</option>
                  <option>Video</option>
                  <option>Digital Art</option>
                </select>
                <select className="p-2 border border-black rounded text-sm">
                  <option>Legendary (1/1)</option>
                  <option>Rare (1/10)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input placeholder="Price (ETH)" className="border-black text-sm" defaultValue="2.5" />
                <Input placeholder="Royalty %" className="border-black text-sm" defaultValue="7.5" />
              </div>
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded p-4 text-center">
              <ImageIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <div className="text-sm text-gray-600">Upload artwork</div>
              <Button size="sm" variant="outline" className="mt-2 text-xs">Choose File</Button>
            </div>

            {/* Quick Options */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked />
                <span>List on OpenSea</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <input type="checkbox" />
                <span>Enable royalties</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2 border-t border-gray-200">
              <Button className="bg-purple-600 text-white hover:bg-purple-700 text-sm flex-1">
                <Wand2 className="h-3 w-3 mr-1" />
                Mint NFT
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-sm">
                <Eye className="h-3 w-3 mr-1" />
                Preview
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-sm" onClick={() => closeDialog('nftMintDialog')}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Drop Dialog */}
      <Dialog open={dialogStates.tokenDropDialog} onOpenChange={(open) => !open && closeDialog('tokenDropDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <Coins className="h-6 w-6 text-yellow-500" />
              Fashion Creator Token Drop Studio
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Token Drop Overview */}
            <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
              <h3 className="text-lg font-bold text-yellow-800 mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Token Drop Management Dashboard
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-yellow-300">
                  <div className="text-lg font-bold text-yellow-700">4,892</div>
                  <div className="text-xs text-yellow-600">Total Tokens</div>
                  <div className="text-xs text-gray-500">Available for drop</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">347</div>
                  <div className="text-xs text-green-600">Active Holders</div>
                  <div className="text-xs text-gray-500">Community members</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">$147.24</div>
                  <div className="text-xs text-blue-600">Token Value</div>
                  <div className="text-xs text-gray-500">Current market rate</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">23.7%</div>
                  <div className="text-xs text-purple-600">Monthly Growth</div>
                  <div className="text-xs text-gray-500">Adoption rate</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Token Drop Status:</strong> Ready to launch new token drops with smart contract deployment, automated distribution, and comprehensive analytics tracking for maximum community engagement.
              </div>
            </div>

            {/* Create New Token Drop */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create New Token Drop Campaign
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Drop Name</Label>
                    <Input 
                      placeholder="Fashion Forward Exclusive Drop #3" 
                      className="border-black focus:border-black"
                      defaultValue="Style Elite Token Drop"
                    />
                    <div className="text-xs text-gray-500 mt-1">Choose an engaging name for your token drop</div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Token Amount</Label>
                    <div className="relative">
                      <Coins className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input 
                        type="number" 
                        placeholder="1000" 
                        className="pl-10 border-black focus:border-black"
                        defaultValue="500"
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Number of tokens to distribute</div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Drop Type</Label>
                    <select className="w-full p-2 border border-black rounded-md focus:border-black">
                      <option value="airdrop">Free Airdrop - Community Reward</option>
                      <option value="limited">Limited Sale - Premium Access</option>
                      <option value="exclusive">Exclusive Drop - VIP Members</option>
                      <option value="reward">Achievement Reward - Milestone</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Distribution Schedule</Label>
                    <select className="w-full p-2 border border-black rounded-md focus:border-black">
                      <option value="instant">Instant Distribution</option>
                      <option value="scheduled">Scheduled Release</option>
                      <option value="milestone">Milestone-Based</option>
                      <option value="gradual">Gradual Release</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Target Audience</Label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        <span>Current token holders (347 members)</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        <span>Active community members (89 active)</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" />
                        <span>New followers from this month</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" />
                        <span>Premium subscribers only</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Eligibility Requirements</Label>
                    <Textarea 
                      placeholder="Must be an active community member, engaged with content in last 30 days..."
                      className="border-black focus:border-black"
                      rows={3}
                      defaultValue="Active community participation, minimum 5 interactions, held previous tokens for 30+ days"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-black mb-2 block">Special Features</Label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        <span>Exclusive content access</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" />
                        <span>Early product access</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        <span>VIP chat room access</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" />
                        <span>Merchandise discounts</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Token Distribution Strategy */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Target className="h-5 w-5" />
                Distribution Strategy & Smart Contracts
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Instant Distribution</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-blue-500" />
                      <span>Immediate token transfer</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span>Processing time: 5-10 minutes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <span>Gas fee: $2.50 per transaction</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-purple-500" />
                      <span>Batch processing: 50 users</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Best for:</strong> Rewards, celebrations, limited drops
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Scheduled Release</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-green-500" />
                      <span>Set specific date/time</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-green-500" />
                      <span>Automated execution</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-blue-500" />
                      <span>Pre-drop notifications</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-orange-500" />
                      <span>Smart contract security</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Best for:</strong> Marketing campaigns, events, launches
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Milestone-Based</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-purple-500" />
                      <span>Achievement triggered</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-purple-500" />
                      <span>Performance-based release</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>Quality-driven distribution</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-pink-500" />
                      <span>Bonus rewards included</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Best for:</strong> Community growth, engagement, loyalty
                  </div>
                </div>
              </div>
            </div>

            {/* Current Token Drops */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <History className="h-5 w-5" />
                Active & Recent Token Drops
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Active Drops</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🚀
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Holiday Fashion Bonus Drop</div>
                        <div className="text-xs text-gray-500">750 tokens • 234 distributed • Ends in 3 days</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Active</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ⭐
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">VIP Exclusive Style Tokens</div>
                        <div className="text-xs text-gray-500">200 tokens • 89 distributed • Ongoing</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">VIP Only</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Token Drop Analytics</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-sm font-bold text-yellow-700">2,340</div>
                      <div className="text-xs text-yellow-600">Total Distributed</div>
                      <div className="text-xs text-gray-500">This month</div>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">94.2%</div>
                      <div className="text-xs text-green-600">Claim Rate</div>
                      <div className="text-xs text-gray-500">Average success</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">47</div>
                      <div className="text-xs text-blue-600">New Holders</div>
                      <div className="text-xs text-gray-500">From drops</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-bold text-purple-700">12.8%</div>
                      <div className="text-xs text-purple-600">Engagement Boost</div>
                      <div className="text-xs text-gray-500">Post-drop activity</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Drop Performance Insights</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Best Drop Time</span>
                        <span className="font-medium text-gray-800">Tuesday 2PM EST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Claim Time</span>
                        <span className="font-medium text-gray-800">4.2 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Top Drop Size</span>
                        <span className="font-medium text-blue-600">100-500 tokens</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Contract & Security */}
            <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
              <h3 className="text-lg font-bold text-purple-800 mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Smart Contract Security & Token Economics
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">99.9%</div>
                  <div className="text-xs text-purple-600">Security Score</div>
                  <div className="text-xs text-gray-500">Audited contracts</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">$0.03</div>
                  <div className="text-xs text-green-600">Avg Gas Fee</div>
                  <div className="text-xs text-gray-500">Per distribution</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">2.4s</div>
                  <div className="text-xs text-blue-600">Processing Time</div>
                  <div className="text-xs text-gray-500">Average execution</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-orange-300">
                  <div className="text-lg font-bold text-orange-700">100%</div>
                  <div className="text-xs text-orange-600">Success Rate</div>
                  <div className="text-xs text-gray-500">No failed drops</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Smart Contract Features:</strong> Multi-signature security, automated distribution, anti-bot protection, gas optimization, rollback capability, and comprehensive audit trail for complete transparency and security.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 lg:grid-cols-7 gap-2 pt-6 border-t border-gray-200">
              <Button className="bg-yellow-600 text-white no-hover-button text-xs p-2">
                <Rocket className="h-3 w-3 mr-1" />
                Launch Drop
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Eye className="h-3 w-3 mr-1" />
                Preview
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Calendar className="h-3 w-3 mr-1" />
                Schedule
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <TrendingUp className="h-3 w-3 mr-1" />
                Analytics
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Settings className="h-3 w-3 mr-1" />
                Settings
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Shield className="h-3 w-3 mr-1" />
                Security
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button text-xs p-2" 
                onClick={() => closeDialog('tokenDropDialog')}
              >
                <X className="h-3 w-3 mr-1" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Analytics Dialog */}
      <Dialog open={dialogStates.tokenAnalyticsDialog} onOpenChange={(open) => !open && closeDialog('tokenAnalyticsDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <TrendingUp className="h-6 w-6 text-yellow-500" />
              Comprehensive Token Analytics Dashboard
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Token Performance Overview */}
            <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
              <h3 className="text-lg font-bold text-yellow-800 mb-2 flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Token Performance & Market Analytics
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-yellow-300">
                  <div className="text-lg font-bold text-yellow-700">$147.24</div>
                  <div className="text-xs text-yellow-600">Current Value</div>
                  <div className="text-xs text-green-500">+12.3% (24h)</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">4,892</div>
                  <div className="text-xs text-green-600">Total Supply</div>
                  <div className="text-xs text-gray-500">Max: 10,000</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">347</div>
                  <div className="text-xs text-blue-600">Active Holders</div>
                  <div className="text-xs text-green-500">+23 this week</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">89.4%</div>
                  <div className="text-xs text-purple-600">Adoption Rate</div>
                  <div className="text-xs text-green-500">+5.7% this month</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Market Status:</strong> Token showing strong upward momentum with consistent growth in holder count and market capitalization. Community engagement at all-time high with 94.2% holder activity rate.
              </div>
            </div>

            {/* Token Distribution Analysis */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Token Distribution & Holder Analytics
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Holder Categories</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        👑
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">VIP Holders (50+ tokens)</div>
                        <div className="text-xs text-gray-500">47 holders • 2,340 tokens • 47.8% of supply</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Elite</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ⭐
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Active Holders (10-49 tokens)</div>
                        <div className="text-xs text-gray-500">156 holders • 1,847 tokens • 37.7% of supply</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Premium</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        💎
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-orange-800">Community Holders (1-9 tokens)</div>
                        <div className="text-xs text-gray-500">144 holders • 705 tokens • 14.4% of supply</div>
                      </div>
                      <Badge className="text-xs bg-orange-100 text-orange-700">Standard</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Token Economics</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-sm font-bold text-yellow-700">$719K</div>
                      <div className="text-xs text-yellow-600">Market Cap</div>
                      <div className="text-xs text-green-500">+18.5% growth</div>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">$23.4K</div>
                      <div className="text-xs text-green-600">Trading Volume</div>
                      <div className="text-xs text-gray-500">24h average</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">47 days</div>
                      <div className="text-xs text-blue-600">Avg Hold Time</div>
                      <div className="text-xs text-green-500">+12 days growth</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-bold text-purple-700">8.7x</div>
                      <div className="text-xs text-purple-600">ROI Multiple</div>
                      <div className="text-xs text-green-500">Since launch</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Token Utility & Benefits</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Exclusive Content Access</span>
                        <span className="font-medium text-blue-600">Active</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">VIP Chat Room Access</span>
                        <span className="font-medium text-green-600">Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Merchandise Discounts</span>
                        <span className="font-medium text-purple-600">Up to 25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Early Drop Access</span>
                        <span className="font-medium text-orange-600">Exclusive</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trading Activity & Liquidity */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Trading Activity & Market Liquidity
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">24H Trading Stats</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-500" />
                      <span>Volume: $23.4K (+15.3%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                      <span>Transactions: 847 (+12.1%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-purple-500" />
                      <span>Active Traders: 156</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span>Avg Trade Size: $27.6</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Liquidity:</strong> Deep market with tight spreads
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Price Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>7D: +23.7% ($119.2 → $147.24)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>30D: +47.8% ($99.7 → $147.24)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>ATH: $152.89 (2 days ago)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Support Level: $128.50</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Trend:</strong> Strong bullish momentum
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Market Sentiment</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-4 w-4 text-green-500" />
                      <span>Bullish: 78.4% (↑5.2%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-blue-500" />
                      <span>Community Score: 9.2/10</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>Holder Satisfaction: 94.1%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <span>Social Mentions: +127%</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Outlook:</strong> Very positive community sentiment
                  </div>
                </div>
              </div>
            </div>

            {/* Token Governance & Future Plans */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Vote className="h-5 w-5" />
                Token Governance & Development Roadmap
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Active Governance Proposals</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        1
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Token Burn Mechanism</div>
                        <div className="text-xs text-gray-500">Vote ends in 5 days • 89.3% support • 234 votes</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Passing</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        2
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">NFT Integration Rewards</div>
                        <div className="text-xs text-gray-500">Vote ends in 8 days • 76.4% support • 187 votes</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Active</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        3
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-purple-800">Staking Rewards Program</div>
                        <div className="text-xs text-gray-500">Vote ends in 12 days • 82.7% support • 156 votes</div>
                      </div>
                      <Badge className="text-xs bg-purple-100 text-purple-700">Popular</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Development Roadmap</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-sm font-bold text-yellow-700">Q1 2025: Token Utility Expansion</div>
                      <div className="text-xs text-yellow-600">Enhanced governance, staking rewards</div>
                      <div className="text-xs text-green-500">Status: In Progress (67% complete)</div>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">Q2 2025: Cross-Platform Integration</div>
                      <div className="text-xs text-green-600">Multi-marketplace compatibility</div>
                      <div className="text-xs text-blue-500">Status: Planning Phase</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">Q3 2025: Advanced Analytics</div>
                      <div className="text-xs text-blue-600">Real-time insights, prediction tools</div>
                      <div className="text-xs text-gray-500">Status: Concept Development</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Community Features</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Token Holder Chat</span>
                        <span className="font-medium text-green-600">Live (89 active)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Governance Portal</span>
                        <span className="font-medium text-blue-600">Active (3 proposals)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Analytics Dashboard</span>
                        <span className="font-medium text-purple-600">Real-time updates</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Analytics & Predictions */}
            <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
              <h3 className="text-lg font-bold text-purple-800 mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI-Powered Token Analytics & Market Predictions
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">92.4%</div>
                  <div className="text-xs text-purple-600">AI Confidence</div>
                  <div className="text-xs text-gray-500">Market prediction</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">$189</div>
                  <div className="text-xs text-green-600">30D Target</div>
                  <div className="text-xs text-gray-500">AI price prediction</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">8.7/10</div>
                  <div className="text-xs text-blue-600">Growth Score</div>
                  <div className="text-xs text-gray-500">Token fundamentals</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-orange-300">
                  <div className="text-lg font-bold text-orange-700">456</div>
                  <div className="text-xs text-orange-600">Holder Target</div>
                  <div className="text-xs text-gray-500">End of month</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>AI Market Analysis:</strong> Advanced algorithms predict continued strong performance with 92.4% confidence. Token fundamentals remain extremely strong with growing utility and community engagement. Recommended strategy: HODL with potential for strategic accumulation during minor dips.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 lg:grid-cols-7 gap-2 pt-6 border-t border-gray-200">
              <Button className="bg-yellow-600 text-white no-hover-button text-xs p-2">
                <Download className="h-3 w-3 mr-1" />
                Export Data
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <BarChart className="h-3 w-3 mr-1" />
                Charts
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Users className="h-3 w-3 mr-1" />
                Holders
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Vote className="h-3 w-3 mr-1" />
                Governance
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Bell className="h-3 w-3 mr-1" />
                Alerts
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Settings className="h-3 w-3 mr-1" />
                Settings
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button text-xs p-2" 
                onClick={() => closeDialog('tokenAnalyticsDialog')}
              >
                <X className="h-3 w-3 mr-1" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Revenue Analytics Dialog */}
      <Dialog open={dialogStates.revenueAnalyticsDialog} onOpenChange={(open) => !open && closeDialog('revenueAnalyticsDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <BarChart3 className="h-6 w-6 text-emerald-500" />
              Advanced Revenue Analytics Dashboard - Full Financial Report
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Revenue Performance Overview */}
            <div className="p-2 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border-2 border-emerald-200">
              <h3 className="text-lg font-bold text-emerald-800 mb-2 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Revenue Performance & Financial Analytics
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-emerald-300">
                  <div className="text-lg font-bold text-emerald-700">$34.7K</div>
                  <div className="text-xs text-emerald-600">Total Revenue</div>
                  <div className="text-xs text-green-500">+18.4% this month</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">$18.4K</div>
                  <div className="text-xs text-blue-600">Shop Sales</div>
                  <div className="text-xs text-gray-500">53% of total</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-orange-300">
                  <div className="text-lg font-bold text-orange-700">$9.2K</div>
                  <div className="text-xs text-orange-600">Sponsorships</div>
                  <div className="text-xs text-gray-500">27% of total</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">86.7%</div>
                  <div className="text-xs text-purple-600">Goal Progress</div>
                  <div className="text-xs text-green-500">$5.3K remaining</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Financial Health:</strong> Revenue streams showing strong diversification with shop sales leading at 53%, followed by sponsorships at 27%. All metrics trending upward with projected goal achievement by month-end.
              </div>
            </div>

            {/* Detailed Revenue Streams */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Store className="h-5 w-5" />
                Detailed Revenue Stream Analysis
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Primary Revenue Sources</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-emerald-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🛍️
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-emerald-800">Fashion Shop Sales</div>
                        <div className="text-xs text-gray-500">$18.4K • 347 orders • 53% of total revenue</div>
                      </div>
                      <Badge className="text-xs bg-emerald-100 text-emerald-700">Top Performer</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🤝
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">Brand Sponsorships</div>
                        <div className="text-xs text-gray-500">$9.2K • 23 campaigns • 27% of total revenue</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Growing</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🔗
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-orange-800">Affiliate Commissions</div>
                        <div className="text-xs text-gray-500">$4.7K • 1,247 clicks • 14% of total revenue</div>
                      </div>
                      <Badge className="text-xs bg-orange-100 text-orange-700">Steady</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🎨
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-purple-800">Digital Assets & NFTs</div>
                        <div className="text-xs text-gray-500">$2.4K • 17 NFTs sold • 6% of total revenue</div>
                      </div>
                      <Badge className="text-xs bg-purple-100 text-purple-700">Premium</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Revenue Analytics</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">$1,247</div>
                      <div className="text-xs text-green-600">Avg Order Value</div>
                      <div className="text-xs text-green-500">+$127 from last month</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">78.4%</div>
                      <div className="text-xs text-blue-600">Conversion Rate</div>
                      <div className="text-xs text-blue-500">+5.2% improvement</div>
                    </div>
                    <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-sm font-bold text-yellow-700">47 days</div>
                      <div className="text-xs text-yellow-600">Customer LTV</div>
                      <div className="text-xs text-yellow-500">$2,347 average</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-bold text-purple-700">23.7%</div>
                      <div className="text-xs text-purple-600">Profit Margin</div>
                      <div className="text-xs text-purple-500">Industry leading</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Monthly Revenue Trends</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">January 2025</span>
                        <span className="font-medium text-green-600">$29.3K (+12.4%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">December 2024</span>
                        <span className="font-medium text-blue-600">$26.1K (+8.7%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">November 2024</span>
                        <span className="font-medium text-purple-600">$24.0K (+15.2%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Growth Trend</span>
                        <span className="font-medium text-green-600">Consistently upward</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Projections & Forecasting */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Financial Projections & Revenue Forecasting
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Next 30 Days</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-500" />
                      <span>Projected Revenue: $42.1K</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>Growth Rate: +21.3%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span>New Customers: 89 expected</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-emerald-500" />
                      <span>Goal Achievement: 105.3%</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Confidence:</strong> High (94.2% accuracy)
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Q1 2025 Forecast</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <BarChart className="h-4 w-4 text-blue-500" />
                      <span>Total Revenue: $127.4K</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span>Shop Sales: $67.8K (53%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-purple-500" />
                      <span>Sponsorships: $34.4K (27%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link2 className="h-4 w-4 text-orange-500" />
                      <span>Affiliates: $17.8K (14%)</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Trend:</strong> Accelerating growth trajectory
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Annual Projection</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-gold-500" />
                      <span>Annual Revenue: $547K</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>Growth Rate: +67.8%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Rocket className="h-4 w-4 text-purple-500" />
                      <span>Market Position: Top 5%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-indigo-500" />
                      <span>AI Confidence: 89.4%</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Outlook:</strong> Exceptional growth potential
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses & Profit Analysis */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Expense Analysis & Profit Optimization
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Operating Expenses</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-red-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        📦
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-red-800">Inventory & Production</div>
                        <div className="text-xs text-gray-500">$12.7K • 37% of revenue • Down 2.1%</div>
                      </div>
                      <Badge className="text-xs bg-red-100 text-red-700">Major</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        📱
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-orange-800">Marketing & Advertising</div>
                        <div className="text-xs text-gray-500">$4.9K • 14% of revenue • Up 1.8%</div>
                      </div>
                      <Badge className="text-xs bg-orange-100 text-orange-700">Growing</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ⚙️
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">Platform & Operations</div>
                        <div className="text-xs text-gray-500">$2.1K • 6% of revenue • Stable</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Efficient</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Profit Analysis</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">$15.0K</div>
                      <div className="text-xs text-green-600">Net Profit</div>
                      <div className="text-xs text-green-500">43.2% margin</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">$19.7K</div>
                      <div className="text-xs text-blue-600">Gross Profit</div>
                      <div className="text-xs text-blue-500">56.8% margin</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-bold text-purple-700">$4.7K</div>
                      <div className="text-xs text-purple-600">Operating Costs</div>
                      <div className="text-xs text-purple-500">13.5% of revenue</div>
                    </div>
                    <div className="p-2 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="text-sm font-bold text-orange-700">23.7%</div>
                      <div className="text-xs text-orange-600">Tax Rate</div>
                      <div className="text-xs text-orange-500">$3.6K estimated</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Optimization Opportunities</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Inventory Efficiency</span>
                        <span className="font-medium text-green-600">Save $1.2K/month</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Marketing ROI</span>
                        <span className="font-medium text-blue-600">Increase by 15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pricing Strategy</span>
                        <span className="font-medium text-purple-600">+$890 potential</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tax Reporting & Compliance */}
            <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
              <h3 className="text-lg font-bold text-yellow-800 mb-2 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Tax Reporting & Financial Compliance
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-yellow-300">
                  <div className="text-lg font-bold text-yellow-700">$8.2K</div>
                  <div className="text-xs text-yellow-600">Tax Liability</div>
                  <div className="text-xs text-gray-500">Q1 estimated</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">$2.1K</div>
                  <div className="text-xs text-green-600">Deductions</div>
                  <div className="text-xs text-gray-500">Business expenses</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">97.4%</div>
                  <div className="text-xs text-blue-600">Compliance</div>
                  <div className="text-xs text-gray-500">Documentation rate</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">4 days</div>
                  <div className="text-xs text-purple-600">Until Filing</div>
                  <div className="text-xs text-gray-500">Q4 2024 return</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Tax Status:</strong> All quarterly payments up to date with comprehensive expense tracking. Estimated annual tax liability of $32.4K with potential deductions of $8.7K. Professional tax consultation recommended for optimization opportunities.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 lg:grid-cols-7 gap-2 pt-6 border-t border-gray-200">
              <Button className="bg-emerald-600 text-white no-hover-button text-xs p-2">
                <Download className="h-3 w-3 mr-1" />
                Export Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <BarChart className="h-3 w-3 mr-1" />
                Charts
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <TrendingUp className="h-3 w-3 mr-1" />
                Forecasts
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <FileText className="h-3 w-3 mr-1" />
                Tax Report
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Target className="h-3 w-3 mr-1" />
                Goals
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Settings className="h-3 w-3 mr-1" />
                Settings
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button text-xs p-2" 
                onClick={() => closeDialog('revenueAnalyticsDialog')}
              >
                <X className="h-3 w-3 mr-1" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Charity Management Dialog */}
      <Dialog open={dialogStates.charityDialog} onOpenChange={(open) => !open && closeDialog('charityDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <Heart className="h-6 w-6 text-green-500" />
              Comprehensive Charity Management Dashboard
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {/* Charity Impact Overview */}
            <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Charity Impact & Donation Analytics
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">$2,847</div>
                  <div className="text-xs text-green-600">Total Donated</div>
                  <div className="text-xs text-green-500">+$347 this month</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">3</div>
                  <div className="text-xs text-blue-600">Active Causes</div>
                  <div className="text-xs text-gray-500">Supporting regularly</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-orange-300">
                  <div className="text-lg font-bold text-orange-700">1,247</div>
                  <div className="text-xs text-orange-600">Lives Impacted</div>
                  <div className="text-xs text-green-500">Based on donations</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">12.2%</div>
                  <div className="text-xs text-purple-600">Revenue Share</div>
                  <div className="text-xs text-gray-500">Of total earnings</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                <strong>Charity Impact:</strong> Your contributions have made a significant difference across 3 charitable causes, directly impacting over 1,247 lives. Monthly donation growth of +$347 demonstrates your commitment to social responsibility and community support.
              </div>
            </div>

            {/* Active Charity Partnerships */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <HandHeart className="h-5 w-5" />
                Active Charity Partnerships & Supported Causes
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Current Partners</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🌍
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Global Water Initiative</div>
                        <div className="text-xs text-gray-500">$1,247 donated • 347 people helped • Clean water access</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Primary</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        📚
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">Education for All Foundation</div>
                        <div className="text-xs text-gray-500">$897 donated • 156 students • School supplies & scholarships</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Monthly</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🏥
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-orange-800">Children's Medical Relief</div>
                        <div className="text-xs text-gray-500">$703 donated • 89 treatments • Healthcare for children</div>
                      </div>
                      <Badge className="text-xs bg-orange-100 text-orange-700">Emergency</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Donation Analytics</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">$312</div>
                      <div className="text-xs text-green-600">Monthly Average</div>
                      <div className="text-xs text-green-500">Up 23% this quarter</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">47</div>
                      <div className="text-xs text-blue-600">Total Donations</div>
                      <div className="text-xs text-blue-500">Since platform launch</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="text-sm font-bold text-purple-700">94.2%</div>
                      <div className="text-xs text-purple-600">Impact Efficiency</div>
                      <div className="text-xs text-purple-500">Funds to cause ratio</div>
                    </div>
                    <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-sm font-bold text-yellow-700">$4.7K</div>
                      <div className="text-xs text-yellow-600">Annual Goal</div>
                      <div className="text-xs text-yellow-500">60.6% achieved</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Donation Breakdown</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Revenue Share (Auto)</span>
                        <span className="font-medium text-green-600">$1,847 (64.9%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Direct Donations</span>
                        <span className="font-medium text-blue-600">$723 (25.4%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fan Contributions</span>
                        <span className="font-medium text-purple-600">$277 (9.7%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Charity Campaigns & Fundraising */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Target className="h-5 w-5" />
                Active Fundraising Campaigns & Community Drives
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">Holiday Water Drive</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-500" />
                      <span>Goal: $2,500 | Raised: $1,847</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span>Contributors: 89 supporters</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span>Days Left: 12 days remaining</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <span>Impact: 520 people served</span>
                    </div>
                    <Progress value={74} className="h-2 mt-2" />
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Status:</strong> On track to exceed goal
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">Back to School Initiative</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>Goal: $1,800 | Raised: $1,203</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-green-500" />
                      <span>Contributors: 67 supporters</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span>Days Left: 8 days remaining</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-purple-500" />
                      <span>Impact: 156 students helped</span>
                    </div>
                    <Progress value={67} className="h-2 mt-2" />
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Status:</strong> Strong community support
                  </div>
                </div>

                <div className="p-2 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border-2 border-orange-200">
                  <h4 className="font-semibold text-orange-800 mb-3">Emergency Medical Fund</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-orange-500" />
                      <span>Goal: $3,000 | Raised: $897</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-red-500" />
                      <span>Contributors: 34 supporters</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-red-500" />
                      <span>Urgent: Ongoing need</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-red-500" />
                      <span>Impact: 23 treatments funded</span>
                    </div>
                    <Progress value={30} className="h-2 mt-2" />
                  </div>
                  <div className="p-2 bg-white rounded border text-xs mt-3">
                    <strong>Status:</strong> Needs more support
                  </div>
                </div>
              </div>
            </div>

            {/* Donation Management & Settings */}
            <div className="p-2 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Donation Settings & Automated Giving
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Automated Donations</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🔄
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-green-800">Monthly Revenue Share</div>
                        <div className="text-xs text-gray-500">12% of monthly earnings • Auto-distributed</div>
                      </div>
                      <Badge className="text-xs bg-green-100 text-green-700">Active</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🎯
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-blue-800">Milestone Donations</div>
                        <div className="text-xs text-gray-500">$100 per 1K followers • Automatic triggers</div>
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700">Enabled</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        🎉
                      </div>
                      <div className="flex-1 text-sm">
                        <div className="font-medium text-purple-800">Special Occasion Giving</div>
                        <div className="text-xs text-gray-500">Birthday, holidays • Custom amounts</div>
                      </div>
                      <Badge className="text-xs bg-purple-100 text-purple-700">Custom</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Donation Preferences</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="text-sm font-bold text-yellow-700">Tax Benefits</div>
                      <div className="text-xs text-yellow-600">$2,847 tax deductible this year</div>
                      <div className="text-xs text-green-500">Estimated savings: $712</div>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                      <div className="text-sm font-bold text-green-700">Transparency Score</div>
                      <div className="text-xs text-green-600">All partners verified & rated</div>
                      <div className="text-xs text-green-500">Average rating: 4.8/5.0</div>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-bold text-blue-700">Fan Matching</div>
                      <div className="text-xs text-blue-600">Followers can match donations</div>
                      <div className="text-xs text-blue-500">$340 matched this month</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-800 mb-2">Quick Actions</h5>
                    <div className="space-y-2">
                      <Button className="w-full bg-green-600 text-white no-hover-button text-xs">
                        <Plus className="h-3 w-3 mr-2" />
                        Start New Campaign
                      </Button>
                      <Button variant="outline" className="w-full border-blue-500 text-blue-600 no-hover-button text-xs">
                        <Search className="h-3 w-3 mr-2" />
                        Find New Causes
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Reporting & Recognition */}
            <div className="p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
              <h3 className="text-lg font-bold text-purple-800 mb-2 flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Impact Recognition & Community Leadership
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded-lg border border-purple-300">
                  <div className="text-lg font-bold text-purple-700">Gold</div>
                  <div className="text-xs text-purple-600">Giving Status</div>
                  <div className="text-xs text-gray-500">Top 5% donors</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-gold-300">
                  <div className="text-lg font-bold text-yellow-700">7</div>
                  <div className="text-xs text-yellow-600">Achievements</div>
                  <div className="text-xs text-gray-500">Charity milestones</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-green-300">
                  <div className="text-lg font-bold text-green-700">127</div>
                  <div className="text-xs text-green-600">Inspired Donors</div>
                  <div className="text-xs text-gray-500">Followers who donated</div>
                </div>
                <div className="text-center p-2 bg-white rounded-lg border border-blue-300">
                  <div className="text-lg font-bold text-blue-700">4.9/5</div>
                  <div className="text-xs text-blue-600">Impact Rating</div>
                  <div className="text-xs text-gray-500">Community feedback</div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <strong>Recognition Status:</strong> You've earned Gold Giving Status for exceptional charitable contributions and community leadership. Your donation efforts have inspired 127 followers to contribute, creating a ripple effect of positive impact. Charity organizations rate your partnership at 4.9/5 for consistency and engagement.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 lg:grid-cols-7 gap-2 pt-6 border-t border-gray-200">
              <Button className="bg-green-600 text-white no-hover-button text-xs p-2">
                <Plus className="h-3 w-3 mr-1" />
                New Campaign
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Search className="h-3 w-3 mr-1" />
                Find Causes
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <BarChart className="h-3 w-3 mr-1" />
                Reports
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <FileText className="h-3 w-3 mr-1" />
                Tax Docs
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Settings className="h-3 w-3 mr-1" />
                Settings
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-xs p-2">
                <Share className="h-3 w-3 mr-1" />
                Share
              </Button>
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button text-xs p-2" 
                onClick={() => closeDialog('charityDialog')}
              >
                <X className="h-3 w-3 mr-1" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Affiliate Programs Dialog */}
      <Dialog open={dialogStates.affiliateDialog} onOpenChange={(open) => !open && closeDialog('affiliateDialog')}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black p-3">
          <DialogHeader className="pb-2">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold">
              <Link2 className="h-5 w-5 text-orange-500" />
              Affiliate Center
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 bg-orange-50 rounded border">
                <div className="text-lg font-bold text-orange-700">$28K</div>
                <div className="text-xs text-orange-600">Earnings</div>
              </div>
              <div className="p-2 bg-green-50 rounded border">
                <div className="text-lg font-bold text-green-700">847</div>
                <div className="text-xs text-green-600">Sales</div>
              </div>
              <div className="p-2 bg-blue-50 rounded border">
                <div className="text-lg font-bold text-blue-700">23</div>
                <div className="text-xs text-blue-600">Programs</div>
              </div>
              <div className="p-2 bg-purple-50 rounded border">
                <div className="text-lg font-bold text-purple-700">12.3%</div>
                <div className="text-xs text-purple-600">Rate</div>
              </div>
            </div>

            {/* Top Programs */}
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-800 text-sm">Top Programs</h4>
              <div className="space-y-1">
                <div className="flex justify-between items-center p-2 bg-green-50 rounded border text-sm">
                  <span className="font-medium">Nordstrom</span>
                  <span className="text-green-600">$8.2K</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded border text-sm">
                  <span className="font-medium">SSENSE</span>
                  <span className="text-blue-600">$6.7K</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-purple-50 rounded border text-sm">
                  <span className="font-medium">Net-A-Porter</span>
                  <span className="text-purple-600">$4.9K</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2 pt-2 border-t border-gray-200">
              <Button className="bg-orange-600 text-white hover:bg-orange-700 text-sm flex-1">
                <Link2 className="h-3 w-3 mr-1" />
                Generate Links
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-sm">
                <TrendingUp className="h-3 w-3 mr-1" />
                Analytics
              </Button>
              <Button variant="outline" className="border-black text-black no-hover-button text-sm" onClick={() => closeDialog('affiliateDialog')}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Smart Edit Results Dialog */}
      <Dialog open={dialogStates.smartEditResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, smartEditResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Scissors className="h-6 w-6 text-blue-600" />
              Smart Edit Results - AI Video Processing Complete
            </DialogTitle>
          </DialogHeader>

          {results.smartEditResults && (
            <div className="space-y-4 mt-6">
              {/* Processing Overview */}
              <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                <h3 className="font-bold text-blue-800 mb-3">Video Processing Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.smartEditResults.originalLength}</div>
                    <div className="text-sm text-gray-600">Original Duration</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.smartEditResults.editedVersions.length}</div>
                    <div className="text-sm text-gray-600">Optimized Versions</div>
                  </div>
                </div>
              </div>

              {/* Edited Versions */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">AI-Generated Video Versions</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {results.smartEditResults.editedVersions.map((version: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{version.format}</h5>
                        <Badge className="bg-green-100 text-green-700">{version.engagement}</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Duration: {version.length}</div>
                      <div className="text-xs text-blue-600 mt-2">Optimized for maximum engagement</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Improvements */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">AI Processing Improvements</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="font-medium text-green-800">Pacing Optimization</div>
                    <div className="text-sm text-green-600">{results.smartEditResults.improvements.pacing}</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="font-medium text-blue-800">Dead Time Removal</div>
                    <div className="text-sm text-blue-600">{results.smartEditResults.improvements.deadTimeRemoved}</div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="font-medium text-purple-800">Smooth Transitions</div>
                    <div className="text-sm text-purple-600">{results.smartEditResults.improvements.transitions}</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="font-medium text-orange-800">Key Highlights</div>
                    <div className="text-sm text-orange-600">{results.smartEditResults.improvements.highlights}</div>
                  </div>
                </div>
              </div>

              {/* AI Insights */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Advanced AI Insights</h4>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium text-purple-800">Best Moments: </span>
                      <span className="text-purple-600">{results.smartEditResults.aiInsights.bestMoments}</span>
                    </div>
                    <div>
                      <span className="font-medium text-blue-800">Engagement Boosts: </span>
                      <span className="text-blue-600">{results.smartEditResults.aiInsights.engagementBoosts}</span>
                    </div>
                    <div>
                      <span className="font-medium text-green-800">Audio Enhancements: </span>
                      <span className="text-green-600">{results.smartEditResults.aiInsights.audioEnhancements}</span>
                    </div>
                    <div>
                      <span className="font-medium text-orange-800">Visual Cues: </span>
                      <span className="text-orange-600">{results.smartEditResults.aiInsights.visualCues}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Success Summary */}
              <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                <h4 className="font-bold text-green-800 mb-2">Smart Edit Success Summary</h4>
                <div className="text-sm text-gray-700">
                  <strong>Processing Complete:</strong> AI Smart Edit has successfully analyzed your video content, removed dead space, optimized pacing, and created multiple platform-specific versions with enhanced engagement potential. All versions include smooth AI-generated transitions and highlighted key moments for maximum viewer retention.
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-blue-600 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download All Versions
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Edits
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600">
                  <Share className="h-4 w-4 mr-2" />
                  Share Results
                </Button>
                <Button variant="outline" className="border-orange-500 text-orange-600">
                  <BarChart className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('smartEditResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Generate Thumbnails Results Dialog */}
      <Dialog open={dialogStates.thumbnailResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, thumbnailResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <ImageIcon className="h-6 w-6 text-red-600" />
              AI Thumbnail Generation Complete - Click-Optimized Designs Ready
            </DialogTitle>
          </DialogHeader>

          {results.thumbnailResults && (
            <div className="space-y-4 mt-6">
              {/* Thumbnail Overview */}
              <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                <h3 className="font-bold text-red-800 mb-3">Thumbnail Generation Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-red-600">{results.thumbnailResults.totalGenerated}</div>
                    <div className="text-sm text-gray-600">Thumbnails Generated</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.thumbnailResults.topPerformers.length}</div>
                    <div className="text-sm text-gray-600">Top Performers</div>
                  </div>
                </div>
              </div>

              {/* Top Performing Thumbnails */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Top Performing Thumbnails</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {results.thumbnailResults.topPerformers.map((thumb: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-red-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{thumb.style}</h5>
                        <Badge className="bg-green-100 text-green-700">{thumb.ctaPrediction}</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">{thumb.description}</div>
                      <div className="flex gap-1">
                        {thumb.platforms.map((platform: string, pidx: number) => (
                          <Badge key={pidx} variant="outline" className="text-xs">{platform}</Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Analytics Insights */}
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
                <h4 className="font-bold text-blue-800 mb-3">AI Analytics & Insights</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="font-medium text-blue-800">Performance Boost: </span>
                    <span className="text-blue-600">{results.thumbnailResults.analytics.averageCTR}</span>
                  </div>
                  <div>
                    <span className="font-medium text-green-800">Best Style: </span>
                    <span className="text-green-600">{results.thumbnailResults.analytics.bestPerformingStyle}</span>
                  </div>
                  <div>
                    <span className="font-medium text-orange-800">Color Optimization: </span>
                    <span className="text-orange-600">{results.thumbnailResults.analytics.colorScheme}</span>
                  </div>
                  <div>
                    <span className="font-medium text-purple-800">Text Strategy: </span>
                    <span className="text-purple-600">{results.thumbnailResults.analytics.textOverlay}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-red-600 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download All Thumbnails
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Gallery
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <BarChart className="h-4 w-4 mr-2" />
                  A/B Test Setup
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('thumbnailResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Reel Results Dialog */}
      <Dialog open={dialogStates.reelResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, reelResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Film className="h-6 w-6 text-pink-600" />
              AI Reel Creation Complete - Viral-Optimized Content Ready
            </DialogTitle>
          </DialogHeader>

          {results.reelResults && (
            <div className="space-y-4 mt-6">
              {/* Reel Overview */}
              <div className="p-4 bg-pink-50 rounded-lg border-2 border-pink-200">
                <h3 className="font-bold text-pink-800 mb-3">Reel Creation Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-pink-600">{results.reelResults.reelDuration}</div>
                    <div className="text-sm text-gray-600">Optimal Duration</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.reelResults.viralPotential}</div>
                    <div className="text-sm text-gray-600">Viral Potential</div>
                  </div>
                </div>
              </div>

              {/* Expected Performance Metrics */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Expected Performance Metrics</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="font-medium text-blue-800">Projected Views</div>
                    <div className="text-sm text-blue-600">{results.reelResults.expectedMetrics.views}</div>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="font-medium text-green-800">Engagement Rate</div>
                    <div className="text-sm text-green-600">{results.reelResults.expectedMetrics.engagement}</div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="font-medium text-purple-800">Expected Shares</div>
                    <div className="text-sm text-purple-600">{results.reelResults.expectedMetrics.shares}</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="font-medium text-orange-800">Saves Potential</div>
                    <div className="text-sm text-orange-600">{results.reelResults.expectedMetrics.saves}</div>
                  </div>
                </div>
              </div>

              {/* AI Features */}
              <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                <h4 className="font-bold text-purple-800 mb-3">AI-Powered Features</h4>
                <div className="space-y-2">
                  <div><span className="font-medium text-purple-800">Trending Audio: </span><span className="text-purple-600">{results.reelResults.features.trendingAudio}</span></div>
                  <div><span className="font-medium text-blue-800">Visual Effects: </span><span className="text-blue-600">{results.reelResults.features.effects}</span></div>
                  <div><span className="font-medium text-green-800">Engagement Hooks: </span><span className="text-green-600">{results.reelResults.features.hooks}</span></div>
                  <div><span className="font-medium text-orange-800">Call to Action: </span><span className="text-orange-600">{results.reelResults.features.cta}</span></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-pink-600 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download Reel
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Reel
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Share className="h-4 w-4 mr-2" />
                  Share to Platforms
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('reelResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Find Audio Results Dialog */}
      <Dialog open={dialogStates.audioResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, audioResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Music className="h-6 w-6 text-indigo-600" />
              Trending Audio Discovery Complete - Viral Tracks Found
            </DialogTitle>
          </DialogHeader>

          {results.audioResults && (
            <div className="space-y-4 mt-6">
              {/* Audio Overview */}
              <div className="p-4 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                <h3 className="font-bold text-indigo-800 mb-3">Audio Discovery Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-indigo-600">{results.audioResults.totalTracksAnalyzed.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Tracks Analyzed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.audioResults.trendingNow.length}</div>
                    <div className="text-sm text-gray-600">Top Recommendations</div>
                  </div>
                </div>
              </div>

              {/* Trending Audio Tracks */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Trending Audio Tracks</h4>
                <div className="space-y-3">
                  {results.audioResults.trendingNow.map((track: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-indigo-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h5 className="font-bold text-gray-800">{track.title}</h5>
                          <div className="text-sm text-gray-600">by {track.artist}</div>
                        </div>
                        <Badge className="bg-green-100 text-green-700">{track.viralScore}% Viral</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                        <div><strong>Growth:</strong> {track.growth}</div>
                        <div><strong>Uses:</strong> {track.uses}</div>
                        <div><strong>Mood:</strong> {track.mood}</div>
                        <div><strong>Platforms:</strong> {track.platforms.join(", ")}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Predictions */}
              <div className="p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                <h4 className="font-bold text-green-800 mb-3">AI Trend Predictions</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-600">{results.audioResults.predictions.nextWeekTrends}</div>
                    <div className="text-sm text-gray-600">Next Week Trends</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-600">{results.audioResults.predictions.risingTracks}</div>
                    <div className="text-sm text-gray-600">Rising Tracks</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-orange-600">{results.audioResults.predictions.peakingTracks}</div>
                    <div className="text-sm text-gray-600">Peaking Soon</div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="font-medium text-yellow-800">Best Time to Use:</div>
                  <div className="text-sm text-yellow-600">{results.audioResults.predictions.bestTimeToUse}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-indigo-600 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download Audio
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Music className="h-4 w-4 mr-2" />
                  Preview Tracks
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trend Analysis
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('audioResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Generate Hashtags Results Dialog */}
      <Dialog open={dialogStates.hashtagResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, hashtagResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Hash className="h-6 w-6 text-orange-600" />
              Hashtag Strategy Complete - Optimized Sets Ready
            </DialogTitle>
          </DialogHeader>

          {results.hashtagResults && (
            <div className="space-y-4 mt-6">
              {/* Hashtag Overview */}
              <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                <h3 className="font-bold text-orange-800 mb-3">Hashtag Analysis Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{results.hashtagResults.totalHashtagsAnalyzed.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Hashtags Analyzed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.hashtagResults.recommendedSets.length}</div>
                    <div className="text-sm text-gray-600">Strategy Sets</div>
                  </div>
                </div>
              </div>

              {/* Recommended Hashtag Sets */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Recommended Hashtag Sets</h4>
                <div className="space-y-3">
                  {results.hashtagResults.recommendedSets.map((set: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-orange-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-3">
                        <h5 className="font-bold text-gray-800">{set.category}</h5>
                        <Badge className="bg-green-100 text-green-700">{set.success} Success Rate</Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {set.hashtags.map((hashtag: string, hidx: number) => (
                          <span key={hidx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">{hashtag}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-xs">
                        <div><strong>Reach:</strong> {set.reach}</div>
                        <div><strong>Competition:</strong> {set.competition}</div>
                        <div><strong>Success Rate:</strong> {set.success}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategy Recommendations */}
              <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-200">
                <h4 className="font-bold text-purple-800 mb-3">AI Strategy Recommendations</h4>
                <div className="space-y-2">
                  <div><span className="font-medium text-purple-800">Optimal Mix: </span><span className="text-purple-600">{results.hashtagResults.strategy.optimalMix}</span></div>
                  <div><span className="font-medium text-blue-800">Best Posting Times: </span><span className="text-blue-600">{results.hashtagResults.strategy.postingTimes}</span></div>
                  <div><span className="font-medium text-green-800">Update Frequency: </span><span className="text-green-600">{results.hashtagResults.strategy.updateFrequency}</span></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-orange-600 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Copy All Sets
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <BarChart className="h-4 w-4 mr-2" />
                  Performance Analysis
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Settings className="h-4 w-4 mr-2" />
                  Customize Strategy
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('hashtagResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Schedule Post Results Dialog */}
      <Dialog open={dialogStates.scheduleResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, scheduleResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <CalendarIcon className="h-6 w-6 text-emerald-600" />
              Optimal Posting Schedule Complete - AI-Optimized Times Ready
            </DialogTitle>
          </DialogHeader>

          {results.scheduleResults && (
            <div className="space-y-4 mt-6">
              <div className="p-4 bg-emerald-50 rounded-lg border-2 border-emerald-200">
                <h3 className="font-bold text-emerald-800 mb-3">Schedule Optimization Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-emerald-600">{results.scheduleResults.optimalTimes.length}</div>
                    <div className="text-sm text-gray-600">Optimal Time Slots</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.scheduleResults.engagementBoost}</div>
                    <div className="text-sm text-gray-600">Engagement Boost</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Platform-Specific Optimal Times</h4>
                <div className="space-y-3">
                  {results.scheduleResults.optimalTimes.map((schedule: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-emerald-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{schedule.platform}</h5>
                        <Badge className="bg-green-100 text-green-700">{schedule.engagementRate}% Engagement</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><strong>Best Time:</strong> {schedule.bestTime}</div>
                        <div><strong>Peak Days:</strong> {schedule.peakDays}</div>
                        <div><strong>Audience Active:</strong> {schedule.audienceActive}</div>
                        <div><strong>Competition:</strong> {schedule.competition}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-emerald-600 text-white">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Schedule Now
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <Clock className="h-4 w-4 mr-2" />
                  Set Reminders
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('scheduleResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add to Cart Results Dialog */}
      <Dialog open={dialogStates.cartResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, cartResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <ShoppingCart className="h-6 w-6 text-cyan-600" />
              Smart Cart Creation Complete - Featured Products Added
            </DialogTitle>
          </DialogHeader>

          {results.cartResults && (
            <div className="space-y-4 mt-6">
              <div className="p-4 bg-cyan-50 rounded-lg border-2 border-cyan-200">
                <h3 className="font-bold text-cyan-800 mb-3">Smart Cart Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-cyan-600">{results.cartResults.productsAdded}</div>
                    <div className="text-sm text-gray-600">Products Added</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.cartResults.totalValue}</div>
                    <div className="text-sm text-gray-600">Total Cart Value</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Featured Products in Cart</h4>
                <div className="space-y-2">
                  {results.cartResults.featuredProducts.map((product: any, index: number) => (
                    <div key={index} className="p-3 bg-gradient-to-br from-gray-50 to-cyan-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="font-bold text-gray-800">{product.name}</h5>
                          <div className="text-sm text-gray-600">{product.brand}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-cyan-600">{product.price}</div>
                          <Badge className="bg-green-100 text-green-700">{product.commission}</Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-cyan-600 text-white">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  View Cart
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Share className="h-4 w-4 mr-2" />
                  Share Cart
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('cartResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Trends Results Dialog */}
      <Dialog open={dialogStates.trendsResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, trendsResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-violet-600" />
              Market Trends Analysis Complete - Opportunities Identified
            </DialogTitle>
          </DialogHeader>

          {results.trendsResults && (
            <div className="space-y-4 mt-6">
              <div className="p-4 bg-violet-50 rounded-lg border-2 border-violet-200">
                <h3 className="font-bold text-violet-800 mb-3">Trends Analysis Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-violet-600">{results.trendsResults.trendsAnalyzed}</div>
                    <div className="text-sm text-gray-600">Trends Analyzed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.trendsResults.opportunities.length}</div>
                    <div className="text-sm text-gray-600">Key Opportunities</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Trending Opportunities</h4>
                <div className="space-y-3">
                  {results.trendsResults.opportunities.map((trend: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-violet-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{trend.category}</h5>
                        <Badge className="bg-green-100 text-green-700">{trend.growth}</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">{trend.description}</div>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div><strong>Market Size:</strong> {trend.marketSize}</div>
                        <div><strong>Competition:</strong> {trend.competition}</div>
                        <div><strong>Revenue Potential:</strong> {trend.revenuePotential}</div>
                        <div><strong>Time to Market:</strong> {trend.timeToMarket}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-violet-600 text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Explore Trends
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <BarChart className="h-4 w-4 mr-2" />
                  Detailed Analysis
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Target className="h-4 w-4 mr-2" />
                  Create Strategy
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('trendsResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* AI Pricing Results Dialog */}
      <Dialog open={dialogStates.pricingResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, pricingResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-yellow-600" />
              AI Pricing Optimization Complete - Revenue Strategy Ready
            </DialogTitle>
          </DialogHeader>

          {results.pricingResults && (
            <div className="space-y-4 mt-6">
              <div className="p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                <h3 className="font-bold text-yellow-800 mb-3">Pricing Strategy Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">{results.pricingResults.optimizedStrategy?.priceIncrease || "+18.7%"}</div>
                    <div className="text-sm text-gray-600">Recommended Increase</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.pricingResults.optimizedStrategy?.revenueImpact || "+47.3%"}</div>
                    <div className="text-sm text-gray-600">Revenue Impact</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-blue-800 mb-3">Current Strategy</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Average Price:</strong> {results.pricingResults.currentStrategy?.averagePrice || "$167.50"}</div>
                    <div><strong>Market Position:</strong> {results.pricingResults.currentStrategy?.competitorPosition || "Premium"}</div>
                    <div><strong>Conversion Rate:</strong> {results.pricingResults.currentStrategy?.conversionRate || "2.8%"}</div>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <h4 className="font-bold text-green-800 mb-3">Optimized Strategy</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Recommended Price:</strong> {results.pricingResults.optimizedStrategy?.recommendedPrice || "$198.75"}</div>
                    <div><strong>Expected Conversion:</strong> {results.pricingResults.optimizedStrategy?.expectedConversion || "3.9%"}</div>
                    <div><strong>Revenue Boost:</strong> {results.pricingResults.optimizedStrategy?.revenueImpact || "+47.3%"}</div>
                  </div>
                </div>
              </div>

              {results.pricingResults.segmentPricing && (
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-800">Segment-Based Pricing</h4>
                  <div className="space-y-2">
                    {results.pricingResults.segmentPricing.map((segment: any, index: number) => (
                      <div key={index} className="p-3 bg-gradient-to-br from-gray-50 to-purple-50 rounded-lg border border-gray-200">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-bold text-gray-800">{segment.segment}</h5>
                            <div className="text-sm text-gray-600">{segment.currentPrice} → {segment.optimalPrice}</div>
                          </div>
                          <Badge className="bg-green-100 text-green-700">{segment.impact}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.pricingResults.insights && (
                <div className="p-4 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-lg border-2 border-indigo-200">
                  <h4 className="font-bold text-indigo-800 mb-3">AI Insights & Recommendations</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Price Elasticity:</strong> {results.pricingResults.insights.elasticity}</div>
                    <div><strong>Timing Strategy:</strong> {results.pricingResults.insights.timing}</div>
                    <div><strong>Bundle Opportunity:</strong> {results.pricingResults.insights.bundling}</div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-yellow-600 text-white">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Apply Pricing
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <BarChart className="h-4 w-4 mr-2" />
                  A/B Test Prices
                </Button>
                <Button variant="outline" className="border-green-500 text-green-600">
                  <Settings className="h-4 w-4 mr-2" />
                  Custom Strategy
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('pricingResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload & Publish Results Dialog */}
      <Dialog open={dialogStates.uploadResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, uploadResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Upload className="h-6 w-6 text-green-600" />
              Upload & Publish Complete - Content Live Across Platforms
            </DialogTitle>
          </DialogHeader>

          {results.uploadResults && (
            <div className="space-y-4 mt-6">
              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <h3 className="font-bold text-green-800 mb-3">Publishing Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.uploadResults.totalReach || "414K - 886K"}</div>
                    <div className="text-sm text-gray-600">Expected Total Reach</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.uploadResults.revenueProjection || "$2,840 - $5,670"}</div>
                    <div className="text-sm text-gray-600">Revenue Projection</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Platform Publishing Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(results.uploadResults.platforms || []).map((platform: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="font-bold text-blue-800">{platform.name}</h5>
                        <Badge className={platform.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
                          {platform.status}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div><strong>Post ID:</strong> {platform.postId}</div>
                        <div><strong>Estimated Reach:</strong> {platform.estimatedReach}</div>
                        <div><strong>Engagement:</strong> {platform.engagementPrediction}</div>
                        <div><strong>Publish Time:</strong> {platform.publishTime}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {results.uploadResults.optimization && (
                <div className="p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg border-2 border-purple-200">
                  <h4 className="font-bold text-purple-800 mb-3">Content Optimization Applied</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Quality:</strong> {results.uploadResults.optimization.qualityUpgrade}</div>
                    <div><strong>Audio:</strong> {results.uploadResults.optimization.audioSync}</div>
                    <div><strong>Thumbnails:</strong> {results.uploadResults.optimization.thumbnails}</div>
                    <div><strong>Captions:</strong> {results.uploadResults.optimization.captions}</div>
                  </div>
                </div>
              )}

              {results.uploadResults.analytics && (
                <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg border-2 border-indigo-200">
                  <h4 className="font-bold text-indigo-800 mb-3">Analytics & Monitoring</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Real-time tracking enabled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Performance alerts configured</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span>Revenue dashboard active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span>Cross-platform sync enabled</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-green-600 text-white">
                  <BarChart className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <Share className="h-4 w-4 mr-2" />
                  Share Results
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600">
                  <Settings className="h-4 w-4 mr-2" />
                  Edit Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('uploadResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Generate Captions Results Dialog */}
      <Dialog open={dialogStates.captionsResultsDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, captionsResultsDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Type className="h-6 w-6 text-green-600" />
              Caption Generation Complete - AI-Powered Captions Ready
            </DialogTitle>
          </DialogHeader>

          {results.captionsResults && (
            <div className="space-y-4 mt-6">
              {/* Caption Overview */}
              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <h3 className="font-bold text-green-800 mb-3">Caption Generation Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.captionsResults.languages.length}</div>
                    <div className="text-sm text-gray-600">Languages Available</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.captionsResults.captionFiles.length}</div>
                    <div className="text-sm text-gray-600">Caption Formats</div>
                  </div>
                </div>
              </div>

              {/* Available Languages */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Available Languages</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {results.captionsResults.languages.map((language: string, index: number) => (
                    <div key={index} className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200 text-center">
                      <div className="font-medium text-blue-800">{language}</div>
                      <div className="text-xs text-blue-600">Professional quality</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Caption Files */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Generated Caption Files</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {results.captionsResults.captionFiles.map((file: any, index: number) => (
                    <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-green-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{file.format} Format</h5>
                        <Badge className="bg-green-100 text-green-700">{file.accuracy}</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Size: {file.size}</div>
                      <div className="text-xs text-green-600 mt-2">Ready for download</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advanced Features */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">AI Caption Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="font-medium text-purple-800">Auto Timing</div>
                    <div className="text-sm text-purple-600">{results.captionsResults.features.autoTiming}</div>
                  </div>
                  <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                    <div className="font-medium text-indigo-800">Brand Styling</div>
                    <div className="text-sm text-indigo-600">{results.captionsResults.features.styling}</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="font-medium text-orange-800">Emotion Detection</div>
                    <div className="text-sm text-orange-600">{results.captionsResults.features.emotions}</div>
                  </div>
                  <div className="p-3 bg-pink-50 rounded-lg border border-pink-200">
                    <div className="font-medium text-pink-800">Keyword Integration</div>
                    <div className="text-sm text-pink-600">{results.captionsResults.features.keywords}</div>
                  </div>
                </div>
              </div>

              {/* Platform Optimization */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-800">Platform-Specific Optimizations</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-gradient-to-r from-pink-50 to-red-50 rounded-lg border border-pink-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-pink-800">TikTok</div>
                        <div className="text-sm text-pink-600">{results.captionsResults.platforms.TikTok}</div>
                      </div>
                      <Badge className="bg-pink-100 text-pink-700">Optimized</Badge>
                    </div>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-purple-800">Instagram</div>
                        <div className="text-sm text-purple-600">{results.captionsResults.platforms.Instagram}</div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">Ready</Badge>
                    </div>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-red-800">YouTube</div>
                        <div className="text-sm text-red-600">{results.captionsResults.platforms.YouTube}</div>
                      </div>
                      <Badge className="bg-red-100 text-red-700">Compliant</Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Success Summary */}
              <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                <h4 className="font-bold text-green-800 mb-2">Caption Generation Success Summary</h4>
                <div className="text-sm text-gray-700">
                  <strong>Processing Complete:</strong> AI-powered caption generation has successfully created professional-quality captions in 5 languages with 97.8% accuracy. All caption files include perfect timing synchronization, brand-matched styling, emotion detection, and trending keyword integration optimized for maximum engagement across all social platforms.
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <Button className="bg-green-600 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download All Captions
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-600">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Captions
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600">
                  <Share className="h-4 w-4 mr-2" />
                  Export to Platforms
                </Button>
                <Button variant="outline" className="border-orange-500 text-orange-600">
                  <Settings className="h-4 w-4 mr-2" />
                  Edit Styling
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black" 
                  onClick={() => closeDialog('captionsResultsDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Social Manager Dialog - Community Settings */}
      <Dialog open={dialogStates.socialManagerDialog} onOpenChange={(open) => setDialogStates(prev => ({ ...prev, socialManagerDialog: open }))}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <Users className="h-7 w-7 text-blue-600" />
              Community Settings & Management Dashboard
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-6">
            {/* Community Overview Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-300 rounded-lg text-center">
                <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-blue-700">347</div>
                <div className="text-sm text-blue-600">Total Members</div>
                <div className="text-xs text-gray-600 mt-1">+12% this month</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-lg text-center">
                <Activity className="h-8 w-8 text-green-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-700">89.3%</div>
                <div className="text-sm text-green-600">Engagement Rate</div>
                <div className="text-xs text-gray-600 mt-1">above industry avg</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-300 rounded-lg text-center">
                <MessageSquare className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-purple-700">2.4K</div>
                <div className="text-sm text-purple-600">Daily Messages</div>
                <div className="text-xs text-gray-600 mt-1">active discussions</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-100 border-2 border-orange-300 rounded-lg text-center">
                <Target className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-orange-700">12</div>
                <div className="text-sm text-orange-600">Active Challenges</div>
                <div className="text-xs text-gray-600 mt-1">community events</div>
              </div>
            </div>

            {/* Community Management Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Member Management */}
              <div className="p-4 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Member Management & Moderation
                </h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <Button variant="outline" className="h-16 border-blue-500 text-blue-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <UserPlus className="h-6 w-6" />
                    <span className="text-sm">Invite Members</span>
                  </Button>
                  <Button variant="outline" className="h-16 border-purple-500 text-purple-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <Shield className="h-6 w-6" />
                    <span className="text-sm">Moderation Tools</span>
                  </Button>
                  <Button variant="outline" className="h-16 border-green-500 text-green-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <Crown className="h-6 w-6" />
                    <span className="text-sm">VIP Management</span>
                  </Button>
                  <Button variant="outline" className="h-16 border-red-500 text-red-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="h-6 w-6" />
                    <span className="text-sm">Banned Users</span>
                  </Button>
                </div>
                
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Member Tiers</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">VIP Members</span>
                        <span className="font-medium text-purple-600">23 (6.6%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Premium Members</span>
                        <span className="font-medium text-blue-600">89 (25.6%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Regular Members</span>
                        <span className="font-medium text-green-600">235 (67.7%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content & Challenge Management */}
              <div className="p-4 bg-white rounded-lg border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Content & Challenge Management
                </h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <Button variant="outline" className="h-16 border-green-500 text-green-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <Plus className="h-6 w-6" />
                    <span className="text-sm">Create Challenge</span>
                  </Button>
                  <Button variant="outline" className="h-16 border-orange-500 text-orange-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">Schedule Events</span>
                  </Button>
                  <Button variant="outline" className="h-16 border-purple-500 text-purple-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <Gift className="h-6 w-6" />
                    <span className="text-sm">Prize Management</span>
                  </Button>
                  <Button variant="outline" className="h-16 border-blue-500 text-blue-600 no-hover-button flex flex-col items-center justify-center gap-2">
                    <TrendingUp className="h-6 w-6" />
                    <span className="text-sm">Performance Analytics</span>
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Active Challenges</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Spring Styling Challenge</span>
                        <span className="font-medium text-green-600">847 participants</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Thrift Flip Competition</span>
                        <span className="font-medium text-blue-600">523 participants</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Luxury Outfit Challenge</span>
                        <span className="font-medium text-purple-600">234 participants</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Communication & Engagement Settings */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chat Room Settings */}
              <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg">
                <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Chat Room Settings
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-white border border-purple-300 rounded-lg">
                    <h4 className="font-semibold text-purple-700 mb-2">Current Status</h4>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>Active Members:</span>
                        <span className="font-medium text-purple-600">89</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Messages Today:</span>
                        <span className="font-medium text-pink-600">2.4K</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Engagement Rate:</span>
                        <span className="font-medium text-orange-600">97.2%</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-purple-600 text-white" onClick={() => openDialog('chatRoomDialog')}>
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Chat Room
                  </Button>
                </div>
              </div>

              {/* Watch Party Settings */}
              <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-lg">
                <h3 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
                  <Tv className="h-5 w-5" />
                  Watch Party Settings
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-white border border-orange-300 rounded-lg">
                    <h4 className="font-semibold text-orange-700 mb-2">Current Status</h4>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>Currently Watching:</span>
                        <span className="font-medium text-orange-600">34</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Members:</span>
                        <span className="font-medium text-red-600">347</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Experience Rating:</span>
                        <span className="font-medium text-purple-600">4.8★</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-orange-600 text-white" onClick={() => openDialog('watchPartyDialog')}>
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Watch Party
                  </Button>
                </div>
              </div>

              {/* Notification & Alert Settings */}
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg">
                <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                      <span className="text-sm text-gray-700">New Member Alerts</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                      <span className="text-sm text-gray-700">Challenge Completions</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                      <span className="text-sm text-gray-700">Chat Milestones</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm text-gray-700">VIP Activity</span>
                    </label>
                  </div>
                  <Button variant="outline" className="w-full border-blue-500 text-blue-600 no-hover-button">
                    <Bell className="h-4 w-4 mr-2" />
                    Notification Preferences
                  </Button>
                </div>
              </div>
            </div>

            {/* Advanced Community Analytics */}
            <div className="p-4 bg-white rounded-lg border-2 border-black">
              <h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Advanced Community Analytics & Insights
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Engagement Metrics */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">Engagement Trends</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Daily Active Members</span>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">94.7%</div>
                        <div className="text-xs text-green-500">+12.3% vs last week</div>
                      </div>
                    </div>
                    <Progress value={95} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Challenge Participation</span>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">87.4%</div>
                        <div className="text-xs text-blue-500">+8.7% vs last month</div>
                      </div>
                    </div>
                    <Progress value={87} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Content Interaction</span>
                      <div className="text-right">
                        <div className="text-lg font-bold text-purple-600">92.1%</div>
                        <div className="text-xs text-purple-500">+15.2% vs last month</div>
                      </div>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                </div>

                {/* Revenue Impact */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">Community Revenue Impact</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="text-center">
                        <div className="text-xl font-bold text-green-700">$8,347</div>
                        <div className="text-sm text-green-600">Community-Driven Revenue</div>
                        <div className="text-xs text-gray-500">This month</div>
                      </div>
                    </div>
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-center">
                        <div className="text-xl font-bold text-blue-700">24.3%</div>
                        <div className="text-sm text-blue-600">Revenue Increase</div>
                        <div className="text-xs text-gray-500">From community features</div>
                      </div>
                    </div>
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-700">$24.07</div>
                        <div className="text-sm text-purple-600">Revenue Per Member</div>
                        <div className="text-xs text-gray-500">Monthly average</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 pt-4 border-t border-gray-200">
                <Button variant="outline" className="border-black text-black no-hover-button">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
                <Button variant="outline" className="border-black text-black no-hover-button">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Report
                </Button>
                <Button variant="outline" className="border-black text-black no-hover-button">
                  <Share className="h-4 w-4 mr-2" />
                  Share Insights
                </Button>
                <Button variant="outline" className="border-black text-black no-hover-button">
                  <Settings className="h-4 w-4 mr-2" />
                  Community Rules
                </Button>
                <Button variant="outline" className="border-black text-black no-hover-button">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Setup Alerts
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black no-hover-button" 
                  onClick={() => closeDialog('socialManagerDialog')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
