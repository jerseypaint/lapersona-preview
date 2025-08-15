import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, 
  Globe, 
  Users, 
  TrendingUp, 
  Leaf, 
  Recycle,
  Handshake,
  Zap,
  Target,
  Award,
  Share2,
  Calendar,
  MapPin,
  ChevronRight,
  CheckCircle,
  Percent,
  DollarSign,
  ArrowUp,
  Calculator,
  Camera,
  MessageSquare,
  Trophy,
  Star,
  ShoppingBag,
  Bookmark,
  Upload,
  Video,
  Mic,
  Play,
  PauseCircle,
  Volume2,
  BarChart3,
  LineChart,
  PieChart,
  Coins,
  Gift,
  Crown,
  Flame,
  Clock,
  Eye,
  ThumbsUp,
  MessageCircle,
  Send,
  ExternalLink,
  Info,
  Wand2,
  FileText,
  Save,
  Search,
  ImageIcon,
  Bell,
  Settings,
  Filter,
  RefreshCw,
  Lock,
  Unlock,
  Download,
  Shield,
  ArrowLeft
} from "lucide-react";

export default function SocialImpactFashion() {
  const [selectedCause, setSelectedCause] = useState("sustainability");
  const [activeTab, setActiveTab] = useState("overview");
  const [impactCalculatorOpen, setImpactCalculatorOpen] = useState(false);
  const [activismStudioOpen, setActivismStudioOpen] = useState(false);
  const [socialShareOpen, setSocialShareOpen] = useState(false);
  const [challengeModalOpen, setChallengeModalOpen] = useState(false);
  const [joinCauseModalOpen, setJoinCauseModalOpen] = useState(false);
  const [campaignGeneratorOpen, setCampaignGeneratorOpen] = useState(false);
  const [campaignPreviewOpen, setCampaignPreviewOpen] = useState(false);
  const [acceptChallengeOpen, setAcceptChallengeOpen] = useState(false);
  const [joinCampaignOpen, setJoinCampaignOpen] = useState(false);
  const [showDonationDetailsModal, setShowDonationDetailsModal] = useState(false);
  const [donationDetailsStep, setDonationDetailsStep] = useState(1);
  const [showSocialShareDetailsModal, setShowSocialShareDetailsModal] = useState(false);
  const [socialShareDetailsStep, setSocialShareDetailsStep] = useState(1);
  const [showRewardsDetailsModal, setShowRewardsDetailsModal] = useState(false);
  const [rewardsDetailsStep, setRewardsDetailsStep] = useState(1);
  const [donationAmount, setDonationAmount] = useState("");
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
  const [selectedCauseDetails, setSelectedCauseDetails] = useState<any>(null);
  const [campaignForm, setCampaignForm] = useState({
    type: "",
    title: "",
    description: "",
    targetAudience: "",
    platforms: [],
    schedule: "",
    hashtags: "",
    callToAction: "",
    visualStyle: "",
    duration: ""
  });
  const [generatedCampaign, setGeneratedCampaign] = useState<any>(null);
  const [challengeForm, setChallengeForm] = useState({
    motivation: "",
    timeline: "",
    strategy: "",
    accountability: "",
    shareProgress: false,
    notifications: true,
    publicProfile: false
  });
  const [campaignJoinForm, setCampaignJoinForm] = useState({
    participationLevel: "",
    skills: "",
    availability: "",
    motivation: "",
    teamPreference: "",
    communicationStyle: "",
    shareUpdates: true,
    mentorshipInterest: false,
    leadershipRole: false
  });
  const [joinCauseForm, setJoinCauseForm] = useState({
    participationLevel: "",
    commitmentType: "",
    skills: [],
    availableTime: "",
    preferredActions: [],
    personalMessage: ""
  });
  const [userLevel, setUserLevel] = useState(7);
  const [userXP, setUserXP] = useState(2340);
  const [nextLevelXP, setNextLevelXP] = useState(3000);
  const [calculatorInputs, setCalculatorInputs] = useState({
    clothingItems: "",
    sustainableBrands: "",
    secondhandPurchases: "",
    donations: ""
  });
  const [liveStats, setLiveStats] = useState({
    globalImpact: 15670000,
    activeCampaigns: 247,
    onlineActivists: 89234,
    fundsRaised: 24560000
  });
  // Comprehensive Donation Platform Data
  const [donationPlatformData] = useState({
    overview: {
      totalDonations: 24567890,
      activeDonors: 567890,
      donationSuccess: "96.4%",
      averageDonation: "$47.20",
      causesSupported: 89,
      charityPartners: 234,
      impactReached: "5.8M lives",
      fundingGoals: "87% achieved"
    },
    capabilities: {
      donationManagement: {
        name: "Advanced Donation Processing Engine",
        description: "Comprehensive donation platform with secure payment processing, impact tracking, and cause-specific fund allocation",
        features: [
          "Multi-currency donation processing with instant conversion and transparent fee structure",
          "Automated cause matching based on donor preferences and social impact priorities",
          "Real-time impact tracking with detailed reporting and transparent fund utilization",
          "Recurring donation management with flexible scheduling and automatic payment processing"
        ],
        accuracy: "99.2%",
        responseTime: "< 0.5s"
      },
      impactTracking: {
        name: "Social Impact Measurement Hub",
        description: "AI-powered impact tracking system with comprehensive metrics, transparency reporting, and donor engagement tools",
        features: [
          "Live impact visualization with real-time updates on fund utilization and cause progress",
          "Personalized donor dashboard with contribution history and impact achievements tracking",
          "Transparent reporting system with detailed breakdowns of how donations create change",
          "Social sharing features with impact stories, donor recognition, and community engagement tools"
        ],
        accuracy: "98.7%",
        responseTime: "< 1.2s"
      },
      causeMatching: {
        name: "Intelligent Cause Recommendation System",
        description: "Advanced AI system for matching donors with causes that align with their values and maximizes social impact",
        features: [
          "Smart cause recommendation based on donation history, interests, and impact preferences",
          "Priority cause alerts with urgent funding needs and time-sensitive charity campaigns",
          "Community-driven cause discovery with peer recommendations and social proof integration",
          "Global cause mapping with geographic impact visualization and local charity connections"
        ],
        accuracy: "94.8%",
        responseTime: "< 0.8s"
      }
    },
    technicalInfrastructure: {
      paymentProcessing: "Enterprise-grade secure payment processing with PCI compliance, fraud protection, and multi-gateway redundancy",
      impactAnalytics: "Advanced analytics engine with real-time impact measurement, ROI tracking, and comprehensive donor insights",
      transparencyEngine: "Blockchain-powered transparency system with immutable donation records and verified impact reporting",
      securityProtocol: "Bank-level security with encryption, secure data storage, and comprehensive donor privacy protection",
      globalInfrastructure: "Worldwide payment processing with local payment methods, currency support, and regulatory compliance",
      apiIntegration: "Direct integration with charity databases, impact measurement tools, and social media platforms"
    },
    professionalFeatures: {
      donorDashboard: "Comprehensive donor management dashboard with giving history, impact tracking, tax reporting, and recognition features",
      causeAnalytics: "Advanced cause analytics with success metrics, funding gaps, impact projections, and optimization recommendations",
      campaignTools: "Professional fundraising campaign tools with goal setting, progress tracking, and social sharing capabilities",
      impactReporting: "Detailed impact reporting with visual dashboards, story integration, and transparent fund allocation tracking",
      communityFeatures: "Social giving features with donor communities, peer challenges, and collaborative fundraising initiatives",
      taxSupport: "Comprehensive tax support with automated receipts, deduction tracking, and charitable giving optimization"
    },
    userMetrics: {
      donationSuccess: 96.4,
      donorSatisfaction: 94.8,
      impactTransparency: 98.2,
      fundEfficiency: 91.7,
      causeMatching: 89.3,
      communityEngagement: 87.5
    }
  });

  // Comprehensive Social Sharing Platform Data
  const [socialSharePlatformData] = useState({
    overview: {
      totalShares: 5847290,
      activeSharers: 892340,
      shareSuccess: "98.7%",
      averageEngagement: "14.8%",
      platformsSupported: 12,
      campaignsShared: 2847,
      impactReach: "45.2M views",
      viralCampaigns: "287 trending"
    },
    capabilities: {
      contentGeneration: {
        name: "AI-Powered Content Generation Engine",
        description: "Advanced AI system for creating compelling social media content with impact-focused messaging and visual storytelling",
        features: [
          "Auto-generated impact stories with personalized metrics and achievement highlights",
          "Platform-optimized content formatting for Instagram, Twitter, TikTok, and Facebook",
          "Visual impact infographics with progress charts, donation tracking, and cause statistics",
          "Hashtag optimization with trending tags, cause-specific keywords, and community engagement tools"
        ],
        accuracy: "97.3%",
        responseTime: "< 1.1s"
      },
      socialAnalytics: {
        name: "Comprehensive Social Impact Analytics Hub",
        description: "Real-time social media analytics platform tracking reach, engagement, and social impact conversion metrics",
        features: [
          "Multi-platform engagement tracking with reach analysis, click-through rates, and conversion metrics",
          "Impact influence scoring with social proof metrics, peer engagement, and community growth tracking",
          "Audience sentiment analysis with emotional response tracking and message effectiveness scoring",
          "Campaign performance optimization with A/B testing, timing analysis, and content recommendation engine"
        ],
        accuracy: "95.8%",
        responseTime: "< 0.7s"
      },
      communityBuilding: {
        name: "Social Impact Community Amplification System",
        description: "Advanced community building tools for expanding social impact reach through peer networks and influencer partnerships",
        features: [
          "Peer network amplification with friend invitation systems and collaborative impact sharing features",
          "Influencer partnership matching with cause alignment analysis and reach optimization tools",
          "Community challenge creation with group goals, leaderboards, and collective impact tracking",
          "Social proof integration with testimonials, success stories, and peer recommendation systems"
        ],
        accuracy: "92.4%",
        responseTime: "< 1.5s"
      }
    },
    technicalInfrastructure: {
      platformIntegration: "Advanced multi-platform API integration with native sharing capabilities, OAuth authentication, and real-time content synchronization",
      contentOptimization: "AI-powered content optimization engine with platform-specific formatting, visual enhancement, and engagement prediction algorithms",
      analyticsEngine: "Comprehensive analytics infrastructure with real-time tracking, sentiment analysis, and conversion attribution modeling",
      privacyProtection: "Enterprise-grade privacy protection with user consent management, data anonymization, and secure sharing protocols",
      scalabilityFramework: "Global content distribution network with high-performance caching, load balancing, and multi-region deployment",
      apiManagement: "Robust API management system with rate limiting, authentication, and comprehensive social platform integration"
    },
    professionalFeatures: {
      shareStudio: "Professional content creation studio with templates, brand kits, visual editors, and campaign scheduling tools",
      impactTracking: "Advanced impact measurement dashboard with reach analysis, engagement metrics, and conversion tracking systems",
      campaignManagement: "Comprehensive campaign management tools with goal setting, progress monitoring, and team collaboration features",
      audienceInsights: "Detailed audience analytics with demographic analysis, interest profiling, and engagement pattern recognition",
      influencerTools: "Professional influencer collaboration platform with partnership matching, content approval, and performance tracking",
      brandingSuite: "Complete branding solution with custom templates, logo integration, and consistent visual identity management"
    },
    userMetrics: {
      shareSuccess: 98.7,
      engagementRate: 14.8,
      viralPotential: 87.3,
      audienceGrowth: 156.2,
      contentQuality: 94.5,
      platformReach: 91.8
    }
  });

  // Comprehensive Rewards Platform Data
  const [rewardsPlatformData] = useState({
    overview: {
      totalRewards: 47890,
      activeUsers: 234570,
      rewardsSuccess: "96.8%",
      averageEarnings: "$127.45",
      categoriesAvailable: 15,
      partnersConnected: 847,
      totalValue: "$2.8M distributed",
      levelProgression: "12 achievement tiers"
    },
    capabilities: {
      gamificationEngine: {
        name: "Advanced Gamification & Achievement System",
        description: "Sophisticated reward mechanism that motivates sustainable fashion choices through dynamic challenges, achievement unlocks, and peer competition",
        features: [
          "Multi-tier achievement system with bronze, silver, gold, and platinum level rewards for sustainable shopping",
          "Dynamic challenge generation based on user behavior, preferences, and impact goals with personalized difficulty scaling",
          "Social leaderboards with weekly, monthly, and seasonal competitions among fashion activists and sustainable shoppers",
          "Streak tracking with bonus multipliers for consistent sustainable choices and community engagement activities"
        ],
        accuracy: "96.8%",
        responseTime: "< 0.8s"
      },
      rewardDistribution: {
        name: "Intelligent Reward Distribution Network",
        description: "AI-powered system for optimizing reward allocation based on user impact, engagement patterns, and sustainable behavior analysis",
        features: [
          "Smart point allocation algorithm that considers purchase sustainability score, brand ethics rating, and community impact",
          "Instant reward processing with automated verification of sustainable fashion purchases and activism activities",
          "Personalized reward recommendations based on user preferences, shopping history, and impact goals",
          "Cross-platform integration with fashion retailers, sustainability brands, and ethical marketplace partnerships"
        ],
        accuracy: "98.2%",
        responseTime: "< 0.5s"
      },
      impactTracking: {
        name: "Comprehensive Impact-Based Rewards Analytics",
        description: "Advanced analytics platform tracking the correlation between rewards earned and real-world environmental and social impact",
        features: [
          "Real-time impact scoring with carbon footprint reduction, waste prevention, and artisan support measurements",
          "Detailed progress analytics with monthly impact reports, goal tracking, and achievement milestone celebrations",
          "Community impact visualization showing collective results, group achievements, and global sustainability contributions",
          "Predictive modeling for reward optimization and user engagement enhancement through behavioral pattern analysis"
        ],
        accuracy: "94.7%",
        responseTime: "< 1.2s"
      }
    },
    technicalInfrastructure: {
      rewardProcessing: "Advanced blockchain-based reward processing system with instant verification, fraud prevention, and secure transaction management",
      achievementEngine: "AI-powered achievement recognition engine with computer vision for purchase verification and behavioral pattern analysis",
      partnerIntegration: "Comprehensive partner API ecosystem with real-time data synchronization, reward redemption, and loyalty program integration",
      securityFramework: "Enterprise-grade security infrastructure with multi-factor authentication, encrypted reward storage, and fraud detection algorithms",
      scalabilitySystem: "Global reward distribution network with high-performance processing, load balancing, and multi-currency support",
      analyticsInfrastructure: "Real-time analytics platform with user behavior tracking, reward optimization, and engagement pattern recognition"
    },
    professionalFeatures: {
      rewardsDashboard: "Professional rewards management dashboard with achievement tracking, goal setting, progress visualization, and earning optimization tools",
      achievementStudio: "Advanced achievement creation platform with custom challenge design, milestone setting, and community competition management",
      partnerNetwork: "Extensive partner relationship management with brand collaborations, exclusive offers, and sustainable retailer partnerships",
      impactReporting: "Comprehensive impact reporting suite with detailed analytics, sustainability metrics, and social contribution tracking",
      loyaltyPrograms: "Multi-tier loyalty program management with VIP access, exclusive rewards, and premium community features",
      redemptionCenter: "Complete redemption platform with diverse reward options, instant processing, and personalized recommendation engine"
    },
    userMetrics: {
      rewardSuccess: 96.8,
      userSatisfaction: 93.2,
      engagementRate: 87.5,
      retentionScore: 91.8,
      impactCorrelation: 89.4,
      redemptionRate: 94.6
    }
  });

  const { toast } = useToast();

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        globalImpact: prev.globalImpact + Math.floor(Math.random() * 100),
        activeCampaigns: prev.activeCampaigns + Math.floor(Math.random() * 3),
        onlineActivists: prev.onlineActivists + Math.floor(Math.random() * 50),
        fundsRaised: prev.fundsRaised + Math.floor(Math.random() * 1000)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const socialCauses = [
    {
      id: "sustainability",
      title: "Sustainable Fashion",
      description: "Support eco-friendly brands and reduce fashion's environmental impact",
      icon: Leaf,
      color: "bg-green-100 text-green-700",
      participants: "1.2M",
      impact: "45% carbon reduction",
      trending: "+67%"
    },
    {
      id: "fair-trade",
      title: "Fair Trade Movement",
      description: "Promote ethical labor practices and fair wages",
      icon: Handshake,
      color: "bg-blue-100 text-blue-700",
      participants: "890K",
      impact: "2.1M workers supported",
      trending: "+23%"
    },
    {
      id: "body-positivity",
      title: "Body Positivity",
      description: "Celebrate diverse body types and inclusive sizing",
      icon: Heart,
      color: "bg-pink-100 text-pink-700",
      participants: "2.3M",
      impact: "78% size inclusivity",
      trending: "+89%"
    },
    {
      id: "cultural-preservation",
      title: "Cultural Heritage",
      description: "Preserve traditional crafts and cultural fashion",
      icon: Globe,
      color: "bg-purple-100 text-purple-700",
      participants: "456K",
      impact: "127 artisans supported",
      trending: "+34%"
    },
    {
      id: "upcycling",
      title: "Circular Fashion",
      description: "Promote clothing recycling and upcycling initiatives",
      icon: Recycle,
      color: "bg-orange-100 text-orange-700",
      participants: "678K",
      impact: "3.2M items saved",
      trending: "+156%"
    }
  ];

  const impactfulBrands = [
    {
      id: 1,
      name: "Patagonia",
      cause: "Environmental Conservation",
      impact: "1% for the Planet member",
      rating: 4.8,
      certifications: ["B-Corp", "Fair Trade", "Organic"],
      projects: 47,
      thumbnail: "/api/placeholder/100/100"
    },
    {
      id: 2,
      name: "Reformation",
      cause: "Sustainable Production",
      impact: "75% eco-friendly materials",
      rating: 4.6,
      certifications: ["Climate Neutral", "Sustainable"],
      projects: 23,
      thumbnail: "/api/placeholder/100/100"
    },
    {
      id: 3,
      name: "Everlane",
      cause: "Radical Transparency",
      impact: "100% factory transparency",
      rating: 4.5,
      certifications: ["Ethical", "Transparent"],
      projects: 31,
      thumbnail: "/api/placeholder/100/100"
    }
  ];

  const userImpactStats = {
    totalPurchases: 47,
    sustainableChoices: 34,
    carbonSaved: "2.3 tons",
    artisansSupported: 12,
    charitiesDonated: 5,
    impactScore: 85
  };

  const activeCampaigns = [
    {
      id: 1,
      title: "Fashion Revolution Week",
      organizer: "Fashion Revolution",
      startDate: "2024-04-22",
      endDate: "2024-04-28",
      participants: "5.2M",
      goal: "Transparency in fashion supply chains",
      progress: 73,
      hashtag: "#WhoMadeMyClothes",
      reward: 500,
      difficulty: "Medium",
      type: "Awareness"
    },
    {
      id: 2,
      title: "Circular Fashion Challenge",
      organizer: "Ellen MacArthur Foundation",
      startDate: "2024-03-15",
      endDate: "2024-06-15",
      participants: "1.8M",
      goal: "Reduce fashion waste by 50%",
      progress: 41,
      hashtag: "#CircularFashion",
      reward: 750,
      difficulty: "Hard",
      type: "Action"
    },
    {
      id: 3,
      title: "Artisan Support Initiative",
      organizer: "Nest",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      participants: "890K",
      goal: "Support 10,000 artisans globally",
      progress: 67,
      hashtag: "#ArtisanMade",
      reward: 300,
      difficulty: "Easy",
      type: "Support"
    }
  ];

  const weeklyActivismChallenges = [
    {
      id: 1,
      title: "Share 5 Sustainable Brand Stories",
      description: "Research and share stories about sustainable fashion brands on social media",
      xp: 200,
      difficulty: "Easy",
      timeEstimate: "2 hours",
      category: "Awareness",
      completed: false
    },
    {
      id: 2,
      title: "Organize a Clothing Swap",
      description: "Host a clothing swap event in your community",
      xp: 500,
      difficulty: "Medium",
      timeEstimate: "1 day",
      category: "Action",
      completed: false
    },
    {
      id: 3,
      title: "Create Impact Video",
      description: "Make a 60-second video about fashion's environmental impact",
      xp: 350,
      difficulty: "Medium",
      timeEstimate: "4 hours",
      category: "Content",
      completed: true
    }
  ];

  const impactLevels = [
    { level: 1, title: "Fashion Newcomer", xp: 0, badge: "🌱" },
    { level: 2, title: "Conscious Consumer", xp: 200, badge: "👁️" },
    { level: 3, title: "Eco Advocate", xp: 500, badge: "🌍" },
    { level: 4, title: "Style Revolutionary", xp: 1000, badge: "✊" },
    { level: 5, title: "Impact Creator", xp: 1800, badge: "⭐" },
    { level: 6, title: "Change Leader", xp: 2500, badge: "👑" },
    { level: 7, title: "Fashion Activist", xp: 3500, badge: "🔥" },
    { level: 8, title: "Sustainability Pioneer", xp: 5000, badge: "🚀" },
    { level: 9, title: "Global Influencer", xp: 7500, badge: "🌟" },
    { level: 10, title: "Fashion Hero", xp: 10000, badge: "🏆" }
  ];

  const virtualActivismTools = [
    {
      id: 1,
      name: "Petition Builder",
      description: "Create and share petitions for fashion industry change",
      icon: MessageSquare,
      usage: "12.4K times used",
      impact: "67 campaigns launched"
    },
    {
      id: 2,
      name: "Impact Story Creator",
      description: "Generate visual stories showing your environmental impact",
      icon: Camera,
      usage: "8.9K times used",
      impact: "2.3M people reached"
    },
    {
      id: 3,
      name: "Brand Transparency Checker",
      description: "Research and rate fashion brands on sustainability",
      icon: Search,
      usage: "45.2K times used",
      impact: "892 brands rated"
    },
    {
      id: 4,
      name: "Carbon Footprint Calculator",
      description: "Calculate environmental impact of fashion choices",
      icon: Calculator,
      usage: "23.1K times used",
      impact: "1.2M tons CO₂ tracked"
    }
  ];

  const currentCause = socialCauses.find(cause => cause.id === selectedCause);
  const currentLevel = impactLevels.find(level => level.level === userLevel);
  const progressToNext = ((userXP - (currentLevel?.xp || 0)) / (nextLevelXP - (currentLevel?.xp || 0))) * 100;

  const calculateImpact = () => {
    const items = parseInt(calculatorInputs.clothingItems) || 0;
    const sustainable = parseInt(calculatorInputs.sustainableBrands) || 0;
    const secondhand = parseInt(calculatorInputs.secondhandPurchases) || 0;
    const donations = parseInt(calculatorInputs.donations) || 0;
    
    const carbonSaved = (sustainable * 15) + (secondhand * 25) + (donations * 10);
    const waterSaved = (sustainable * 200) + (secondhand * 300) + (donations * 150);
    const impact = Math.min(100, Math.round((carbonSaved + waterSaved) / 10));
    
    toast({
      title: "Impact Calculated!",
      description: `You've saved ${carbonSaved}kg CO₂ and ${waterSaved}L water this year!`,
    });
  };

  const joinChallenge = (challenge: any) => {
    setSelectedChallenge(challenge);
    setAcceptChallengeOpen(true);
  };

  const handleAcceptChallenge = () => {
    if (!selectedChallenge) return;

    // Reset challenge form
    setChallengeForm({
      motivation: "",
      timeline: "",
      strategy: "",
      accountability: "",
      shareProgress: false,
      notifications: true,
      publicProfile: false
    });

    toast({
      title: "Challenge Accepted!",
      description: `You've successfully joined "${selectedChallenge.title}". Your journey starts now!`,
    });
    setAcceptChallengeOpen(false);
    setSelectedChallenge(null);
  };

  const joinCampaign = (campaign: any) => {
    setSelectedCampaign(campaign);
    setJoinCampaignOpen(true);
  };

  const handleJoinCampaign = () => {
    if (!selectedCampaign) return;

    // Reset campaign form
    setCampaignJoinForm({
      participationLevel: "",
      skills: "",
      availability: "",
      motivation: "",
      teamPreference: "",
      communicationStyle: "",
      shareUpdates: true,
      mentorshipInterest: false,
      leadershipRole: false
    });

    toast({
      title: "Campaign Joined!",
      description: `Welcome to "${selectedCampaign.title}"! You'll receive updates and coordination details soon.`,
    });
    setJoinCampaignOpen(false);
    setSelectedCampaign(null);
  };

  const joinCause = (cause: any) => {
    const causeDetails = socialCauses.find(c => c.id === cause);
    setSelectedCauseDetails(causeDetails);
    setJoinCauseModalOpen(true);
  };

  const handleJoinCauseSubmit = () => {
    toast({
      title: "Successfully Joined Cause!",
      description: `Welcome to ${selectedCauseDetails?.title}! You'll receive updates on how to make an impact.`,
    });
    setJoinCauseModalOpen(false);
    setJoinCauseForm({
      participationLevel: "",
      commitmentType: "",
      skills: [],
      availableTime: "",
      preferredActions: [],
      personalMessage: ""
    });
  };

  const shareImpact = (platform: string) => {
    toast({
      title: "Impact Shared!",
      description: `Your fashion activism journey has been shared on ${platform}!`,
    });
    setSocialShareOpen(false);
  };

  const generateCampaign = () => {
    setCampaignGeneratorOpen(true);
  };

  const handleCampaignGeneration = () => {
    const campaignTemplates = {
      awareness: {
        title: `Join the ${campaignForm.targetAudience || 'Fashion'} Movement`,
        description: "Raising awareness about sustainable fashion practices and their positive impact on our planet.",
        content: [
          "🌱 Did you know the fashion industry produces 10% of global carbon emissions?",
          "✨ Together, we can make a difference by choosing sustainable brands",
          "💚 Every purchase counts towards a better future",
          "📢 Share this post to spread awareness!"
        ],
        hashtags: ["#SustainableFashion", "#EcoFriendly", "#FashionRevolution", "#ClimateAction"],
        platforms: ["Instagram", "Twitter", "TikTok", "Facebook"],
        visualSuggestions: ["Earth tones color palette", "Before/after environmental impact", "Infographic design"]
      },
      action: {
        title: `Take Action: ${campaignForm.callToAction || 'Shop Sustainably'}`,
        description: "Mobilizing the community to take concrete steps towards sustainable fashion.",
        content: [
          "🎯 CHALLENGE: Make your next fashion purchase sustainable",
          "📋 Research brands' environmental practices before buying",
          "🔄 Share your sustainable fashion finds with #MySustainableFind",
          "👥 Tag 3 friends to join the movement"
        ],
        hashtags: ["#SustainableChallenge", "#FashionAction", "#EcoChallenge", "#GreenFashion"],
        platforms: ["Instagram Stories", "TikTok", "Twitter", "LinkedIn"],
        visualSuggestions: ["Step-by-step action guide", "Progress tracking visual", "Call-to-action buttons"]
      },
      brand: {
        title: `Spotlight: Supporting Ethical Fashion Brands`,
        description: "Highlighting brands that are making a positive impact in the fashion industry.",
        content: [
          "✨ Brand Spotlight: Discover amazing sustainable fashion brands",
          "🏆 These brands are leading the way in ethical practices",
          "💝 Supporting them means supporting positive change",
          "🛍️ Shop with purpose and make every purchase count"
        ],
        hashtags: ["#EthicalBrands", "#SustainableShopping", "#BrandSpotlight", "#FashionForGood"],
        platforms: ["Instagram", "Pinterest", "Facebook", "Blog Post"],
        visualSuggestions: ["Brand logos collage", "Product showcase grid", "Impact statistics infographic"]
      }
    };

    const selectedTemplate = campaignTemplates[campaignForm.type as keyof typeof campaignTemplates] || campaignTemplates.awareness;
    
    setGeneratedCampaign({
      ...selectedTemplate,
      customTitle: campaignForm.title || selectedTemplate.title,
      customDescription: campaignForm.description || selectedTemplate.description,
      targetAudience: campaignForm.targetAudience,
      selectedPlatforms: campaignForm.platforms,
      schedule: campaignForm.schedule,
      duration: campaignForm.duration,
      visualStyle: campaignForm.visualStyle,
      additionalHashtags: campaignForm.hashtags ? campaignForm.hashtags.split(',').map(tag => tag.trim()) : []
    });

    toast({
      title: "Campaign Generated!",
      description: "Your social media campaign has been created with optimized content and strategies.",
    });
    setCampaignGeneratorOpen(false);
    setCampaignPreviewOpen(true);
  };

  const previewCampaign = () => {
    if (!generatedCampaign) {
      // Generate a default preview if no campaign was generated yet
      setGeneratedCampaign({
        title: "Sample Sustainable Fashion Campaign",
        description: "A preview of how your campaign will look across social media platforms.",
        content: [
          "🌱 Join the sustainable fashion movement today!",
          "✨ Every choice makes a difference for our planet",
          "💚 Share your eco-friendly fashion finds",
          "📢 Tag friends to spread awareness!"
        ],
        hashtags: ["#SustainableFashion", "#EcoFriendly", "#FashionRevolution"],
        platforms: ["Instagram", "Twitter", "TikTok"],
        visualSuggestions: ["Earth tones", "Nature imagery", "Clean modern design"]
      });
    }
    setCampaignPreviewOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header with Live Stats */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-6xl font-bold text-black mb-6">
              Fashion Activism Hub
            </h1>
            <p className="text-xl text-black max-w-4xl mx-auto leading-relaxed">
              Transform fashion through collective action. Calculate your impact, join global movements, and earn rewards for positive change.
            </p>
          </div>

          {/* Live Global Impact Counter */}
          <Card className="mb-8 bg-white border-2 border-black">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-black mb-3 flex items-center justify-center">
                  <Globe className="h-6 w-6 mr-3" />
                  Live Global Impact
                  <Badge className="ml-3 bg-black text-white">LIVE</Badge>
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="text-4xl font-bold text-black mb-2">{liveStats.globalImpact.toLocaleString()}</div>
                  <div className="text-sm font-medium text-black">Items Saved from Waste</div>
                  <div className="text-xs text-gray-600 mt-1">+2,340 today</div>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="text-4xl font-bold text-black mb-2">{liveStats.activeCampaigns}</div>
                  <div className="text-sm font-medium text-black">Active Campaigns</div>
                  <div className="text-xs text-gray-600 mt-1">12 this week</div>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="text-4xl font-bold text-black mb-2">{liveStats.onlineActivists.toLocaleString()}</div>
                  <div className="text-sm font-medium text-black">Online Activists</div>
                  <div className="text-xs text-gray-600 mt-1">1,567 online now</div>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="text-4xl font-bold text-black mb-2">${(liveStats.fundsRaised / 1000000).toFixed(1)}M</div>
                  <div className="text-sm font-medium text-black">Funds Raised</div>
                  <div className="text-xs text-gray-600 mt-1">$156K this month</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Level Progress */}
          <Card className="mb-8 bg-white border-2 border-black">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl mr-4">
                    {currentLevel?.badge}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black">{currentLevel?.title}</h3>
                    <p className="text-lg text-black">Level {userLevel} Fashion Activist</p>
                    <p className="text-sm text-gray-600">Member since January 2024</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-black">{userXP} XP</div>
                  <div className="text-sm text-black">{nextLevelXP - userXP} XP to next level</div>
                  <div className="text-xs text-gray-600 mt-1">Rank #2,341 globally</div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-3">
                <div 
                  className="bg-black h-4 rounded-full" 
                  style={{ width: `${progressToNext}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm text-black font-medium">{progressToNext.toFixed(1)}% to Level {userLevel + 1}</p>
                <p className="text-sm text-gray-600">Next reward: Exclusive Badge</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-5 bg-white border-2 border-gray-200">
            <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="activism" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <Zap className="h-4 w-4 mr-2" />
              Activism Tools
            </TabsTrigger>
            <TabsTrigger value="challenges" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <Trophy className="h-4 w-4 mr-2" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="community" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Community
            </TabsTrigger>
            <TabsTrigger value="impact" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <LineChart className="h-4 w-4 mr-2" />
              My Impact
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Personal Impact Dashboard */}
              <Card className="lg:col-span-2 border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center text-black">
                    <Award className="h-5 w-5 mr-2" />
                    Your Impact Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-green-50 rounded-lg border">
                      <div className="text-3xl font-bold text-green-600">{userImpactStats.sustainableChoices}</div>
                      <div className="text-sm text-black">Sustainable Purchases</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg border">
                      <div className="text-3xl font-bold text-blue-600">{userImpactStats.carbonSaved}</div>
                      <div className="text-sm text-black">CO₂ Saved</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border">
                      <div className="text-3xl font-bold text-purple-600">{userImpactStats.artisansSupported}</div>
                      <div className="text-sm text-black">Artisans Supported</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg border">
                      <div className="text-3xl font-bold text-orange-600">{userImpactStats.charitiesDonated}</div>
                      <div className="text-sm text-black">Charities Donated</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg border">
                      <div className="text-3xl font-bold text-red-600">{userImpactStats.impactScore}/100</div>
                      <div className="text-sm text-black">Impact Score</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg border">
                      <div className="text-3xl font-bold text-gray-900">{userImpactStats.totalPurchases}</div>
                      <div className="text-sm text-black">Total Purchases</div>
                    </div>
                  </div>

                  {/* Enhanced Quick Actions */}
                  <div className="grid grid-cols-2 gap-6">
                    <Dialog open={impactCalculatorOpen} onOpenChange={setImpactCalculatorOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-black text-white h-20 flex flex-col items-center justify-center space-y-1 p-4">
                          <Calculator className="h-6 w-6" />
                          <span className="text-sm font-medium text-center">Calculate Impact</span>
                          <span className="text-xs opacity-75 text-center">Track your footprint</span>
                        </Button>
                      </DialogTrigger>
                    </Dialog>

                    <div className="space-y-2">
                      <Dialog open={socialShareOpen} onOpenChange={setSocialShareOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-black text-black h-20 flex flex-col items-center justify-center space-y-1 p-4 w-full">
                            <Share2 className="h-6 w-6" />
                            <span className="text-sm font-medium text-center">Share Progress</span>
                            <span className="text-xs text-gray-600 text-center">Show your impact</span>
                          </Button>
                        </DialogTrigger>
                      </Dialog>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                        onClick={() => {
                          setShowSocialShareDetailsModal(true);
                          setSocialShareDetailsStep(1);
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <Button variant="outline" className="border-black text-black h-20 flex flex-col items-center justify-center space-y-1 p-4 w-full">
                        <DollarSign className="h-6 w-6" />
                        <span className="text-sm font-medium text-center">Quick Donate</span>
                        <span className="text-xs text-gray-600 text-center">Support causes</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                        onClick={() => {
                          setShowDonationDetailsModal(true);
                          setDonationDetailsStep(1);
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <Button variant="outline" className="border-black text-black h-20 flex flex-col items-center justify-center space-y-1 p-4 w-full">
                        <Trophy className="h-6 w-6" />
                        <span className="text-sm font-medium text-center">View Rewards</span>
                        <span className="text-xs text-gray-600 text-center">Unlock achievements</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                        onClick={() => {
                          setShowRewardsDetailsModal(true);
                          setRewardsDetailsStep(1);
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Enhanced Social Causes */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center text-black text-xl">
                    <Heart className="h-6 w-6 mr-3" />
                    Social Causes
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">Join movements making a difference in fashion</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {socialCauses.map((cause) => (
                    <div
                      key={cause.id}
                      className={`cursor-pointer p-4 rounded-lg border-2 ${
                        selectedCause === cause.id 
                          ? 'border-black bg-gray-50' 
                          : 'border-gray-200'
                      }`}
                      onClick={() => setSelectedCause(cause.id)}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <cause.icon className="h-5 w-5 mr-3 text-black" />
                          <Badge className="bg-gray-100 text-black text-xs">
                            {cause.trending}
                          </Badge>
                        </div>
                        {selectedCause === cause.id && (
                          <CheckCircle className="h-5 w-5 text-black" />
                        )}
                      </div>
                      <h4 className="font-medium text-base mb-2 text-black">{cause.title}</h4>
                      <p className="text-sm text-black mb-3 leading-relaxed">{cause.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 font-medium">{cause.participants} supporters</span>
                        <span className="font-medium text-black bg-gray-100 px-2 py-1 rounded text-sm">{cause.impact}</span>
                      </div>
                      {selectedCause === cause.id && (
                        <Button 
                          className="w-full mt-3 bg-black text-white"
                          onClick={() => joinCause(cause.id)}
                        >
                          <Users className="h-4 w-4 mr-2" />
                          Join This Cause
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Featured Brands */}
            <Card className="mt-8 border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center">
                  <Award className="h-6 w-6 mr-3" />
                  Featured Impactful Brands
                </CardTitle>
                <p className="text-sm text-gray-600 mt-2">Discover brands making a positive difference in fashion</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {impactfulBrands.map((brand) => (
                    <div key={brand.id} className="p-6 border-2 border-gray-200 rounded-lg">
                      <div className="flex items-center mb-4">
                        <img 
                          src={brand.thumbnail} 
                          alt={brand.name}
                          className="w-16 h-16 rounded-lg mr-4 border-2 border-gray-200"
                        />
                        <div>
                          <h4 className="font-bold text-black text-lg">{brand.name}</h4>
                          <div className="flex items-center mt-1">
                            <div className="flex items-center mr-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < Math.floor(brand.rating) ? 'text-black fill-current' : 'text-gray-300'}`} />
                              ))}
                            </div>
                            <span className="text-sm font-medium text-black">{brand.rating} / 5.0</span>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">2,341 reviews</div>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-black mb-2">{brand.cause}</p>
                      <p className="text-sm text-gray-700 mb-4 leading-relaxed">{brand.impact}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {brand.certifications.map((cert, index) => (
                          <Badge key={index} className="text-xs bg-gray-100 text-black border border-gray-300">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                      <div className="space-y-2">
                        <Button className="w-full bg-black text-white">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Shop Now
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          <Heart className="h-4 w-4 mr-2" />
                          Learn More
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activism Tools Tab */}
          <TabsContent value="activism" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Enhanced Virtual Activism Tools */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-black text-xl flex items-center">
                    <Zap className="h-6 w-6 mr-3" />
                    Virtual Activism Tools
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">Create change from anywhere with our digital activism platform</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {virtualActivismTools.map((tool) => (
                    <div key={tool.id} className="p-6 border-2 border-gray-200 rounded-lg">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                          <tool.icon className="h-6 w-6 text-black" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-black mb-2 text-lg">{tool.name}</h4>
                          <p className="text-sm text-black mb-4 leading-relaxed">{tool.description}</p>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <div className="text-xs text-gray-600 mb-1">Usage</div>
                              <div className="font-medium text-black">{tool.usage}</div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <div className="text-xs text-gray-600 mb-1">Impact</div>
                              <div className="font-medium text-black">{tool.impact}</div>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Button className="bg-black text-white">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Launch Tool
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Info className="h-4 w-4 mr-2" />
                              Learn More
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Enhanced Quick Actions Studio */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-black text-xl flex items-center">
                    <Target className="h-6 w-6 mr-3" />
                    Quick Impact Actions
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">Take immediate action for positive change</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Social Media Campaign Builder */}
                  <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center text-lg">
                      <Camera className="h-5 w-5 mr-3" />
                      Create Social Campaign
                    </h4>
                    <p className="text-sm text-black mb-4 leading-relaxed">Generate engaging posts about sustainable fashion</p>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-black font-medium mb-2 block">Campaign Type</Label>
                        <Select>
                          <SelectTrigger className="border-black">
                            <SelectValue placeholder="Choose campaign type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="awareness">Awareness Campaign</SelectItem>
                            <SelectItem value="action">Call to Action</SelectItem>
                            <SelectItem value="brand">Brand Spotlight</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-3">
                        <Button 
                          className="flex-1 bg-black text-white"
                          onClick={generateCampaign}
                        >
                          <Wand2 className="h-4 w-4 mr-2" />
                          Generate Campaign
                        </Button>
                        <Button 
                          variant="outline" 
                          className="border-black text-black"
                          onClick={previewCampaign}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Petition Starter */}
                  <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center text-lg">
                      <MessageSquare className="h-5 w-5 mr-3" />
                      Start a Petition
                    </h4>
                    <p className="text-sm text-black mb-4 leading-relaxed">Rally support for fashion industry changes</p>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-black font-medium mb-2 block">Petition Title</Label>
                        <Input 
                          placeholder="e.g., Ban Fast Fashion Waste in NYC" 
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-medium mb-2 block">Description</Label>
                        <Textarea 
                          placeholder="Describe the change you want to see..." 
                          className="border-black h-24"
                        />
                      </div>
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-black text-white">
                          <FileText className="h-4 w-4 mr-2" />
                          Create Petition
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Save className="h-4 w-4 mr-2" />
                          Save Draft
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Brand Rating Tool */}
                  <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center text-lg">
                      <Star className="h-5 w-5 mr-3" />
                      Rate a Fashion Brand
                    </h4>
                    <p className="text-sm text-black mb-4 leading-relaxed">Help others make informed sustainable choices</p>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-black font-medium mb-2 block">Brand Name</Label>
                        <Input 
                          placeholder="e.g., Patagonia, H&M, Zara" 
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-medium mb-2 block">Sustainability Rating</Label>
                        <Select>
                          <SelectTrigger className="border-black">
                            <SelectValue placeholder="Rate sustainability practices" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="5">Excellent (5 stars) - Leading sustainability</SelectItem>
                            <SelectItem value="4">Good (4 stars) - Strong efforts</SelectItem>
                            <SelectItem value="3">Average (3 stars) - Some initiatives</SelectItem>
                            <SelectItem value="2">Poor (2 stars) - Limited efforts</SelectItem>
                            <SelectItem value="1">Very Poor (1 star) - No visible efforts</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-black text-white">
                          <Star className="h-4 w-4 mr-2" />
                          Submit Rating
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Search className="h-4 w-4 mr-2" />
                          Find Brand
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Activism Challenges */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    Weekly Activism Challenges
                  </CardTitle>
                  <p className="text-sm text-black">Complete challenges to earn XP and unlock rewards</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {weeklyActivismChallenges.map((challenge) => (
                    <div key={challenge.id} className={`p-4 rounded-lg border-2 ${challenge.completed ? 'border-green-300 bg-green-50' : 'border-gray-200'}`}>
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-black">{challenge.title}</h4>
                        {challenge.completed ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <Clock className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                      <p className="text-sm text-black mb-3">{challenge.description}</p>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-4 text-xs">
                          <Badge className={`${
                            challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                            challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {challenge.difficulty}
                          </Badge>
                          <span className="text-black">+{challenge.xp} XP</span>
                          <span className="text-gray-600">{challenge.timeEstimate}</span>
                        </div>
                        <Badge variant="outline" className="border-black text-black">
                          {challenge.category}
                        </Badge>
                      </div>
                      {!challenge.completed && (
                        <Button 
                          size="sm" 
                          className="w-full bg-black text-white"
                          onClick={() => joinChallenge(challenge)}
                        >
                          Accept Challenge
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Global Campaigns */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Global Campaigns
                  </CardTitle>
                  <p className="text-sm text-black">Join worldwide movements for fashion change</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {activeCampaigns.map((campaign) => (
                    <div key={campaign.id} className="p-6 border-2 border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="font-bold text-black text-lg">{campaign.title}</h4>
                        <Badge className="bg-gray-100 text-black">
                          +{campaign.reward} XP
                        </Badge>
                      </div>
                      <p className="text-sm font-medium text-black mb-2">Organized by {campaign.organizer}</p>
                      <p className="text-sm text-black mb-4 leading-relaxed">{campaign.goal}</p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black font-medium">Campaign Progress</span>
                          <span className="font-bold text-black">{campaign.progress}%</span>
                        </div>
                        <Progress value={campaign.progress} className="h-3" />
                        <div className="text-xs text-gray-600">Target reached: {campaign.progress}% of goal</div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-black" />
                            <div>
                              <div className="font-medium text-black">Duration</div>
                              <div className="text-gray-600">{new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}</div>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-2 text-black" />
                            <div>
                              <div className="font-medium text-black">Participants</div>
                              <div className="text-gray-600">{campaign.participants} joined</div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <div className="font-medium text-black mb-1">Campaign Hashtag</div>
                          <div className="text-black bg-white px-3 py-1 rounded border inline-block">{campaign.hashtag}</div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button 
                          className="flex-1 bg-black text-white"
                          onClick={() => joinCampaign(campaign)}
                        >
                          <Users className="h-4 w-4 mr-2" />
                          Join Campaign
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Community Feed */}
              <Card className="lg:col-span-2 border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Community Feed
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      id: 1,
                      user: "Sarah Chen",
                      avatar: "👩‍🦰",
                      action: "completed the Sustainable Shopping Challenge",
                      time: "2 hours ago",
                      impact: "Saved 25kg CO₂",
                      likes: 47,
                      comments: 12
                    },
                    {
                      id: 2,
                      user: "Alex Rodriguez",
                      avatar: "👨‍🎨",
                      action: "organized a community clothing swap",
                      time: "5 hours ago",
                      impact: "500 items exchanged",
                      likes: 89,
                      comments: 23
                    },
                    {
                      id: 3,
                      user: "Maya Patel",
                      avatar: "👩‍💼",
                      action: "shared an impact story about fair trade fashion",
                      time: "1 day ago",
                      impact: "Reached 2.3K people",
                      likes: 134,
                      comments: 31
                    }
                  ].map((post) => (
                    <div key={post.id} className="p-4 border-2 border-gray-200 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">{post.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-black">{post.user}</h4>
                            <span className="text-xs text-gray-600">{post.time}</span>
                          </div>
                          <p className="text-sm text-black mb-2">{post.action}</p>
                          <p className="text-sm text-green-600 mb-3">{post.impact}</p>
                          <div className="flex items-center space-x-4">
                            <button className="flex items-center text-sm text-black hover:text-red-500">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              {post.likes}
                            </button>
                            <button className="flex items-center text-sm text-black hover:text-blue-500">
                              <MessageCircle className="h-4 w-4 mr-1" />
                              {post.comments}
                            </button>
                            <button className="flex items-center text-sm text-black hover:text-green-500">
                              <Share2 className="h-4 w-4 mr-1" />
                              Share
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Community Stats & Leaderboard */}
              <div className="space-y-6">
                {/* Top Activists */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Top Activists This Week</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "Emma Thompson", points: 2450, badge: "🏆", level: 9 },
                      { name: "David Kim", points: 2380, badge: "🥈", level: 8 },
                      { name: "Lisa Martinez", points: 2210, badge: "🥉", level: 8 },
                      { name: "You", points: userXP, badge: "🔥", level: userLevel }
                    ].map((activist, index) => (
                      <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${activist.name === 'You' ? 'bg-purple-50 border-2 border-purple-200' : 'bg-gray-50'}`}>
                        <div className="flex items-center">
                          <span className="text-xl mr-3">{activist.badge}</span>
                          <div>
                            <p className="font-medium text-black">{activist.name}</p>
                            <p className="text-xs text-black">Level {activist.level}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-black">{activist.points} XP</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Community Goals */}
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Community Goals</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { goal: "1M Sustainable Purchases", current: 847000, target: 1000000, color: "green" },
                      { goal: "500K Clothing Items Swapped", current: 423000, target: 500000, color: "blue" },
                      { goal: "100K Activists Active", current: 89234, target: 100000, color: "purple" }
                    ].map((goal, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">{goal.goal}</span>
                          <span className="text-black">{((goal.current / goal.target) * 100).toFixed(0)}%</span>
                        </div>
                        <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                        <p className="text-xs text-black text-center">
                          {goal.current.toLocaleString()} / {goal.target.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* My Impact Tab */}
          <TabsContent value="impact" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Impact Timeline */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Your Impact Journey
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { date: "2024-03-15", action: "Purchased sustainable jeans from Reformation", impact: "Saved 15kg CO₂", type: "purchase" },
                      { date: "2024-03-10", action: "Donated $25 to Fashion Revolution", impact: "Supported transparency initiative", type: "donation" },
                      { date: "2024-03-05", action: "Shared body positivity campaign", impact: "Reached 1,200 people", type: "advocacy" },
                      { date: "2024-02-28", action: "Bought fair trade accessories", impact: "Supported 3 artisans", type: "purchase" },
                      { date: "2024-02-20", action: "Upcycled old clothing items", impact: "Prevented 2kg waste", type: "action" }
                    ].map((event, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            event.type === 'purchase' ? 'bg-green-100 text-green-600' :
                            event.type === 'donation' ? 'bg-blue-100 text-blue-600' :
                            event.type === 'advocacy' ? 'bg-purple-100 text-purple-600' :
                            'bg-orange-100 text-orange-600'
                          }`}>
                            {event.type === 'purchase' ? <CheckCircle className="h-4 w-4" /> :
                             event.type === 'donation' ? <DollarSign className="h-4 w-4" /> :
                             event.type === 'advocacy' ? <Share2 className="h-4 w-4" /> :
                             <Recycle className="h-4 w-4" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-black">{event.action}</p>
                            <span className="text-xs text-gray-600">{event.date}</span>
                          </div>
                          <p className="text-xs text-green-600 mt-1">{event.impact}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Impact Analytics */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <PieChart className="h-5 w-5 mr-2" />
                    Impact Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Carbon Footprint Reduction */}
                  <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                    <h4 className="font-medium text-black mb-2">Carbon Footprint Reduction</h4>
                    <div className="text-3xl font-bold text-green-600 mb-1">127.5 kg CO₂</div>
                    <p className="text-sm text-black">Saved this year</p>
                    <div className="mt-3 text-xs text-black">
                      Equivalent to planting 6 trees or driving 320 miles less
                    </div>
                  </div>

                  {/* Water Conservation */}
                  <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <h4 className="font-medium text-black mb-2">Water Conservation</h4>
                    <div className="text-3xl font-bold text-blue-600 mb-1">4,230 L</div>
                    <p className="text-sm text-black">Water saved</p>
                    <div className="mt-3 text-xs text-black">
                      Equivalent to 28 days of drinking water for one person
                    </div>
                  </div>

                  {/* Social Impact */}
                  <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                    <h4 className="font-medium text-black mb-2">Social Impact Reach</h4>
                    <div className="text-3xl font-bold text-purple-600 mb-1">12.8K</div>
                    <p className="text-sm text-black">People reached</p>
                    <div className="mt-3 text-xs text-black">
                      Through your activism posts and shared content
                    </div>
                  </div>

                  {/* Economic Impact */}
                  <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                    <h4 className="font-medium text-black mb-2">Economic Support</h4>
                    <div className="text-3xl font-bold text-orange-600 mb-1">$840</div>
                    <p className="text-sm text-black">Supporting ethical brands</p>
                    <div className="mt-3 text-xs text-black">
                      Directly supporting fair trade and sustainable fashion
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Interactive Modals */}
        {/* Impact Calculator Modal */}
        <Dialog open={impactCalculatorOpen} onOpenChange={setImpactCalculatorOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-black">Calculate Your Fashion Impact</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-black mb-1 block">Clothing Items Bought This Year</label>
                <Input
                  type="number"
                  placeholder="e.g., 25"
                  value={calculatorInputs.clothingItems}
                  onChange={(e) => setCalculatorInputs(prev => ({ ...prev, clothingItems: e.target.value }))}
                  className="border-black"
                />
              </div>
              <div>
                <label className="text-sm text-black mb-1 block">Sustainable Brands Purchased</label>
                <Input
                  type="number"
                  placeholder="e.g., 8"
                  value={calculatorInputs.sustainableBrands}
                  onChange={(e) => setCalculatorInputs(prev => ({ ...prev, sustainableBrands: e.target.value }))}
                  className="border-black"
                />
              </div>
              <div>
                <label className="text-sm text-black mb-1 block">Secondhand/Vintage Purchases</label>
                <Input
                  type="number"
                  placeholder="e.g., 12"
                  value={calculatorInputs.secondhandPurchases}
                  onChange={(e) => setCalculatorInputs(prev => ({ ...prev, secondhandPurchases: e.target.value }))}
                  className="border-black"
                />
              </div>
              <div>
                <label className="text-sm text-black mb-1 block">Clothing Donations/Swaps</label>
                <Input
                  type="number"
                  placeholder="e.g., 6"
                  value={calculatorInputs.donations}
                  onChange={(e) => setCalculatorInputs(prev => ({ ...prev, donations: e.target.value }))}
                  className="border-black"
                />
              </div>
              <Button 
                onClick={calculateImpact}
                className="w-full bg-black text-white"
              >
                Calculate My Impact
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Social Share Modal */}
        <Dialog open={socialShareOpen} onOpenChange={setSocialShareOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-black">Share Your Impact</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 border-2 border-gray-200 rounded-lg text-center">
                <div className="text-4xl mb-2">🌟</div>
                <p className="text-lg font-bold text-black">Level {userLevel} Fashion Activist</p>
                <p className="text-sm text-black">You've saved {userImpactStats.carbonSaved} CO₂ and supported {userImpactStats.artisansSupported} artisans!</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  onClick={() => shareImpact('Instagram')}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                >
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Instagram
                </Button>
                <Button 
                  onClick={() => shareImpact('Twitter')}
                  className="bg-blue-500 text-white"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Twitter
                </Button>
                <Button 
                  onClick={() => shareImpact('Facebook')}
                  className="bg-blue-600 text-white"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Facebook
                </Button>
                <Button 
                  onClick={() => shareImpact('LinkedIn')}
                  className="bg-blue-700 text-white"
                >
                  <Users className="h-4 w-4 mr-2" />
                  LinkedIn
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Challenge Modal */}
        <Dialog open={challengeModalOpen} onOpenChange={setChallengeModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-black">Challenge Accepted!</DialogTitle>
            </DialogHeader>
            {selectedChallenge && (
              <div className="space-y-4">
                <div className="p-4 border-2 border-gray-200 rounded-lg">
                  <h3 className="font-bold text-black mb-2">{selectedChallenge.title}</h3>
                  <p className="text-sm text-black mb-3">{selectedChallenge.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <Badge className="bg-green-100 text-green-700">+{selectedChallenge.xp} XP</Badge>
                    <span className="text-black">{selectedChallenge.timeEstimate}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button className="w-full bg-black text-white">
                    Start Challenge
                  </Button>
                  <Button variant="outline" className="w-full border-black text-black">
                    Set Reminder
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Join Cause Modal */}
        <Dialog open={joinCauseModalOpen} onOpenChange={setJoinCauseModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Heart className="h-6 w-6 mr-3" />
                Join {selectedCauseDetails?.title}
              </DialogTitle>
            </DialogHeader>
            {selectedCauseDetails && (
              <div className="space-y-6">
                {/* Cause Overview */}
                <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <div className="flex items-center mb-4">
                    <selectedCauseDetails.icon className="h-8 w-8 mr-4 text-black" />
                    <div>
                      <h3 className="font-bold text-black text-lg">{selectedCauseDetails.title}</h3>
                      <p className="text-sm text-gray-600">{selectedCauseDetails.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Current Supporters</div>
                      <div className="text-2xl font-bold text-black">{selectedCauseDetails.participants}</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Impact Achieved</div>
                      <div className="text-2xl font-bold text-black">{selectedCauseDetails.impact}</div>
                    </div>
                  </div>
                </div>

                {/* Participation Level */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Choose Your Participation Level</Label>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { 
                        value: "supporter", 
                        title: "Supporter", 
                        description: "Receive updates and share content occasionally",
                        time: "1-2 hours/month"
                      },
                      { 
                        value: "advocate", 
                        title: "Active Advocate", 
                        description: "Participate in campaigns and events regularly",
                        time: "3-5 hours/month"
                      },
                      { 
                        value: "champion", 
                        title: "Champion", 
                        description: "Lead initiatives and mentor other activists",
                        time: "10+ hours/month"
                      }
                    ].map((level) => (
                      <div 
                        key={level.value}
                        className={`p-4 rounded-lg border-2 cursor-pointer ${
                          joinCauseForm.participationLevel === level.value 
                            ? 'border-black bg-gray-50' 
                            : 'border-gray-200'
                        }`}
                        onClick={() => setJoinCauseForm({...joinCauseForm, participationLevel: level.value})}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-black">{level.title}</h4>
                            <p className="text-sm text-black">{level.description}</p>
                            <Badge className="mt-2 bg-gray-100 text-black">{level.time}</Badge>
                          </div>
                          {joinCauseForm.participationLevel === level.value && (
                            <CheckCircle className="h-5 w-5 text-black" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Commitment Type */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Commitment Type</Label>
                  <Select value={joinCauseForm.commitmentType} onValueChange={(value) => setJoinCauseForm({...joinCauseForm, commitmentType: value})}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Choose your commitment style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="flexible">Flexible - Join when available</SelectItem>
                      <SelectItem value="weekly">Weekly - Regular weekly participation</SelectItem>
                      <SelectItem value="monthly">Monthly - Monthly events and campaigns</SelectItem>
                      <SelectItem value="project">Project-based - Specific initiatives only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Skills & Interests */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Your Skills & Interests</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Social Media", "Content Creation", "Event Planning", "Writing",
                      "Design", "Photography", "Public Speaking", "Research",
                      "Fundraising", "Community Outreach", "Education", "Technology"
                    ].map((skill) => (
                      <div key={skill} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={skill}
                          className="rounded border-black"
                          checked={joinCauseForm.skills.includes(skill)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setJoinCauseForm({...joinCauseForm, skills: [...joinCauseForm.skills, skill]});
                            } else {
                              setJoinCauseForm({...joinCauseForm, skills: joinCauseForm.skills.filter(s => s !== skill)});
                            }
                          }}
                        />
                        <Label htmlFor={skill} className="text-black text-sm">{skill}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Available Time */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Available Time Per Week</Label>
                  <Select value={joinCauseForm.availableTime} onValueChange={(value) => setJoinCauseForm({...joinCauseForm, availableTime: value})}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="How much time can you dedicate?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2">1-2 hours per week</SelectItem>
                      <SelectItem value="3-5">3-5 hours per week</SelectItem>
                      <SelectItem value="6-10">6-10 hours per week</SelectItem>
                      <SelectItem value="10+">10+ hours per week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Preferred Actions */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">How Would You Like to Help?</Label>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { value: "share", title: "Share Content", icon: Share2, description: "Amplify messages on social media" },
                      { value: "create", title: "Create Content", icon: Camera, description: "Produce educational materials" },
                      { value: "organize", title: "Organize Events", icon: Calendar, description: "Plan and coordinate activities" },
                      { value: "research", title: "Research & Education", icon: FileText, description: "Gather data and create reports" },
                      { value: "fundraise", title: "Fundraising", icon: DollarSign, description: "Help raise funds for the cause" },
                      { value: "mentor", title: "Mentor Others", icon: Users, description: "Guide new activists" }
                    ].map((action) => (
                      <div 
                        key={action.value}
                        className={`p-4 rounded-lg border-2 cursor-pointer flex items-center ${
                          joinCauseForm.preferredActions.includes(action.value) 
                            ? 'border-black bg-gray-50' 
                            : 'border-gray-200'
                        }`}
                        onClick={() => {
                          if (joinCauseForm.preferredActions.includes(action.value)) {
                            setJoinCauseForm({...joinCauseForm, preferredActions: joinCauseForm.preferredActions.filter(a => a !== action.value)});
                          } else {
                            setJoinCauseForm({...joinCauseForm, preferredActions: [...joinCauseForm.preferredActions, action.value]});
                          }
                        }}
                      >
                        <action.icon className="h-6 w-6 mr-4 text-black" />
                        <div className="flex-1">
                          <h4 className="font-medium text-black">{action.title}</h4>
                          <p className="text-sm text-gray-600">{action.description}</p>
                        </div>
                        {joinCauseForm.preferredActions.includes(action.value) && (
                          <CheckCircle className="h-5 w-5 text-black" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Personal Message */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Personal Message (Optional)</Label>
                  <Textarea 
                    placeholder="Tell us why this cause matters to you or what you hope to achieve..."
                    className="border-black h-24"
                    value={joinCauseForm.personalMessage}
                    onChange={(e) => setJoinCauseForm({...joinCauseForm, personalMessage: e.target.value})}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-200">
                  <Button 
                    className="flex-1 bg-black text-white"
                    onClick={handleJoinCauseSubmit}
                    disabled={!joinCauseForm.participationLevel}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    Join This Cause
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-black text-black"
                    onClick={() => setJoinCauseModalOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>

                {/* Next Steps Preview */}
                {joinCauseForm.participationLevel && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-black mb-2 flex items-center">
                      <Info className="h-4 w-4 mr-2" />
                      What Happens Next
                    </h4>
                    <ul className="text-sm text-black space-y-1">
                      <li>• Welcome email with cause-specific resources</li>
                      <li>• Invitation to exclusive community channels</li>
                      <li>• Monthly newsletter with impact updates</li>
                      <li>• Notifications about relevant campaigns and events</li>
                      <li>• Access to activist toolkit and training materials</li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Campaign Generator Modal */}
        <Dialog open={campaignGeneratorOpen} onOpenChange={setCampaignGeneratorOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Wand2 className="h-6 w-6 mr-3" />
                AI Campaign Generator
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              {/* Campaign Type Selection */}
              <div className="space-y-3">
                <Label className="text-black font-bold text-lg">Campaign Type</Label>
                <Select value={campaignForm.type} onValueChange={(value) => setCampaignForm({...campaignForm, type: value})}>
                  <SelectTrigger className="border-black">
                    <SelectValue placeholder="Choose campaign type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="awareness">Awareness Campaign - Educate and inform</SelectItem>
                    <SelectItem value="action">Call to Action - Mobilize behavior change</SelectItem>
                    <SelectItem value="brand">Brand Spotlight - Highlight ethical brands</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Campaign Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Label className="text-black font-bold">Campaign Title (Optional)</Label>
                  <Input 
                    placeholder="e.g., Sustainable Summer Style"
                    className="border-black"
                    value={campaignForm.title}
                    onChange={(e) => setCampaignForm({...campaignForm, title: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-black font-bold">Target Audience</Label>
                  <Select value={campaignForm.targetAudience} onValueChange={(value) => setCampaignForm({...campaignForm, targetAudience: value})}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gen-z">Gen Z (18-24)</SelectItem>
                      <SelectItem value="millennials">Millennials (25-40)</SelectItem>
                      <SelectItem value="gen-x">Gen X (41-56)</SelectItem>
                      <SelectItem value="all">All Ages</SelectItem>
                      <SelectItem value="fashion-enthusiasts">Fashion Enthusiasts</SelectItem>
                      <SelectItem value="eco-conscious">Eco-Conscious Consumers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Platform Selection */}
              <div className="space-y-3">
                <Label className="text-black font-bold text-lg">Social Media Platforms</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "instagram", name: "Instagram", icon: "📷" },
                    { value: "tiktok", name: "TikTok", icon: "🎵" },
                    { value: "twitter", name: "Twitter/X", icon: "🐦" },
                    { value: "facebook", name: "Facebook", icon: "👥" },
                    { value: "pinterest", name: "Pinterest", icon: "📌" },
                    { value: "linkedin", name: "LinkedIn", icon: "💼" }
                  ].map((platform) => (
                    <div 
                      key={platform.value}
                      className={`p-3 rounded-lg border-2 cursor-pointer flex items-center ${
                        campaignForm.platforms.includes(platform.value) 
                          ? 'border-black bg-gray-50' 
                          : 'border-gray-200'
                      }`}
                      onClick={() => {
                        if (campaignForm.platforms.includes(platform.value)) {
                          setCampaignForm({...campaignForm, platforms: campaignForm.platforms.filter(p => p !== platform.value)});
                        } else {
                          setCampaignForm({...campaignForm, platforms: [...campaignForm.platforms, platform.value]});
                        }
                      }}
                    >
                      <span className="text-2xl mr-3">{platform.icon}</span>
                      <span className="text-black font-medium">{platform.name}</span>
                      {campaignForm.platforms.includes(platform.value) && (
                        <CheckCircle className="h-5 w-5 text-black ml-auto" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Campaign Description */}
              <div className="space-y-3">
                <Label className="text-black font-bold text-lg">Campaign Description (Optional)</Label>
                <Textarea 
                  placeholder="Describe your campaign goals and message..."
                  className="border-black h-24"
                  value={campaignForm.description}
                  onChange={(e) => setCampaignForm({...campaignForm, description: e.target.value})}
                />
              </div>

              {/* Schedule and Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Label className="text-black font-bold">Posting Schedule</Label>
                  <Select value={campaignForm.schedule} onValueChange={(value) => setCampaignForm({...campaignForm, schedule: value})}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="When to post" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Post Immediately</SelectItem>
                      <SelectItem value="peak-hours">Peak Hours (6-9 PM)</SelectItem>
                      <SelectItem value="morning">Morning (8-11 AM)</SelectItem>
                      <SelectItem value="weekend">Weekend Only</SelectItem>
                      <SelectItem value="weekdays">Weekdays Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-black font-bold">Campaign Duration</Label>
                  <Select value={campaignForm.duration} onValueChange={(value) => setCampaignForm({...campaignForm, duration: value})}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="How long to run" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-week">1 Week</SelectItem>
                      <SelectItem value="2-weeks">2 Weeks</SelectItem>
                      <SelectItem value="1-month">1 Month</SelectItem>
                      <SelectItem value="ongoing">Ongoing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Visual Style and Hashtags */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Label className="text-black font-bold">Visual Style Preference</Label>
                  <Select value={campaignForm.visualStyle} onValueChange={(value) => setCampaignForm({...campaignForm, visualStyle: value})}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Choose visual style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="minimalist">Minimalist & Clean</SelectItem>
                      <SelectItem value="vibrant">Vibrant & Bold</SelectItem>
                      <SelectItem value="natural">Natural & Earthy</SelectItem>
                      <SelectItem value="modern">Modern & Sleek</SelectItem>
                      <SelectItem value="playful">Playful & Fun</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-black font-bold">Additional Hashtags</Label>
                  <Input 
                    placeholder="e.g., #MyBrand, #EcoLife"
                    className="border-black"
                    value={campaignForm.hashtags}
                    onChange={(e) => setCampaignForm({...campaignForm, hashtags: e.target.value})}
                  />
                  <p className="text-xs text-gray-600">Separate with commas</p>
                </div>
              </div>

              {/* Call to Action */}
              <div className="space-y-3">
                <Label className="text-black font-bold text-lg">Call to Action</Label>
                <Input 
                  placeholder="e.g., Shop sustainable brands, Share your story, Join the movement"
                  className="border-black"
                  value={campaignForm.callToAction}
                  onChange={(e) => setCampaignForm({...campaignForm, callToAction: e.target.value})}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={handleCampaignGeneration}
                  disabled={!campaignForm.type}
                >
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate Campaign
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setCampaignGeneratorOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Campaign Preview Modal */}
        <Dialog open={campaignPreviewOpen} onOpenChange={setCampaignPreviewOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Eye className="h-6 w-6 mr-3" />
                Campaign Preview
              </DialogTitle>
            </DialogHeader>
            {generatedCampaign && (
              <div className="space-y-6">
                {/* Campaign Overview */}
                <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h3 className="font-bold text-black text-xl mb-2">{generatedCampaign.customTitle || generatedCampaign.title}</h3>
                  <p className="text-black mb-4">{generatedCampaign.customDescription || generatedCampaign.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Target Audience</div>
                      <div className="text-gray-600">{generatedCampaign.targetAudience || 'General'}</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Platforms</div>
                      <div className="text-gray-600">{generatedCampaign.selectedPlatforms?.length || generatedCampaign.platforms.length} selected</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Duration</div>
                      <div className="text-gray-600">{generatedCampaign.duration || 'Flexible'}</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Visual Style</div>
                      <div className="text-gray-600">{generatedCampaign.visualStyle || 'Standard'}</div>
                    </div>
                  </div>
                </div>

                {/* Platform-Specific Previews */}
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-black">Platform-Specific Content</h4>
                  
                  {/* Instagram Preview */}
                  <div className="border-2 border-gray-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
                        <Camera className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h5 className="font-bold text-black">Instagram Post</h5>
                        <p className="text-sm text-gray-600">Feed post with carousel images</p>
                      </div>
                    </div>
                    <div className="bg-white border rounded-lg p-4 mb-4">
                      <div className="space-y-2">
                        {generatedCampaign.content.map((line: string, index: number) => (
                          <p key={index} className="text-black">{line}</p>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex flex-wrap gap-2">
                          {[...generatedCampaign.hashtags, ...(generatedCampaign.additionalHashtags || [])].map((tag: string, index: number) => (
                            <span key={index} className="text-blue-600 text-sm">{tag.startsWith('#') ? tag : `#${tag}`}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Twitter Preview */}
                  <div className="border-2 border-gray-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                        <MessageSquare className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h5 className="font-bold text-black">Twitter/X Post</h5>
                        <p className="text-sm text-gray-600">Optimized for 280 characters</p>
                      </div>
                    </div>
                    <div className="bg-white border rounded-lg p-4">
                      <p className="text-black mb-3">
                        {generatedCampaign.content[0]} {generatedCampaign.hashtags.slice(0, 3).join(' ')}
                      </p>
                      <div className="flex items-center text-sm text-gray-600 space-x-6">
                        <span className="flex items-center"><MessageCircle className="h-4 w-4 mr-1" /> Reply</span>
                        <span className="flex items-center"><RefreshCw className="h-4 w-4 mr-1" /> Retweet</span>
                        <span className="flex items-center"><Heart className="h-4 w-4 mr-1" /> Like</span>
                        <span className="flex items-center"><Share2 className="h-4 w-4 mr-1" /> Share</span>
                      </div>
                    </div>
                  </div>

                  {/* TikTok Preview */}
                  <div className="border-2 border-gray-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4">
                        <Video className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h5 className="font-bold text-black">TikTok Video</h5>
                        <p className="text-sm text-gray-600">Short-form video content</p>
                      </div>
                    </div>
                    <div className="bg-white border rounded-lg p-4">
                      <div className="text-center mb-4">
                        <div className="w-32 h-48 bg-gray-200 rounded-lg mx-auto flex items-center justify-center">
                          <Play className="h-12 w-12 text-gray-500" />
                        </div>
                      </div>
                      <p className="text-black text-sm">{generatedCampaign.content.join(' ')}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {generatedCampaign.hashtags.slice(0, 5).map((tag: string, index: number) => (
                          <span key={index} className="text-blue-600 text-sm">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Suggestions */}
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <ImageIcon className="h-5 w-5 mr-2" />
                    Visual Content Suggestions
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {generatedCampaign.visualSuggestions.map((suggestion: string, index: number) => (
                      <div key={index} className="bg-white p-4 rounded border">
                        <Camera className="h-8 w-8 text-blue-600 mb-2" />
                        <p className="text-sm font-medium text-black">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-200">
                  <Button className="flex-1 bg-black text-white">
                    <Download className="h-4 w-4 mr-2" />
                    Download Campaign Kit
                  </Button>
                  <Button variant="outline" className="border-black text-black">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Preview
                  </Button>
                  <Button variant="outline" className="border-black text-black">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Posts
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-black text-black"
                    onClick={() => setCampaignPreviewOpen(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Accept Challenge Modal */}
        <Dialog open={acceptChallengeOpen} onOpenChange={setAcceptChallengeOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Trophy className="h-6 w-6 mr-3" />
                Accept Challenge: {selectedChallenge?.title}
              </DialogTitle>
            </DialogHeader>
            {selectedChallenge && (
              <div className="space-y-6">
                {/* Challenge Overview */}
                <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h3 className="font-bold text-black text-lg mb-3">{selectedChallenge.title}</h3>
                  <p className="text-black mb-4 leading-relaxed">{selectedChallenge.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Difficulty</div>
                      <Badge className={`mt-1 ${
                        selectedChallenge.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                        selectedChallenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {selectedChallenge.difficulty}
                      </Badge>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Reward</div>
                      <div className="text-black font-bold">+{selectedChallenge.xp} XP</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Time Estimate</div>
                      <div className="text-gray-600">{selectedChallenge.timeEstimate}</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Category</div>
                      <div className="text-gray-600">{selectedChallenge.category}</div>
                    </div>
                  </div>
                </div>

                {/* Challenge Planning Form */}
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-black">Plan Your Challenge Approach</h4>
                  
                  {/* Personal Motivation */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">What Motivates You?</Label>
                    <Textarea 
                      placeholder="Share why this challenge matters to you and what impact you hope to make..."
                      className="border-black h-24"
                      value={challengeForm.motivation}
                      onChange={(e) => setChallengeForm({...challengeForm, motivation: e.target.value})}
                    />
                    <p className="text-xs text-gray-600">This helps us personalize your challenge experience</p>
                  </div>

                  {/* Timeline Preference */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Preferred Timeline</Label>
                    <Select value={challengeForm.timeline} onValueChange={(value) => setChallengeForm({...challengeForm, timeline: value})}>
                      <SelectTrigger className="border-black">
                        <SelectValue placeholder="Choose your timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">Start Immediately</SelectItem>
                        <SelectItem value="this-week">This Week</SelectItem>
                        <SelectItem value="next-week">Next Week</SelectItem>
                        <SelectItem value="flexible">Flexible Schedule</SelectItem>
                        <SelectItem value="weekend">Weekends Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Challenge Strategy */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Your Strategy</Label>
                    <Textarea 
                      placeholder="Describe your plan to complete this challenge successfully..."
                      className="border-black h-20"
                      value={challengeForm.strategy}
                      onChange={(e) => setChallengeForm({...challengeForm, strategy: e.target.value})}
                    />
                  </div>

                  {/* Accountability Partner */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Accountability Support</Label>
                    <Select value={challengeForm.accountability} onValueChange={(value) => setChallengeForm({...challengeForm, accountability: value})}>
                      <SelectTrigger className="border-black">
                        <SelectValue placeholder="Choose accountability option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">Go Solo - Self-motivated</SelectItem>
                        <SelectItem value="friend">Invite a Friend</SelectItem>
                        <SelectItem value="community">Join Community Group</SelectItem>
                        <SelectItem value="mentor">Request a Mentor</SelectItem>
                        <SelectItem value="buddy">Find Challenge Buddy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Privacy and Sharing Settings */}
                  <div className="space-y-4">
                    <Label className="text-black font-bold text-lg">Privacy & Sharing Settings</Label>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Share Progress Updates</div>
                          <div className="text-sm text-gray-600">Let others see your challenge progress</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={challengeForm.shareProgress}
                          onChange={(e) => setChallengeForm({...challengeForm, shareProgress: e.target.checked})}
                          className="h-4 w-4"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Challenge Notifications</div>
                          <div className="text-sm text-gray-600">Receive reminders and encouragement</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={challengeForm.notifications}
                          onChange={(e) => setChallengeForm({...challengeForm, notifications: e.target.checked})}
                          className="h-4 w-4"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Public Challenge Profile</div>
                          <div className="text-sm text-gray-600">Show on public leaderboards</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={challengeForm.publicProfile}
                          onChange={(e) => setChallengeForm({...challengeForm, publicProfile: e.target.checked})}
                          className="h-4 w-4"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Challenge Guidelines */}
                  <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Info className="h-5 w-5 mr-2" />
                      Challenge Guidelines & Tips
                    </h4>
                    <ul className="text-sm text-black space-y-2">
                      <li>• Document your progress with photos and reflections</li>
                      <li>• Share updates in the community for support and encouragement</li>
                      <li>• Use the challenge hashtag when posting on social media</li>
                      <li>• Track your impact metrics to see real-world change</li>
                      <li>• Celebrate milestones and learn from any setbacks</li>
                      <li>• Connect with others taking the same challenge</li>
                    </ul>
                  </div>

                  {/* Expected Outcomes */}
                  <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      What You'll Achieve
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-black mb-1">Personal Growth</div>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Develop sustainable fashion habits</li>
                          <li>• Increase environmental awareness</li>
                          <li>• Build confidence in making ethical choices</li>
                        </ul>
                      </div>
                      <div>
                        <div className="font-medium text-black mb-1">Community Impact</div>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Inspire others through your actions</li>
                          <li>• Contribute to measurable change</li>
                          <li>• Join a movement of conscious consumers</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-200">
                  <Button 
                    className="flex-1 bg-black text-white"
                    onClick={handleAcceptChallenge}
                  >
                    <Trophy className="h-4 w-4 mr-2" />
                    Accept Challenge & Start Journey
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-black text-black"
                    onClick={() => setAcceptChallengeOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>

                {/* Quick Challenge Stats */}
                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">1,247</div>
                    <div className="text-gray-600">Others Joined</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">89%</div>
                    <div className="text-gray-600">Success Rate</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">4.8★</div>
                    <div className="text-gray-600">Avg Rating</div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Join Campaign Modal */}
        <Dialog open={joinCampaignOpen} onOpenChange={setJoinCampaignOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Users className="h-6 w-6 mr-3" />
                Join Campaign: {selectedCampaign?.title}
              </DialogTitle>
            </DialogHeader>
            {selectedCampaign && (
              <div className="space-y-6">
                {/* Campaign Overview */}
                <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h3 className="font-bold text-black text-lg mb-3">{selectedCampaign.title}</h3>
                  <p className="text-sm font-medium text-black mb-2">Organized by {selectedCampaign.organizer}</p>
                  <p className="text-black mb-4 leading-relaxed">{selectedCampaign.goal}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Progress</div>
                      <div className="text-black font-bold">{selectedCampaign.progress}%</div>
                      <div className="text-xs text-gray-600">of target reached</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Participants</div>
                      <div className="text-black font-bold">{selectedCampaign.participants.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">currently joined</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Reward</div>
                      <div className="text-black font-bold">+{selectedCampaign.reward} XP</div>
                      <div className="text-xs text-gray-600">for participation</div>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <div className="font-medium text-black">Duration</div>
                      <div className="text-gray-600 text-xs">
                        {new Date(selectedCampaign.startDate).toLocaleDateString()} - {new Date(selectedCampaign.endDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded border">
                    <div className="font-medium text-black mb-1">Campaign Hashtag</div>
                    <div className="text-black bg-white px-3 py-1 rounded border inline-block">{selectedCampaign.hashtag}</div>
                  </div>
                </div>

                {/* Participation Form */}
                <div className="space-y-6">
                  <h4 className="text-lg font-bold text-black">Customize Your Participation</h4>
                  
                  {/* Participation Level */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Participation Level</Label>
                    <Select value={campaignJoinForm.participationLevel} onValueChange={(value) => setCampaignJoinForm({...campaignJoinForm, participationLevel: value})}>
                      <SelectTrigger className="border-black">
                        <SelectValue placeholder="Choose your commitment level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="supporter">Supporter - Share and advocate</SelectItem>
                        <SelectItem value="contributor">Contributor - Active content creation</SelectItem>
                        <SelectItem value="organizer">Local Organizer - Lead initiatives</SelectItem>
                        <SelectItem value="coordinator">Regional Coordinator - Manage teams</SelectItem>
                        <SelectItem value="ambassador">Campaign Ambassador - Full commitment</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-600">This determines your role and responsibilities in the campaign</p>
                  </div>

                  {/* Skills & Expertise */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Skills You Can Contribute</Label>
                    <Textarea 
                      placeholder="Share your relevant skills, experience, or expertise that could help the campaign..."
                      className="border-black h-20"
                      value={campaignJoinForm.skills}
                      onChange={(e) => setCampaignJoinForm({...campaignJoinForm, skills: e.target.value})}
                    />
                    <p className="text-xs text-gray-600">Examples: Social media expertise, design skills, community organizing, writing, etc.</p>
                  </div>

                  {/* Availability */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Time Availability</Label>
                    <Select value={campaignJoinForm.availability} onValueChange={(value) => setCampaignJoinForm({...campaignJoinForm, availability: value})}>
                      <SelectTrigger className="border-black">
                        <SelectValue placeholder="Select your availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minimal">1-2 hours per week - Minimal involvement</SelectItem>
                        <SelectItem value="moderate">3-5 hours per week - Regular participation</SelectItem>
                        <SelectItem value="significant">6-10 hours per week - Active contributor</SelectItem>
                        <SelectItem value="extensive">10+ hours per week - Heavy involvement</SelectItem>
                        <SelectItem value="flexible">Flexible schedule - Event-based participation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Personal Motivation */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Why This Campaign Matters to You</Label>
                    <Textarea 
                      placeholder="Share your personal connection to this cause and what motivates you to join..."
                      className="border-black h-24"
                      value={campaignJoinForm.motivation}
                      onChange={(e) => setCampaignJoinForm({...campaignJoinForm, motivation: e.target.value})}
                    />
                  </div>

                  {/* Team Preferences */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Team Collaboration Preference</Label>
                    <Select value={campaignJoinForm.teamPreference} onValueChange={(value) => setCampaignJoinForm({...campaignJoinForm, teamPreference: value})}>
                      <SelectTrigger className="border-black">
                        <SelectValue placeholder="Choose your work style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="independent">Independent Worker - Self-directed tasks</SelectItem>
                        <SelectItem value="small-team">Small Team - 3-5 people collaborations</SelectItem>
                        <SelectItem value="large-team">Large Team - Community-wide projects</SelectItem>
                        <SelectItem value="mentorship">Mentorship - Guide newcomers</SelectItem>
                        <SelectItem value="hybrid">Hybrid - Mix of independent and team work</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Communication Style */}
                  <div className="space-y-3">
                    <Label className="text-black font-bold text-lg">Preferred Communication</Label>
                    <Select value={campaignJoinForm.communicationStyle} onValueChange={(value) => setCampaignJoinForm({...campaignJoinForm, communicationStyle: value})}>
                      <SelectTrigger className="border-black">
                        <SelectValue placeholder="Select communication preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email Updates - Weekly summaries</SelectItem>
                        <SelectItem value="discord">Discord - Real-time chat community</SelectItem>
                        <SelectItem value="slack">Slack - Professional team communication</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp - Mobile group updates</SelectItem>
                        <SelectItem value="mixed">Mixed Channels - All communication types</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Participation Settings */}
                  <div className="space-y-4">
                    <Label className="text-black font-bold text-lg">Participation Settings</Label>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Share Campaign Updates</div>
                          <div className="text-sm text-gray-600">Let others see your campaign contributions</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={campaignJoinForm.shareUpdates}
                          onChange={(e) => setCampaignJoinForm({...campaignJoinForm, shareUpdates: e.target.checked})}
                          className="h-4 w-4"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Mentorship Interest</div>
                          <div className="text-sm text-gray-600">Help guide new campaign participants</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={campaignJoinForm.mentorshipInterest}
                          onChange={(e) => setCampaignJoinForm({...campaignJoinForm, mentorshipInterest: e.target.checked})}
                          className="h-4 w-4"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-black">Leadership Role Interest</div>
                          <div className="text-sm text-gray-600">Open to taking on leadership responsibilities</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={campaignJoinForm.leadershipRole}
                          onChange={(e) => setCampaignJoinForm({...campaignJoinForm, leadershipRole: e.target.checked})}
                          className="h-4 w-4"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Campaign Benefits */}
                  <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Trophy className="h-5 w-5 mr-2" />
                      What You'll Gain from This Campaign
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-black mb-1">Skills & Experience</div>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Campaign strategy and planning</li>
                          <li>• Social media advocacy techniques</li>
                          <li>• Community organizing skills</li>
                          <li>• Impact measurement methods</li>
                        </ul>
                      </div>
                      <div>
                        <div className="font-medium text-black mb-1">Network & Recognition</div>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Connect with like-minded activists</li>
                          <li>• Digital badges and certificates</li>
                          <li>• Leadership development opportunities</li>
                          <li>• Portfolio of social impact work</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Campaign Guidelines */}
                  <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Info className="h-5 w-5 mr-2" />
                      Campaign Participation Guidelines
                    </h4>
                    <ul className="text-sm text-black space-y-2">
                      <li>• Commit to respectful and constructive engagement</li>
                      <li>• Use official campaign materials and hashtags</li>
                      <li>• Share authentic stories and experiences</li>
                      <li>• Support fellow participants and organizers</li>
                      <li>• Track and report your contributions when possible</li>
                      <li>• Stay updated with campaign communications</li>
                    </ul>
                  </div>

                  {/* Expected Impact */}
                  <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Expected Campaign Impact
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-1">500K+</div>
                        <div className="text-black">People Reached</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-1">15</div>
                        <div className="text-black">Media Outlets</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-1">$2M+</div>
                        <div className="text-black">Impact Value</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-200">
                  <Button 
                    className="flex-1 bg-black text-white"
                    onClick={handleJoinCampaign}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Join Campaign & Start Contributing
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-black text-black"
                    onClick={() => setJoinCampaignOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>

                {/* Campaign Quick Stats */}
                <div className="grid grid-cols-4 gap-4 text-center text-sm">
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">{selectedCampaign.participants.toLocaleString()}</div>
                    <div className="text-gray-600">Total Joined</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">4.9★</div>
                    <div className="text-gray-600">Campaign Rating</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">{selectedCampaign.progress}%</div>
                    <div className="text-gray-600">Goal Progress</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded border">
                    <div className="font-bold text-black text-lg">+{selectedCampaign.reward}</div>
                    <div className="text-gray-600">XP Reward</div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Rewards Details Modal */}
        {showRewardsDetailsModal && (
          <Dialog open={showRewardsDetailsModal} onOpenChange={setShowRewardsDetailsModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center text-black">
                  <Trophy className="w-6 h-6 mr-3 text-black" />
                  Rewards Platform Details
                  <Badge className="ml-3 bg-black text-white">{rewardsDetailsStep} of 4</Badge>
                </DialogTitle>
              </DialogHeader>

              {/* Step Progress Indicator */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        rewardsDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {rewardsDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                      </div>
                      {step < 4 && <div className={`w-12 h-1 ${rewardsDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  Step {rewardsDetailsStep}: {
                    rewardsDetailsStep === 1 ? 'Rewards Overview' :
                    rewardsDetailsStep === 2 ? 'Platform Capabilities' :
                    rewardsDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                  }
                </div>
              </div>

              {/* Step 1: Rewards Overview */}
              {rewardsDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Trophy className="w-5 h-5 mr-2" />
                      Advanced Rewards & Achievement Platform
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Total Rewards</span>
                            <div className="flex items-center">
                              <Trophy className="w-4 h-4 mr-1 text-yellow-500" />
                              <span className="font-bold text-yellow-600">{rewardsPlatformData.overview.totalRewards.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">Achievements unlocked globally</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Active Users</span>
                            <span className="font-bold text-green-600">{rewardsPlatformData.overview.activeUsers.toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-gray-500">Users earning rewards</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Rewards Success</span>
                            <span className="font-bold text-purple-600">{rewardsPlatformData.overview.rewardsSuccess}</span>
                          </div>
                          <div className="text-xs text-gray-500">Successful reward redemption</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Avg Earnings</span>
                            <span className="font-bold text-orange-600">{rewardsPlatformData.overview.averageEarnings}</span>
                          </div>
                          <div className="text-xs text-gray-500">Average user earnings</div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Categories</span>
                            <span className="font-bold text-green-600">{rewardsPlatformData.overview.categoriesAvailable}</span>
                          </div>
                          <div className="text-xs text-gray-500">Reward categories available</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Partners</span>
                            <span className="font-bold text-indigo-600">{rewardsPlatformData.overview.partnersConnected}</span>
                          </div>
                          <div className="text-xs text-gray-500">Brand partners connected</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Total Value</span>
                            <span className="font-bold text-red-600">{rewardsPlatformData.overview.totalValue}</span>
                          </div>
                          <div className="text-xs text-gray-500">Rewards value distributed</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Achievement Levels</span>
                            <span className="font-bold text-teal-600">{rewardsPlatformData.overview.levelProgression}</span>
                          </div>
                          <div className="text-xs text-gray-500">Progression tiers available</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-yellow-500" />
                        Advanced Achievement & Rewards Ecosystem
                      </h4>
                      <p className="text-gray-700 mb-4">
                        Our rewards platform gamifies sustainable fashion choices, offering meaningful achievements and valuable rewards for every positive impact you make in the fashion industry.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-yellow-600 mb-1">47K+</div>
                          <div className="text-xs text-gray-600">Total Rewards</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-purple-600 mb-1">96.8%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-green-600 mb-1">$2.8M</div>
                          <div className="text-xs text-gray-600">Value Distributed</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setShowRewardsDetailsModal(false)}>
                      Close
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setRewardsDetailsStep(2)}
                    >
                      Next: Platform Capabilities
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Platform Capabilities */}
              {rewardsDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Zap className="w-5 h-5 mr-2" />
                      Advanced Rewards Capabilities
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      {/* Gamification Engine */}
                      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-4 border border-yellow-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Trophy className="w-4 h-4 mr-2 text-yellow-500" />
                          {rewardsPlatformData.capabilities.gamificationEngine.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{rewardsPlatformData.capabilities.gamificationEngine.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Gamification Accuracy</div>
                            <div className="font-bold text-yellow-600">{rewardsPlatformData.capabilities.gamificationEngine.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Response Time</div>
                            <div className="font-bold text-green-600">{rewardsPlatformData.capabilities.gamificationEngine.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {rewardsPlatformData.capabilities.gamificationEngine.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Reward Distribution */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <DollarSign className="w-4 h-4 mr-2 text-green-500" />
                          {rewardsPlatformData.capabilities.rewardDistribution.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{rewardsPlatformData.capabilities.rewardDistribution.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Distribution Accuracy</div>
                            <div className="font-bold text-green-600">{rewardsPlatformData.capabilities.rewardDistribution.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                            <div className="font-bold text-green-600">{rewardsPlatformData.capabilities.rewardDistribution.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {rewardsPlatformData.capabilities.rewardDistribution.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Impact Tracking */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-blue-500" />
                          {rewardsPlatformData.capabilities.impactTracking.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{rewardsPlatformData.capabilities.impactTracking.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Tracking Accuracy</div>
                            <div className="font-bold text-blue-600">{rewardsPlatformData.capabilities.impactTracking.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Analysis Time</div>
                            <div className="font-bold text-green-600">{rewardsPlatformData.capabilities.impactTracking.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {rewardsPlatformData.capabilities.impactTracking.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setRewardsDetailsStep(1)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setRewardsDetailsStep(3)}
                    >
                      Next: Technical Infrastructure
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Technical Infrastructure */}
              {rewardsDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Settings className="w-5 h-5 mr-2" />
                      Rewards Infrastructure & Performance
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Globe className="w-4 h-4 mr-2 text-blue-500" />
                          Advanced Rewards Technology Stack
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <DollarSign className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rewardsPlatformData.technicalInfrastructure.rewardProcessing}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Trophy className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rewardsPlatformData.technicalInfrastructure.achievementEngine}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Globe className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rewardsPlatformData.technicalInfrastructure.partnerIntegration}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Shield className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rewardsPlatformData.technicalInfrastructure.securityFramework}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <TrendingUp className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rewardsPlatformData.technicalInfrastructure.scalabilitySystem}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <BarChart3 className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rewardsPlatformData.technicalInfrastructure.analyticsInfrastructure}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-purple-500" />
                          Rewards Platform Performance Metrics
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-yellow-600 mb-1">{rewardsPlatformData.userMetrics.rewardSuccess}%</div>
                            <div className="text-xs text-gray-600">Reward Success</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-blue-600 mb-1">{rewardsPlatformData.userMetrics.userSatisfaction}%</div>
                            <div className="text-xs text-gray-600">User Satisfaction</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-green-600 mb-1">{rewardsPlatformData.userMetrics.engagementRate}%</div>
                            <div className="text-xs text-gray-600">Engagement Rate</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-orange-600 mb-1">{rewardsPlatformData.userMetrics.retentionScore}%</div>
                            <div className="text-xs text-gray-600">Retention Score</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-red-600 mb-1">{rewardsPlatformData.userMetrics.impactCorrelation}%</div>
                            <div className="text-xs text-gray-600">Impact Correlation</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-indigo-600 mb-1">{rewardsPlatformData.userMetrics.redemptionRate}%</div>
                            <div className="text-xs text-gray-600">Redemption Rate</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setRewardsDetailsStep(2)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setRewardsDetailsStep(4)}
                    >
                      Next: Professional Features
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Professional Features */}
              {rewardsDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Crown className="w-5 h-5 mr-2" />
                      Professional Rewards Solutions
                    </h3>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                      <h4 className="font-bold text-black mb-4 flex items-center">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Enterprise Achievement & Rewards Management
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <BarChart3 className="w-4 h-4 mr-2 text-blue-500" />
                              Rewards Dashboard
                            </h5>
                            <p className="text-sm text-gray-700">{rewardsPlatformData.professionalFeatures.rewardsDashboard}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Trophy className="w-4 h-4 mr-2 text-yellow-500" />
                              Achievement Studio
                            </h5>
                            <p className="text-sm text-gray-700">{rewardsPlatformData.professionalFeatures.achievementStudio}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Users className="w-4 h-4 mr-2 text-green-500" />
                              Partner Network
                            </h5>
                            <p className="text-sm text-gray-700">{rewardsPlatformData.professionalFeatures.partnerNetwork}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <FileText className="w-4 h-4 mr-2 text-purple-500" />
                              Impact Reporting
                            </h5>
                            <p className="text-sm text-gray-700">{rewardsPlatformData.professionalFeatures.impactReporting}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Star className="w-4 h-4 mr-2 text-orange-500" />
                              Loyalty Programs
                            </h5>
                            <p className="text-sm text-gray-700">{rewardsPlatformData.professionalFeatures.loyaltyPrograms}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Gift className="w-4 h-4 mr-2 text-red-500" />
                              Redemption Center
                            </h5>
                            <p className="text-sm text-gray-700">{rewardsPlatformData.professionalFeatures.redemptionCenter}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black text-white rounded-lg p-6">
                      <h4 className="font-bold text-white mb-3 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-yellow-400" />
                        Ready to Unlock Your Rewards?
                      </h4>
                      <p className="text-gray-300 mb-4">
                        Access professional rewards platform with 96.8% success rate and comprehensive achievement tracking. 
                        Turn your sustainable fashion choices into valuable rewards and meaningful achievements.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge className="bg-yellow-600 text-white">
                            47K+ Rewards
                          </Badge>
                          <Badge className="bg-green-600 text-white">
                            96.8% Success
                          </Badge>
                          <Badge className="bg-purple-600 text-white">
                            $2.8M Distributed
                          </Badge>
                        </div>
                        <Button 
                          className="bg-white text-black hover:bg-gray-100"
                        >
                          <Trophy className="w-4 h-4 mr-2" />
                          View My Rewards
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setRewardsDetailsStep(3)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setShowRewardsDetailsModal(false)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}

        {/* Social Share Details Modal */}
        {showSocialShareDetailsModal && (
          <Dialog open={showSocialShareDetailsModal} onOpenChange={setShowSocialShareDetailsModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center text-black">
                  <Share2 className="w-6 h-6 mr-3 text-black" />
                  Social Sharing Platform Details
                  <Badge className="ml-3 bg-black text-white">{socialShareDetailsStep} of 4</Badge>
                </DialogTitle>
              </DialogHeader>

              {/* Step Progress Indicator */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        socialShareDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {socialShareDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                      </div>
                      {step < 4 && <div className={`w-12 h-1 ${socialShareDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  Step {socialShareDetailsStep}: {
                    socialShareDetailsStep === 1 ? 'Sharing Overview' :
                    socialShareDetailsStep === 2 ? 'Platform Capabilities' :
                    socialShareDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                  }
                </div>
              </div>

              {/* Step 1: Sharing Overview */}
              {socialShareDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Share2 className="w-5 h-5 mr-2" />
                      Social Impact Sharing Platform
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Total Shares</span>
                            <div className="flex items-center">
                              <Share2 className="w-4 h-4 mr-1 text-blue-500" />
                              <span className="font-bold text-blue-600">{socialSharePlatformData.overview.totalShares.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">Impact stories shared globally</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Active Sharers</span>
                            <span className="font-bold text-green-600">{socialSharePlatformData.overview.activeSharers.toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-gray-500">Users actively sharing impact</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Share Success</span>
                            <span className="font-bold text-purple-600">{socialSharePlatformData.overview.shareSuccess}</span>
                          </div>
                          <div className="text-xs text-gray-500">Successful share completion</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Avg Engagement</span>
                            <span className="font-bold text-orange-600">{socialSharePlatformData.overview.averageEngagement}</span>
                          </div>
                          <div className="text-xs text-gray-500">Average post engagement rate</div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Platforms</span>
                            <span className="font-bold text-green-600">{socialSharePlatformData.overview.platformsSupported}</span>
                          </div>
                          <div className="text-xs text-gray-500">Social platforms integrated</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Campaigns Shared</span>
                            <span className="font-bold text-indigo-600">{socialSharePlatformData.overview.campaignsShared.toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-gray-500">Impact campaigns amplified</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Impact Reach</span>
                            <span className="font-bold text-red-600">{socialSharePlatformData.overview.impactReach}</span>
                          </div>
                          <div className="text-xs text-gray-500">Total social media reach</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Viral Campaigns</span>
                            <span className="font-bold text-teal-600">{socialSharePlatformData.overview.viralCampaigns}</span>
                          </div>
                          <div className="text-xs text-gray-500">Trending impact campaigns</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-blue-500" />
                        Global Social Impact Amplification Network
                      </h4>
                      <p className="text-gray-700 mb-4">
                        Our social sharing platform amplifies your impact story across all major social networks, creating viral awareness and inspiring others to join meaningful causes.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-1">5.8M</div>
                          <div className="text-xs text-gray-600">Total Shares</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-purple-600 mb-1">98.7%</div>
                          <div className="text-xs text-gray-600">Share Success</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-green-600 mb-1">45.2M</div>
                          <div className="text-xs text-gray-600">Impact Reach</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setShowSocialShareDetailsModal(false)}>
                      Close
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setSocialShareDetailsStep(2)}
                    >
                      Next: Platform Capabilities
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Platform Capabilities */}
              {socialShareDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Zap className="w-5 h-5 mr-2" />
                      Advanced Social Sharing Capabilities
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      {/* Content Generation */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Camera className="w-4 h-4 mr-2 text-green-500" />
                          {socialSharePlatformData.capabilities.contentGeneration.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{socialSharePlatformData.capabilities.contentGeneration.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Generation Accuracy</div>
                            <div className="font-bold text-green-600">{socialSharePlatformData.capabilities.contentGeneration.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Response Time</div>
                            <div className="font-bold text-green-600">{socialSharePlatformData.capabilities.contentGeneration.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {socialSharePlatformData.capabilities.contentGeneration.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Social Analytics */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                          {socialSharePlatformData.capabilities.socialAnalytics.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{socialSharePlatformData.capabilities.socialAnalytics.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Analytics Accuracy</div>
                            <div className="font-bold text-purple-600">{socialSharePlatformData.capabilities.socialAnalytics.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Update Time</div>
                            <div className="font-bold text-green-600">{socialSharePlatformData.capabilities.socialAnalytics.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {socialSharePlatformData.capabilities.socialAnalytics.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Community Building */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-blue-500" />
                          {socialSharePlatformData.capabilities.communityBuilding.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{socialSharePlatformData.capabilities.communityBuilding.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Community Building Accuracy</div>
                            <div className="font-bold text-blue-600">{socialSharePlatformData.capabilities.communityBuilding.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Response Time</div>
                            <div className="font-bold text-green-600">{socialSharePlatformData.capabilities.communityBuilding.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {socialSharePlatformData.capabilities.communityBuilding.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSocialShareDetailsStep(1)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setSocialShareDetailsStep(3)}
                    >
                      Next: Technical Infrastructure
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Technical Infrastructure */}
              {socialShareDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Settings className="w-5 h-5 mr-2" />
                      Social Sharing Infrastructure & Performance
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Globe className="w-4 h-4 mr-2 text-blue-500" />
                          Advanced Social Sharing Technology Stack
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{socialSharePlatformData.technicalInfrastructure.platformIntegration}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Zap className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{socialSharePlatformData.technicalInfrastructure.contentOptimization}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <BarChart3 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{socialSharePlatformData.technicalInfrastructure.analyticsEngine}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Shield className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{socialSharePlatformData.technicalInfrastructure.privacyProtection}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Globe className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{socialSharePlatformData.technicalInfrastructure.scalabilityFramework}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Settings className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{socialSharePlatformData.technicalInfrastructure.apiManagement}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-purple-500" />
                          Social Sharing Performance Metrics
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-purple-600 mb-1">{socialSharePlatformData.userMetrics.shareSuccess}%</div>
                            <div className="text-xs text-gray-600">Share Success</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-blue-600 mb-1">{socialSharePlatformData.userMetrics.engagementRate}%</div>
                            <div className="text-xs text-gray-600">Engagement Rate</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-green-600 mb-1">{socialSharePlatformData.userMetrics.viralPotential}%</div>
                            <div className="text-xs text-gray-600">Viral Potential</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-orange-600 mb-1">{socialSharePlatformData.userMetrics.audienceGrowth}%</div>
                            <div className="text-xs text-gray-600">Audience Growth</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-red-600 mb-1">{socialSharePlatformData.userMetrics.contentQuality}%</div>
                            <div className="text-xs text-gray-600">Content Quality</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-indigo-600 mb-1">{socialSharePlatformData.userMetrics.platformReach}%</div>
                            <div className="text-xs text-gray-600">Platform Reach</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSocialShareDetailsStep(2)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setSocialShareDetailsStep(4)}
                    >
                      Next: Professional Features
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Professional Features */}
              {socialShareDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Crown className="w-5 h-5 mr-2" />
                      Professional Social Sharing Solutions
                    </h3>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                      <h4 className="font-bold text-black mb-4 flex items-center">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Enterprise Social Impact Amplification
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Camera className="w-4 h-4 mr-2 text-blue-500" />
                              Share Studio
                            </h5>
                            <p className="text-sm text-gray-700">{socialSharePlatformData.professionalFeatures.shareStudio}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                              Impact Tracking
                            </h5>
                            <p className="text-sm text-gray-700">{socialSharePlatformData.professionalFeatures.impactTracking}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Target className="w-4 h-4 mr-2 text-green-500" />
                              Campaign Management
                            </h5>
                            <p className="text-sm text-gray-700">{socialSharePlatformData.professionalFeatures.campaignManagement}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Users className="w-4 h-4 mr-2 text-red-500" />
                              Audience Insights
                            </h5>
                            <p className="text-sm text-gray-700">{socialSharePlatformData.professionalFeatures.audienceInsights}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Star className="w-4 h-4 mr-2 text-orange-500" />
                              Influencer Tools
                            </h5>
                            <p className="text-sm text-gray-700">{socialSharePlatformData.professionalFeatures.influencerTools}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Crown className="w-4 h-4 mr-2 text-indigo-500" />
                              Branding Suite
                            </h5>
                            <p className="text-sm text-gray-700">{socialSharePlatformData.professionalFeatures.brandingSuite}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black text-white rounded-lg p-6">
                      <h4 className="font-bold text-white mb-3 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-blue-400" />
                        Ready to Amplify Your Social Impact?
                      </h4>
                      <p className="text-gray-300 mb-4">
                        Access professional social sharing tools with 98.7% success rate and comprehensive engagement analytics. 
                        Transform your impact story into viral social movements with intelligent content generation.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge className="bg-purple-600 text-white">
                            5.8M Shares
                          </Badge>
                          <Badge className="bg-blue-600 text-white">
                            98.7% Success
                          </Badge>
                          <Badge className="bg-green-600 text-white">
                            45.2M Reach
                          </Badge>
                        </div>
                        <Button 
                          className="bg-white text-black hover:bg-gray-100"
                        >
                          <Share2 className="w-4 h-4 mr-2" />
                          Launch Share Studio
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSocialShareDetailsStep(3)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setShowSocialShareDetailsModal(false)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}

        {/* Donation Details Modal */}
        {showDonationDetailsModal && (
          <Dialog open={showDonationDetailsModal} onOpenChange={setShowDonationDetailsModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center text-black">
                  <DollarSign className="w-6 h-6 mr-3 text-black" />
                  Donation Platform Details
                  <Badge className="ml-3 bg-black text-white">{donationDetailsStep} of 4</Badge>
                </DialogTitle>
              </DialogHeader>

              {/* Step Progress Indicator */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        donationDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {donationDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                      </div>
                      {step < 4 && <div className={`w-12 h-1 ${donationDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  Step {donationDetailsStep}: {
                    donationDetailsStep === 1 ? 'Donation Overview' :
                    donationDetailsStep === 2 ? 'Platform Capabilities' :
                    donationDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                  }
                </div>
              </div>

              {/* Step 1: Donation Overview */}
              {donationDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <DollarSign className="w-5 h-5 mr-2" />
                      Social Impact Donation Platform
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Total Donations</span>
                            <div className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1 text-green-500" />
                              <span className="font-bold text-green-600">${donationPlatformData.overview.totalDonations.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">Platform lifetime donations</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Active Donors</span>
                            <span className="font-bold text-blue-600">{donationPlatformData.overview.activeDonors.toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-gray-500">Contributing to causes</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Success Rate</span>
                            <span className="font-bold text-purple-600">{donationPlatformData.overview.donationSuccess}</span>
                          </div>
                          <div className="text-xs text-gray-500">Successful donations</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Average Donation</span>
                            <span className="font-bold text-orange-600">{donationPlatformData.overview.averageDonation}</span>
                          </div>
                          <div className="text-xs text-gray-500">Per donation amount</div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Causes Supported</span>
                            <span className="font-bold text-green-600">{donationPlatformData.overview.causesSupported}</span>
                          </div>
                          <div className="text-xs text-gray-500">Active charity causes</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Charity Partners</span>
                            <span className="font-bold text-indigo-600">{donationPlatformData.overview.charityPartners}</span>
                          </div>
                          <div className="text-xs text-gray-500">Verified organizations</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Lives Impacted</span>
                            <span className="font-bold text-red-600">{donationPlatformData.overview.impactReached}</span>
                          </div>
                          <div className="text-xs text-gray-500">People helped globally</div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600">Funding Goals</span>
                            <span className="font-bold text-teal-600">{donationPlatformData.overview.fundingGoals}</span>
                          </div>
                          <div className="text-xs text-gray-500">Campaign completion rate</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <Heart className="w-4 h-4 mr-2 text-green-500" />
                        Global Social Impact Donation Network
                      </h4>
                      <p className="text-gray-700 mb-4">
                        Our donation platform connects generous donors with verified causes, ensuring maximum impact through transparent fund allocation and real-time progress tracking.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-green-600 mb-1">$24.5M</div>
                          <div className="text-xs text-gray-600">Total Donations</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-1">96.4%</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border text-center">
                          <div className="text-2xl font-bold text-purple-600 mb-1">5.8M</div>
                          <div className="text-xs text-gray-600">Lives Impacted</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setShowDonationDetailsModal(false)}>
                      Close
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setDonationDetailsStep(2)}
                    >
                      Next: Platform Capabilities
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Platform Capabilities */}
              {donationDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Zap className="w-5 h-5 mr-2" />
                      Advanced Donation Capabilities
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      {/* Donation Management */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <DollarSign className="w-4 h-4 mr-2 text-green-500" />
                          {donationPlatformData.capabilities.donationManagement.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{donationPlatformData.capabilities.donationManagement.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Processing Accuracy</div>
                            <div className="font-bold text-green-600">{donationPlatformData.capabilities.donationManagement.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Response Time</div>
                            <div className="font-bold text-green-600">{donationPlatformData.capabilities.donationManagement.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {donationPlatformData.capabilities.donationManagement.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Impact Tracking */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                          {donationPlatformData.capabilities.impactTracking.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{donationPlatformData.capabilities.impactTracking.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Tracking Accuracy</div>
                            <div className="font-bold text-purple-600">{donationPlatformData.capabilities.impactTracking.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Update Time</div>
                            <div className="font-bold text-green-600">{donationPlatformData.capabilities.impactTracking.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {donationPlatformData.capabilities.impactTracking.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Cause Matching */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Heart className="w-4 h-4 mr-2 text-blue-500" />
                          {donationPlatformData.capabilities.causeMatching.name}
                        </h4>
                        <p className="text-gray-700 mb-4">{donationPlatformData.capabilities.causeMatching.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Matching Accuracy</div>
                            <div className="font-bold text-blue-600">{donationPlatformData.capabilities.causeMatching.accuracy}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-xs text-gray-500 mb-1">Response Time</div>
                            <div className="font-bold text-green-600">{donationPlatformData.capabilities.causeMatching.responseTime}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {donationPlatformData.capabilities.causeMatching.features.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setDonationDetailsStep(1)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setDonationDetailsStep(3)}
                    >
                      Next: Technical Infrastructure
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Technical Infrastructure */}
              {donationDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Settings className="w-5 h-5 mr-2" />
                      Donation Infrastructure & Performance
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-6">
                      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Globe className="w-4 h-4 mr-2 text-blue-500" />
                          Advanced Donation Technology Stack
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{donationPlatformData.technicalInfrastructure.paymentProcessing}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <BarChart3 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{donationPlatformData.technicalInfrastructure.impactAnalytics}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Shield className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{donationPlatformData.technicalInfrastructure.transparencyEngine}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Lock className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{donationPlatformData.technicalInfrastructure.securityProtocol}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Globe className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{donationPlatformData.technicalInfrastructure.globalInfrastructure}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <Zap className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{donationPlatformData.technicalInfrastructure.apiIntegration}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-purple-500" />
                          Donation Performance Metrics
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-purple-600 mb-1">{donationPlatformData.userMetrics.donationSuccess}%</div>
                            <div className="text-xs text-gray-600">Donation Success</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-blue-600 mb-1">{donationPlatformData.userMetrics.donorSatisfaction}%</div>
                            <div className="text-xs text-gray-600">Donor Satisfaction</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-green-600 mb-1">{donationPlatformData.userMetrics.impactTransparency}%</div>
                            <div className="text-xs text-gray-600">Impact Transparency</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-orange-600 mb-1">{donationPlatformData.userMetrics.fundEfficiency}%</div>
                            <div className="text-xs text-gray-600">Fund Efficiency</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-red-600 mb-1">{donationPlatformData.userMetrics.causeMatching}%</div>
                            <div className="text-xs text-gray-600">Cause Matching</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-lg font-bold text-indigo-600 mb-1">{donationPlatformData.userMetrics.communityEngagement}%</div>
                            <div className="text-xs text-gray-600">Community Engagement</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setDonationDetailsStep(2)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setDonationDetailsStep(4)}
                    >
                      Next: Professional Features
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Professional Features */}
              {donationDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                      <Crown className="w-5 h-5 mr-2" />
                      Professional Donation Solutions
                    </h3>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                      <h4 className="font-bold text-black mb-4 flex items-center">
                        <Gift className="w-4 h-4 mr-2 text-yellow-500" />
                        Enterprise Social Impact Management
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <BarChart3 className="w-4 h-4 mr-2 text-blue-500" />
                              Donor Dashboard
                            </h5>
                            <p className="text-sm text-gray-700">{donationPlatformData.professionalFeatures.donorDashboard}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <TrendingUp className="w-4 h-4 mr-2 text-purple-500" />
                              Cause Analytics
                            </h5>
                            <p className="text-sm text-gray-700">{donationPlatformData.professionalFeatures.causeAnalytics}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Target className="w-4 h-4 mr-2 text-green-500" />
                              Campaign Tools
                            </h5>
                            <p className="text-sm text-gray-700">{donationPlatformData.professionalFeatures.campaignTools}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Eye className="w-4 h-4 mr-2 text-red-500" />
                              Impact Reporting
                            </h5>
                            <p className="text-sm text-gray-700">{donationPlatformData.professionalFeatures.impactReporting}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Users className="w-4 h-4 mr-2 text-orange-500" />
                              Community Features
                            </h5>
                            <p className="text-sm text-gray-700">{donationPlatformData.professionalFeatures.communityFeatures}</p>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <h5 className="font-semibold text-black mb-2 flex items-center">
                              <Calculator className="w-4 h-4 mr-2 text-indigo-500" />
                              Tax Support
                            </h5>
                            <p className="text-sm text-gray-700">{donationPlatformData.professionalFeatures.taxSupport}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black text-white rounded-lg p-6">
                      <h4 className="font-bold text-white mb-3 flex items-center">
                        <Heart className="w-4 h-4 mr-2 text-red-400" />
                        Ready to Make a Global Impact?
                      </h4>
                      <p className="text-gray-300 mb-4">
                        Access professional donation tools with 96.4% success rate and comprehensive impact tracking. 
                        Transform your giving with intelligent cause matching and transparent fund allocation.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge className="bg-purple-600 text-white">
                            $24.5M Donated
                          </Badge>
                          <Badge className="bg-blue-600 text-white">
                            96.4% Success
                          </Badge>
                          <Badge className="bg-green-600 text-white">
                            5.8M Lives
                          </Badge>
                        </div>
                        <Button 
                          className="bg-white text-black hover:bg-gray-100"
                        >
                          <DollarSign className="w-4 h-4 mr-2" />
                          Launch Donation Hub
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setDonationDetailsStep(3)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => setShowDonationDetailsModal(false)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}

      </div>
    </div>
  );
}