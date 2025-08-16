import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Globe, 
  Music, 
  Gamepad2, 
  Film, 
  Sparkles, 
  Zap,
  Hash,
  Users,
  Calendar,
  MapPin,
  Star,
  Heart,
  Share2,
  Play,
  Volume2,
  Camera,
  Mic,
  Eye,
  Clock,
  Award,
  Target,
  Flame,
  BookOpen,
  Palette,
  ShoppingBag,
  MessageCircle,
  BarChart3,
  Activity,
  Rocket,
  Trophy,
  Crown,
  Diamond,
  Lightbulb,
  Compass,
  Search,
  Filter,
  ThumbsUp,
  Download,
  ExternalLink,
  Bookmark,
  TrendingDown,
  Upload,
  Save,
  Bell,
  Settings,
  FileText
} from "lucide-react";

export default function CulturalTrends() {
  const [selectedTrend, setSelectedTrend] = useState("viral-fashion");
  const [selectedRegion, setSelectedRegion] = useState("global");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("trends");
  const [liveViewers, setLiveViewers] = useState(24579);
  const [joinedChallenges, setJoinedChallenges] = useState<string[]>([]);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadedLooks, setUploadedLooks] = useState<string[]>([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharedTrends, setSharedTrends] = useState<string[]>([]);
  const [shareCount, setShareCount] = useState(0);
  const [showCommunityModal, setShowCommunityModal] = useState(false);
  const [selectedSubculture, setSelectedSubculture] = useState<any>(null);
  const [joinedCommunities, setJoinedCommunities] = useState<string[]>([]);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState("velocity");
  const [analyticsTimeframe, setAnalyticsTimeframe] = useState("24h");
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [selectedLeaderboardCategory, setSelectedLeaderboardCategory] = useState("overall");
  const [showCreateChallengeModal, setShowCreateChallengeModal] = useState(false);
  const [challengeFormData, setChallengeFormData] = useState({
    title: '',
    description: '',
    category: 'streetwear',
    difficulty: 'Beginner',
    duration: '7',
    prizePool: '500',
    hashtag: '',
    requiredItems: [],
    rules: []
  });
  const [selectedCommunity, setSelectedCommunity] = useState<any>(null);
  const [selectedAnalyticsTab, setSelectedAnalyticsTab] = useState("overview");
  const [showTrendRadarDetails, setShowTrendRadarDetails] = useState(false);
  const [trendRadarDetailsStep, setTrendRadarDetailsStep] = useState(1);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => prev + Math.floor(Math.random() * 20) - 10);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const culturalTrends = [
    {
      id: "viral-fashion",
      title: "Viral Fashion Challenges",
      category: "Social Media",
      popularity: 98,
      growth: "+245%",
      platform: "TikTok",
      hashtag: "#OutfitChallenge",
      participants: "2.3M",
      description: "Users recreate celebrity looks with budget-friendly alternatives",
      color: "bg-pink-100 text-pink-700",
      icon: TrendingUp
    },
    {
      id: "gaming-fashion",
      title: "Gaming Aesthetic",
      category: "Gaming Culture",
      popularity: 92,
      growth: "+189%",
      platform: "Twitch",
      hashtag: "#GamerFit",
      participants: "1.8M",
      description: "Fashion inspired by gaming characters and esports culture",
      color: "bg-purple-100 text-purple-700",
      icon: Gamepad2
    },
    {
      id: "music-video-looks",
      title: "Music Video Recreations",
      category: "Music Culture",
      popularity: 89,
      growth: "+156%",
      platform: "Instagram",
      hashtag: "#MVRecreate",
      participants: "1.2M",
      description: "Recreating iconic music video outfits and styling",
      color: "bg-green-100 text-green-700",
      icon: Music
    },
    {
      id: "anime-fashion",
      title: "Anime-Core Fashion",
      category: "Pop Culture",
      popularity: 87,
      growth: "+203%",
      platform: "Pinterest",
      hashtag: "#AnimeCore",
      participants: "950K",
      description: "Real-world interpretations of anime character fashion",
      color: "bg-blue-100 text-blue-700",
      icon: Sparkles
    },
    {
      id: "movie-cosplay",
      title: "Cinematic Cosplay",
      category: "Film Culture",
      popularity: 85,
      growth: "+134%",
      platform: "YouTube",
      hashtag: "#MovieFit",
      participants: "780K",
      description: "High-fashion interpretations of movie character looks",
      color: "bg-yellow-100 text-yellow-700",
      icon: Film
    }
  ];

  const viralChallenges = [
    {
      id: "1",
      title: "Celebrity Dupe Challenge",
      creator: "@fashionfinds",
      views: "12.4M",
      likes: "2.1M",
      trend: "Find affordable versions of celebrity outfits",
      difficulty: "Easy",
      timeToComplete: "30 mins",
      requiredItems: ["Basic wardrobe", "Thrift finds", "Accessories"]
    },
    {
      id: "2",
      title: "Aesthetic Transformation",
      creator: "@styleswitch",
      views: "8.7M",
      likes: "1.5M",
      trend: "Transform your entire aesthetic in 24 hours",
      difficulty: "Hard",
      timeToComplete: "1 day",
      requiredItems: ["New clothes", "Makeup", "Hair styling"]
    },
    {
      id: "3",
      title: "Thrift Flip Battle",
      creator: "@upcycleking",
      views: "15.2M",
      likes: "3.2M",
      trend: "Transform thrifted pieces into high-fashion looks",
      difficulty: "Medium",
      timeToComplete: "2 hours",
      requiredItems: ["Thrift items", "Sewing kit", "Creativity"]
    }
  ];

  const culturalMovements = [
    {
      name: "Dark Academia Revival",
      influence: "Literature & Education",
      keyPieces: ["Blazers", "Pleated skirts", "Oxford shoes", "Vintage books"],
      colors: ["Brown", "Beige", "Dark green", "Burgundy"],
      platforms: ["TikTok", "Pinterest", "Tumblr"],
      growth: "+180%"
    },
    {
      name: "Y2K Cyber Fashion",
      influence: "Technology & Nostalgia",
      keyPieces: ["Metallic fabrics", "Holographic accessories", "Platform shoes"],
      colors: ["Silver", "Neon pink", "Electric blue", "Holographic"],
      platforms: ["Instagram", "TikTok", "Twitter"],
      growth: "+225%"
    },
    {
      name: "Cottagecore Aesthetic",
      influence: "Rural Life & Sustainability",
      keyPieces: ["Floral dresses", "Cardigans", "Aprons", "Straw hats"],
      colors: ["Sage green", "Cream", "Dusty rose", "Lavender"],
      platforms: ["Pinterest", "Instagram", "YouTube"],
      growth: "+145%"
    }
  ];

  const trendPredictions = [
    {
      id: "ai-generated-fashion",
      title: "AI-Generated Fashion",
      confidence: 94,
      timeframe: "Next 6 months",
      impact: "Revolutionary",
      description: "AI tools creating personalized fashion designs will explode",
      earlySignals: ["#AIFashion rising 340%", "Major brands investing", "Gen Z adoption 78%"],
      riskLevel: "Low",
      investmentPotential: "High"
    },
    {
      id: "climate-conscious-luxury",
      title: "Climate Luxury Movement",
      confidence: 89,
      timeframe: "Next 3 months",
      impact: "Major",
      description: "Luxury brands pivoting to sustainable materials",
      earlySignals: ["Sustainability searches +290%", "Celeb endorsements", "Policy changes"],
      riskLevel: "Medium",
      investmentPotential: "Very High"
    },
    {
      id: "virtual-fashion-shows",
      title: "Metaverse Fashion Weeks",
      confidence: 82,
      timeframe: "Next 9 months",
      impact: "Transformative",
      description: "Fashion weeks moving to virtual reality platforms",
      earlySignals: ["VR platform growth", "Digital fashion sales", "Tech partnerships"],
      riskLevel: "High",
      investmentPotential: "Medium"
    }
  ];

  const regionalTrends = [
    {
      region: "North America",
      topTrend: "Sustainable Streetwear",
      growth: "+156%",
      uniqueFeatures: ["Thrift flipping", "Local brand support", "Minimalist aesthetics"],
      keyInfluencers: ["@sustainablestyle", "@thriftqueen", "@minimalistfashion"],
      averageAge: 24,
      genderSplit: "62% Female, 35% Male, 3% Non-binary"
    },
    {
      region: "Europe",
      topTrend: "Neo-Gothic Revival",
      growth: "+203%",
      uniqueFeatures: ["Dark romantic", "Vintage luxury", "Artisanal crafts"],
      keyInfluencers: ["@darkacademia_eu", "@gothicromance", "@vintage_luxury"],
      averageAge: 27,
      genderSplit: "58% Female, 39% Male, 3% Non-binary"
    },
    {
      region: "Asia-Pacific",
      topTrend: "Tech-Wear Fusion",
      growth: "+278%",
      uniqueFeatures: ["Smart fabrics", "LED integration", "Cyberpunk aesthetics"],
      keyInfluencers: ["@techwear_tokyo", "@cyberfashion", "@smart_style"],
      averageAge: 22,
      genderSplit: "45% Female, 52% Male, 3% Non-binary"
    }
  ];

  const trendAnalytics = {
    totalEngagement: "847M",
    growthRate: "+234%",
    activeCreators: "2.4M",
    brandPartnerships: "15.8K",
    avgViralTime: "4.2 hours",
    conversionRate: "12.7%"
  };

  const emergingSubcultures = [
    {
      name: "Solarpunk Fashion",
      description: "Optimistic climate-future aesthetics",
      keyElements: ["Living accessories", "Solar panels", "Organic shapes"],
      platforms: ["Instagram", "Reddit", "Discord"],
      growth: "+445%",
      community: "287K",
      ageGroup: "18-26",
      geography: "Global, strong in California"
    },
    {
      name: "Neo-Traditionalism",
      description: "Modern take on cultural heritage clothing",
      keyElements: ["Traditional cuts", "Modern materials", "Cultural fusion"],
      platforms: ["TikTok", "Pinterest", "YouTube"],
      growth: "+189%",
      community: "532K",
      ageGroup: "22-35",
      geography: "Strong in urban areas"
    },
    {
      name: "Digital Nomad Couture",
      description: "High-fashion meets remote work lifestyle",
      keyElements: ["Wrinkle-free luxury", "Multi-function pieces", "Travel optimization"],
      platforms: ["LinkedIn", "Instagram", "Twitter"],
      growth: "+167%",
      community: "401K",
      ageGroup: "25-40",
      geography: "International, Asia-heavy"
    }
  ];

  const currentTrend = culturalTrends.find(trend => trend.id === selectedTrend);

  const handleJoinChallenge = (trendId: string) => {
    setSelectedChallenge(currentTrend);
    setShowChallengeModal(true);
  };

  const confirmJoinChallenge = () => {
    if (selectedChallenge) {
      setJoinedChallenges(prev => [...prev, selectedChallenge.id]);
      setShowChallengeModal(false);
      // Simulate participation analytics
      const newParticipants = parseInt(selectedChallenge.participants.replace(/[^\d]/g, '')) + 1;
      selectedChallenge.participants = `${(newParticipants / 1000000).toFixed(1)}M`;
    }
  };

  const handleUploadLook = () => {
    setShowUploadModal(true);
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    setUploading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadedLooks(prev => [...prev, currentTrend?.id || '']);
          setShowUploadModal(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleShareTrend = () => {
    setShowShareModal(true);
  };

  const handleSocialShare = (platform: string) => {
    const trendUrl = `https://fashionsense.com/trends/${currentTrend?.id}`;
    const shareText = `Check out this trending fashion: ${currentTrend?.title} ${currentTrend?.hashtag}`;
    
    let shareUrl = '';
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(trendUrl)}`;
        break;
      case 'facebook':
        shareUrl = `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(trendUrl)}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct URL sharing, so we copy to clipboard
        navigator.clipboard.writeText(`${shareText} ${trendUrl}`);
        alert('Link copied to clipboard! Paste it in your Instagram story or post.');
        return;
      case 'tiktok':
        shareUrl = `https://www.tiktok.com/share?url=${encodeURIComponent(trendUrl)}`;
        break;
      case 'pinterest':
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(trendUrl)}&description=${encodeURIComponent(shareText)}`;
        break;
      default:
        navigator.clipboard.writeText(`${shareText} ${trendUrl}`);
        alert('Link copied to clipboard!');
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    // Track sharing
    setSharedTrends(prev => [...prev, currentTrend?.id || '']);
    setShareCount(prev => prev + 1);
  };

  const handleJoinCommunity = (subculture: any) => {
    setSelectedSubculture(subculture);
    setShowCommunityModal(true);
  };

  const confirmJoinCommunity = () => {
    if (selectedSubculture && selectedSubculture.community) {
      setJoinedCommunities(prev => [...prev, selectedSubculture.name]);
      setShowCommunityModal(false);
      
      // Simulate community growth
      const newCommunitySize = selectedSubculture.community.replace(/[^\d.]/g, '');
      const numericSize = parseFloat(newCommunitySize);
      const newSize = numericSize + 0.1;
      selectedSubculture.community = `${newSize.toFixed(1)}K`;
    }
  };

  const handleOpenAnalytics = () => {
    setShowAnalyticsModal(true);
  };

  const handleOpenTrendRadarDetails = () => {
    setShowTrendRadarDetails(true);
    setTrendRadarDetailsStep(1);
  };



  const handleShowLeaderboard = () => {
    setShowLeaderboardModal(true);
  };

  const handleCreateChallenge = () => {
    setShowCreateChallengeModal(true);
  };

  const updateChallengeForm = (field: string, value: any) => {
    setChallengeFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addRequiredItem = (item: string) => {
    if (item.trim() && !challengeFormData.requiredItems.includes(item.trim())) {
      updateChallengeForm('requiredItems', [...challengeFormData.requiredItems, item.trim()]);
    }
  };

  const removeRequiredItem = (item: string) => {
    updateChallengeForm('requiredItems', challengeFormData.requiredItems.filter(i => i !== item));
  };

  const addRule = (rule: string) => {
    if (rule.trim() && !challengeFormData.rules.includes(rule.trim())) {
      updateChallengeForm('rules', [...challengeFormData.rules, rule.trim()]);
    }
  };

  const removeRule = (rule: string) => {
    updateChallengeForm('rules', challengeFormData.rules.filter(r => r !== rule));
  };

  const submitChallenge = () => {
    // Here you would typically submit to your backend
    console.log('Creating challenge:', challengeFormData);
    setShowCreateChallengeModal(false);
    
    // Reset form
    setChallengeFormData({
      title: '',
      description: '',
      category: 'streetwear',
      difficulty: 'Beginner',
      duration: '7',
      prizePool: '500',
      hashtag: '',
      requiredItems: [],
      rules: []
    });
  };



  const leaderboardData = {
    overall: [
      { rank: 1, username: "@fashionista_ny", avatar: "🔥", points: 127500, challenges: 24, winRate: "92%", totalLikes: "2.1M", badge: "Fashion Legend", tier: "Diamond" },
      { rank: 2, username: "@streetstyle_maven", avatar: "✨", points: 98200, challenges: 19, winRate: "89%", totalLikes: "1.6M", badge: "Style Innovator", tier: "Platinum" },
      { rank: 3, username: "@creative_closet", avatar: "🎨", points: 89300, challenges: 22, winRate: "85%", totalLikes: "1.4M", badge: "Creative Genius", tier: "Platinum" },
      { rank: 4, username: "@vintage_vibes", avatar: "🌟", points: 76800, challenges: 17, winRate: "88%", totalLikes: "1.2M", badge: "Vintage Expert", tier: "Gold" },
      { rank: 5, username: "@luxury_lifestyle", avatar: "💎", points: 65400, challenges: 15, winRate: "90%", totalLikes: "980K", badge: "Luxury Curator", tier: "Gold" },
      { rank: 6, username: "@sustainable_style", avatar: "🌱", points: 58900, challenges: 20, winRate: "83%", totalLikes: "850K", badge: "Eco Warrior", tier: "Silver" },
      { rank: 7, username: "@minimalist_chic", avatar: "🤍", points: 52100, challenges: 14, winRate: "86%", totalLikes: "720K", badge: "Minimalist Master", tier: "Silver" },
      { rank: 8, username: "@streetwear_king", avatar: "👑", points: 47600, challenges: 18, winRate: "81%", totalLikes: "650K", badge: "Street Legend", tier: "Silver" },
      { rank: 9, username: "@boho_goddess", avatar: "🌸", points: 41200, challenges: 16, winRate: "79%", totalLikes: "580K", badge: "Boho Expert", tier: "Bronze" },
      { rank: 10, username: "@fashion_forward", avatar: "🚀", points: 38700, challenges: 13, winRate: "84%", totalLikes: "520K", badge: "Trendsetter", tier: "Bronze" }
    ],
    weekly: [
      { rank: 1, username: "@trending_now", avatar: "⚡", points: 15600, challenges: 3, winRate: "100%", totalLikes: "156K", badge: "Weekly Winner", streak: "7 days" },
      { rank: 2, username: "@viral_venus", avatar: "🌟", points: 12400, challenges: 2, winRate: "100%", totalLikes: "124K", badge: "Viral Star", streak: "5 days" },
      { rank: 3, username: "@fresh_fits", avatar: "🔥", points: 9800, challenges: 4, winRate: "75%", totalLikes: "98K", badge: "Rising Star", streak: "3 days" },
      { rank: 4, username: "@style_sensation", avatar: "💫", points: 8200, challenges: 2, winRate: "100%", totalLikes: "82K", badge: "Style Star", streak: "4 days" },
      { rank: 5, username: "@fashion_fever", avatar: "🎯", points: 7100, challenges: 3, winRate: "67%", totalLikes: "71K", badge: "Hot Streak", streak: "2 days" }
    ],
    challenges: [
      { rank: 1, challengeName: "90s Revival Challenge", winner: "@retro_queen", participants: "24.3K", totalLikes: "1.8M", duration: "7 days", prize: "$2,500" },
      { rank: 2, challengeName: "Sustainable Summer", winner: "@eco_fashionista", participants: "18.7K", totalLikes: "1.4M", duration: "10 days", prize: "$2,000" },
      { rank: 3, challengeName: "Minimalist Monday", winner: "@simple_style", participants: "16.2K", totalLikes: "1.1M", duration: "5 days", prize: "$1,500" },
      { rank: 4, challengeName: "Street Style Showdown", winner: "@urban_legend", participants: "21.5K", totalLikes: "1.6M", duration: "7 days", prize: "$2,200" },
      { rank: 5, challengeName: "Luxury Lookbook", winner: "@high_fashion", participants: "12.8K", totalLikes: "950K", duration: "14 days", prize: "$3,000" }
    ]
  };

  const challengeDetails = {
    steps: [
      "Choose your favorite pieces from the challenge theme",
      "Style and photograph your unique interpretation",
      "Upload to your preferred social platform with the challenge hashtag",
      "Tag 3 friends to join the challenge movement",
      "Engage with other participants and build your fashion community"
    ],
    tips: [
      "Use natural lighting for the best photo quality",
      "Show your personality through styling details and accessories",
      "Create a story around your look in the caption",
      "Post during peak engagement hours (7-9 PM EST)",
      "Interact with other challenge participants to boost visibility",
      "Use trending music or sounds to increase viral potential"
    ],
    rewards: [
      "Featured placement in our weekly challenge highlights",
      "Chance to win $500 fashion shopping credit",
      "Collaboration opportunities with emerging brands",
      "Access to exclusive fashion events and launches",
      "Recognition badges for your creator profile",
      "Entry into our monthly $2,500 grand prize draw"
    ]
  };

  const analyticsData = {
    velocity: {
      title: "Trend Velocity Analysis",
      description: "Real-time trend acceleration and momentum tracking",
      metrics: [
        { label: "Acceleration Rate", value: "847%", change: "+23%" },
        { label: "Viral Coefficient", value: "3.2x", change: "+0.8x" },
        { label: "Momentum Score", value: "94/100", change: "+12" },
        { label: "Peak Velocity", value: "2.4M/hr", change: "+340K" }
      ]
    },
    engagement: {
      title: "Global Engagement Patterns",
      description: "Cross-platform engagement analysis and user behavior insights",
      metrics: [
        { label: "Total Interactions", value: "127M", change: "+18M" },
        { label: "Engagement Rate", value: "87.3%", change: "+4.2%" },
        { label: "Share Velocity", value: "45K/min", change: "+12K" },
        { label: "Comment Sentiment", value: "92% Positive", change: "+5%" }
      ]
    },
    predictions: {
      title: "AI Trend Predictions",
      description: "Machine learning forecasts and pattern recognition",
      metrics: [
        { label: "Prediction Accuracy", value: "98.7%", change: "+1.2%" },
        { label: "Trend Lifespan", value: "14.2 days", change: "+2.1 days" },
        { label: "Peak Forecast", value: "Tomorrow 3PM", change: "Updated" },
        { label: "Viral Probability", value: "94%", change: "+6%" }
      ]
    },
    geographic: {
      title: "Geographic Distribution",
      description: "Regional trend adoption and cultural influence mapping",
      metrics: [
        { label: "Top Region", value: "North America", change: "38.2%" },
        { label: "Fastest Growing", value: "Southeast Asia", change: "+67%" },
        { label: "Cultural Impact", value: "High", change: "+2 levels" },
        { label: "Global Reach", value: "167 Countries", change: "+23" }
      ]
    }
  };



  const uploadTips = {
    photoTips: [
      "Use natural light or professional lighting setup",
      "Shoot from multiple angles (front, side, back, detail shots)",
      "Include full body shots and close-ups of key pieces",
      "Ensure background is clean and uncluttered",
      "Take photos in high resolution (minimum 1080p)"
    ],
    videoTips: [
      "Record in vertical format for social media optimization",
      "Include outfit transitions or styling process",
      "Add trending audio or original commentary",
      "Keep videos between 15-60 seconds for maximum engagement",
      "Show movement and fabric flow for dynamic content"
    ],
    stylingTips: [
      "Include accessories and styling details",
      "Mix high and low price points creatively",
      "Show personality through unique combinations",
      "Consider color coordination and visual harmony",
      "Add a signature element that makes the look memorable"
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Enhanced Header with Real-time Stats */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Cultural Fashion Trends
              <span className="inline-block ml-3">
                <Badge className="bg-red-500 text-white animate-pulse">
                  LIVE
                </Badge>
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
              Real-time cultural fashion intelligence powered by AI analysis of 500M+ social media posts, 
              celebrity sightings, runway shows, and street style across 195 countries.
            </p>
          </div>

          {/* Real-time Global Stats Bar */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600">{liveViewers.toLocaleString()}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <Eye className="h-3 w-3 mr-1" />
                  Live Viewers
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{trendAnalytics.totalEngagement}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <Heart className="h-3 w-3 mr-1" />
                  Total Engagement
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{trendAnalytics.growthRate}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Growth Rate
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">{trendAnalytics.activeCreators}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <Users className="h-3 w-3 mr-1" />
                  Active Creators
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-pink-600">{trendAnalytics.avgViralTime}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <Clock className="h-3 w-3 mr-1" />
                  Avg Viral Time
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-teal-600">{trendAnalytics.conversionRate}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <Target className="h-3 w-3 mr-1" />
                  Conversion Rate
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Search and Filter Bar */}
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search trends, influencers, hashtags, or brands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-50 border-gray-200"
                />
              </div>
              <Button variant="outline" className="min-w-fit">
                <Filter className="h-4 w-4 mr-2" />
                Advanced Filters
              </Button>
              <Button 
                className="bg-black text-white min-w-fit"
                onClick={handleOpenTrendRadarDetails}
              >
                <Rocket className="h-4 w-4 mr-2" />
                Trend Radar
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-5 bg-white shadow-lg rounded-xl p-1">
            <TabsTrigger value="trends" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Live Trends
            </TabsTrigger>
            <TabsTrigger value="predictions" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Predictions
            </TabsTrigger>
            <TabsTrigger value="regions" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Regional Insights
            </TabsTrigger>
            <TabsTrigger value="subcultures" className="flex items-center gap-2">
              <Compass className="h-4 w-4" />
              Emerging Scenes
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Deep Analytics
            </TabsTrigger>
          </TabsList>

          {/* Live Trends Tab */}
          <TabsContent value="trends">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Trending Now
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {culturalTrends.map((trend) => (
                <div
                  key={trend.id}
                  className={`cursor-pointer p-3 rounded-lg border transition-all ${
                    selectedTrend === trend.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedTrend(trend.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <trend.icon className="h-4 w-4" />
                    <Badge className={trend.color}>
                      {trend.growth}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm mb-1">{trend.title}</h4>
                  <p className="text-xs text-gray-600 mb-2">{trend.category}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{trend.platform}</span>
                    <span className="font-medium">{trend.participants}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Content */}
          <Card className="lg:col-span-3">
            <CardContent className="p-6">
              {currentTrend && (
                <>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{currentTrend.title}</h2>
                      <p className="text-gray-600 mb-4">{currentTrend.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <Globe className="h-4 w-4 mr-1" />
                          {currentTrend.platform}
                        </div>
                        <div className="flex items-center">
                          <Hash className="h-4 w-4 mr-1" />
                          {currentTrend.hashtag}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {currentTrend.participants} participants
                        </div>
                      </div>
                    </div>
                    <Badge className={`${currentTrend.color} text-lg px-3 py-1`}>
                      {currentTrend.popularity}% Popular
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 mb-6">
                    <Button 
                      className={`${
                        joinedChallenges.includes(currentTrend?.id || '') 
                          ? 'bg-green-600 text-white' 
                          : 'bg-black text-white'
                      }`}
                      onClick={() => handleJoinChallenge(currentTrend?.id || '')}
                    >
                      {joinedChallenges.includes(currentTrend?.id || '') ? (
                        <>
                          <Trophy className="h-4 w-4 mr-2" />
                          Joined
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Join Challenge
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={handleUploadLook}
                      className={uploadedLooks.includes(currentTrend?.id || '') ? 'border-green-500 text-green-600' : ''}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {uploadedLooks.includes(currentTrend?.id || '') ? 'Look Uploaded' : 'Upload Look'}
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={handleShareTrend}
                      className={sharedTrends.includes(currentTrend?.id || '') ? 'border-blue-500 text-blue-600' : ''}
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      {sharedTrends.includes(currentTrend?.id || '') ? 'Shared' : 'Share Trend'}
                    </Button>
                  </div>

                  {/* Trend Visualization */}
                  <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg p-6 mb-6">
                    <div className="text-center">
                      <div className="text-4xl mb-4">📈</div>
                      <h3 className="text-xl font-semibold mb-2">Trend Growth</h3>
                      <div className="text-3xl font-bold text-green-600 mb-2">{currentTrend.growth}</div>
                      <p className="text-sm text-gray-600">Growth in the last 30 days</p>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
            </Card>
            </div>
          </TabsContent>

          {/* Trend Predictions Tab */}
          <TabsContent value="predictions">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="h-5 w-5 mr-2 text-yellow-500" />
                  AI-Powered Trend Predictions
                  <Badge className="ml-3 bg-yellow-100 text-yellow-700">Beta</Badge>
                </CardTitle>
                <p className="text-gray-600">
                  Leveraging machine learning to predict the next big fashion movements before they go viral.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {trendPredictions.map((prediction) => (
                    <Card key={prediction.id} className="border-l-4 border-l-yellow-400">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2">{prediction.title}</h3>
                            <p className="text-gray-600 mb-3">{prediction.description}</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-gray-500">Confidence:</span>
                                <div className="flex items-center mt-1">
                                  <Progress value={prediction.confidence} className="flex-1 h-2" />
                                  <span className="ml-2 font-bold text-green-600">{prediction.confidence}%</span>
                                </div>
                              </div>
                              <div>
                                <span className="text-gray-500">Timeframe:</span>
                                <div className="font-medium">{prediction.timeframe}</div>
                              </div>
                              <div>
                                <span className="text-gray-500">Impact:</span>
                                <Badge className="bg-red-100 text-red-700">{prediction.impact}</Badge>
                              </div>
                              <div>
                                <span className="text-gray-500">Investment:</span>
                                <Badge className="bg-green-100 text-green-700">{prediction.investmentPotential}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline" className="mb-2">
                              {prediction.riskLevel} Risk
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-medium text-gray-700 mb-2">Early Signals Detected:</h4>
                          <div className="flex flex-wrap gap-2">
                            {prediction.earlySignals.map((signal, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                ✓ {signal}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-3 mt-4">
                          <Button className="bg-black text-white">
                            <Bookmark className="h-4 w-4 mr-2" />
                            Watch Trend
                          </Button>
                          <Button variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Download Report
                          </Button>
                          <Button variant="outline">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Deep Dive
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Regional Insights Tab */}
          <TabsContent value="regions">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-blue-500" />
                  Global Regional Fashion Intelligence
                </CardTitle>
                <p className="text-gray-600">
                  Discover how fashion trends evolve differently across global markets and cultures.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                  {regionalTrends.map((region) => (
                    <Card key={region.region} className="overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-lg">{region.region}</h3>
                          <Badge className="bg-white/20 text-white">
                            {region.growth}
                          </Badge>
                        </div>
                        <p className="text-white/90 font-medium">{region.topTrend}</p>
                      </div>
                      
                      <CardContent className="p-4 space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Unique Features:</h4>
                          <div className="flex flex-wrap gap-1">
                            {region.uniqueFeatures.map((feature, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Key Influencers:</h4>
                          <div className="space-y-1">
                            {region.keyInfluencers.map((influencer, i) => (
                              <div key={i} className="text-sm text-blue-600 cursor-pointer hover:underline">
                                {influencer}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-500">Avg Age:</span>
                            <div className="font-medium">{region.averageAge} years</div>
                          </div>
                          <div>
                            <span className="text-gray-500">Demographics:</span>
                            <div className="text-xs text-gray-600">{region.genderSplit}</div>
                          </div>
                        </div>

                        <Button variant="outline" className="w-full">
                          <MapPin className="h-4 w-4 mr-2" />
                          Explore {region.region}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Emerging Subcultures Tab */}
          <TabsContent value="subcultures">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Compass className="h-5 w-5 mr-2 text-purple-500" />
                  Emerging Fashion Subcultures
                  <Badge className="ml-3 bg-purple-100 text-purple-700">Underground</Badge>
                </CardTitle>
                <p className="text-gray-600">
                  Discover the next generation of fashion movements before they hit the mainstream.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {emergingSubcultures.map((subculture, index) => (
                    <Card key={index} className="border-l-4 border-l-purple-400">
                      <CardContent className="p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          <div className="lg:col-span-2">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-xl font-bold mb-2">{subculture.name}</h3>
                                <p className="text-gray-600 mb-3">{subculture.description}</p>
                              </div>
                              <Badge className="bg-green-100 text-green-700">
                                {subculture.growth}
                              </Badge>
                            </div>

                            <div className="space-y-3">
                              <div>
                                <span className="text-sm font-medium text-gray-700">Key Elements:</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {subculture.keyElements.map((element, i) => (
                                    <Badge key={i} variant="outline" className="text-xs">
                                      {element}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <span className="text-sm font-medium text-gray-700">Active Platforms:</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {subculture.platforms.map((platform, i) => (
                                    <Badge key={i} className="bg-blue-100 text-blue-700 text-xs">
                                      {platform}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-600">{subculture.community}</div>
                              <div className="text-sm text-gray-600">Community Size</div>
                            </div>
                            
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Age Group:</span>
                                <span className="font-medium">{subculture.ageGroup}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Geography:</span>
                                <span className="font-medium text-xs">{subculture.geography}</span>
                              </div>
                            </div>

                            <Button 
                              className={`w-full ${
                                joinedCommunities.includes(subculture.name) 
                                  ? 'bg-green-600 text-white' 
                                  : 'bg-purple-600 text-white'
                              }`}
                              onClick={() => handleJoinCommunity(subculture)}
                            >
                              <Users className="h-4 w-4 mr-2" />
                              {joinedCommunities.includes(subculture.name) ? 'Community Member' : 'Join Community'}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deep Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid gap-6 mb-8">
              {/* Trend Velocity Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-green-500" />
                    Real-Time Trend Velocity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <div className="text-6xl mb-4">📊</div>
                    <h3 className="text-xl font-semibold mb-2">Advanced Analytics Dashboard</h3>
                    <p className="text-gray-600 mb-4">
                      Track trend acceleration, viral coefficients, and predictive modeling in real-time
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                      <div className="bg-white rounded-lg p-3">
                        <div className="text-lg font-bold text-green-600">847</div>
                        <div className="text-xs text-gray-600">Trends Tracked</div>
                      </div>
                      <div className="bg-white rounded-lg p-3">
                        <div className="text-lg font-bold text-blue-600">23.4M</div>
                        <div className="text-xs text-gray-600">Data Points</div>
                      </div>
                      <div className="bg-white rounded-lg p-3">
                        <div className="text-lg font-bold text-purple-600">98.7%</div>
                        <div className="text-xs text-gray-600">Accuracy Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3">
                        <div className="text-lg font-bold text-orange-600">4.2s</div>
                        <div className="text-xs text-gray-600">Update Speed</div>
                      </div>
                    </div>
                    <Button 
                      className="mt-4 bg-black text-white"
                      onClick={handleOpenAnalytics}
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Open Full Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Engagement Heatmap */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Flame className="h-5 w-5 mr-2 text-red-500" />
                    Global Engagement Heatmap
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-6">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl mb-2">🌍</div>
                        <div className="text-sm font-medium">Global Hotspots</div>
                        <div className="text-xs text-gray-600">195 countries tracked</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl mb-2">🔥</div>
                        <div className="text-sm font-medium">Viral Zones</div>
                        <div className="text-xs text-gray-600">Real-time monitoring</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl mb-2">📱</div>
                        <div className="text-sm font-medium">Platform Analysis</div>
                        <div className="text-xs text-gray-600">Cross-platform insights</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Enhanced Viral Challenges Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                Viral Fashion Challenges
                <Badge className="ml-3 bg-red-100 text-red-700 animate-pulse">
                  Live Updates
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={handleShowLeaderboard}>
                  <Trophy className="h-4 w-4 mr-2" />
                  Leaderboard
                </Button>
                <Button className="bg-black text-white" size="sm" onClick={handleCreateChallenge}>
                  <Camera className="h-4 w-4 mr-2" />
                  Create Challenge
                </Button>
              </div>
            </CardTitle>
            <p className="text-gray-600">
              Join millions creating viral fashion content. Track real-time engagement and discover trending challenges.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              {viralChallenges.map((challenge) => (
                <Card key={challenge.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-gradient-to-br from-black to-gray-800 text-white p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-white border-white">
                        Viral
                      </Badge>
                      <div className="flex items-center text-sm">
                        <Play className="h-4 w-4 mr-1" />
                        {challenge.views}
                      </div>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{challenge.title}</h3>
                    <p className="text-white/80 text-sm">{challenge.trend}</p>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Creator:</span>
                        <span className="font-medium">{challenge.creator}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Difficulty:</span>
                        <Badge variant="outline" className="text-xs">
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Time:</span>
                        <span className="font-medium">{challenge.timeToComplete}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Likes:</span>
                        <div className="flex items-center">
                          <Heart className="h-3 w-3 mr-1 text-red-500" />
                          {challenge.likes}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <p className="text-xs text-gray-600 mb-2">Required Items:</p>
                      <div className="flex flex-wrap gap-1">
                        {challenge.requiredItems.map((item, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <Button 
                        className={`flex-1 ${
                          joinedChallenges.includes(challenge.id) 
                            ? 'bg-green-600 text-white' 
                            : 'bg-black text-white'
                        }`}
                        onClick={() => handleJoinChallenge(challenge.id)}
                      >
                        <Play className="h-4 w-4 mr-2" />
                        {joinedChallenges.includes(challenge.id) ? 'Participating' : 'Join Challenge'}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Cultural Movements Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Globe className="h-5 w-5 mr-2 text-blue-500" />
                Cultural Fashion Movements
                <Badge className="ml-3 bg-blue-100 text-blue-700">
                  Historical Analysis
                </Badge>
              </div>
              <Button variant="outline" size="sm">
                <BookOpen className="h-4 w-4 mr-2" />
                Movement Timeline
              </Button>
            </CardTitle>
            <p className="text-gray-600">
              Explore how cultural shifts drive fashion evolution and create lasting aesthetic movements.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              {culturalMovements.map((movement, index) => (
                <Card key={index} className="border-2 border-gray-100 hover:border-gray-300 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">{movement.name}</h3>
                      <Badge className="bg-green-100 text-green-700">
                        {movement.growth}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">
                      <strong>Influenced by:</strong> {movement.influence}
                    </p>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Key Pieces:</p>
                        <div className="flex flex-wrap gap-1">
                          {movement.keyPieces.map((piece, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {piece}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Color Palette:</p>
                        <div className="flex flex-wrap gap-1">
                          {movement.colors.map((color, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {color}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Popular On:</p>
                        <div className="flex flex-wrap gap-1">
                          {movement.platforms.map((platform, i) => (
                            <Badge key={i} className="bg-blue-100 text-blue-700 text-xs">
                              {platform}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" className="flex-1">
                        <Compass className="h-4 w-4 mr-2" />
                        Explore Movement
                      </Button>
                      <Button variant="outline" size="sm">
                        <ShoppingBag className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Fashion Oracle Section */}
        <Card className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Diamond className="h-5 w-5 mr-2 text-purple-500" />
              AI Fashion Oracle
              <Badge className="ml-3 bg-purple-100 text-purple-700">Premium</Badge>
            </CardTitle>
            <p className="text-gray-600">
              Get personalized trend predictions and cultural insights powered by advanced AI analysis.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center p-6">
                <Crown className="h-12 w-12 mx-auto mb-4 text-gold-500" />
                <h3 className="font-bold mb-2">Personal Trend DNA</h3>
                <p className="text-sm text-gray-600 mb-4">
                  AI analyzes your style to predict what trends you'll love
                </p>
                <Button className="w-full bg-purple-600 text-white">
                  Discover My DNA
                </Button>
              </Card>

              <Card className="text-center p-6">
                <Rocket className="h-12 w-12 mx-auto mb-4 text-blue-500" />
                <h3 className="font-bold mb-2">Trend Time Machine</h3>
                <p className="text-sm text-gray-600 mb-4">
                  See how current trends will evolve over the next 2 years
                </p>
                <Button className="w-full bg-blue-600 text-white">
                  Time Travel
                </Button>
              </Card>

              <Card className="text-center p-6">
                <Target className="h-12 w-12 mx-auto mb-4 text-green-500" />
                <h3 className="font-bold mb-2">Viral Prediction Engine</h3>
                <p className="text-sm text-gray-600 mb-4">
                  AI calculates viral potential of fashion content
                </p>
                <Button className="w-full bg-green-600 text-white">
                  Analyze Content
                </Button>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Global Trend Network */}
        <Card className="bg-gradient-to-r from-gray-900 to-black text-white">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              Global Fashion Intelligence Network
            </CardTitle>
            <p className="text-gray-300">
              Real-time data from fashion capitals, runway shows, street style, and social media worldwide.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-yellow-400">500M+</div>
                <div className="text-sm text-gray-300">Posts Analyzed Daily</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">195</div>
                <div className="text-sm text-gray-300">Countries Monitored</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">50K+</div>
                <div className="text-sm text-gray-300">Influencers Tracked</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">24/7</div>
                <div className="text-sm text-gray-300">Real-time Updates</div>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <Button className="bg-white text-black hover:bg-gray-100">
                <Globe className="h-4 w-4 mr-2" />
                Explore Global Network
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Challenge Participation Modal */}
        {showChallengeModal && selectedChallenge && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-5xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Join {selectedChallenge.title}</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Hash className="h-4 w-4 mr-1" />
                        #{selectedChallenge.trend.replace(/\s+/g, '').toLowerCase()}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {selectedChallenge.participants || '12.4K'} participants
                      </div>
                      <Badge className="bg-green-100 text-green-700">
                        +{selectedChallenge.likes} trending
                      </Badge>
                      <Badge className="bg-purple-100 text-purple-700">
                        {selectedChallenge.difficulty} level
                      </Badge>
                    </div>
                    <p className="text-gray-600">
                      Join thousands of creators showcasing their unique take on {selectedChallenge.trend.toLowerCase()}. 
                      Win prizes, gain followers, and become part of the viral fashion movement!
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowChallengeModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Challenge Details */}
                  <div className="lg:col-span-3 space-y-6">
                    {/* Challenge Overview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Zap className="h-5 w-5 mr-2" />
                            Challenge Overview
                          </div>
                          <Badge className="bg-red-100 text-red-700 animate-pulse">
                            Viral Trending
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">{selectedChallenge.views}</div>
                            <div className="text-xs text-gray-600">Total Views</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">{selectedChallenge.likes}</div>
                            <div className="text-xs text-gray-600">Likes</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600 mb-1">{selectedChallenge.timeToComplete}</div>
                            <div className="text-xs text-gray-600">Time Needed</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-orange-600 mb-1">$2,500</div>
                            <div className="text-xs text-gray-600">Prize Pool</div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                          <h3 className="font-medium mb-3">Required Items for This Challenge:</h3>
                          <div className="flex flex-wrap gap-2">
                            {selectedChallenge.requiredItems.map((item, index) => (
                              <Badge key={index} variant="outline" className="text-sm bg-white">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* How to Participate */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <BookOpen className="h-5 w-5 mr-2" />
                          Step-by-Step Participation Guide
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {challengeDetails.steps.map((step, index) => (
                            <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                              <div className="bg-black text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <div>
                                <p className="text-sm text-gray-700 font-medium">{step}</p>
                                {index === 2 && (
                                  <p className="text-xs text-blue-600 mt-1">
                                    Use hashtag: #{selectedChallenge.trend.replace(/\s+/g, '').toLowerCase()}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Pro Tips */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Lightbulb className="h-5 w-5 mr-2" />
                          Pro Tips for Maximum Viral Impact
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {challengeDetails.tips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                              <div className="text-yellow-500 mt-1 flex-shrink-0">💡</div>
                              <p className="text-sm text-gray-700">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Recent Submissions */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Camera className="h-5 w-5 mr-2" />
                          Recent Challenge Submissions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="font-medium text-sm">@fashionista_ny</div>
                              <Badge className="bg-pink-100 text-pink-700 text-xs">Top Performer</Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">"My take on {selectedChallenge.trend.toLowerCase()} with vintage finds!"</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Heart className="h-3 w-3" /> 47.2K
                              <MessageCircle className="h-3 w-3" /> 2.1K
                            </div>
                          </div>
                          <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="font-medium text-sm">@streetstyle_maven</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">Rising Star</Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">"Sustainable fashion meets {selectedChallenge.trend.toLowerCase()}!"</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Heart className="h-3 w-3" /> 23.8K
                              <MessageCircle className="h-3 w-3" /> 1.3K
                            </div>
                          </div>
                          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="font-medium text-sm">@creative_closet</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Most Creative</Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">"DIY {selectedChallenge.trend.toLowerCase()} with upcycled pieces!"</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Heart className="h-3 w-3" /> 19.4K
                              <MessageCircle className="h-3 w-3" /> 987
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Challenge Actions & Rewards */}
                  <div className="space-y-6">
                    {/* Join Challenge Card */}
                    <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
                      <CardContent className="p-6">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">🚀</div>
                          <h3 className="text-xl font-bold mb-2">Ready to Go Viral?</h3>
                          <p className="text-sm text-gray-600 mb-4">
                            Join {selectedChallenge.participants || '12.4K'} creators in this trending challenge
                          </p>
                          
                          <Button 
                            className="w-full bg-black text-white mb-4"
                            onClick={confirmJoinChallenge}
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Confirm Participation
                          </Button>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" size="sm">
                              <Camera className="h-4 w-4 mr-1" />
                              Upload Now
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share2 className="h-4 w-4 mr-1" />
                              Share Challenge
                            </Button>
                          </div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4">
                          <h4 className="font-medium mb-3 text-sm">Challenge Creator</h4>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                              👤
                            </div>
                            <div>
                              <div className="font-medium text-sm">{selectedChallenge.creator}</div>
                              <div className="text-xs text-gray-600">Fashion Influencer • 2.4M followers</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Rewards */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Trophy className="h-5 w-5 mr-2" />
                          Prizes & Rewards
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {challengeDetails.rewards.map((reward, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                              <div className="text-green-500 mt-1">🎁</div>
                              <p className="text-sm text-gray-700">{reward}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Challenge Analytics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Activity className="h-5 w-5 mr-2" />
                          Challenge Analytics
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Viral Potential:</span>
                            <span className="font-medium text-green-600">94%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Avg Engagement:</span>
                            <span className="font-medium">15.3K</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Success Rate:</span>
                            <span className="font-medium">87%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Peak Hours:</span>
                            <span className="font-medium">7-9 PM EST</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Live Stats */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Zap className="h-4 w-4 mr-2" />
                          Live Challenge Stats
                          <Badge className="ml-2 bg-red-100 text-red-700 animate-pulse text-xs">
                            Live
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Submissions Today:</span>
                            <span className="font-medium">2,847</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Avg Engagement:</span>
                            <span className="font-medium">15.3K likes</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Top Performer:</span>
                            <span className="font-medium">@fashionista_ny</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Prize Pool:</span>
                            <span className="font-medium text-green-600">$2,500</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Time Remaining:</span>
                            <span className="font-medium text-orange-600">5 days</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Rocket className="h-4 w-4 mr-2" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View All Submissions
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Users className="h-4 w-4 mr-2" />
                          Find Collaborators
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Bookmark className="h-4 w-4 mr-2" />
                          Save Challenge
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Reminders
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Look Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Upload Your Fashion Look</h2>
                    <p className="text-gray-600">
                      Share your interpretation of <span className="font-medium">{currentTrend?.title}</span> with the community
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowUploadModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Upload Section */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Upload className="h-5 w-5 mr-2" />
                          Upload Content
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* File Upload Area */}
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                          <input
                            type="file"
                            multiple
                            accept="image/*,video/*"
                            onChange={(e) => handleFileUpload(e.target.files)}
                            className="hidden"
                            id="file-upload"
                          />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <div className="text-4xl mb-4">📸</div>
                            <h3 className="text-lg font-medium mb-2">Drop files or click to upload</h3>
                            <p className="text-sm text-gray-600 mb-4">
                              Support for images (JPG, PNG) and videos (MP4, MOV)
                            </p>
                            <Button className="bg-black text-white">
                              <Camera className="h-4 w-4 mr-2" />
                              Choose Files
                            </Button>
                          </label>
                        </div>

                        {/* Upload Progress */}
                        {uploading && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Uploading...</span>
                              <span>{uploadProgress}%</span>
                            </div>
                            <Progress value={uploadProgress} className="w-full" />
                          </div>
                        )}

                        {/* Content Details Form */}
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">Caption</label>
                            <textarea
                              className="w-full p-3 border rounded-lg resize-none"
                              rows={3}
                              placeholder="Describe your look and inspiration..."
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium mb-2">Tags</label>
                            <input
                              type="text"
                              className="w-full p-3 border rounded-lg"
                              placeholder="#ViralFashion #OOTD #TrendingNow"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-2">Style Category</label>
                            <select className="w-full p-3 border rounded-lg">
                              <option value="">Select Category</option>
                              <option value="streetwear">Streetwear</option>
                              <option value="formal">Formal</option>
                              <option value="casual">Casual</option>
                              <option value="avant-garde">Avant-garde</option>
                              <option value="vintage">Vintage</option>
                              <option value="minimalist">Minimalist</option>
                            </select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Style Analysis */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Sparkles className="h-5 w-5 mr-2" />
                          AI Style Analysis
                          <Badge className="ml-2 bg-purple-100 text-purple-700">Premium</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Trend Alignment</span>
                            <div className="flex items-center">
                              <Progress value={92} className="w-16 h-2 mr-2" />
                              <span className="text-sm font-medium">92%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Viral Potential</span>
                            <div className="flex items-center">
                              <Progress value={87} className="w-16 h-2 mr-2" />
                              <span className="text-sm font-medium">87%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Style Uniqueness</span>
                            <div className="flex items-center">
                              <Progress value={95} className="w-16 h-2 mr-2" />
                              <span className="text-sm font-medium">95%</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                          <p className="text-sm text-purple-700">
                            <strong>AI Insight:</strong> Your look shows strong trend alignment with current viral aesthetics. 
                            Consider adding a statement accessory to boost uniqueness score.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Tips & Guidelines */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Lightbulb className="h-5 w-5 mr-2" />
                          Pro Photography Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">📸 Photo Guidelines</h4>
                            <div className="space-y-1">
                              {uploadTips.photoTips.map((tip, index) => (
                                <div key={index} className="flex items-start gap-2">
                                  <div className="text-green-500 mt-1">✓</div>
                                  <span className="text-sm text-gray-700">{tip}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-2">🎥 Video Guidelines</h4>
                            <div className="space-y-1">
                              {uploadTips.videoTips.map((tip, index) => (
                                <div key={index} className="flex items-start gap-2">
                                  <div className="text-blue-500 mt-1">✓</div>
                                  <span className="text-sm text-gray-700">{tip}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Star className="h-5 w-5 mr-2" />
                          Styling Excellence
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-1">
                          {uploadTips.stylingTips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="text-yellow-500 mt-1">⭐</div>
                              <span className="text-sm text-gray-700">{tip}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-green-50 to-blue-50">
                      <CardContent className="p-4">
                        <div className="text-center mb-4">
                          <div className="text-3xl mb-2">🏆</div>
                          <h3 className="font-bold mb-1">Upload Rewards</h3>
                          <p className="text-sm text-gray-600">
                            Earn points and unlock exclusive benefits
                          </p>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Upload Bonus:</span>
                            <span className="font-medium text-green-600">+50 points</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Trend Participation:</span>
                            <span className="font-medium text-blue-600">+25 points</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Community Engagement:</span>
                            <span className="font-medium text-purple-600">+10 points/like</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-black text-white"
                        disabled={uploading}
                      >
                        {uploading ? (
                          <>
                            <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="h-4 w-4 mr-2" />
                            Publish Look
                          </>
                        )}
                      </Button>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm">
                          <Save className="h-4 w-4 mr-1" />
                          Save Draft
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Share Trend Modal */}
        {showShareModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Share Fashion Trend</h2>
                    <p className="text-gray-600">
                      Spread the word about <span className="font-medium">{currentTrend?.title}</span>
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowShareModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Trend Preview */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Eye className="h-5 w-5 mr-2" />
                          Trend Preview
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 border">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-bold text-lg">{currentTrend?.title}</h3>
                              <p className="text-sm text-gray-600 mb-2">{currentTrend?.description}</p>
                            </div>
                            <Badge className={currentTrend?.color}>
                              {currentTrend?.growth}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm mb-3">
                            <div className="flex items-center">
                              <Hash className="h-3 w-3 mr-1" />
                              {currentTrend?.hashtag}
                            </div>
                            <div className="flex items-center">
                              <Users className="h-3 w-3 mr-1" />
                              {currentTrend?.participants}
                            </div>
                          </div>
                          
                          <div className="text-xs text-gray-500">
                            fashionsense.com/trends/{currentTrend?.id}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Custom Message */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Customize Your Share
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Personal Message</label>
                          <textarea
                            className="w-full p-3 border rounded-lg resize-none"
                            rows={3}
                            placeholder="Add your thoughts about this trend..."
                            defaultValue={`Loving this trending fashion style! ${currentTrend?.hashtag} is absolutely viral right now 🔥`}
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-2">Additional Tags</label>
                          <input
                            type="text"
                            className="w-full p-3 border rounded-lg"
                            placeholder="#fashion #style #trending #ootd"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Social Sharing Options */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Share2 className="h-5 w-5 mr-2" />
                          Share on Social Media
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-3">
                          <Button 
                            variant="outline" 
                            className="flex items-center justify-center p-4 h-auto"
                            onClick={() => handleSocialShare('twitter')}
                          >
                            <div className="text-center">
                              <div className="text-2xl mb-2">🐦</div>
                              <div className="font-medium">Twitter</div>
                              <div className="text-xs text-gray-600">Share instantly</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="flex items-center justify-center p-4 h-auto"
                            onClick={() => handleSocialShare('facebook')}
                          >
                            <div className="text-center">
                              <div className="text-2xl mb-2">📘</div>
                              <div className="font-medium">Facebook</div>
                              <div className="text-xs text-gray-600">Share to feed</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="flex items-center justify-center p-4 h-auto"
                            onClick={() => handleSocialShare('instagram')}
                          >
                            <div className="text-center">
                              <div className="text-2xl mb-2">📷</div>
                              <div className="font-medium">Instagram</div>
                              <div className="text-xs text-gray-600">Copy link</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="flex items-center justify-center p-4 h-auto"
                            onClick={() => handleSocialShare('tiktok')}
                          >
                            <div className="text-center">
                              <div className="text-2xl mb-2">🎵</div>
                              <div className="font-medium">TikTok</div>
                              <div className="text-xs text-gray-600">Share trend</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="flex items-center justify-center p-4 h-auto"
                            onClick={() => handleSocialShare('pinterest')}
                          >
                            <div className="text-center">
                              <div className="text-2xl mb-2">📌</div>
                              <div className="font-medium">Pinterest</div>
                              <div className="text-xs text-gray-600">Pin trend</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="flex items-center justify-center p-4 h-auto"
                            onClick={() => handleSocialShare('copy')}
                          >
                            <div className="text-center">
                              <div className="text-2xl mb-2">🔗</div>
                              <div className="font-medium">Copy Link</div>
                              <div className="text-xs text-gray-600">Share anywhere</div>
                            </div>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Advanced Sharing Options */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Rocket className="h-5 w-5 mr-2" />
                          Advanced Sharing
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="h-4 w-4 mr-2" />
                          Download Trend Image
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Share via WhatsApp
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start">
                          <Star className="h-4 w-4 mr-2" />
                          Add to Favorites
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start">
                          <Bookmark className="h-4 w-4 mr-2" />
                          Save for Later
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Sharing Analytics */}
                    <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
                      <CardContent className="p-4">
                        <div className="text-center mb-4">
                          <div className="text-3xl mb-2">📊</div>
                          <h3 className="font-bold mb-1">Sharing Impact</h3>
                          <p className="text-sm text-gray-600">
                            Help this trend reach more fashion enthusiasts
                          </p>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Your Shares Today:</span>
                            <span className="font-medium text-blue-600">{shareCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Influence Points:</span>
                            <span className="font-medium text-purple-600">+{shareCount * 15}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Trend Boost:</span>
                            <span className="font-medium text-green-600">+{shareCount * 5}%</span>
                          </div>
                        </div>
                        
                        <div className="mt-3 p-2 bg-white rounded text-xs text-center">
                          💡 <strong>Tip:</strong> Share across multiple platforms to maximize trend visibility
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-6 flex gap-3">
                  <Button 
                    className="flex-1 bg-black text-white"
                    onClick={() => {
                      handleSocialShare('twitter');
                      setShowShareModal(false);
                    }}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Quick Share to Twitter
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard.writeText(`Check out this trending fashion: ${currentTrend?.title} ${currentTrend?.hashtag} https://fashionsense.com/trends/${currentTrend?.id}`);
                      alert('Trend link copied to clipboard!');
                    }}
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Copy Link
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Join Community Modal */}
        {showCommunityModal && selectedSubculture && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Join {selectedSubculture.name} Community</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {selectedSubculture.community} members
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {selectedSubculture.geography}
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">
                        {selectedSubculture.growth} growth
                      </Badge>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowCommunityModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Community Overview */}
                  <div className="lg:col-span-2 space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Compass className="h-5 w-5 mr-2" />
                          Community Overview
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4">{selectedSubculture.description}</p>
                        
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">Style Elements</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedSubculture.keyElements.map((element, index) => (
                                <Badge key={index} variant="outline" className="text-sm">
                                  {element}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-2">Active Platforms</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedSubculture.platforms.map((platform, index) => (
                                <Badge key={index} className="bg-blue-100 text-blue-700 text-sm">
                                  {platform}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-2">Demographics</h4>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Age Group:</span>
                                <div className="font-medium">{selectedSubculture.ageGroup}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Primary Location:</span>
                                <div className="font-medium">{selectedSubculture.geography}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Community Guidelines
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm text-gray-700">Share authentic content that represents the subculture aesthetic</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm text-gray-700">Support emerging creators and independent brands</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm text-gray-700">Engage respectfully with diverse style interpretations</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm text-gray-700">Credit original creators and sources when sharing content</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm text-gray-700">Contribute to discussions about fashion evolution and cultural impact</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Activity className="h-5 w-5 mr-2" />
                          Community Activities
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <h4 className="font-medium text-sm">Weekly Events</h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <div>• Style Challenge Mondays</div>
                              <div>• Thrift Find Wednesdays</div>
                              <div>• Creator Spotlight Fridays</div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium text-sm">Monthly Features</h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <div>• Brand Collaboration Spotlights</div>
                              <div>• Community Style Reviews</div>
                              <div>• Underground Fashion Reports</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Community Benefits & Actions */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Star className="h-5 w-5 mr-2" />
                          Member Benefits
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <div className="text-purple-500 mt-1">🎨</div>
                            <div>
                              <p className="text-sm font-medium">Exclusive Content Access</p>
                              <p className="text-xs text-gray-600">Early access to emerging trends and underground brands</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-blue-500 mt-1">🤝</div>
                            <div>
                              <p className="text-sm font-medium">Brand Collaborations</p>
                              <p className="text-xs text-gray-600">Connect with like-minded creators and independent brands</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">💡</div>
                            <div>
                              <p className="text-sm font-medium">Style Mentorship</p>
                              <p className="text-xs text-gray-600">Learn from established community members</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-yellow-500 mt-1">🏆</div>
                            <div>
                              <p className="text-sm font-medium">Recognition Program</p>
                              <p className="text-xs text-gray-600">Earn badges and featured placements</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Community Stats
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Active Members:</span>
                            <span className="font-medium">{selectedSubculture.community}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Growth Rate:</span>
                            <span className="font-medium text-green-600">{selectedSubculture.growth}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Weekly Posts:</span>
                            <span className="font-medium">2.4K+</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Avg Engagement:</span>
                            <span className="font-medium">87%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
                      <CardContent className="p-4">
                        <div className="text-center mb-4">
                          <div className="text-3xl mb-2">🌟</div>
                          <h3 className="font-bold mb-1">Ready to Join?</h3>
                          <p className="text-sm text-gray-600">
                            Become part of the {selectedSubculture.name} movement
                          </p>
                        </div>
                        
                        <div className="space-y-3">
                          <Button 
                            className="w-full bg-purple-600 text-white"
                            onClick={confirmJoinCommunity}
                          >
                            <Users className="h-4 w-4 mr-2" />
                            Join Community
                          </Button>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share2 className="h-4 w-4 mr-1" />
                              Share
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Rocket className="h-5 w-5 mr-2" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Camera className="h-4 w-4 mr-2" />
                          Upload Your Style
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Join Chat Room
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Bookmark className="h-4 w-4 mr-2" />
                          Save Community
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Bell className="h-4 w-4 mr-2" />
                          Enable Notifications
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Community Engagement Preview */}
                <div className="mt-6 bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium mb-3">Recent Community Highlights</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-white rounded p-3 text-sm">
                      <div className="font-medium mb-1">@stylerebel_23</div>
                      <p className="text-gray-600 text-xs">"Just dropped my latest {selectedSubculture.name} look! Love this community's creativity 🔥"</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        <Heart className="h-3 w-3" /> 247
                        <MessageCircle className="h-3 w-3" /> 18
                      </div>
                    </div>
                    <div className="bg-white rounded p-3 text-sm">
                      <div className="font-medium mb-1">@underground_fashion</div>
                      <p className="text-gray-600 text-xs">"Weekly challenge submissions are incredible! The creativity in this space is unmatched ✨"</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        <Heart className="h-3 w-3" /> 189
                        <MessageCircle className="h-3 w-3" /> 32
                      </div>
                    </div>
                    <div className="bg-white rounded p-3 text-sm">
                      <div className="font-medium mb-1">@neo_aesthetic</div>
                      <p className="text-gray-600 text-xs">"Found my style tribe! Thanks for the warm welcome, excited to contribute 💜"</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        <Heart className="h-3 w-3" /> 156
                        <MessageCircle className="h-3 w-3" /> 24
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Analytics Modal */}
        {showAnalyticsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-7xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Advanced Fashion Analytics Dashboard</h2>
                    <p className="text-gray-600">
                      Real-time trend intelligence, predictive modeling, and comprehensive market analysis
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowAnalyticsModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                {/* Analytics Controls */}
                <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Analysis Type</label>
                      <select 
                        value={selectedMetric}
                        onChange={(e) => setSelectedMetric(e.target.value)}
                        className="p-2 border rounded-lg text-sm"
                      >
                        <option value="velocity">Trend Velocity</option>
                        <option value="engagement">Engagement Patterns</option>
                        <option value="predictions">AI Predictions</option>
                        <option value="geographic">Geographic Distribution</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Timeframe</label>
                      <select 
                        value={analyticsTimeframe}
                        onChange={(e) => setAnalyticsTimeframe(e.target.value)}
                        className="p-2 border rounded-lg text-sm"
                      >
                        <option value="1h">Last Hour</option>
                        <option value="24h">Last 24 Hours</option>
                        <option value="7d">Last 7 Days</option>
                        <option value="30d">Last 30 Days</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-700 animate-pulse">
                      Live Data
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Main Analytics Display */}
                  <div className="lg:col-span-3 space-y-6">
                    {/* Current Analysis */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Activity className="h-5 w-5 mr-2" />
                            {analyticsData[selectedMetric]?.title}
                          </div>
                          <Badge variant="outline">
                            {analyticsTimeframe} view
                          </Badge>
                        </CardTitle>
                        <p className="text-gray-600 text-sm">
                          {analyticsData[selectedMetric]?.description}
                        </p>
                      </CardHeader>
                      <CardContent>
                        {/* Key Metrics Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          {analyticsData[selectedMetric]?.metrics.map((metric, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
                              <div className="text-2xl font-bold text-blue-600 mb-1">{metric.value}</div>
                              <div className="text-xs text-gray-600 mb-2">{metric.label}</div>
                              <div className="text-xs font-medium text-green-600">{metric.change}</div>
                            </div>
                          ))}
                        </div>

                        {/* Visualization Area */}
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 text-center">
                          <div className="text-6xl mb-4">📈</div>
                          <h3 className="text-xl font-semibold mb-2">Interactive Data Visualization</h3>
                          <p className="text-gray-600 mb-4">
                            Advanced charts and graphs showing {analyticsData[selectedMetric]?.title.toLowerCase()} over time
                          </p>
                          <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="bg-white rounded-lg p-3">
                              <div className="text-lg font-bold text-purple-600">Real-time</div>
                              <div className="text-xs text-gray-600">Data Updates</div>
                            </div>
                            <div className="bg-white rounded-lg p-3">
                              <div className="text-lg font-bold text-blue-600">Multi-source</div>
                              <div className="text-xs text-gray-600">Data Integration</div>
                            </div>
                            <div className="bg-white rounded-lg p-3">
                              <div className="text-lg font-bold text-green-600">AI-powered</div>
                              <div className="text-xs text-gray-600">Pattern Recognition</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Detailed Insights */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Lightbulb className="h-5 w-5 mr-2" />
                          AI-Generated Insights
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <div className="flex items-start gap-3">
                              <div className="text-blue-500 mt-1">🔍</div>
                              <div>
                                <h4 className="font-medium text-blue-800 mb-1">Pattern Detection</h4>
                                <p className="text-sm text-blue-700">
                                  Viral fashion trends are accelerating 34% faster than last month, with micro-influencers driving 67% of initial momentum.
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-4 bg-green-50 rounded-lg">
                            <div className="flex items-start gap-3">
                              <div className="text-green-500 mt-1">📊</div>
                              <div>
                                <h4 className="font-medium text-green-800 mb-1">Market Opportunity</h4>
                                <p className="text-sm text-green-700">
                                  Current trend shows 89% correlation with successful brand collaborations. Optimal engagement window: 2-4 days from trend inception.
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-4 bg-purple-50 rounded-lg">
                            <div className="flex items-start gap-3">
                              <div className="text-purple-500 mt-1">🚀</div>
                              <div>
                                <h4 className="font-medium text-purple-800 mb-1">Viral Prediction</h4>
                                <p className="text-sm text-purple-700">
                                  AI models predict 94% probability of viral breakthrough within next 18 hours. Peak engagement expected at 3PM EST tomorrow.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Platform Breakdown */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Globe className="h-5 w-5 mr-2" />
                          Platform Performance Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium">TikTok</h4>
                              <Badge className="bg-pink-100 text-pink-700">Leader</Badge>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Engagement:</span>
                                <span className="font-medium">92.4%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Viral Rate:</span>
                                <span className="font-medium">47.2%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Growth:</span>
                                <span className="font-medium text-green-600">+23%</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium">Instagram</h4>
                              <Badge className="bg-blue-100 text-blue-700">Strong</Badge>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Engagement:</span>
                                <span className="font-medium">78.9%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Viral Rate:</span>
                                <span className="font-medium">31.7%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Growth:</span>
                                <span className="font-medium text-green-600">+18%</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium">Pinterest</h4>
                              <Badge className="bg-purple-100 text-purple-700">Rising</Badge>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Engagement:</span>
                                <span className="font-medium">65.3%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Viral Rate:</span>
                                <span className="font-medium">24.1%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Growth:</span>
                                <span className="font-medium text-green-600">+34%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Analytics Sidebar */}
                  <div className="space-y-6">
                    {/* Quick Stats */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Zap className="h-5 w-5 mr-2" />
                          Live Statistics
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-center p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">847</div>
                          <div className="text-xs text-gray-600">Active Trends</div>
                        </div>
                        <div className="text-center p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">23.4M</div>
                          <div className="text-xs text-gray-600">Data Points</div>
                        </div>
                        <div className="text-center p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">98.7%</div>
                          <div className="text-xs text-gray-600">AI Accuracy</div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Alert System */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Bell className="h-5 w-5 mr-2" />
                          Trend Alerts
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="p-3 bg-red-50 border-l-4 border-red-400">
                          <div className="text-sm font-medium text-red-800">Viral Alert</div>
                          <div className="text-xs text-red-600">Y2K Revival hitting peak velocity</div>
                        </div>
                        <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400">
                          <div className="text-sm font-medium text-yellow-800">Growth Spike</div>
                          <div className="text-xs text-yellow-600">Cottagecore +340% in 24h</div>
                        </div>
                        <div className="p-3 bg-blue-50 border-l-4 border-blue-400">
                          <div className="text-sm font-medium text-blue-800">New Trend</div>
                          <div className="text-xs text-blue-600">Tech-wear emerging in Seoul</div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Rocket className="h-5 w-5 mr-2" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export Full Report
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Dashboard
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Up Alerts
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Bookmark className="h-4 w-4 mr-2" />
                          Save Analysis
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Advanced Features */}
                    <Card className="bg-gradient-to-r from-gray-50 to-slate-50">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Star className="h-5 w-5 mr-2" />
                          Pro Analytics
                          <Badge className="ml-2 bg-yellow-100 text-yellow-700">Premium</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Target className="h-4 w-4 mr-2" />
                          Competitor Analysis
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Predictive Modeling
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-sm">
                          <Users className="h-4 w-4 mr-2" />
                          Audience Insights
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Analytics Footer */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Last updated: {new Date().toLocaleTimeString()} • Data refreshes every 4.2 seconds
                    </div>
                    <div className="flex items-center gap-2">
                      <Button className="bg-black text-white">
                        <Activity className="h-4 w-4 mr-2" />
                        Real-time Mode
                      </Button>
                      <Button variant="outline">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Full Dashboard
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Modal */}
        {showLeaderboardModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Challenge Leaderboards</h2>
                    <p className="text-gray-600">
                      Track top performers, rising stars, and trending challenges across the fashion community
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowLeaderboardModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                {/* Category Tabs */}
                <div className="flex gap-2 mb-6 border-b">
                  <Button 
                    variant={selectedLeaderboardCategory === "overall" ? "default" : "ghost"}
                    className={`pb-3 ${selectedLeaderboardCategory === "overall" ? 'border-b-2 border-black' : ''}`}
                    onClick={() => setSelectedLeaderboardCategory("overall")}
                  >
                    <Trophy className="h-4 w-4 mr-2" />
                    Overall Rankings
                  </Button>
                  <Button 
                    variant={selectedLeaderboardCategory === "weekly" ? "default" : "ghost"}
                    className={`pb-3 ${selectedLeaderboardCategory === "weekly" ? 'border-b-2 border-black' : ''}`}
                    onClick={() => setSelectedLeaderboardCategory("weekly")}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Weekly Leaderboard
                  </Button>
                  <Button 
                    variant={selectedLeaderboardCategory === "challenges" ? "default" : "ghost"}
                    className={`pb-3 ${selectedLeaderboardCategory === "challenges" ? 'border-b-2 border-black' : ''}`}
                    onClick={() => setSelectedLeaderboardCategory("challenges")}
                  >
                    <Star className="h-4 w-4 mr-2" />
                    Top Challenges
                  </Button>
                </div>

                {/* Overall Rankings */}
                {selectedLeaderboardCategory === "overall" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold">Top Fashion Creators - All Time</h3>
                      <div className="flex items-center gap-3">
                        <Badge className="bg-purple-100 text-purple-700">Total Prize Pool: $50,000+</Badge>
                        <Badge className="bg-blue-100 text-blue-700">Live Updates</Badge>
                      </div>
                    </div>

                    {/* Top 3 Podium */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {leaderboardData.overall.slice(0, 3).map((creator, index) => (
                        <Card key={creator.rank} className={`relative overflow-hidden ${
                          index === 0 ? 'ring-4 ring-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50' :
                          index === 1 ? 'ring-4 ring-gray-400 bg-gradient-to-r from-gray-50 to-slate-50' :
                          'ring-4 ring-amber-600 bg-gradient-to-r from-amber-50 to-yellow-50'
                        }`}>
                          <CardContent className="p-6 text-center">
                            <div className={`text-6xl mb-2 ${
                              index === 0 ? '👑' : index === 1 ? '🥈' : '🥉'
                            }`}>
                              {index === 0 ? '👑' : index === 1 ? '🥈' : '🥉'}
                            </div>
                            <div className="text-2xl mb-2">{creator.avatar}</div>
                            <h3 className="font-bold text-lg mb-1">{creator.username}</h3>
                            <Badge className={`mb-3 ${
                              creator.tier === 'Diamond' ? 'bg-purple-100 text-purple-700' :
                              creator.tier === 'Platinum' ? 'bg-gray-100 text-gray-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {creator.tier} Tier
                            </Badge>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Points:</span>
                                <span className="font-bold">{creator.points.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Win Rate:</span>
                                <span className="font-bold text-green-600">{creator.winRate}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Total Likes:</span>
                                <span className="font-bold">{creator.totalLikes}</span>
                              </div>
                            </div>
                            <Badge variant="outline" className="mt-3 text-xs">
                              {creator.badge}
                            </Badge>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Full Rankings Table */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Complete Rankings</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {leaderboardData.overall.map((creator) => (
                            <div key={creator.rank} className={`flex items-center justify-between p-4 rounded-lg ${
                              creator.rank <= 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50' : 'bg-gray-50'
                            }`}>
                              <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                                  creator.rank === 1 ? 'bg-yellow-500' :
                                  creator.rank === 2 ? 'bg-gray-400' :
                                  creator.rank === 3 ? 'bg-amber-600' :
                                  'bg-gray-300 text-gray-700'
                                }`}>
                                  {creator.rank}
                                </div>
                                <div className="text-2xl">{creator.avatar}</div>
                                <div>
                                  <div className="font-bold">{creator.username}</div>
                                  <div className="text-sm text-gray-600">{creator.badge}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-8 text-sm">
                                <div className="text-center">
                                  <div className="font-bold text-lg">{creator.points.toLocaleString()}</div>
                                  <div className="text-gray-600">Points</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold">{creator.challenges}</div>
                                  <div className="text-gray-600">Challenges</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold text-green-600">{creator.winRate}</div>
                                  <div className="text-gray-600">Win Rate</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold">{creator.totalLikes}</div>
                                  <div className="text-gray-600">Total Likes</div>
                                </div>
                                <Badge className={`${
                                  creator.tier === 'Diamond' ? 'bg-purple-100 text-purple-700' :
                                  creator.tier === 'Platinum' ? 'bg-gray-100 text-gray-700' :
                                  creator.tier === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                                  creator.tier === 'Silver' ? 'bg-gray-100 text-gray-600' :
                                  'bg-amber-100 text-amber-700'
                                }`}>
                                  {creator.tier}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Weekly Leaderboard */}
                {selectedLeaderboardCategory === "weekly" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold">This Week's Rising Stars</h3>
                      <div className="flex items-center gap-3">
                        <Badge className="bg-green-100 text-green-700">Week of Aug 4-10</Badge>
                        <Badge className="bg-red-100 text-red-700 animate-pulse">Live</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {leaderboardData.weekly.map((creator) => (
                        <Card key={creator.rank} className="overflow-hidden hover:shadow-lg transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                                  creator.rank === 1 ? 'bg-yellow-500' :
                                  creator.rank === 2 ? 'bg-gray-400' :
                                  creator.rank === 3 ? 'bg-amber-600' :
                                  'bg-gray-300 text-gray-700'
                                }`}>
                                  {creator.rank}
                                </div>
                                <div className="text-2xl">{creator.avatar}</div>
                                <div>
                                  <div className="font-bold">{creator.username}</div>
                                  <div className="text-sm text-gray-600">{creator.badge}</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700">
                                {creator.streak} streak
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="text-center bg-purple-50 rounded-lg p-3">
                                <div className="font-bold text-lg text-purple-600">{creator.points.toLocaleString()}</div>
                                <div className="text-gray-600">Weekly Points</div>
                              </div>
                              <div className="text-center bg-green-50 rounded-lg p-3">
                                <div className="font-bold text-lg text-green-600">{creator.winRate}</div>
                                <div className="text-gray-600">Win Rate</div>
                              </div>
                              <div className="text-center bg-blue-50 rounded-lg p-3">
                                <div className="font-bold text-blue-600">{creator.challenges}</div>
                                <div className="text-gray-600">Challenges</div>
                              </div>
                              <div className="text-center bg-orange-50 rounded-lg p-3">
                                <div className="font-bold text-orange-600">{creator.totalLikes}</div>
                                <div className="text-gray-600">Likes</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
                      <CardContent className="p-6">
                        <h4 className="font-bold mb-4">Weekly Challenge Rewards</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div className="bg-white rounded-lg p-4">
                            <div className="text-2xl mb-2">🏆</div>
                            <div className="font-bold">1st Place</div>
                            <div className="text-sm text-gray-600">$500 + Featured</div>
                          </div>
                          <div className="bg-white rounded-lg p-4">
                            <div className="text-2xl mb-2">🥈</div>
                            <div className="font-bold">2nd Place</div>
                            <div className="text-sm text-gray-600">$300 + Badge</div>
                          </div>
                          <div className="bg-white rounded-lg p-4">
                            <div className="text-2xl mb-2">🥉</div>
                            <div className="font-bold">3rd Place</div>
                            <div className="text-sm text-gray-600">$200 + Recognition</div>
                          </div>
                          <div className="bg-white rounded-lg p-4">
                            <div className="text-2xl mb-2">🎁</div>
                            <div className="font-bold">Top 10</div>
                            <div className="text-sm text-gray-600">Special Perks</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Top Challenges */}
                {selectedLeaderboardCategory === "challenges" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold">Most Popular Challenges</h3>
                      <div className="flex items-center gap-3">
                        <Badge className="bg-orange-100 text-orange-700">All Time Winners</Badge>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {leaderboardData.challenges.map((challenge) => (
                        <Card key={challenge.rank} className="overflow-hidden hover:shadow-lg transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                                  challenge.rank === 1 ? 'bg-yellow-500' :
                                  challenge.rank === 2 ? 'bg-gray-400' :
                                  challenge.rank === 3 ? 'bg-amber-600' :
                                  'bg-gray-300 text-gray-700'
                                }`}>
                                  {challenge.rank}
                                </div>
                                <div>
                                  <h4 className="font-bold text-lg">{challenge.challengeName}</h4>
                                  <div className="text-sm text-gray-600">Winner: {challenge.winner}</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700">
                                {challenge.prize} Prize
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div className="text-center bg-blue-50 rounded-lg p-3">
                                <div className="font-bold text-blue-600">{challenge.participants}</div>
                                <div className="text-gray-600">Participants</div>
                              </div>
                              <div className="text-center bg-red-50 rounded-lg p-3">
                                <div className="font-bold text-red-600">{challenge.totalLikes}</div>
                                <div className="text-gray-600">Total Likes</div>
                              </div>
                              <div className="text-center bg-purple-50 rounded-lg p-3">
                                <div className="font-bold text-purple-600">{challenge.duration}</div>
                                <div className="text-gray-600">Duration</div>
                              </div>
                              <div className="text-center bg-green-50 rounded-lg p-3">
                                <div className="font-bold text-green-600">{challenge.prize}</div>
                                <div className="text-gray-600">Prize Pool</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
                      <CardContent className="p-6">
                        <h4 className="font-bold mb-4">Challenge Success Metrics</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                          <div>
                            <div className="text-3xl font-bold text-green-600 mb-1">850K+</div>
                            <div className="text-sm text-gray-600">Total Participants</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">42M+</div>
                            <div className="text-sm text-gray-600">Total Engagement</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600 mb-1">$25K+</div>
                            <div className="text-sm text-gray-600">Prizes Awarded</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600 mb-1">94%</div>
                            <div className="text-sm text-gray-600">Satisfaction Rate</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      Follow Top Creators
                    </Button>
                    <Button variant="outline">
                      <Bell className="h-4 w-4 mr-2" />
                      Get Leaderboard Updates
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Leaderboard
                    </Button>
                    <Button className="bg-black text-white">
                      <Zap className="h-4 w-4 mr-2" />
                      Join Next Challenge
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Create Challenge Modal */}
        {showCreateChallengeModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Create Viral Fashion Challenge</h2>
                    <p className="text-gray-600">
                      Launch your own fashion challenge and build a community of creators around your unique vision
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowCreateChallengeModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Form */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Basic Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Star className="h-5 w-5 mr-2" />
                          Challenge Details
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Challenge Title *</label>
                          <input
                            type="text"
                            value={challengeFormData.title}
                            onChange={(e) => updateChallengeForm('title', e.target.value)}
                            placeholder="e.g., Sustainable Summer Style Challenge"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">Description *</label>
                          <textarea
                            value={challengeFormData.description}
                            onChange={(e) => updateChallengeForm('description', e.target.value)}
                            placeholder="Describe your challenge, what makes it unique, and what participants should showcase..."
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">Category</label>
                            <select
                              value={challengeFormData.category}
                              onChange={(e) => updateChallengeForm('category', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="streetwear">Streetwear</option>
                              <option value="vintage">Vintage</option>
                              <option value="luxury">Luxury</option>
                              <option value="sustainable">Sustainable</option>
                              <option value="minimalist">Minimalist</option>
                              <option value="maximalist">Maximalist</option>
                              <option value="business">Business Casual</option>
                              <option value="evening">Evening Wear</option>
                              <option value="accessories">Accessories</option>
                              <option value="seasonal">Seasonal</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-2">Difficulty Level</label>
                            <select
                              value={challengeFormData.difficulty}
                              onChange={(e) => updateChallengeForm('difficulty', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="Beginner">Beginner</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Advanced">Advanced</option>
                              <option value="Expert">Expert</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">Duration (Days)</label>
                            <select
                              value={challengeFormData.duration}
                              onChange={(e) => updateChallengeForm('duration', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="3">3 Days</option>
                              <option value="7">1 Week</option>
                              <option value="14">2 Weeks</option>
                              <option value="21">3 Weeks</option>
                              <option value="30">1 Month</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-2">Prize Pool ($)</label>
                            <select
                              value={challengeFormData.prizePool}
                              onChange={(e) => updateChallengeForm('prizePool', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="500">$500</option>
                              <option value="1000">$1,000</option>
                              <option value="2500">$2,500</option>
                              <option value="5000">$5,000</option>
                              <option value="10000">$10,000</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">Challenge Hashtag</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                              #
                            </span>
                            <input
                              type="text"
                              value={challengeFormData.hashtag}
                              onChange={(e) => updateChallengeForm('hashtag', e.target.value.replace(/[^a-zA-Z0-9]/g, ''))}
                              placeholder="sustainablesummer2025"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Required Items */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <ShoppingBag className="h-5 w-5 mr-2" />
                          Required Items
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Add required item (e.g., denim jacket, sneakers)"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  addRequiredItem(e.currentTarget.value);
                                  e.currentTarget.value = '';
                                }
                              }}
                            />
                            <Button
                              type="button"
                              onClick={(e) => {
                                const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                                addRequiredItem(input.value);
                                input.value = '';
                              }}
                            >
                              Add Item
                            </Button>
                          </div>

                          {challengeFormData.requiredItems.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {challengeFormData.requiredItems.map((item, index) => (
                                <Badge key={index} variant="outline" className="flex items-center gap-2">
                                  {item}
                                  <button
                                    onClick={() => removeRequiredItem(item)}
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    ✕
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Challenge Rules */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <FileText className="h-5 w-5 mr-2" />
                          Challenge Rules
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Add a rule (e.g., Must be original content, No brand logos visible)"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  addRule(e.currentTarget.value);
                                  e.currentTarget.value = '';
                                }
                              }}
                            />
                            <Button
                              type="button"
                              onClick={(e) => {
                                const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                                addRule(input.value);
                                input.value = '';
                              }}
                            >
                              Add Rule
                            </Button>
                          </div>

                          {challengeFormData.rules.length > 0 && (
                            <div className="space-y-2">
                              {challengeFormData.rules.map((rule, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                  <span className="text-sm">{index + 1}. {rule}</span>
                                  <button
                                    onClick={() => removeRule(rule)}
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    ✕
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sidebar with Preview and Tips */}
                  <div className="space-y-6">
                    {/* Challenge Preview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Eye className="h-5 w-5 mr-2" />
                          Preview
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-gradient-to-br from-black to-gray-800 text-white p-4 rounded-lg mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline" className="text-white border-white">
                              {challengeFormData.category}
                            </Badge>
                            <div className="flex items-center text-sm">
                              <Play className="h-4 w-4 mr-1" />
                              0 views
                            </div>
                          </div>
                          <h3 className="font-bold text-lg mb-2">
                            {challengeFormData.title || 'Challenge Title'}
                          </h3>
                          <p className="text-white/80 text-sm">
                            {challengeFormData.description || 'Challenge description will appear here...'}
                          </p>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Difficulty:</span>
                            <Badge variant="outline">{challengeFormData.difficulty}</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span>{challengeFormData.duration} days</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Prize Pool:</span>
                            <span className="font-bold text-green-600">${challengeFormData.prizePool}</span>
                          </div>
                          {challengeFormData.hashtag && (
                            <div className="flex justify-between">
                              <span>Hashtag:</span>
                              <span className="text-blue-600">#{challengeFormData.hashtag}</span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Success Tips */}
                    <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Lightbulb className="h-5 w-5 mr-2" />
                          Success Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-sm space-y-2">
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">💡</div>
                            <p>Clear, specific titles get 3x more participation</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">💡</div>
                            <p>Include 3-5 required items for best results</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">💡</div>
                            <p>7-14 day challenges have highest completion rates</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-1">💡</div>
                            <p>Unique hashtags help build community</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Challenge Analytics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <BarChart3 className="h-5 w-5 mr-2" />
                          Expected Impact
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 text-sm">
                          <div className="text-center bg-blue-50 rounded-lg p-3">
                            <div className="font-bold text-blue-600">5K-15K</div>
                            <div className="text-gray-600">Estimated Participants</div>
                          </div>
                          <div className="text-center bg-purple-50 rounded-lg p-3">
                            <div className="font-bold text-purple-600">2.5M+</div>
                            <div className="text-gray-600">Projected Reach</div>
                          </div>
                          <div className="text-center bg-green-50 rounded-lg p-3">
                            <div className="font-bold text-green-600">850K+</div>
                            <div className="text-gray-600">Expected Engagement</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex justify-between">
                    <div className="flex gap-3">
                      <Button variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview Challenge
                      </Button>
                      <Button variant="outline">
                        <Save className="h-4 w-4 mr-2" />
                        Save Draft
                      </Button>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setShowCreateChallengeModal(false)}>
                        Cancel
                      </Button>
                      <Button 
                        className="bg-black text-white"
                        onClick={submitChallenge}
                        disabled={!challengeFormData.title || !challengeFormData.description}
                      >
                        <Rocket className="h-4 w-4 mr-2" />
                        Launch Challenge
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Community Join Modal */}
        {showCommunityModal && selectedCommunity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-5xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Join {selectedCommunity.name} Community</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {selectedCommunity.community} members
                      </div>
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 mr-1" />
                        {selectedCommunity.geography}
                      </div>
                      <Badge className="bg-purple-100 text-purple-700">
                        {selectedCommunity.growth} growth
                      </Badge>
                    </div>
                    <p className="text-gray-600">
                      Connect with like-minded fashion enthusiasts who share your passion for {selectedCommunity.name.toLowerCase()}. 
                      Build meaningful relationships, share inspiration, and grow your style influence.
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowCommunityModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Community Info */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Community Overview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Globe className="h-5 w-5 mr-2" />
                            Community Overview
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            Active Community
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">{selectedCommunity.community}</div>
                            <div className="text-xs text-gray-600">Total Members</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">{selectedCommunity.growth}</div>
                            <div className="text-xs text-gray-600">Monthly Growth</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600 mb-1">847</div>
                            <div className="text-xs text-gray-600">Daily Posts</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-orange-600 mb-1">92%</div>
                            <div className="text-xs text-gray-600">Engagement Rate</div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                          <h3 className="font-medium mb-3">Community Characteristics:</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-gray-700 mb-2">Primary Focus:</p>
                              <p className="text-sm text-gray-600">{selectedCommunity.influence}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-700 mb-2">Geographic Reach:</p>
                              <p className="text-sm text-gray-600">{selectedCommunity.geography}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Community Features */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Star className="h-5 w-5 mr-2" />
                          What You'll Get as a Member
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                              1
                            </div>
                            <div>
                              <h4 className="font-medium mb-1">Exclusive Content Access</h4>
                              <p className="text-sm text-gray-600">Get first access to trend insights, styling tips, and member-only fashion content</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                            <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                              2
                            </div>
                            <div>
                              <h4 className="font-medium mb-1">Community Challenges</h4>
                              <p className="text-sm text-gray-600">Participate in exclusive community-only styling challenges with special rewards</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                            <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                              3
                            </div>
                            <div>
                              <h4 className="font-medium mb-1">Networking Opportunities</h4>
                              <p className="text-sm text-gray-600">Connect with influencers, designers, and fashion enthusiasts in your niche</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg">
                            <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                              4
                            </div>
                            <div>
                              <h4 className="font-medium mb-1">Early Access</h4>
                              <p className="text-sm text-gray-600">Be first to know about fashion drops, sales, and exclusive brand collaborations</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Community Guidelines */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Heart className="h-5 w-5 mr-2" />
                          Community Guidelines
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm">Share authentic, original fashion content and styling inspiration</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm">Support fellow community members with constructive feedback and encouragement</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm">Respect diverse style perspectives and cultural fashion expressions</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="text-green-500 mt-1">✓</div>
                            <p className="text-sm">Engage actively in discussions, challenges, and community events</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="text-red-500 mt-1">✗</div>
                            <p className="text-sm">No spam, self-promotion without value, or inappropriate content</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Recent Community Activity */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Activity className="h-5 w-5 mr-2" />
                          Recent Community Activity
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="text-2xl">👗</div>
                            <div>
                              <p className="text-sm font-medium">@fashionista_maya shared a vintage-inspired look</p>
                              <p className="text-xs text-gray-600">2 hours ago • 47 likes • 12 comments</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="text-2xl">🎨</div>
                            <div>
                              <p className="text-sm font-medium">Color palette challenge launched: "Autumn Minimalism"</p>
                              <p className="text-xs text-gray-600">5 hours ago • 128 participants • $500 prize pool</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="text-2xl">🏆</div>
                            <div>
                              <p className="text-sm font-medium">Weekly styling contest winner announced</p>
                              <p className="text-xs text-gray-600">1 day ago • Congrats to @stylestar_jin for the perfect streetwear mix</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sidebar with Community Stats and Actions */}
                  <div className="space-y-6">
                    {/* Membership Benefits */}
                    <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Crown className="h-5 w-5 mr-2" />
                          Member Benefits
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Community Badge</span>
                            <Badge className="bg-purple-100 text-purple-700">Premium</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Profile Boost</span>
                            <span className="text-sm font-bold text-green-600">+25%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Monthly Rewards</span>
                            <span className="text-sm font-bold">$50 Credits</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Exclusive Events</span>
                            <span className="text-sm font-bold text-blue-600">Access</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Top Community Members */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Top Members
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                            <div>
                              <div className="text-sm font-medium">@style_queen</div>
                              <div className="text-xs text-gray-600">2.4K posts • Community Leader</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                            <div>
                              <div className="text-sm font-medium">@trend_setter</div>
                              <div className="text-xs text-gray-600">1.8K posts • Style Innovator</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
                            <div>
                              <div className="text-sm font-medium">@fashion_guru</div>
                              <div className="text-xs text-gray-600">1.5K posts • Trendsetter</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Community Statistics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <BarChart3 className="h-5 w-5 mr-2" />
                          Community Stats
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 text-sm">
                          <div className="text-center bg-blue-50 rounded-lg p-3">
                            <div className="font-bold text-blue-600">1.2K+</div>
                            <div className="text-gray-600">Posts This Week</div>
                          </div>
                          <div className="text-center bg-green-50 rounded-lg p-3">
                            <div className="font-bold text-green-600">4.7K</div>
                            <div className="text-gray-600">Comments Today</div>
                          </div>
                          <div className="text-center bg-purple-50 rounded-lg p-3">
                            <div className="font-bold text-purple-600">89%</div>
                            <div className="text-gray-600">Member Satisfaction</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex justify-between">
                    <div className="flex gap-3">
                      <Button variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Browse Community
                      </Button>
                      <Button variant="outline">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Member Chat
                      </Button>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setShowCommunityModal(false)}>
                        Maybe Later
                      </Button>
                      <Button 
                        className="bg-purple-600 text-white"
                        onClick={confirmJoinCommunity}
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Join {selectedCommunity.name}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Advanced Analytics Dashboard Modal */}
        {showAnalyticsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-7xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Advanced Fashion Analytics Dashboard</h2>
                    <p className="text-gray-600">
                      Comprehensive real-time analytics for fashion trends, viral predictions, and cultural insights
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowAnalyticsModal(false)}
                  >
                    ✕
                  </Button>
                </div>

                {/* Analytics Navigation Tabs */}
                <div className="mb-6 border-b">
                  <div className="flex space-x-8">
                    {[
                      { id: "overview", label: "Overview", icon: BarChart3 },
                      { id: "trends", label: "Trend Velocity", icon: TrendingUp },
                      { id: "viral", label: "Viral Analysis", icon: Flame },
                      { id: "predictions", label: "Predictions", icon: Target },
                      { id: "geography", label: "Global Heatmap", icon: Globe },
                      { id: "influence", label: "Influencer Impact", icon: Users }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setSelectedAnalyticsTab(tab.id)}
                        className={`flex items-center gap-2 pb-3 px-1 border-b-2 transition-colors ${
                          selectedAnalyticsTab === tab.id
                            ? 'border-black text-black'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                  {/* Overview Tab */}
                  {selectedAnalyticsTab === "overview" && (
                    <div className="space-y-6">
                      {/* Key Metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <Card className="bg-gradient-to-r from-blue-50 to-blue-100">
                          <CardContent className="p-6 text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-2">847</div>
                            <div className="text-sm text-gray-600">Active Trends</div>
                            <div className="text-xs text-green-600 mt-1">+12% today</div>
                          </CardContent>
                        </Card>
                        <Card className="bg-gradient-to-r from-green-50 to-green-100">
                          <CardContent className="p-6 text-center">
                            <div className="text-3xl font-bold text-green-600 mb-2">23.4M</div>
                            <div className="text-sm text-gray-600">Data Points</div>
                            <div className="text-xs text-green-600 mt-1">+8% today</div>
                          </CardContent>
                        </Card>
                        <Card className="bg-gradient-to-r from-purple-50 to-purple-100">
                          <CardContent className="p-6 text-center">
                            <div className="text-3xl font-bold text-purple-600 mb-2">98.7%</div>
                            <div className="text-sm text-gray-600">Accuracy Rate</div>
                            <div className="text-xs text-green-600 mt-1">+0.3% today</div>
                          </CardContent>
                        </Card>
                        <Card className="bg-gradient-to-r from-orange-50 to-orange-100">
                          <CardContent className="p-6 text-center">
                            <div className="text-3xl font-bold text-orange-600 mb-2">4.2s</div>
                            <div className="text-sm text-gray-600">Update Speed</div>
                            <div className="text-xs text-green-600 mt-1">-0.1s today</div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Real-time Trend Feed */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center">
                              <Activity className="h-5 w-5 mr-2" />
                              Live Trend Feed
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                                <div>
                                  <div className="font-medium text-sm">🔥 Y2K Revival exploding</div>
                                  <div className="text-xs text-gray-600">+2,847% engagement in 2h</div>
                                </div>
                                <Badge className="bg-red-100 text-red-700">Viral</Badge>
                              </div>
                              
                              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                                <div>
                                  <div className="font-medium text-sm">📈 Cottagecore trending up</div>
                                  <div className="text-xs text-gray-600">+487% mentions today</div>
                                </div>
                                <Badge className="bg-orange-100 text-orange-700">Rising</Badge>
                              </div>

                              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                                <div>
                                  <div className="font-medium text-sm">💎 Luxury minimalism stable</div>
                                  <div className="text-xs text-gray-600">Consistent engagement</div>
                                </div>
                                <Badge className="bg-blue-100 text-blue-700">Stable</Badge>
                              </div>

                              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                                <div>
                                  <div className="font-medium text-sm">⚡ Neon colors emerging</div>
                                  <div className="text-xs text-gray-600">Early signals detected</div>
                                </div>
                                <Badge className="bg-yellow-100 text-yellow-700">Emerging</Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center">
                              <Target className="h-5 w-5 mr-2" />
                              AI Predictions
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="font-medium">Next Viral Trend</div>
                                  <Badge className="bg-purple-100 text-purple-700">97% confidence</Badge>
                                </div>
                                <div className="text-lg font-bold text-purple-600 mb-1">Sustainable Tech Wear</div>
                                <div className="text-sm text-gray-600">Predicted to go viral in 3-5 days</div>
                              </div>

                              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="font-medium">Color of the Month</div>
                                  <Badge className="bg-green-100 text-green-700">94% confidence</Badge>
                                </div>
                                <div className="text-lg font-bold text-green-600 mb-1">Digital Lavender</div>
                                <div className="text-sm text-gray-600">Expected peak: Next Tuesday</div>
                              </div>

                              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="font-medium">Platform Shift</div>
                                  <Badge className="bg-blue-100 text-blue-700">91% confidence</Badge>
                                </div>
                                <div className="text-lg font-bold text-blue-600 mb-1">TikTok → BeReal</div>
                                <div className="text-sm text-gray-600">Fashion content migration trend</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}

                  {/* Trend Velocity Tab */}
                  {selectedAnalyticsTab === "trends" && (
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <TrendingUp className="h-5 w-5 mr-2" />
                            Trend Acceleration Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="bg-gray-50 rounded-lg p-6 text-center mb-6">
                            <div className="text-6xl mb-4">📈</div>
                            <h3 className="text-xl font-semibold mb-2">Real-Time Velocity Tracking</h3>
                            <p className="text-gray-600">
                              Monitor how fast fashion trends spread across platforms and demographics
                            </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-4">
                              <h4 className="font-medium">Acceleration Leaders</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">Y2K Revival</div>
                                    <div className="text-xs text-gray-600">+847% in 24h</div>
                                  </div>
                                  <div className="text-red-600 font-bold">🚀</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">Corset Tops</div>
                                    <div className="text-xs text-gray-600">+423% in 24h</div>
                                  </div>
                                  <div className="text-orange-600 font-bold">📈</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">Chunky Sneakers</div>
                                    <div className="text-xs text-gray-600">+198% in 24h</div>
                                  </div>
                                  <div className="text-yellow-600 font-bold">⬆️</div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h4 className="font-medium">Platform Velocity</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">TikTok</div>
                                    <div className="text-xs text-gray-600">2.3x faster spread</div>
                                  </div>
                                  <div className="text-purple-600 font-bold">⚡</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">Instagram</div>
                                    <div className="text-xs text-gray-600">1.8x faster spread</div>
                                  </div>
                                  <div className="text-pink-600 font-bold">💫</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">Pinterest</div>
                                    <div className="text-xs text-gray-600">1.4x faster spread</div>
                                  </div>
                                  <div className="text-blue-600 font-bold">🌊</div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h4 className="font-medium">Viral Coefficients</h4>
                              <div className="space-y-3">
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-green-600">8.7x</div>
                                    <div className="text-xs text-gray-600">Average Viral Multiplier</div>
                                  </div>
                                </div>
                                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-3 rounded-lg">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-blue-600">4.2h</div>
                                    <div className="text-xs text-gray-600">Peak Velocity Time</div>
                                  </div>
                                </div>
                                <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-3 rounded-lg">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-purple-600">72%</div>
                                    <div className="text-xs text-gray-600">Cross-Platform Sync</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Viral Analysis Tab */}
                  {selectedAnalyticsTab === "viral" && (
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Flame className="h-5 w-5 mr-2" />
                            Viral Content Analysis Engine
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium mb-4">Viral Success Factors</h4>
                              <div className="space-y-4">
                                <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Visual Impact Score</span>
                                    <span className="text-red-600 font-bold">94%</span>
                                  </div>
                                  <div className="w-full bg-red-200 rounded-full h-2">
                                    <div className="bg-red-600 h-2 rounded-full" style={{width: '94%'}}></div>
                                  </div>
                                </div>

                                <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Trend Alignment</span>
                                    <span className="text-blue-600 font-bold">87%</span>
                                  </div>
                                  <div className="w-full bg-blue-200 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '87%'}}></div>
                                  </div>
                                </div>

                                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Shareability Index</span>
                                    <span className="text-green-600 font-bold">91%</span>
                                  </div>
                                  <div className="w-full bg-green-200 rounded-full h-2">
                                    <div className="bg-green-600 h-2 rounded-full" style={{width: '91%'}}></div>
                                  </div>
                                </div>

                                <div className="p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Timing Optimization</span>
                                    <span className="text-purple-600 font-bold">83%</span>
                                  </div>
                                  <div className="w-full bg-purple-200 rounded-full h-2">
                                    <div className="bg-purple-600 h-2 rounded-full" style={{width: '83%'}}></div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-4">Current Viral Content</h4>
                              <div className="space-y-4">
                                <div className="border rounded-lg p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="font-medium">@fashionista_maya</div>
                                    <Badge className="bg-red-100 text-red-700">🔥 Viral</Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">Y2K mixed with sustainable materials</div>
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="text-center">
                                      <div className="font-bold text-blue-600">2.3M</div>
                                      <div className="text-gray-600">Views</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-green-600">847K</div>
                                      <div className="text-gray-600">Likes</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-purple-600">156K</div>
                                      <div className="text-gray-600">Shares</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="border rounded-lg p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="font-medium">@streetstyle_king</div>
                                    <Badge className="bg-orange-100 text-orange-700">📈 Rising</Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">Oversized blazers with vintage tees</div>
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="text-center">
                                      <div className="font-bold text-blue-600">1.1M</div>
                                      <div className="text-gray-600">Views</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-green-600">423K</div>
                                      <div className="text-gray-600">Likes</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-purple-600">89K</div>
                                      <div className="text-gray-600">Shares</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="border rounded-lg p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="font-medium">@minimalist_chic</div>
                                    <Badge className="bg-yellow-100 text-yellow-700">⚡ Emerging</Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">Monochrome capsule wardrobe</div>
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="text-center">
                                      <div className="font-bold text-blue-600">567K</div>
                                      <div className="text-gray-600">Views</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-green-600">234K</div>
                                      <div className="text-gray-600">Likes</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-purple-600">45K</div>
                                      <div className="text-gray-600">Shares</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Predictions Tab */}
                  {selectedAnalyticsTab === "predictions" && (
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Target className="h-5 w-5 mr-2" />
                            AI Fashion Predictions
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                              <h4 className="font-medium mb-4">Next Week Predictions</h4>
                              <div className="space-y-4">
                                <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-l-4 border-purple-500">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="font-medium">Sustainable Tech Wear</div>
                                    <Badge className="bg-purple-100 text-purple-700">97% confidence</Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">
                                    Eco-friendly materials combined with tech aesthetics will dominate social feeds
                                  </div>
                                  <div className="grid grid-cols-3 gap-4 text-xs">
                                    <div>
                                      <div className="font-bold text-green-600">+2,400%</div>
                                      <div className="text-gray-600">Expected growth</div>
                                    </div>
                                    <div>
                                      <div className="font-bold text-blue-600">3-5 days</div>
                                      <div className="text-gray-600">Time to viral</div>
                                    </div>
                                    <div>
                                      <div className="font-bold text-purple-600">Gen Z</div>
                                      <div className="text-gray-600">Primary adopters</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-l-4 border-green-500">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="font-medium">Digital Lavender Color</div>
                                    <Badge className="bg-green-100 text-green-700">94% confidence</Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">
                                    Soft purple with digital undertones will be the color of the month
                                  </div>
                                  <div className="grid grid-cols-3 gap-4 text-xs">
                                    <div>
                                      <div className="font-bold text-green-600">+1,800%</div>
                                      <div className="text-gray-600">Expected growth</div>
                                    </div>
                                    <div>
                                      <div className="font-bold text-blue-600">5-7 days</div>
                                      <div className="text-gray-600">Time to peak</div>
                                    </div>
                                    <div>
                                      <div className="font-bold text-purple-600">All ages</div>
                                      <div className="text-gray-600">Universal appeal</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-l-4 border-blue-500">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="font-medium">Platform Migration Trend</div>
                                    <Badge className="bg-blue-100 text-blue-700">91% confidence</Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">
                                    Fashion content will start migrating from TikTok to emerging platforms
                                  </div>
                                  <div className="grid grid-cols-3 gap-4 text-xs">
                                    <div>
                                      <div className="font-bold text-green-600">+400%</div>
                                      <div className="text-gray-600">New platform growth</div>
                                    </div>
                                    <div>
                                      <div className="font-bold text-blue-600">7-10 days</div>
                                      <div className="text-gray-600">Migration timeline</div>
                                    </div>
                                    <div>
                                      <div className="font-bold text-purple-600">Influencers</div>
                                      <div className="text-gray-600">Leading adopters</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-4">Prediction Accuracy</h4>
                              <div className="space-y-4">
                                <div className="text-center bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
                                  <div className="text-4xl font-bold text-green-600 mb-2">98.7%</div>
                                  <div className="text-sm text-gray-600">Overall Accuracy</div>
                                  <div className="text-xs text-green-600 mt-1">+0.3% this month</div>
                                </div>

                                <div className="space-y-3">
                                  <div className="text-center bg-blue-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-blue-600">847</div>
                                    <div className="text-xs text-gray-600">Successful Predictions</div>
                                  </div>
                                  <div className="text-center bg-purple-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-purple-600">12</div>
                                    <div className="text-xs text-gray-600">Missed Predictions</div>
                                  </div>
                                  <div className="text-center bg-orange-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-600">2.1x</div>
                                    <div className="text-xs text-gray-600">ROI Improvement</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Geography Tab */}
                  {selectedAnalyticsTab === "geography" && (
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Globe className="h-5 w-5 mr-2" />
                            Global Fashion Heatmap
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="bg-gray-50 rounded-lg p-6 text-center mb-6">
                            <div className="text-6xl mb-4">🌍</div>
                            <h3 className="text-xl font-semibold mb-2">Real-Time Global Fashion Monitoring</h3>
                            <p className="text-gray-600">
                              Track fashion trends across 195 countries in real-time
                            </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                              <h4 className="font-medium mb-4">Top Fashion Cities</h4>
                              <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">🇺🇸 New York</div>
                                    <div className="text-xs text-gray-600">Fashion Capital</div>
                                  </div>
                                  <div className="text-yellow-600 font-bold">🥇</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">🇫🇷 Paris</div>
                                    <div className="text-xs text-gray-600">Luxury Hub</div>
                                  </div>
                                  <div className="text-gray-600 font-bold">🥈</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">🇮🇹 Milan</div>
                                    <div className="text-xs text-gray-600">Design Center</div>
                                  </div>
                                  <div className="text-orange-600 font-bold">🥉</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">🇬🇧 London</div>
                                    <div className="text-xs text-gray-600">Street Style</div>
                                  </div>
                                  <div className="text-blue-600 font-bold">4th</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">🇯🇵 Tokyo</div>
                                    <div className="text-xs text-gray-600">Innovation</div>
                                  </div>
                                  <div className="text-purple-600 font-bold">5th</div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-4">Regional Hotspots</h4>
                              <div className="space-y-3">
                                <div className="p-3 bg-red-50 rounded-lg">
                                  <div className="font-medium text-sm mb-1">🔥 North America</div>
                                  <div className="text-xs text-gray-600 mb-2">Y2K Revival + Tech Wear</div>
                                  <div className="text-red-600 font-bold">+2,847% growth</div>
                                </div>
                                <div className="p-3 bg-blue-50 rounded-lg">
                                  <div className="font-medium text-sm mb-1">🌊 Europe</div>
                                  <div className="text-xs text-gray-600 mb-2">Sustainable Luxury</div>
                                  <div className="text-blue-600 font-bold">+1,423% growth</div>
                                </div>
                                <div className="p-3 bg-purple-50 rounded-lg">
                                  <div className="font-medium text-sm mb-1">⚡ Asia Pacific</div>
                                  <div className="text-xs text-gray-600 mb-2">Digital Fashion</div>
                                  <div className="text-purple-600 font-bold">+987% growth</div>
                                </div>
                                <div className="p-3 bg-green-50 rounded-lg">
                                  <div className="font-medium text-sm mb-1">🌱 South America</div>
                                  <div className="text-xs text-gray-600 mb-2">Colorful Maximalism</div>
                                  <div className="text-green-600 font-bold">+654% growth</div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-4">Platform Distribution</h4>
                              <div className="space-y-3">
                                <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="font-medium text-sm">TikTok</span>
                                    <span className="text-purple-600 font-bold">45%</span>
                                  </div>
                                  <div className="w-full bg-purple-200 rounded-full h-2">
                                    <div className="bg-purple-600 h-2 rounded-full" style={{width: '45%'}}></div>
                                  </div>
                                </div>

                                <div className="p-3 bg-gradient-to-r from-pink-50 to-red-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="font-medium text-sm">Instagram</span>
                                    <span className="text-pink-600 font-bold">32%</span>
                                  </div>
                                  <div className="w-full bg-pink-200 rounded-full h-2">
                                    <div className="bg-pink-600 h-2 rounded-full" style={{width: '32%'}}></div>
                                  </div>
                                </div>

                                <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="font-medium text-sm">Pinterest</span>
                                    <span className="text-blue-600 font-bold">13%</span>
                                  </div>
                                  <div className="w-full bg-blue-200 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '13%'}}></div>
                                  </div>
                                </div>

                                <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="font-medium text-sm">Others</span>
                                    <span className="text-green-600 font-bold">10%</span>
                                  </div>
                                  <div className="w-full bg-green-200 rounded-full h-2">
                                    <div className="bg-green-600 h-2 rounded-full" style={{width: '10%'}}></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Influencer Impact Tab */}
                  {selectedAnalyticsTab === "influence" && (
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Users className="h-5 w-5 mr-2" />
                            Influencer Impact Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium mb-4">Top Fashion Influencers</h4>
                              <div className="space-y-4">
                                <div className="p-4 border rounded-lg">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                                      <div>
                                        <div className="font-medium">@fashionista_maya</div>
                                        <div className="text-xs text-gray-600">2.4M followers</div>
                                      </div>
                                    </div>
                                    <Badge className="bg-yellow-100 text-yellow-700">Trendsetter</Badge>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="text-center">
                                      <div className="font-bold text-blue-600">847</div>
                                      <div className="text-gray-600">Influence Score</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-green-600">23.4%</div>
                                      <div className="text-gray-600">Engagement Rate</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-purple-600">12</div>
                                      <div className="text-gray-600">Viral Posts</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="p-4 border rounded-lg">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold">2</div>
                                      <div>
                                        <div className="font-medium">@streetstyle_king</div>
                                        <div className="text-xs text-gray-600">1.8M followers</div>
                                      </div>
                                    </div>
                                    <Badge className="bg-blue-100 text-blue-700">Style Icon</Badge>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="text-center">
                                      <div className="font-bold text-blue-600">723</div>
                                      <div className="text-gray-600">Influence Score</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-green-600">19.8%</div>
                                      <div className="text-gray-600">Engagement Rate</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-purple-600">8</div>
                                      <div className="text-gray-600">Viral Posts</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="p-4 border rounded-lg">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
                                      <div>
                                        <div className="font-medium">@minimalist_chic</div>
                                        <div className="text-xs text-gray-600">1.5M followers</div>
                                      </div>
                                    </div>
                                    <Badge className="bg-green-100 text-green-700">Rising Star</Badge>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2 text-xs">
                                    <div className="text-center">
                                      <div className="font-bold text-blue-600">654</div>
                                      <div className="text-gray-600">Influence Score</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-green-600">21.2%</div>
                                      <div className="text-gray-600">Engagement Rate</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="font-bold text-purple-600">6</div>
                                      <div className="text-gray-600">Viral Posts</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-4">Influence Metrics</h4>
                              <div className="space-y-4">
                                <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                                  <div className="text-center">
                                    <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
                                    <div className="text-sm text-gray-600">Tracked Influencers</div>
                                    <div className="text-xs text-green-600 mt-1">+1,247 this month</div>
                                  </div>
                                </div>

                                <div className="space-y-3">
                                  <div>
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm font-medium">Trend Creation Rate</span>
                                      <span className="text-green-600 font-bold">87%</span>
                                    </div>
                                    <div className="w-full bg-green-200 rounded-full h-2">
                                      <div className="bg-green-600 h-2 rounded-full" style={{width: '87%'}}></div>
                                    </div>
                                  </div>

                                  <div>
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm font-medium">Viral Success Rate</span>
                                      <span className="text-purple-600 font-bold">73%</span>
                                    </div>
                                    <div className="w-full bg-purple-200 rounded-full h-2">
                                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '73%'}}></div>
                                    </div>
                                  </div>

                                  <div>
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm font-medium">Cross-Platform Reach</span>
                                      <span className="text-blue-600 font-bold">94%</span>
                                    </div>
                                    <div className="w-full bg-blue-200 rounded-full h-2">
                                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '94%'}}></div>
                                    </div>
                                  </div>

                                  <div>
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm font-medium">Brand Partnership ROI</span>
                                      <span className="text-orange-600 font-bold">312%</span>
                                    </div>
                                    <div className="w-full bg-orange-200 rounded-full h-2">
                                      <div className="bg-orange-600 h-2 rounded-full" style={{width: '100%'}}></div>
                                    </div>
                                  </div>
                                </div>

                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-purple-600 mb-1">8.7x</div>
                                    <div className="text-sm text-gray-600">Average Viral Multiplier</div>
                                    <div className="text-xs text-green-600 mt-1">When influencers adopt trends</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex justify-between">
                    <div className="flex gap-3">
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>
                      <Button variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Dashboard
                      </Button>
                      <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Customize
                      </Button>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setShowAnalyticsModal(false)}>
                        Close
                      </Button>
                      <Button className="bg-black text-white">
                        <Bell className="h-4 w-4 mr-2" />
                        Set Alerts
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Trend Radar Details Modal */}
        {showTrendRadarDetails && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Trend Radar Intelligence System</h2>
                    <p className="text-gray-600">
                      Advanced AI-powered trend detection and analysis platform providing real-time fashion intelligence
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowTrendRadarDetails(false)}
                  >
                    ✕
                  </Button>
                </div>

                {/* Progress Indicator */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      {[1, 2, 3, 4].map((step) => (
                        <div key={step} className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            step <= trendRadarDetailsStep 
                              ? 'bg-black text-white' 
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {step}
                          </div>
                          {step < 4 && (
                            <div className={`w-16 h-1 mx-2 ${
                              step < trendRadarDetailsStep ? 'bg-black' : 'bg-gray-200'
                            }`} />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="text-sm text-gray-600">
                      Step {trendRadarDetailsStep} of 4
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {trendRadarDetailsStep === 1 && "System Overview & Capabilities"}
                    {trendRadarDetailsStep === 2 && "Real-Time Detection Features"}
                    {trendRadarDetailsStep === 3 && "AI Intelligence Infrastructure"}
                    {trendRadarDetailsStep === 4 && "Professional Analytics Platform"}
                  </div>
                </div>

                {/* Step 1: System Overview */}
                {trendRadarDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Rocket className="w-5 h-5 mr-2 text-black" />
                            System Overview
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Core Capabilities</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-gray-700">Real-time Detection</span>
                                <span className="text-black font-bold">99.7% Accuracy</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-700">Global Coverage</span>
                                <span className="text-black font-bold">195 Countries</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-700">Platform Integration</span>
                                <span className="text-black font-bold">127 Sources</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-700">Processing Speed</span>
                                <span className="text-black font-bold">4.2 Seconds</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-gray-50 border border-gray-300 rounded">
                            <h4 className="font-medium text-black mb-3">Monitoring Sources</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {['TikTok', 'Instagram', 'Pinterest', 'Twitter', 'YouTube', 'Reddit', 'Discord', 'WeChat'].map((platform, index) => (
                                <Badge key={index} className="bg-white border border-black text-black text-xs">
                                  {platform}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <BarChart3 className="w-5 h-5 mr-2 text-black" />
                            Performance Metrics
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                              <div className="text-2xl font-bold text-black">847</div>
                              <div className="text-xs text-gray-600">Trends Tracked</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                              <div className="text-2xl font-bold text-black">23.4M</div>
                              <div className="text-xs text-gray-600">Data Points</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                              <div className="text-2xl font-bold text-black">98.7%</div>
                              <div className="text-xs text-gray-600">Accuracy Rate</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                              <div className="text-2xl font-bold text-black">156K</div>
                              <div className="text-xs text-gray-600">Active Users</div>
                            </div>
                          </div>

                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Success Metrics</h4>
                            <div className="space-y-2">
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Prediction Accuracy</span>
                                  <span className="text-black font-bold">94%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '94%'}}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Early Detection</span>
                                  <span className="text-black font-bold">87%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '87%'}}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Global Coverage</span>
                                  <span className="text-black font-bold">91%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '91%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}

                {/* Step 2: Real-Time Detection Features */}
                {trendRadarDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Activity className="w-5 h-5 mr-2 text-black" />
                            Live Detection
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Current Trends</h4>
                            <div className="space-y-2">
                              <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                                <div className="font-medium text-black">Y2K Revival</div>
                                <div className="text-xs text-gray-600">+347% growth</div>
                              </div>
                              <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                                <div className="font-medium text-black">Sustainable Tech</div>
                                <div className="text-xs text-gray-600">+289% growth</div>
                              </div>
                              <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                                <div className="font-medium text-black">Gender-Fluid Fashion</div>
                                <div className="text-xs text-gray-600">+234% growth</div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Velocity Tracking</h4>
                            <div className="text-center">
                              <div className="text-3xl font-bold text-black">4.2s</div>
                              <div className="text-xs text-gray-600">Average Detection Time</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Globe className="w-5 h-5 mr-2 text-black" />
                            Global Monitoring
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Regional Hotspots</h4>
                            <div className="space-y-2">
                              {[
                                { region: 'Seoul', trend: 'K-Fashion', growth: '+156%' },
                                { region: 'Tokyo', trend: 'Harajuku Revival', growth: '+234%' },
                                { region: 'Milan', trend: 'Neo-Classic', growth: '+189%' },
                                { region: 'New York', trend: 'Street Luxe', growth: '+267%' }
                              ].map((hotspot, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-300 rounded">
                                  <div>
                                    <div className="font-medium text-black">{hotspot.region}</div>
                                    <div className="text-xs text-gray-600">{hotspot.trend}</div>
                                  </div>
                                  <div className="text-black font-bold text-sm">{hotspot.growth}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Zap className="w-5 h-5 mr-2 text-black" />
                            Viral Prediction
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">AI Predictions</h4>
                            <div className="space-y-3">
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Viral Probability</span>
                                  <span className="text-black font-bold">94%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '94%'}}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Growth Potential</span>
                                  <span className="text-black font-bold">87%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '87%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Next Viral Trend</h4>
                            <div className="text-center">
                              <div className="text-lg font-bold text-black">2-3 Days</div>
                              <div className="text-xs text-gray-600">Estimated Time to Viral</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}

                {/* Step 3: AI Intelligence Infrastructure */}
                {trendRadarDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Target className="w-5 h-5 mr-2 text-black" />
                            AI Processing Engine
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Machine Learning Models</h4>
                            <div className="space-y-3">
                              {[
                                { model: 'Computer Vision', accuracy: '97%', status: 'Active' },
                                { model: 'Natural Language Processing', accuracy: '94%', status: 'Active' },
                                { model: 'Predictive Analytics', accuracy: '91%', status: 'Active' },
                                { model: 'Sentiment Analysis', accuracy: '89%', status: 'Active' }
                              ].map((model, index) => (
                                <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-black">{model.model}</span>
                                    <Badge className="bg-white border border-black text-black text-xs">
                                      {model.status}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-700">Accuracy</span>
                                    <span className="text-black font-bold">{model.accuracy}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Processing Power</h4>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="text-center">
                                <div className="text-2xl font-bold text-black">847</div>
                                <div className="text-xs text-gray-600">GPU Cores</div>
                              </div>
                              <div className="text-center">
                                <div className="text-2xl font-bold text-black">2.3TB</div>
                                <div className="text-xs text-gray-600">Memory</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Lightbulb className="w-5 h-5 mr-2 text-black" />
                            Intelligence Features
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Advanced Capabilities</h4>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-black rounded-full"></div>
                                <span className="text-sm text-gray-700">Pattern Recognition</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-black rounded-full"></div>
                                <span className="text-sm text-gray-700">Anomaly Detection</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-black rounded-full"></div>
                                <span className="text-sm text-gray-700">Trend Correlation</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-black rounded-full"></div>
                                <span className="text-sm text-gray-700">Behavioral Analysis</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-black rounded-full"></div>
                                <span className="text-sm text-gray-700">Predictive Modeling</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-gray-50 border border-gray-300 rounded">
                            <h4 className="font-medium text-black mb-3">Data Processing</h4>
                            <div className="grid grid-cols-2 gap-3 text-center">
                              <div>
                                <div className="text-lg font-bold text-black">23.4M</div>
                                <div className="text-xs text-gray-600">Posts/Day</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">847K</div>
                                <div className="text-xs text-gray-600">Images/Hour</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">156</div>
                                <div className="text-xs text-gray-600">Languages</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">99.7%</div>
                                <div className="text-xs text-gray-600">Uptime</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Analytics Platform */}
                {trendRadarDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <BarChart3 className="w-5 h-5 mr-2 text-black" />
                            Analytics Dashboard
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Key Metrics</h4>
                            <div className="space-y-3">
                              <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                <div className="text-xl font-bold text-black">94.8%</div>
                                <div className="text-xs text-gray-600">Success Rate</div>
                              </div>
                              <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                <div className="text-xl font-bold text-black">2.3M</div>
                                <div className="text-xs text-gray-600">Users Served</div>
                              </div>
                              <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                <div className="text-xl font-bold text-black">847K</div>
                                <div className="text-xs text-gray-600">Predictions Made</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Users className="w-5 h-5 mr-2 text-black" />
                            User Insights
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">User Engagement</h4>
                            <div className="space-y-2">
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Daily Active Users</span>
                                  <span className="text-black font-bold">89%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '89%'}}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Feature Adoption</span>
                                  <span className="text-black font-bold">76%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '76%'}}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-700">Satisfaction Score</span>
                                  <span className="text-black font-bold">92%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{width: '92%'}}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Star className="w-5 h-5 mr-2 text-black" />
                            Platform Impact
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Business Outcomes</h4>
                            <div className="space-y-2">
                              <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                                <div className="font-medium text-black">Revenue Growth</div>
                                <div className="text-xs text-gray-600">+234% increase</div>
                              </div>
                              <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                                <div className="font-medium text-black">Market Prediction</div>
                                <div className="text-xs text-gray-600">94% accuracy</div>
                              </div>
                              <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                                <div className="font-medium text-black">Time to Market</div>
                                <div className="text-xs text-gray-600">67% reduction</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="mt-6 p-6 bg-white border-2 border-black rounded">
                      <h3 className="text-xl font-bold text-black mb-4">Ready to Launch Advanced Trend Detection</h3>
                      <p className="text-gray-600 mb-4">
                        Experience the power of AI-driven fashion intelligence with real-time trend detection, 
                        predictive analytics, and comprehensive market insights.
                      </p>
                      <div className="flex gap-3">
                        <Button className="bg-black text-white">
                          <Rocket className="h-4 w-4 mr-2" />
                          Activate Trend Radar
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Download className="h-4 w-4 mr-2" />
                          Download Report
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="mt-8 pt-6 border-t flex justify-between">
                  <Button 
                    variant="outline" 
                    onClick={() => trendRadarDetailsStep > 1 && setTrendRadarDetailsStep(trendRadarDetailsStep - 1)}
                    disabled={trendRadarDetailsStep === 1}
                    className="border-black text-black"
                  >
                    Previous Step
                  </Button>
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowTrendRadarDetails(false)}
                      className="border-black text-black"
                    >
                      Close
                    </Button>
                    <Button 
                      onClick={() => trendRadarDetailsStep < 4 && setTrendRadarDetailsStep(trendRadarDetailsStep + 1)}
                      disabled={trendRadarDetailsStep === 4}
                      className="bg-black text-white"
                    >
                      {trendRadarDetailsStep === 4 ? 'Complete' : 'Next Step'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}