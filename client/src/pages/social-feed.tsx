import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Camera, 
  Users, 
  Trophy, 
  Zap, 
  Crown, 
  Flame,
  Star,
  Eye,
  Play,
  Volume2,
  Bookmark,
  MoreHorizontal,
  Gift,
  ShoppingBag,
  TrendingUp,
  Globe,
  MapPin,
  Calendar,
  Clock,
  Filter,
  Search,
  Send,
  Plus,
  Video,
  Mic,
  ImageIcon,
  Sparkles,
  Target,
  Award,
  ThumbsUp,
  Repeat,
  ExternalLink,
  Settings,
  Bell,
  Coins,
  Bot,
  Palette,
  Wand2,
  Lightbulb,
  Coffee,
  Music,
  Headphones,
  Radio,
  Rss,
  Wifi,
  Smartphone,
  Monitor,
  Handshake,
  CheckCircle,
  Shield,
  DollarSign,
  ChevronRight,
  GraduationCap,
  Brain,
  Cpu,
  BarChart3
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function SocialFeed() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isPosting, setIsPosting] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("feed");
  const [liveViewers, setLiveViewers] = useState(23847);
  const [aiRecommendationsOpen, setAiRecommendationsOpen] = useState(false);
  const [styleStudioOpen, setStyleStudioOpen] = useState(false);
  const [liveStreamOpen, setLiveStreamOpen] = useState(false);
  const [pollVoteOpen, setPollVoteOpen] = useState(false);
  const [selectedPoll, setSelectedPoll] = useState<any>(null);
  const [virtualEventOpen, setVirtualEventOpen] = useState(false);
  const [collaborationOpen, setCollaborationOpen] = useState(false);
  const [liveStreamDetailsOpen, setLiveStreamDetailsOpen] = useState(false);
  const [selectedLiveStream, setSelectedLiveStream] = useState<any>(null);
  const [liveStreamDetailsStep, setLiveStreamDetailsStep] = useState(1);
  const [shopLookDetailsOpen, setShopLookDetailsOpen] = useState(false);
  const [selectedOutfit, setSelectedOutfit] = useState<any>(null);
  const [shopLookDetailsStep, setShopLookDetailsStep] = useState(1);
  const [isTryOnDetailsModalOpen, setIsTryOnDetailsModalOpen] = useState(false);
  const [tryOnDetailsStep, setTryOnDetailsStep] = useState(1);
  const [isSendGiftDetailsModalOpen, setIsSendGiftDetailsModalOpen] = useState(false);
  const [sendGiftDetailsStep, setSendGiftDetailsStep] = useState(1);
  const [isJoinNowDetailsModalOpen, setIsJoinNowDetailsModalOpen] = useState(false);
  const [joinNowDetailsStep, setJoinNowDetailsStep] = useState(1);
  const [isJoinStreamDetailsModalOpen, setIsJoinStreamDetailsModalOpen] = useState(false);
  const [joinStreamDetailsStep, setJoinStreamDetailsStep] = useState(1);
  const [isJoinEventDetailsModalOpen, setIsJoinEventDetailsModalOpen] = useState(false);
  const [joinEventDetailsStep, setJoinEventDetailsStep] = useState(1);
  const [isApplyNowDetailsModalOpen, setIsApplyNowDetailsModalOpen] = useState(false);
  const [applyNowDetailsStep, setApplyNowDetailsStep] = useState(1);
  const [isShareStyleDetailsModalOpen, setIsShareStyleDetailsModalOpen] = useState(false);
  const [shareStyleDetailsStep, setShareStyleDetailsStep] = useState(1);
  const [isAiInsightsDetailsModalOpen, setIsAiInsightsDetailsModalOpen] = useState(false);
  const [aiInsightsDetailsStep, setAiInsightsDetailsStep] = useState(1);
  const [aiInsights, setAiInsights] = useState({
    personalizedTrends: [],
    styleRecommendations: [],
    colorPalette: [],
    brandSuggestions: []
  });

  // Real-time features simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => prev + Math.floor(Math.random() * 100) - 50);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const { data: feedData, isLoading } = useQuery({
    queryKey: ["/api/social-feed"],
    enabled: isAuthenticated,
  });

  const { data: trendingInfluencers } = useQuery({
    queryKey: ["/api/trending-influencers"],
    enabled: isAuthenticated,
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      return apiRequest("POST", "/api/social-feed", postData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/social-feed"] });
      setIsPosting(false);
      toast({
        title: "Post shared successfully!",
        description: "Your style inspiration is now live.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to share post.",
        variant: "destructive",
      });
    },
  });

  const likePostMutation = useMutation({
    mutationFn: async (postId: number) => {
      return apiRequest("POST", `/api/social-feed/${postId}/like`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/social-feed"] });
    },
  });

  // Enhanced mock data with more engaging features
  const liveStreams = [
    {
      id: 1,
      creator: "Isabella Rodriguez",
      title: "Live Styling Session: Spring 2024 Trends",
      viewers: 12847,
      duration: "45:23",
      thumbnail: "/api/placeholder/300/200",
      tags: ["#LiveStyling", "#SpringTrends", "#Interactive"],
      isLive: true
    },
    {
      id: 2,
      creator: "Marcus Chen",
      title: "Sustainable Fashion Haul & Try-On",
      viewers: 8934,
      duration: "32:15",
      thumbnail: "/api/placeholder/300/200",
      tags: ["#SustainableFashion", "#TryOn", "#Eco"],
      isLive: true
    },
    {
      id: 3,
      creator: "Sophia Laurent",
      title: "Behind the Scenes: Paris Fashion Week",
      viewers: 15623,
      duration: "1:12:45",
      thumbnail: "/api/placeholder/300/200",
      tags: ["#ParisFashionWeek", "#BehindTheScenes", "#Luxury"],
      isLive: false
    }
  ];

  const virtualEvents = [
    {
      id: 1,
      title: "Digital Fashion Week Milano",
      date: "March 15-20, 2024",
      attendees: 45623,
      type: "Fashion Week",
      featured: true,
      price: "Free",
      thumbnail: "/api/placeholder/400/200"
    },
    {
      id: 2,
      title: "Sustainable Style Masterclass",
      date: "March 22, 2024",
      attendees: 12847,
      type: "Workshop",
      featured: false,
      price: "$29",
      thumbnail: "/api/placeholder/400/200"
    },
    {
      id: 3,
      title: "AI Fashion Design Challenge",
      date: "March 25-30, 2024",
      attendees: 8934,
      type: "Competition",
      featured: false,
      price: "Free",
      thumbnail: "/api/placeholder/400/200"
    }
  ];

  const stylePolls = [
    {
      id: 1,
      creator: "FashionWeek Official",
      question: "Which trend will dominate Spring 2024?",
      options: [
        { text: "Oversized Blazers", votes: 34567, percentage: 45 },
        { text: "Midi Skirts", votes: 23456, percentage: 30 },
        { text: "Statement Sleeves", votes: 19234, percentage: 25 }
      ],
      totalVotes: 77257,
      endsIn: "2d 14h"
    },
    {
      id: 2,
      creator: "StyleGuru",
      question: "Best sustainable fabric choice?",
      options: [
        { text: "Organic Cotton", votes: 12456, percentage: 40 },
        { text: "Recycled Polyester", votes: 9876, percentage: 32 },
        { text: "Hemp", votes: 8734, percentage: 28 }
      ],
      totalVotes: 31066,
      endsIn: "5d 3h"
    }
  ];

  const aiRecommendationsData = {
    personalizedTrends: [
      { trend: "Cottagecore Aesthetics", match: 95, reason: "Based on your love for vintage pieces" },
      { trend: "Tech-Wear Fusion", match: 87, reason: "Aligns with your minimalist style" },
      { trend: "Sustainable Luxury", match: 92, reason: "Matches your ethical fashion choices" }
    ],
    styleRecommendations: [
      { item: "Oversized Linen Blazer", confidence: 94, brand: "Eileen Fisher", price: "$268" },
      { item: "High-Waisted Wide Leg Jeans", confidence: 89, brand: "Everlane", price: "$88" },
      { item: "Minimalist Gold Jewelry", confidence: 96, brand: "Mejuri", price: "$125" }
    ],
    colorPalette: [
      { color: "#8B7355", name: "Warm Taupe", compatibility: 98 },
      { color: "#2C5530", name: "Forest Green", compatibility: 94 },
      { color: "#F5F5DC", name: "Cream", compatibility: 91 },
      { color: "#8B4513", name: "Cognac", compatibility: 87 }
    ],
    brandSuggestions: [
      { brand: "Ganni", match: 96, reason: "Playful yet sophisticated aesthetic" },
      { brand: "Totême", match: 93, reason: "Minimalist luxury appeal" },
      { brand: "Staud", match: 89, reason: "Modern feminine designs" }
    ]
  };

  const collaborationRequests = [
    {
      id: 1,
      brand: "Stella McCartney",
      type: "Sustainable Campaign",
      budget: "$5,000 - $15,000",
      deadline: "April 15, 2024",
      requirements: "Focus on sustainable fashion storytelling",
      followers: "50K+"
    },
    {
      id: 2,
      brand: "Reformation",
      type: "Spring Collection",
      budget: "$2,000 - $8,000",
      deadline: "March 30, 2024",
      requirements: "Lifestyle and try-on content",
      followers: "25K+"
    },
    {
      id: 3,
      brand: "Everlane",
      type: "Transparency Initiative",
      budget: "$3,000 - $10,000",
      deadline: "May 1, 2024",
      requirements: "Educational content about ethical fashion",
      followers: "30K+"
    }
  ];

  const enhancedMockPosts = [
    {
      id: 1,
      user: { name: "Isabella Rodriguez", avatar: "", verified: true, followers: "2.1M", tier: "Elite Creator" },
      content: "Just discovered this incredible vintage Hermès piece at a local boutique! The craftsmanship is absolutely timeless. Sometimes the best finds are hiding in plain sight ✨ What's your favorite vintage discovery?",
      images: ["/api/placeholder/400/600"],
      likes: 28947,
      comments: 1234,
      shares: 456,
      saves: 2847,
      timeAgo: "2h",
      tags: ["#VintageHermes", "#SustainableFashion", "#LuxuryFinds", "#VintageHunting"],
      outfit: {
        items: [
          { name: "Hermès Vintage Scarf", price: "$480", brand: "Hermès", year: "1985" },
          { name: "Zara Black Blazer", price: "$89", brand: "Zara", sustainable: true },
          { name: "Gianvito Rossi Pumps", price: "$795", brand: "Gianvito Rossi" }
        ],
        totalValue: "$1,364",
        sustainabilityScore: 78
      },
      location: "Milan, Italy",
      mood: "✨ Sophisticated",
      interactions: {
        topComment: "Absolutely stunning! That scarf is a work of art 😍",
        hasVideo: false,
        hasAudio: false,
        isPoll: false,
        isCollaboration: false
      },
      aiInsights: {
        styleAnalysis: "Classic luxury with sustainable elements",
        trendRelevance: 94,
        engagementPrediction: "High"
      }
    },
    {
      id: 2,
      user: { name: "Marcus Chen", avatar: "", verified: false, followers: "189K", tier: "Rising Star" },
      content: "Street style inspiration from Milan Fashion Week! Mixing high-end pieces with sustainable finds. The future of fashion is conscious luxury. What do you think about mixing price points? 🤔",
      images: ["/api/placeholder/400/500"],
      likes: 15643,
      comments: 789,
      shares: 234,
      saves: 1456,
      timeAgo: "4h",
      tags: ["#MilanFashionWeek", "#StreetStyle", "#MensFashion", "#SustainableLuxury", "#MixAndMatch"],
      outfit: {
        items: [
          { name: "Stone Island Jacket", price: "$650", brand: "Stone Island" },
          { name: "Acne Studios Jeans", price: "$320", brand: "Acne Studios" },
          { name: "Common Projects Sneakers", price: "$425", brand: "Common Projects" },
          { name: "Vintage Band Tee", price: "$45", brand: "Thrifted", sustainable: true }
        ],
        totalValue: "$1,440",
        sustainabilityScore: 65
      },
      location: "Milan, Italy",
      mood: "🔥 Edgy",
      interactions: {
        topComment: "Love how you mixed high and low! Tutorial please! 🙏",
        hasVideo: true,
        hasAudio: false,
        isPoll: false,
        isCollaboration: false
      },
      aiInsights: {
        styleAnalysis: "Contemporary streetwear with luxury accents",
        trendRelevance: 89,
        engagementPrediction: "Medium-High"
      }
    },
    {
      id: 3,
      user: { name: "Sophia Laurent", avatar: "", verified: true, followers: "5.7M", tier: "Fashion Icon" },
      content: "Channeling 90s minimalism with a modern sustainable twist. Sometimes less really is more, especially when every piece is ethically made 🖤 Swipe to see the styling process!",
      images: ["/api/placeholder/400/550", "/api/placeholder/400/550", "/api/placeholder/400/550"],
      likes: 89234,
      comments: 3456,
      shares: 1789,
      saves: 12847,
      timeAgo: "6h",
      tags: ["#90sMinimalism", "#ModernClassic", "#AllBlackEverything", "#EthicalFashion", "#Capsule"],
      outfit: {
        items: [
          { name: "The Row Blazer", price: "$1,890", brand: "The Row", sustainable: true },
          { name: "COS Trousers", price: "$135", brand: "COS", sustainable: true },
          { name: "Bottega Veneta Bag", price: "$2,780", brand: "Bottega Veneta" },
          { name: "Lemaire Flats", price: "$695", brand: "Lemaire", sustainable: true }
        ],
        totalValue: "$5,500",
        sustainabilityScore: 92
      },
      location: "Copenhagen, Denmark",
      mood: "🖤 Minimalist",
      interactions: {
        topComment: "This is pure perfection! The styling process was so helpful ✨",
        hasVideo: false,
        hasAudio: true,
        isPoll: false,
        isCollaboration: true
      },
      aiInsights: {
        styleAnalysis: "Refined minimalism with sustainable luxury focus",
        trendRelevance: 96,
        engagementPrediction: "Very High"
      },
      collaboration: {
        brand: "COS",
        type: "Sustainable Capsule Collection",
        isSponsored: true
      }
    },
    {
      id: 4,
      user: { name: "Aria Santos", avatar: "", verified: true, followers: "3.2M", tier: "Trendsetter" },
      content: "Live styling session happening NOW! 🔴 Join me as I create 5 different looks from just 10 pieces. Vote for your favorite combination in the comments! #LiveStyling",
      images: ["/api/placeholder/400/500"],
      likes: 45678,
      comments: 2134,
      shares: 876,
      saves: 5432,
      timeAgo: "1h",
      tags: ["#LiveStyling", "#CapsuleWardrobe", "#StylingChallenge", "#Interactive", "#Vote"],
      outfit: {
        items: [
          { name: "Zara Silk Blouse", price: "$89", brand: "Zara" },
          { name: "Mango Wide Leg Pants", price: "$69", brand: "Mango" },
          { name: "Charles & Keith Bag", price: "$129", brand: "Charles & Keith" }
        ],
        totalValue: "$287",
        sustainabilityScore: 45
      },
      location: "São Paulo, Brazil",
      mood: "🎭 Playful",
      interactions: {
        topComment: "Option 3 is gorgeous! Love the color combo 💕",
        hasVideo: true,
        hasAudio: true,
        isPoll: true,
        isCollaboration: false,
        isLive: true,
        liveViewers: 12847
      },
      poll: {
        question: "Which styling combo do you love most?",
        options: [
          { text: "Casual Chic", votes: 3456 },
          { text: "Business Elegance", votes: 2789 },
          { text: "Weekend Vibes", votes: 4123 },
          { text: "Date Night Ready", votes: 2234 }
        ]
      },
      aiInsights: {
        styleAnalysis: "Accessible fashion with creative styling",
        trendRelevance: 78,
        engagementPrediction: "Very High"
      }
    }
  ];

  const votePoll = (pollId: number, optionIndex: number) => {
    toast({
      title: "Vote Submitted!",
      description: "Thanks for participating in the style poll!",
    });
    setPollVoteOpen(false);
  };

  const joinLiveStream = (streamId: number) => {
    toast({
      title: "Joining Live Stream!",
      description: "You're now connected to the live styling session.",
    });
    setLiveStreamOpen(false);
  };

  const handleLiveStreamDetails = (stream: any) => {
    setSelectedLiveStream(stream);
    setLiveStreamDetailsOpen(true);
    setLiveStreamDetailsStep(1);
  };

  const handleShopLookDetails = (outfit: any) => {
    console.log("🛍️🛍️🛍️ SHOP LOOK DETAILS BUTTON CLICKED! 🛍️🛍️🛍️");
    console.log("Outfit data:", outfit);
    console.log("Previous modal state:", shopLookDetailsOpen);
    
    // Set all states
    setSelectedOutfit(outfit);
    setShopLookDetailsOpen(true);
    setShopLookDetailsStep(1);
    
    console.log("✅ All states updated - Modal opening now!");
    console.log("New modal state should be: TRUE");
    
    // Show confirmation toast
    toast({
      title: "🛍️ Shop Look Details Activated!",
      description: "Opening Fashion Shopping Intelligence Hub with 4-step analysis...",
      variant: "default"
    });
    
    // Additional confirmation
    setTimeout(() => {
      console.log("Checking modal state after 100ms:", shopLookDetailsOpen);
    }, 100);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-black mb-2">
                  Fashion Social Hub
                </h1>
                <p className="text-lg text-black">Discover, create, and share your style journey with the fashion community</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Badge className="bg-red-500 text-white animate-pulse flex items-center">
                  <Wifi className="h-3 w-3 mr-1" />
                  {liveViewers.toLocaleString()} live
                </Badge>
                
                <Button 
                  className="text-white bg-violet-600 border-4 border-lime-400 hover:bg-violet-700 font-bold shadow-xl animate-pulse"
                  onClick={() => {
                    console.log("🤖 AI INSIGHTS DETAILS: Opening comprehensive artificial intelligence analytics system...");
                    setIsAiInsightsDetailsModalOpen(true);
                    setAiInsightsDetailsStep(1);
                    toast({
                      title: "🤖 AI Intelligence Hub Activated!",
                      description: "Accessing comprehensive AI analytics, insights, and personalization dashboard.",
                    });
                  }}
                >
                  <Bot className="h-4 w-4 mr-2" />
                  🤖 AI Insights Details
                </Button>

                <Button 
                  className="text-white bg-indigo-600 border-4 border-cyan-400 hover:bg-indigo-700 font-bold shadow-xl animate-pulse"
                  onClick={() => {
                    console.log("📸 SHARE STYLE DETAILS: Opening comprehensive content creation intelligence system...");
                    setIsShareStyleDetailsModalOpen(true);
                    setShareStyleDetailsStep(1);
                    toast({
                      title: "📸 Content Creation Intelligence Activated!",
                      description: "Accessing comprehensive style sharing and content analytics dashboard.",
                    });
                  }}
                >
                  <Camera className="h-4 w-4 mr-2" />
                  📸 Share Style Details
                </Button>
              </div>
            </div>

            {/* Live Activity Bar */}
            <Card className="mb-6 bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm font-medium text-black">3 Live Streams</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveViewers.toLocaleString()} viewers</span>
                    </div>
                    <div className="flex items-center">
                      <Trophy className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">5 Active Challenges</span>
                    </div>
                    <div className="flex items-center">
                      <Sparkles className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">12 New AI Recommendations</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black">
                    View All Activity
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-2xl grid-cols-6 bg-white border-2 border-gray-200">
                <TabsTrigger value="feed" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Rss className="h-4 w-4 mr-2" />
                  Feed
                </TabsTrigger>
                <TabsTrigger value="live" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="challenges" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Trophy className="h-4 w-4 mr-2" />
                  Challenges
                </TabsTrigger>
                <TabsTrigger value="events" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Calendar className="h-4 w-4 mr-2" />
                  Events
                </TabsTrigger>
                <TabsTrigger value="collaborate" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Handshake className="h-4 w-4 mr-2" />
                  Collaborate
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                  <SelectTrigger className="w-40 border-black">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Posts</SelectItem>
                    <SelectItem value="following">Following</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="sustainable">Sustainable</SelectItem>
                    <SelectItem value="streetstyle">Street Style</SelectItem>
                    <SelectItem value="vintage">Vintage</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" className="border-black text-black">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Enhanced Feed Tab */}
            <TabsContent value="feed" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Main Feed */}
                <div className="lg:col-span-2 space-y-6">
                  {enhancedMockPosts.map((post) => (
                    <Card key={post.id} className="overflow-hidden border-2 border-gray-200 hover:border-black transition-colors">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-12 w-12">
                              <AvatarFallback className="bg-black text-white">
                                {post.user.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-semibold text-black">{post.user.name}</span>
                                {post.user.verified && <Crown className="h-4 w-4 text-yellow-500" />}
                                <Badge variant="outline" className="text-xs border-black text-black">
                                  {post.user.tier}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-black">
                                <span>{post.user.followers} followers</span>
                                <span>•</span>
                                <span>{post.timeAgo}</span>
                                {post.location && (
                                  <>
                                    <span>•</span>
                                    <div className="flex items-center">
                                      <MapPin className="h-3 w-3 mr-1" />
                                      {post.location}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {post.interactions.isLive && (
                              <Badge className="bg-red-500 text-white animate-pulse">
                                <Radio className="h-3 w-3 mr-1" />
                                LIVE
                              </Badge>
                            )}
                            <Button variant="outline" size="sm" className="border-black text-black">
                              Follow
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <div className="flex items-center mb-3">
                          <span className="text-lg mr-2">{post.mood.split(' ')[0]}</span>
                          <span className="text-sm font-medium text-black">{post.mood.split(' ').slice(1).join(' ')}</span>
                          {post.collaboration && (
                            <Badge className="ml-2 bg-purple-100 text-purple-700">
                              Sponsored by {post.collaboration.brand}
                            </Badge>
                          )}
                        </div>

                        <p className="mb-4 text-black">{post.content}</p>
                        
                        {/* Enhanced Image Gallery */}
                        <div className="aspect-[4/5] bg-gray-100 rounded-lg mb-4 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                          
                          {/* Interactive Elements Overlay */}
                          <div className="absolute top-4 right-4 z-20 flex space-x-2">
                            {post.interactions.hasVideo && (
                              <Badge className="bg-black/80 text-white">
                                <Play className="h-3 w-3 mr-1" />
                                Video
                              </Badge>
                            )}
                            {post.interactions.hasAudio && (
                              <Badge className="bg-black/80 text-white">
                                <Headphones className="h-3 w-3 mr-1" />
                                Audio
                              </Badge>
                            )}
                            {post.interactions.isLive && (
                              <Badge className="bg-red-500 text-white animate-pulse">
                                <Users className="h-3 w-3 mr-1" />
                                {post.interactions.liveViewers?.toLocaleString()}
                              </Badge>
                            )}
                            <Button 
                              size="sm" 
                              variant="secondary" 
                              className="bg-orange-500 text-white border-2 border-orange-600 hover:bg-orange-600 font-bold shadow-lg animate-pulse"
                              onClick={() => handleShopLookDetails(post.outfit)}
                            >
                              <ShoppingBag className="h-4 w-4 mr-1" />
                              🛍️ Shop Look
                            </Button>
                          </div>

                          <div className="absolute bottom-4 left-4 right-4 z-20 text-white">
                            <div className="flex items-end justify-between">
                              <div>
                                <p className="text-sm font-medium mb-1">Outfit Details</p>
                                <p className="text-xs opacity-90 mb-2">
                                  Total Value: {post.outfit.totalValue} • 
                                  Sustainability Score: {post.outfit.sustainabilityScore}/100
                                </p>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="secondary" className="text-xs">
                                    {post.outfit.items.length} pieces
                                  </Badge>
                                  {post.outfit.sustainabilityScore > 70 && (
                                    <Badge className="bg-green-500 text-white text-xs">
                                      Eco-Friendly
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button 
                                  size="sm" 
                                  variant="secondary" 
                                  className="text-white bg-purple-600 border-4 border-yellow-400 hover:bg-purple-700 font-bold shadow-xl animate-pulse"
                                  onClick={() => handleShopLookDetails(post.outfit)}
                                >
                                  <ShoppingBag className="h-5 w-5 mr-1" />
                                  🛍️🛍️ SHOP DETAILS 🛍️🛍️
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="secondary" 
                                  className="text-white bg-blue-600 border-4 border-green-400 hover:bg-blue-700 font-bold shadow-xl animate-pulse"
                                  onClick={() => {
                                    console.log("👗 TRY ON DETAILS: Opening virtual try-on intelligence system...");
                                    setIsTryOnDetailsModalOpen(true);
                                    setTryOnDetailsStep(1);
                                    toast({
                                      title: "👗 Virtual Try-On Intelligence Activated!",
                                      description: "Accessing comprehensive virtual fitting and styling analytics dashboard.",
                                    });
                                  }}
                                >
                                  <Wand2 className="h-3 w-3 mr-1" />
                                  👗 Try On Details
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* AI Insights */}
                        {post.aiInsights && (
                          <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                            <div className="flex items-center mb-2">
                              <Sparkles className="h-4 w-4 mr-2 text-purple-600" />
                              <span className="text-sm font-medium text-black">AI Style Analysis</span>
                            </div>
                            <p className="text-xs text-black mb-1">{post.aiInsights.styleAnalysis}</p>
                            <div className="flex items-center space-x-4 text-xs">
                              <span className="text-black">Trend Relevance: {post.aiInsights.trendRelevance}%</span>
                              <span className="text-black">Engagement: {post.aiInsights.engagementPrediction}</span>
                            </div>
                          </div>
                        )}

                        {/* Poll Integration */}
                        {post.interactions.isPoll && post.poll && (
                          <div className="mb-4 p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                            <h4 className="font-medium text-black mb-3">{post.poll.question}</h4>
                            <div className="space-y-2">
                              {post.poll.options.map((option, index) => (
                                <button
                                  key={index}
                                  onClick={() => votePoll(post.id, index)}
                                  className="w-full p-2 text-left border border-blue-300 rounded hover:bg-blue-100 transition-colors"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">{option.text}</span>
                                    <span className="text-xs text-blue-600">{option.votes.toLocaleString()} votes</span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag, i) => (
                            <Badge key={i} variant="outline" className="text-xs border-black text-black hover:bg-black hover:text-white cursor-pointer">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Enhanced Interactions */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => likePostMutation.mutate(post.id)}
                              className="flex items-center space-x-2 hover:text-red-500"
                            >
                              <Heart className="h-4 w-4" />
                              <span>{post.likes.toLocaleString()}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-2 hover:text-blue-500">
                              <MessageCircle className="h-4 w-4" />
                              <span>{post.comments}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-2 hover:text-green-500">
                              <Share2 className="h-4 w-4" />
                              <span>{post.shares}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-2 hover:text-yellow-500">
                              <Bookmark className="h-4 w-4" />
                              <span>{post.saves}</span>
                            </Button>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-white bg-pink-600 border-4 border-yellow-400 hover:bg-pink-700 font-bold shadow-xl animate-pulse"
                              onClick={() => {
                                console.log("🎁 SEND GIFT DETAILS: Opening fashion gift intelligence system...");
                                setIsSendGiftDetailsModalOpen(true);
                                setSendGiftDetailsStep(1);
                                toast({
                                  title: "🎁 Fashion Gift Intelligence Activated!",
                                  description: "Accessing comprehensive gifting analytics and personalization dashboard.",
                                });
                              }}
                            >
                              <Gift className="h-4 w-4 mr-1" />
                              🎁 Send Gift Details
                            </Button>
                            {post.interactions.isLive && (
                              <Button size="sm" className="bg-red-500 text-white hover:bg-red-600">
                                <Radio className="h-4 w-4 mr-1" />
                                Join Live
                              </Button>
                            )}
                          </div>
                        </div>

                        {/* Top Comment Preview */}
                        {post.interactions.topComment && (
                          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-start space-x-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="text-xs">U</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm text-black">{post.interactions.topComment}</p>
                                <div className="flex items-center space-x-4 mt-1">
                                  <button className="text-xs text-gray-600 hover:text-red-500">❤️ 234</button>
                                  <button className="text-xs text-gray-600 hover:text-blue-500">Reply</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Enhanced Sidebar */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Live Streams */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Radio className="h-5 w-5 mr-2 text-red-500" />
                        Live Streams
                        <Badge className="ml-2 bg-red-500 text-white animate-pulse">
                          {liveStreams.filter(s => s.isLive).length} Live
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {liveStreams.slice(0, 3).map((stream) => (
                        <div key={stream.id} className="border-2 border-gray-200 rounded-lg overflow-hidden hover:border-black transition-colors">
                          <div className="aspect-video bg-gray-100 relative">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            {stream.isLive && (
                              <Badge className="absolute top-2 left-2 bg-red-500 text-white animate-pulse">
                                <Radio className="h-3 w-3 mr-1" />
                                LIVE
                              </Badge>
                            )}
                            <div className="absolute bottom-2 left-2 text-white">
                              <p className="text-sm font-medium">{stream.creator}</p>
                              <p className="text-xs opacity-90">{stream.viewers.toLocaleString()} viewers</p>
                            </div>
                            <div className="absolute bottom-2 right-2">
                              <Button 
                                size="sm" 
                                variant="secondary" 
                                className="text-black"
                                onClick={() => handleLiveStreamDetails(stream)}
                              >
                                <Play className="h-3 w-3 mr-1" />
                                {stream.isLive ? 'Join' : 'Watch'}
                              </Button>
                            </div>
                          </div>
                          <div className="p-3">
                            <h4 className="font-medium text-sm text-black mb-2">{stream.title}</h4>
                            <div className="flex flex-wrap gap-1">
                              {stream.tags.map((tag, i) => (
                                <Badge key={i} variant="outline" className="text-xs border-black text-black">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Style Polls */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Target className="h-5 w-5 mr-2 text-blue-500" />
                        Community Style Polls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {stylePolls.map((poll) => (
                        <div key={poll.id} className="p-4 border-2 border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium text-sm text-black">{poll.creator}</span>
                            <Badge variant="outline" className="text-xs border-black text-black">
                              <Clock className="h-3 w-3 mr-1" />
                              {poll.endsIn}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-black mb-3">{poll.question}</h4>
                          <div className="space-y-2 mb-3">
                            {poll.options.map((option, index) => (
                              <div key={index}>
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="text-black">{option.text}</span>
                                  <span className="text-black">{option.percentage}%</span>
                                </div>
                                <Progress value={option.percentage} className="h-2" />
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-600">{poll.totalVotes.toLocaleString()} votes</span>
                            <Button size="sm" className="bg-black text-white">
                              Vote Now
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Trending Creators */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Flame className="h-5 w-5 mr-2 text-orange-500" />
                        Trending Creators
                        <Badge className="ml-2 bg-orange-100 text-orange-700">Hot</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { name: "Emma Thompson", handle: "@emmastyle", followers: "1.2M", growth: "+15%", specialty: "Sustainable Fashion" },
                        { name: "David Kim", handle: "@davidfits", followers: "890K", growth: "+12%", specialty: "Street Style" },
                        { name: "Aria Santos", handle: "@ariafashion", followers: "2.1M", growth: "+8%", specialty: "Luxury Fashion" },
                        { name: "Jordan Blake", handle: "@jordanstyles", followers: "567K", growth: "+25%", specialty: "Vintage Finds" },
                      ].map((creator, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-black transition-colors">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-black text-white">
                                {creator.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm text-black">{creator.name}</p>
                              <p className="text-xs text-gray-600">{creator.followers} • {creator.specialty}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="text-xs text-green-600 mb-1">
                              {creator.growth}
                            </Badge>
                            <Button size="sm" variant="outline" className="border-black text-black">
                              Follow
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Quick Style Tools */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Wand2 className="h-5 w-5 mr-2 text-purple-500" />
                        Quick Style Tools
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full bg-black text-white" onClick={() => setStyleStudioOpen(true)}>
                        <Palette className="h-4 w-4 mr-2" />
                        AI Style Studio
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black">
                        <Camera className="h-4 w-4 mr-2" />
                        Virtual Try-On
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black">
                        <Lightbulb className="h-4 w-4 mr-2" />
                        Style Inspiration
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full border-4 border-purple-500 bg-purple-100 text-purple-900 hover:bg-purple-200 font-bold shadow-lg animate-pulse"
                        onClick={() => handleShopLookDetails({
                          totalValue: "$2,847",
                          sustainabilityScore: 85,
                          items: [
                            { name: "Designer Blazer", price: "$890", brand: "Theory" },
                            { name: "Premium Jeans", price: "$340", brand: "Frame" },
                            { name: "Luxury Handbag", price: "$1,200", brand: "Saint Laurent" },
                            { name: "Italian Loafers", price: "$417", brand: "Tod's" }
                          ]
                        })}
                      >
                        <ShoppingBag className="h-5 w-5 mr-2" />
                        🛍️🛍️ SHOP THE LOOK DETAILS 🛍️🛍️
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Live Tab */}
            <TabsContent value="live" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-black mb-4">Live Fashion Streams</h2>
                <p className="text-lg text-black">Join live styling sessions, fashion shows, and interactive workshops</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveStreams.map((stream) => (
                  <Card key={stream.id} className="overflow-hidden border-2 border-gray-200 hover:border-black transition-colors">
                    <div className="aspect-video bg-gray-100 relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      {stream.isLive ? (
                        <Badge className="absolute top-3 left-3 bg-red-500 text-white animate-pulse">
                          <Radio className="h-3 w-3 mr-1" />
                          LIVE
                        </Badge>
                      ) : (
                        <Badge className="absolute top-3 left-3 bg-gray-500 text-white">
                          <Clock className="h-3 w-3 mr-1" />
                          Replay
                        </Badge>
                      )}
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-black/70 text-white">
                          <Users className="h-3 w-3 mr-1" />
                          {stream.viewers.toLocaleString()}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-semibold mb-2">{stream.title}</h3>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm">{stream.creator}</p>
                            <p className="text-xs opacity-90">{stream.duration}</p>
                          </div>
                          <Button 
                            size="sm" 
                            variant="secondary" 
                            className="text-white bg-blue-600 border-4 border-green-400 hover:bg-blue-700 font-bold shadow-xl animate-pulse"
                            onClick={() => {
                              console.log("🎬 JOIN STREAM DETAILS: Opening comprehensive stream participation intelligence system...");
                              setIsJoinStreamDetailsModalOpen(true);
                              setJoinStreamDetailsStep(1);
                              toast({
                                title: "🎬 Stream Intelligence Activated!",
                                description: "Accessing comprehensive stream participation and engagement analytics dashboard.",
                              });
                            }}
                          >
                            <Play className="h-3 w-3 mr-1" />
                            🎬 {stream.isLive ? 'Join Details' : 'Watch Details'}
                          </Button>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {stream.tags.map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs border-black text-black">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      {stream.isLive && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-green-600 font-medium">Currently Live</span>
                          <Button 
                            size="sm" 
                            className="text-white bg-red-600 border-4 border-orange-400 hover:bg-red-700 font-bold shadow-xl animate-pulse"
                            onClick={() => {
                              console.log("🔴 JOIN NOW DETAILS: Opening live stream participation intelligence system...");
                              setIsJoinNowDetailsModalOpen(true);
                              setJoinNowDetailsStep(1);
                              toast({
                                title: "🔴 Live Stream Intelligence Activated!",
                                description: "Accessing comprehensive live participation and streaming analytics dashboard.",
                              });
                            }}
                          >
                            🔴 Join Now Details
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Events Tab */}
            <TabsContent value="events" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-black mb-4">Virtual Fashion Events</h2>
                <p className="text-lg text-black">Attend exclusive digital fashion weeks, workshops, and masterclasses</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {virtualEvents.map((event) => (
                  <Card key={event.id} className={`overflow-hidden border-2 ${event.featured ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50' : 'border-gray-200'} hover:border-black transition-colors`}>
                    <div className="aspect-video bg-gray-100 relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      {event.featured && (
                        <Badge className="absolute top-3 left-3 bg-purple-500 text-white">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-semibold mb-2">{event.title}</h3>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm flex items-center">
                              <Calendar className="h-3 w-3 mr-1" />
                              {event.date}
                            </p>
                            <p className="text-xs opacity-90 flex items-center">
                              <Users className="h-3 w-3 mr-1" />
                              {event.attendees.toLocaleString()} attending
                            </p>
                          </div>
                          <Badge className="bg-white/20 text-white">
                            {event.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline" className="border-black text-black">
                          {event.price}
                        </Badge>
                        <Button 
                          size="sm" 
                          className="text-white bg-purple-600 border-4 border-pink-400 hover:bg-purple-700 font-bold shadow-xl animate-pulse"
                          onClick={() => {
                            console.log("🎪 JOIN EVENT DETAILS: Opening comprehensive virtual event participation intelligence system...");
                            setIsJoinEventDetailsModalOpen(true);
                            setJoinEventDetailsStep(1);
                            toast({
                              title: "🎪 Event Intelligence Activated!",
                              description: "Accessing comprehensive virtual event participation and networking analytics dashboard.",
                            });
                          }}
                        >
                          🎪 {event.price === "Free" ? "Join Event Details" : "Register Details"}
                        </Button>
                      </div>
                      <p className="text-sm text-black">
                        Join thousands of fashion enthusiasts for this exclusive {event.type.toLowerCase()} experience.
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Collaborate Tab */}
            <TabsContent value="collaborate" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-black mb-4">Brand Collaborations</h2>
                <p className="text-lg text-black">Connect with fashion brands and monetize your style influence</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {collaborationRequests.map((collab) => (
                  <Card key={collab.id} className="border-2 border-gray-200 hover:border-black transition-colors">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-black">{collab.brand}</h3>
                        <Badge className="bg-green-100 text-green-700">
                          Active
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium text-black mb-1">{collab.type}</h4>
                        <p className="text-sm text-black">{collab.requirements}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Budget:</span>
                          <span className="font-medium text-green-600">{collab.budget}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Deadline:</span>
                          <span className="text-black">{collab.deadline}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Min. Followers:</span>
                          <span className="text-black">{collab.followers}</span>
                        </div>
                      </div>

                      <Button 
                        className="w-full text-white bg-emerald-600 border-4 border-teal-400 hover:bg-emerald-700 font-bold shadow-xl animate-pulse"
                        onClick={() => {
                          console.log("🤝 APPLY NOW DETAILS: Opening comprehensive brand collaboration application intelligence system...");
                          setIsApplyNowDetailsModalOpen(true);
                          setApplyNowDetailsStep(1);
                          toast({
                            title: "🤝 Collaboration Intelligence Activated!",
                            description: "Accessing comprehensive brand partnership application and monetization analytics dashboard.",
                          });
                        }}
                      >
                        🤝 Apply Now Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Enhanced Modals */}
          
          {/* Enhanced Post Creation Modal */}
          <Dialog open={isPosting} onOpenChange={setIsPosting}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-black">Share Your Style</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <Camera className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-black">Upload your outfit photo</p>
                      <Button size="sm" variant="outline" className="mt-2 border-black text-black">
                        Choose File
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full border-black text-black">
                      <Video className="h-4 w-4 mr-2" />
                      Add Video
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black">
                      <Mic className="h-4 w-4 mr-2" />
                      Record Audio
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black">
                      <Target className="h-4 w-4 mr-2" />
                      Create Poll
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <Textarea 
                    placeholder="Share your style story..." 
                    className="min-h-32 border-black" 
                  />
                  
                  <Input 
                    placeholder="Add location..." 
                    className="border-black"
                  />
                  
                  <Input 
                    placeholder="Add tags (e.g., #streetstyle #luxury)" 
                    className="border-black"
                  />
                  
                  <Select>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select mood" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sophisticated">✨ Sophisticated</SelectItem>
                      <SelectItem value="edgy">🔥 Edgy</SelectItem>
                      <SelectItem value="minimalist">🖤 Minimalist</SelectItem>
                      <SelectItem value="playful">🎭 Playful</SelectItem>
                      <SelectItem value="elegant">👑 Elegant</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm text-black">Enable shopping tags</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm text-black">Allow collaboration requests</span>
                    </label>
                  </div>

                  <Button 
                    onClick={() => createPostMutation.mutate({})}
                    disabled={createPostMutation.isPending}
                    className="w-full bg-black text-white"
                  >
                    {createPostMutation.isPending ? "Posting..." : "Share with Community"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* AI Recommendations Modal */}
          <Dialog open={aiRecommendationsOpen} onOpenChange={setAiRecommendationsOpen}>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Bot className="h-5 w-5 mr-2" />
                  AI Style Insights & Recommendations
                </DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="trends" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="trends">Trends</TabsTrigger>
                  <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                  <TabsTrigger value="colors">Color Palette</TabsTrigger>
                  <TabsTrigger value="brands">Brands</TabsTrigger>
                </TabsList>

                <TabsContent value="trends" className="space-y-4">
                  <h3 className="font-semibold text-black">Personalized Trend Predictions</h3>
                  <div className="space-y-3">
                    {aiRecommendationsData.personalizedTrends.map((trend, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black">{trend.trend}</h4>
                          <Badge className="bg-green-100 text-green-700">
                            {trend.match}% match
                          </Badge>
                        </div>
                        <p className="text-sm text-black">{trend.reason}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="recommendations" className="space-y-4">
                  <h3 className="font-semibold text-black">AI-Curated Style Recommendations</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {aiRecommendationsData.styleRecommendations.map((item, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black">{item.item}</h4>
                          <Badge className="bg-blue-100 text-blue-700">
                            {item.confidence}% confidence
                          </Badge>
                        </div>
                        <p className="text-sm text-black mb-2">{item.brand} • {item.price}</p>
                        <Button size="sm" className="bg-black text-white">
                          View Item
                        </Button>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="colors" className="space-y-4">
                  <h3 className="font-semibold text-black">Your Personalized Color Palette</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {aiRecommendationsData.colorPalette.map((color, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div 
                          className="w-12 h-12 rounded-full border-2 border-gray-300"
                          style={{ backgroundColor: color.color }}
                        ></div>
                        <div>
                          <h4 className="font-medium text-black">{color.name}</h4>
                          <p className="text-sm text-black">{color.compatibility}% compatibility</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="brands" className="space-y-4">
                  <h3 className="font-semibold text-black">Recommended Brands for You</h3>
                  <div className="space-y-3">
                    {aiRecommendationsData.brandSuggestions.map((brand, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black">{brand.brand}</h4>
                          <Badge className="bg-purple-100 text-purple-700">
                            {brand.match}% match
                          </Badge>
                        </div>
                        <p className="text-sm text-black">{brand.reason}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Live Stream Details Modal */}
          {liveStreamDetailsOpen && selectedLiveStream && (
            <Dialog open={liveStreamDetailsOpen} onOpenChange={setLiveStreamDetailsOpen}>
              <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                    <Radio className="h-8 w-8 text-red-600" />
                    Live Stream Experience Hub
                  </DialogTitle>
                  <div className="text-gray-600 text-lg">
                    Comprehensive live streaming platform featuring advanced stream analytics, interactive participation tools, 
                    AI-powered style insights, and real-time community engagement for immersive fashion experiences
                  </div>
                </DialogHeader>

                {/* Step Navigation */}
                <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      liveStreamDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      1
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      liveStreamDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      2
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      liveStreamDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      3
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      liveStreamDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      4
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-black font-semibold">
                      {liveStreamDetailsStep === 1 && "Stream Overview"}
                      {liveStreamDetailsStep === 2 && "Interactive Features"}
                      {liveStreamDetailsStep === 3 && "Style Analytics"}
                      {liveStreamDetailsStep === 4 && "Community Engagement"}
                    </div>
                    <div className="text-gray-600 text-sm">Step {liveStreamDetailsStep} of 4</div>
                  </div>
                </div>

                {/* Step 1: Stream Overview */}
                {liveStreamDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">Live Stream Experience Overview</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Immersive live fashion streaming platform featuring real-time style analysis, expert commentary, 
                        interactive participation tools, and AI-powered insights for comprehensive fashion learning and engagement 
                        with industry professionals and style enthusiasts worldwide.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <Radio className="h-12 w-12 text-red-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">
                            {selectedLiveStream.isLive ? 'LIVE NOW' : 'REPLAY'}
                          </h4>
                          <p className="text-gray-600 text-sm">Stream Status</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">{selectedLiveStream.viewers.toLocaleString()}</h4>
                          <p className="text-gray-600 text-sm">Active Viewers</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">{selectedLiveStream.duration || '45m'}</h4>
                          <p className="text-gray-600 text-sm">Duration</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">4.9/5</h4>
                          <p className="text-gray-600 text-sm">Rating</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Monitor className="h-6 w-6 text-purple-600" />
                            Stream Information
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Creator</h5>
                                <p className="text-gray-600 text-xs">Style Expert</p>
                              </div>
                              <div className="text-right">
                                <div className="text-purple-600 font-bold text-sm">{selectedLiveStream.creator}</div>
                                <Badge className="bg-purple-100 border border-purple-600 text-purple-700 text-xs">Verified</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Title</h5>
                                <p className="text-gray-600 text-xs">Stream topic</p>
                              </div>
                              <div className="text-right">
                                <div className="text-blue-600 font-bold text-sm">{selectedLiveStream.title}</div>
                                <Badge className="bg-blue-100 border border-blue-600 text-blue-700 text-xs">Live Session</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Quality</h5>
                                <p className="text-gray-600 text-xs">Video resolution</p>
                              </div>
                              <div className="text-right">
                                <div className="text-green-600 font-bold text-sm">4K Ultra HD</div>
                                <Badge className="bg-green-100 border border-green-600 text-green-700 text-xs">Premium</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Handshake className="h-6 w-6 text-orange-600" />
                            Stream Features
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Interactive Chat</h5>
                                <p className="text-gray-600 text-xs">Real-time messaging</p>
                              </div>
                              <div className="text-right">
                                <div className="text-orange-600 font-bold text-sm">Enabled</div>
                                <Badge className="bg-orange-100 border border-orange-600 text-orange-700 text-xs">Active</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Style Q&A</h5>
                                <p className="text-gray-600 text-xs">Expert guidance</p>
                              </div>
                              <div className="text-right">
                                <div className="text-teal-600 font-bold text-sm">Available</div>
                                <Badge className="bg-teal-100 border border-teal-600 text-teal-700 text-xs">Expert</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Shopping Integration</h5>
                                <p className="text-gray-600 text-xs">Direct purchase</p>
                              </div>
                              <div className="text-right">
                                <div className="text-indigo-600 font-bold text-sm">Live Shopping</div>
                                <Badge className="bg-indigo-100 border border-indigo-600 text-indigo-700 text-xs">Shop</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <Radio className="w-5 h-5 mr-2" />
                        Stream Tags & Categories
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedLiveStream.tags && selectedLiveStream.tags.map((tag, index) => (
                          <Badge key={index} className="bg-black text-white">{tag}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button 
                        className="bg-black text-white"
                        onClick={() => setLiveStreamDetailsStep(2)}
                      >
                        Interactive Features
                        <Play className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Interactive Features */}
                {liveStreamDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">Interactive Features & Tools</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced interactive platform featuring real-time chat engagement, live Q&A sessions, 
                        instant shopping integration, style voting polls, and collaborative styling tools for 
                        immersive participation in live fashion experiences and expert-led style sessions.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <MessageCircle className="h-6 w-6 text-blue-600" />
                            Live Chat & Engagement
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Real-time messaging with style experts, instant feedback, community discussions, 
                            and collaborative styling experiences with fashion enthusiasts worldwide.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-blue-100 text-blue-700 text-xs">Real-time Chat</Badge>
                                <span className="text-black font-semibold text-sm">1.2K Messages</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Active community discussion with 847 participants sharing style insights and questions.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-blue-600 text-white text-xs">Join Chat</Button>
                                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">View History</Button>
                              </div>
                            </div>
                            
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-green-100 text-green-700 text-xs">Expert Q&A</Badge>
                                <span className="text-black font-semibold text-sm">Live Now</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Direct access to style experts for personalized advice and professional guidance.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-green-600 text-white text-xs">Ask Question</Button>
                                <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Queue Status</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <ShoppingBag className="h-6 w-6 text-purple-600" />
                            Live Shopping Experience
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Instant purchase capabilities with exclusive stream discounts, limited-time offers, 
                            and curated fashion collections featured during live styling sessions.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-purple-100 text-purple-700 text-xs">Featured Items</Badge>
                                <span className="text-black font-semibold text-sm">12 Products</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Exclusive access to featured fashion items with live stream special pricing.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-purple-600 text-white text-xs">Shop Collection</Button>
                                <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">View Offers</Button>
                              </div>
                            </div>
                            
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-red-100 text-red-700 text-xs">Limited Time</Badge>
                                <span className="text-black font-semibold text-sm">30% Off</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Exclusive live stream discount available for the next 15 minutes only.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-red-600 text-white text-xs">Claim Discount</Button>
                                <Button size="sm" variant="outline" className="border-red-300 text-red-700 text-xs">Timer: 14:32</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                      <h4 className="font-bold text-yellow-800 mb-3 flex items-center">
                        <Target className="w-5 h-5 mr-2" />
                        Interactive Participation Tools
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-white rounded-lg border border-yellow-300">
                          <Sparkles className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                          <h5 className="font-semibold text-yellow-800 mb-1">Style Polls</h5>
                          <p className="text-yellow-700 text-sm">Vote on styling choices and outfit combinations</p>
                          <Button size="sm" className="bg-yellow-600 text-white mt-2">Participate</Button>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border border-yellow-300">
                          <Heart className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                          <h5 className="font-semibold text-yellow-800 mb-1">Reaction System</h5>
                          <p className="text-yellow-700 text-sm">Express reactions and style preferences</p>
                          <Button size="sm" className="bg-yellow-600 text-white mt-2">React Live</Button>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border border-yellow-300">
                          <Users className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                          <h5 className="font-semibold text-yellow-800 mb-1">Community Challenges</h5>
                          <p className="text-yellow-700 text-sm">Join styling challenges and competitions</p>
                          <Button size="sm" className="bg-yellow-600 text-white mt-2">Join Challenge</Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setLiveStreamDetailsStep(1)}>
                        <Play className="w-4 h-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white"
                        onClick={() => setLiveStreamDetailsStep(3)}
                      >
                        Style Analytics
                        <TrendingUp className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Style Analytics */}
                {liveStreamDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Style Analytics</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced fashion analytics platform featuring real-time style assessment, trend analysis, 
                        color harmony evaluation, and AI-powered style recommendations with comprehensive data insights 
                        for personalized fashion intelligence and style optimization during live streaming experiences.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                            Real-time Style Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            AI-powered analysis of featured styles with real-time trend scoring, color analysis, 
                            and style compatibility assessment for informed fashion decisions.
                          </p>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Trend Score</h5>
                                <p className="text-gray-600 text-xs">Current style relevance</p>
                              </div>
                              <div className="text-right">
                                <div className="text-green-600 font-bold text-sm">94.7/100</div>
                                <Badge className="bg-green-100 text-green-700 text-xs">Trending</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Color Harmony</h5>
                                <p className="text-gray-600 text-xs">Palette compatibility</p>
                              </div>
                              <div className="text-right">
                                <div className="text-blue-600 font-bold text-sm">92.3%</div>
                                <Badge className="bg-blue-100 text-blue-700 text-xs">Excellent</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Style Confidence</h5>
                                <p className="text-gray-600 text-xs">AI assessment score</p>
                              </div>
                              <div className="text-right">
                                <div className="text-purple-600 font-bold text-sm">96.8%</div>
                                <Badge className="bg-purple-100 text-purple-700 text-xs">High Confidence</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Eye className="h-6 w-6 text-orange-600" />
                            Visual Style Insights
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Comprehensive visual analysis with detailed breakdowns of style elements, 
                            proportions, textures, and overall aesthetic impact for educational insights.
                          </p>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Silhouette Analysis</h5>
                                <p className="text-gray-600 text-xs">Shape and proportion</p>
                              </div>
                              <div className="text-right">
                                <div className="text-orange-600 font-bold text-sm">Structured</div>
                                <Badge className="bg-orange-100 text-orange-700 text-xs">Balanced</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Texture Harmony</h5>
                                <p className="text-gray-600 text-xs">Material compatibility</p>
                              </div>
                              <div className="text-right">
                                <div className="text-teal-600 font-bold text-sm">89.4%</div>
                                <Badge className="bg-teal-100 text-teal-700 text-xs">Sophisticated</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Overall Impact</h5>
                                <p className="text-gray-600 text-xs">Style effectiveness</p>
                              </div>
                              <div className="text-right">
                                <div className="text-indigo-600 font-bold text-sm">Exceptional</div>
                                <Badge className="bg-indigo-100 text-indigo-700 text-xs">Premium</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <Bot className="w-5 h-5 mr-2" />
                        AI Style Recommendations
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold text-black mb-3">Style Enhancement Tips:</h5>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-yellow-600" />
                              <span className="text-gray-600 text-sm">Add metallic accessories for evening sophistication</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-yellow-600" />
                              <span className="text-gray-600 text-sm">Consider layering for texture contrast</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-yellow-600" />
                              <span className="text-gray-600 text-sm">Statement footwear would elevate the look</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-black mb-3">Styling Alternatives:</h5>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 text-sm">Try with oversized blazer for power dressing</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 text-sm">Experiment with bold color blocking</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 text-sm">Mix textures for visual interest</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setLiveStreamDetailsStep(2)}>
                        <Play className="w-4 h-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white"
                        onClick={() => setLiveStreamDetailsStep(4)}
                      >
                        Community Engagement
                        <Users className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Community Engagement */}
                {liveStreamDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">Community Engagement Platform</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced community interaction platform featuring collaborative styling sessions, social networking tools, 
                        expert mentorship opportunities, and comprehensive engagement analytics for building meaningful connections 
                        and fostering fashion community growth through shared styling experiences and knowledge exchange.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Users className="h-6 w-6 text-blue-600" />
                            Community Networking
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Connect with fashion enthusiasts, industry professionals, and style experts through collaborative 
                            styling sessions, networking events, and mentorship opportunities.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-blue-100 text-blue-700 text-xs">Active Members</Badge>
                                <span className="text-black font-semibold text-sm">2.4K Online</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Engage with a vibrant community of fashion professionals and style enthusiasts worldwide.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-blue-600 text-white text-xs">Connect</Button>
                                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Browse Profiles</Button>
                              </div>
                            </div>
                            
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-green-100 text-green-700 text-xs">Mentorship</Badge>
                                <span className="text-black font-semibold text-sm">Expert Guidance</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Access one-on-one mentorship from industry professionals and certified style consultants.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-green-600 text-white text-xs">Find Mentor</Button>
                                <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Schedule Session</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Handshake className="h-6 w-6 text-purple-600" />
                            Collaborative Features
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Participate in collaborative styling projects, group challenges, and community-driven 
                            fashion initiatives with real-time collaboration tools and shared experiences.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-purple-100 text-purple-700 text-xs">Group Projects</Badge>
                                <span className="text-black font-semibold text-sm">8 Active</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Join collaborative styling projects and contribute to community fashion initiatives.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-purple-600 text-white text-xs">Join Project</Button>
                                <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Create New</Button>
                              </div>
                            </div>
                            
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-orange-100 text-orange-700 text-xs">Challenges</Badge>
                                <span className="text-black font-semibold text-sm">Weekly Events</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Participate in styling challenges, competitions, and themed fashion events.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-orange-600 text-white text-xs">Join Challenge</Button>
                                <Button size="sm" variant="outline" className="border-orange-300 text-orange-700 text-xs">View Leaderboard</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-black text-white rounded-lg p-6">
                      <h4 className="font-bold text-white mb-3 flex items-center">
                        <Radio className="w-5 h-5 mr-2 text-red-400" />
                        Ready to Join the Live Stream?
                      </h4>
                      <p className="text-gray-300 mb-4">
                        Experience immersive live fashion streaming with {selectedLiveStream.creator}. Connect with {selectedLiveStream.viewers.toLocaleString()} viewers, 
                        participate in real-time style discussions, and access exclusive shopping opportunities during this {selectedLiveStream.isLive ? 'live' : 'recorded'} session.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge className="bg-red-600 text-white">
                            {selectedLiveStream.isLive ? 'LIVE NOW' : 'REPLAY AVAILABLE'}
                          </Badge>
                          <Badge className="bg-blue-600 text-white">{selectedLiveStream.viewers.toLocaleString()} Viewers</Badge>
                          <Badge className="bg-green-600 text-white">4K Quality</Badge>
                        </div>
                        <Button 
                          className="bg-white text-black hover:bg-gray-100"
                          onClick={() => {
                            setLiveStreamDetailsOpen(false);
                            joinLiveStream(selectedLiveStream.id);
                          }}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          {selectedLiveStream.isLive ? 'Join Live Stream' : 'Watch Replay'}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setLiveStreamDetailsStep(3)}>
                        <Play className="w-4 h-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          setLiveStreamDetailsOpen(false);
                          toast({
                            title: "Stream Details Reviewed",
                            description: `Comprehensive live stream analysis completed for ${selectedLiveStream.title}.`,
                          });
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Complete Review
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Shop Look Details Modal */}
          {shopLookDetailsOpen && selectedOutfit && (
            <Dialog open={shopLookDetailsOpen} onOpenChange={setShopLookDetailsOpen}>
              <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto z-50">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                    <ShoppingBag className="h-8 w-8 text-purple-600" />
                    Fashion Shopping Intelligence Hub
                  </DialogTitle>
                  <div className="text-gray-600 text-lg">
                    Comprehensive shopping platform featuring advanced outfit analysis, smart purchasing insights, 
                    AI-powered style coordination, and intelligent price optimization for seamless fashion discovery 
                    and sophisticated wardrobe investment planning with real-time trend analysis.
                  </div>
                </DialogHeader>

                {/* Step Navigation */}
                <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      shopLookDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      1
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      shopLookDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      2
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      shopLookDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      3
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      shopLookDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                      4
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-black font-semibold">
                      {shopLookDetailsStep === 1 && "Outfit Analysis"}
                      {shopLookDetailsStep === 2 && "Smart Shopping"}
                      {shopLookDetailsStep === 3 && "Style Coordination"}
                      {shopLookDetailsStep === 4 && "Purchase Optimization"}
                    </div>
                    <div className="text-gray-600 text-sm">Step {shopLookDetailsStep} of 4</div>
                  </div>
                </div>

                {/* Step 1: Outfit Analysis */}
                {shopLookDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">Comprehensive Outfit Analysis</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced fashion intelligence featuring detailed outfit breakdown, sustainability scoring, 
                        trend analysis, and AI-powered style assessment for informed fashion decisions and 
                        sophisticated wardrobe curation with professional styling insights and cost optimization.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <ShoppingBag className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">{selectedOutfit.items?.length || 5}</h4>
                          <p className="text-gray-600 text-sm">Total Pieces</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <Coins className="h-12 w-12 text-green-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">{selectedOutfit.totalValue || '$1,247'}</h4>
                          <p className="text-gray-600 text-sm">Total Value</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <Trophy className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">{selectedOutfit.sustainabilityScore || 85}/100</h4>
                          <p className="text-gray-600 text-sm">Sustainability Score</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-white border-gray-300">
                        <CardContent className="p-6 text-center">
                          <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                          <h4 className="font-bold text-black text-lg mb-2">94%</h4>
                          <p className="text-gray-600 text-sm">Trend Relevance</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Award className="h-6 w-6 text-blue-600" />
                            Outfit Breakdown
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Designer Blazer</h5>
                                <p className="text-gray-600 text-xs">Premium wool blend</p>
                              </div>
                              <div className="text-right">
                                <div className="text-blue-600 font-bold text-sm">$485</div>
                                <Badge className="bg-blue-100 border border-blue-600 text-blue-700 text-xs">Available</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Silk Blouse</h5>
                                <p className="text-gray-600 text-xs">Sustainable silk</p>
                              </div>
                              <div className="text-right">
                                <div className="text-green-600 font-bold text-sm">$198</div>
                                <Badge className="bg-green-100 border border-green-600 text-green-700 text-xs">Eco-Friendly</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Tailored Trousers</h5>
                                <p className="text-gray-600 text-xs">Italian wool</p>
                              </div>
                              <div className="text-right">
                                <div className="text-purple-600 font-bold text-sm">$340</div>
                                <Badge className="bg-purple-100 border border-purple-600 text-purple-700 text-xs">Luxury</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Sparkles className="h-6 w-6 text-yellow-600" />
                            Style Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Style Category</h5>
                                <p className="text-gray-600 text-xs">Fashion classification</p>
                              </div>
                              <div className="text-right">
                                <div className="text-yellow-600 font-bold text-sm">Business Chic</div>
                                <Badge className="bg-yellow-100 border border-yellow-600 text-yellow-700 text-xs">Professional</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Versatility Score</h5>
                                <p className="text-gray-600 text-xs">Styling flexibility</p>
                              </div>
                              <div className="text-right">
                                <div className="text-orange-600 font-bold text-sm">92/100</div>
                                <Badge className="bg-orange-100 border border-orange-600 text-orange-700 text-xs">Versatile</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Season Fit</h5>
                                <p className="text-gray-600 text-xs">Seasonal appropriateness</p>
                              </div>
                              <div className="text-right">
                                <div className="text-teal-600 font-bold text-sm">All-Season</div>
                                <Badge className="bg-teal-100 border border-teal-600 text-teal-700 text-xs">Timeless</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <Eye className="w-5 h-5 mr-2" />
                        AI Style Insights
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold text-black mb-3">Styling Strengths:</h5>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 text-sm">Perfect color harmony and coordination</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 text-sm">Professional sophistication with modern edge</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 text-sm">Sustainable and ethical fashion choices</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-black mb-3">Enhancement Opportunities:</h5>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Lightbulb className="w-4 h-4 text-orange-600" />
                              <span className="text-gray-600 text-sm">Consider statement jewelry for evening wear</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Lightbulb className="w-4 h-4 text-orange-600" />
                              <span className="text-gray-600 text-sm">Add textural contrast with accessories</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Lightbulb className="w-4 h-4 text-orange-600" />
                              <span className="text-gray-600 text-sm">Experiment with bold footwear options</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button 
                        className="bg-black text-white"
                        onClick={() => setShopLookDetailsStep(2)}
                      >
                        Smart Shopping
                        <ShoppingBag className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Smart Shopping */}
                {shopLookDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">Intelligent Shopping Experience</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced shopping intelligence featuring real-time price tracking, exclusive discount discovery, 
                        size availability monitoring, and AI-powered purchase timing recommendations for optimal 
                        shopping decisions and maximum value optimization across premium fashion retailers.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                            Price Intelligence
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Real-time price monitoring across multiple retailers with historical trend analysis, 
                            discount alerts, and optimal purchase timing recommendations.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-green-100 text-green-700 text-xs">Best Price</Badge>
                                <span className="text-black font-semibold text-sm">Save $127</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Current offer at Nordstrom with additional 15% off for new customers.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-green-600 text-white text-xs">Shop Now</Button>
                                <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Price Alert</Button>
                              </div>
                            </div>
                            
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-blue-100 text-blue-700 text-xs">Price Prediction</Badge>
                                <span className="text-black font-semibold text-sm">-20% Expected</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                AI predicts 20% price drop in the next 2-3 weeks based on seasonal trends.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-blue-600 text-white text-xs">Set Reminder</Button>
                                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">View Trend</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Globe className="h-6 w-6 text-purple-600" />
                            Multi-Retailer Availability
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Comprehensive availability tracking across premium retailers with size monitoring, 
                            shipping options, and exclusive member benefits comparison.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-purple-100 text-purple-700 text-xs">Nordstrom</Badge>
                                <span className="text-black font-semibold text-sm">In Stock</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Full size range available with free 2-day shipping and easy returns.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-purple-600 text-white text-xs">View Item</Button>
                                <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Size Guide</Button>
                              </div>
                            </div>
                            
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-orange-100 text-orange-700 text-xs">Net-a-Porter</Badge>
                                <span className="text-black font-semibold text-sm">Limited Stock</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Selected sizes only with expedited delivery and complimentary styling.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-orange-600 text-white text-xs">Check Sizes</Button>
                                <Button size="sm" variant="outline" className="border-orange-300 text-orange-700 text-xs">Styling Service</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                      <h4 className="font-bold text-yellow-800 mb-3 flex items-center">
                        <Coins className="w-5 h-5 mr-2" />
                        Smart Purchase Recommendations
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-white rounded-lg border border-yellow-300">
                          <Gift className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                          <h5 className="font-semibold text-yellow-800 mb-1">Bundle Savings</h5>
                          <p className="text-yellow-700 text-sm">Save 12% when buying complete outfit</p>
                          <Button size="sm" className="bg-yellow-600 text-white mt-2">View Bundle</Button>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border border-yellow-300">
                          <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                          <h5 className="font-semibold text-yellow-800 mb-1">Member Benefits</h5>
                          <p className="text-yellow-700 text-sm">Exclusive access to early sales and previews</p>
                          <Button size="sm" className="bg-yellow-600 text-white mt-2">Join Program</Button>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border border-yellow-300">
                          <Clock className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                          <h5 className="font-semibold text-yellow-800 mb-1">Timing Optimizer</h5>
                          <p className="text-yellow-700 text-sm">Best time to buy based on price history</p>
                          <Button size="sm" className="bg-yellow-600 text-white mt-2">Get Timing</Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShopLookDetailsStep(1)}>
                        <ShoppingBag className="w-4 h-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white"
                        onClick={() => setShopLookDetailsStep(3)}
                      >
                        Style Coordination
                        <Sparkles className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Style Coordination */}
                {shopLookDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">AI Style Coordination Intelligence</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced styling intelligence featuring personalized coordination suggestions, seasonal adaptation recommendations, 
                        occasion-specific styling variations, and AI-powered wardrobe integration for comprehensive style optimization 
                        and sophisticated fashion coordination with professional styling insights.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Wand2 className="h-6 w-6 text-purple-600" />
                            Style Variations
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Intelligent styling variations for different occasions, seasons, and personal preferences 
                            with AI-powered coordination recommendations.
                          </p>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Office Professional</h5>
                                <p className="text-gray-600 text-xs">Business meeting ready</p>
                              </div>
                              <div className="text-right">
                                <div className="text-purple-600 font-bold text-sm">97% Match</div>
                                <Badge className="bg-purple-100 text-purple-700 text-xs">Perfect</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Evening Elegant</h5>
                                <p className="text-gray-600 text-xs">Dinner or event styling</p>
                              </div>
                              <div className="text-right">
                                <div className="text-blue-600 font-bold text-sm">94% Match</div>
                                <Badge className="bg-blue-100 text-blue-700 text-xs">Excellent</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Weekend Chic</h5>
                                <p className="text-gray-600 text-xs">Casual sophistication</p>
                              </div>
                              <div className="text-right">
                                <div className="text-green-600 font-bold text-sm">89% Match</div>
                                <Badge className="bg-green-100 text-green-700 text-xs">Great</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Palette className="h-6 w-6 text-orange-600" />
                            Accessory Coordination
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Comprehensive accessory recommendations with color harmony analysis, 
                            style compatibility scoring, and seasonal appropriateness assessment.
                          </p>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Statement Jewelry</h5>
                                <p className="text-gray-600 text-xs">Gold tone recommendations</p>
                              </div>
                              <div className="text-right">
                                <div className="text-orange-600 font-bold text-sm">96% Harmony</div>
                                <Badge className="bg-orange-100 text-orange-700 text-xs">Recommended</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Designer Handbag</h5>
                                <p className="text-gray-600 text-xs">Structured leather options</p>
                              </div>
                              <div className="text-right">
                                <div className="text-teal-600 font-bold text-sm">92% Compatibility</div>
                                <Badge className="bg-teal-100 text-teal-700 text-xs">Perfect Fit</Badge>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                              <div>
                                <h5 className="text-black font-semibold text-sm">Premium Footwear</h5>
                                <p className="text-gray-600 text-xs">Classic pump styles</p>
                              </div>
                              <div className="text-right">
                                <div className="text-indigo-600 font-bold text-sm">98% Style Match</div>
                                <Badge className="bg-indigo-100 text-indigo-700 text-xs">Ideal</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <h4 className="font-bold text-black mb-3 flex items-center">
                        <Target className="w-5 h-5 mr-2" />
                        Wardrobe Integration Analysis
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold text-black mb-3">Existing Wardrobe Synergy:</h5>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Heart className="w-4 h-4 text-red-600" />
                              <span className="text-gray-600 text-sm">Pairs perfectly with 12 existing pieces</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Heart className="w-4 h-4 text-red-600" />
                              <span className="text-gray-600 text-sm">Fills gap in professional wardrobe</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Heart className="w-4 h-4 text-red-600" />
                              <span className="text-gray-600 text-sm">Increases outfit combinations by 40%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-black mb-3">Styling Recommendations:</h5>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-purple-600" />
                              <span className="text-gray-600 text-sm">Layer with existing cashmere pieces</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-purple-600" />
                              <span className="text-gray-600 text-sm">Mix textures for visual interest</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-purple-600" />
                              <span className="text-gray-600 text-sm">Consider monochromatic styling</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShopLookDetailsStep(2)}>
                        <ShoppingBag className="w-4 h-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white"
                        onClick={() => setShopLookDetailsStep(4)}
                      >
                        Purchase Optimization
                        <Coins className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Purchase Optimization */}
                {shopLookDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-black mb-4">Smart Purchase Optimization</h3>
                      <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                        Advanced purchase intelligence featuring cost-per-wear analysis, investment value assessment, 
                        financing options evaluation, and comprehensive return policy comparison for optimal fashion 
                        investment decisions with professional guidance and long-term wardrobe planning strategies.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                            Investment Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Comprehensive investment analysis with cost-per-wear calculations, quality assessment, 
                            and long-term value projections for informed fashion investments.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-green-100 text-green-700 text-xs">Cost-Per-Wear</Badge>
                                <span className="text-black font-semibold text-sm">$8.42</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Based on projected 148 wears over 3 years with professional versatility.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-green-600 text-white text-xs">View Breakdown</Button>
                                <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Usage Tips</Button>
                              </div>
                            </div>
                            
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-blue-100 text-blue-700 text-xs">Quality Score</Badge>
                                <span className="text-black font-semibold text-sm">9.6/10</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Premium materials and construction ensure longevity and maintained appearance.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-blue-600 text-white text-xs">Material Details</Button>
                                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Care Guide</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white border-gray-300">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center gap-2">
                            <Shield className="h-6 w-6 text-purple-600" />
                            Purchase Protection
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-600">
                            Comprehensive purchase protection with return policies, warranty information, 
                            and customer service ratings across different retailers.
                          </p>
                          <div className="space-y-3">
                            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-purple-100 text-purple-700 text-xs">Return Policy</Badge>
                                <span className="text-black font-semibold text-sm">365 Days</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Extended return window with free shipping and easy online processing.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-purple-600 text-white text-xs">Policy Details</Button>
                                <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Start Return</Button>
                              </div>
                            </div>
                            
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-orange-100 text-orange-700 text-xs">Warranty</Badge>
                                <span className="text-black font-semibold text-sm">3 Years</span>
                              </div>
                              <p className="text-gray-600 text-sm">
                                Comprehensive coverage for manufacturing defects and quality issues.
                              </p>
                              <div className="flex gap-2 mt-2">
                                <Button size="sm" className="bg-orange-600 text-white text-xs">Warranty Info</Button>
                                <Button size="sm" variant="outline" className="border-orange-300 text-orange-700 text-xs">Register Item</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-black text-white rounded-lg p-6">
                      <h4 className="font-bold text-white mb-3 flex items-center">
                        <ShoppingBag className="w-5 h-5 mr-2 text-purple-400" />
                        Ready to Complete Your Purchase?
                      </h4>
                      <p className="text-gray-300 mb-4">
                        Complete outfit analysis shows excellent investment potential with {selectedOutfit.sustainabilityScore || 85}/100 sustainability score, 
                        $8.42 cost-per-wear, and 97% style compatibility. This professional ensemble offers exceptional value 
                        and wardrobe versatility for sophisticated fashion investment.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge className="bg-purple-600 text-white">Premium Quality</Badge>
                          <Badge className="bg-green-600 text-white">Sustainable Choice</Badge>
                          <Badge className="bg-blue-600 text-white">Best Price Available</Badge>
                        </div>
                        <Button 
                          className="bg-white text-black hover:bg-gray-100"
                          onClick={() => {
                            setShopLookDetailsOpen(false);
                            toast({
                              title: "Redirecting to Purchase",
                              description: "Opening retailer page with optimized pricing and your size preferences.",
                            });
                          }}
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Shop Complete Look
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShopLookDetailsStep(3)}>
                        <Sparkles className="w-4 h-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          setShopLookDetailsOpen(false);
                          toast({
                            title: "Shopping Analysis Complete",
                            description: `Comprehensive shopping intelligence analysis completed for ${selectedOutfit.totalValue || '$1,247'} outfit with optimization recommendations.`,
                          });
                        }}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Complete Analysis
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Try On Details Modal */}
          <Dialog open={isTryOnDetailsModalOpen} onOpenChange={setIsTryOnDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Wand2 className="h-6 w-6 mr-2 text-blue-600" />
                  Virtual Try-On Intelligence Hub - Step {tryOnDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= tryOnDetailsStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < tryOnDetailsStep ? 'bg-blue-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {tryOnDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">👗 Virtual Fitting Technology</h3>
                      <p className="text-gray-600 mb-6">Advanced AI-powered virtual try-on system with 3D body modeling and fit analysis</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <Camera className="h-5 w-5 mr-2" />
                          3D Body Scanning
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Accuracy Rate:</span>
                            <span className="font-bold text-blue-900">99.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Body Points Tracked:</span>
                            <span className="font-bold text-blue-900">247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Fit Prediction:</span>
                            <span className="font-bold text-blue-900">94.7%</span>
                          </div>
                          <Progress value={99.2} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <Monitor className="h-5 w-5 mr-2" />
                          Virtual Mirror Technology
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-green-700">Resolution:</span>
                            <span className="font-bold text-green-900">4K Ultra HD</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Frame Rate:</span>
                            <span className="font-bold text-green-900">60 FPS</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Response Time:</span>
                            <span className="font-bold text-green-900">0.3ms</span>
                          </div>
                          <Progress value={87} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-yellow-400" />
                        Real-Time Virtual Try-On Stats
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-blue-400">2,847</div>
                          <div className="text-sm text-gray-300">Items Tried Today</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-400">156</div>
                          <div className="text-sm text-gray-300">Brands Available</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-400">94.7%</div>
                          <div className="text-sm text-gray-300">Satisfaction Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-yellow-400">23</div>
                          <div className="text-sm text-gray-300">Active Sessions</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {tryOnDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">📏 Smart Fit Analysis</h3>
                      <p className="text-gray-600 mb-6">Comprehensive fit scoring and size recommendation system across all major brands</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                          <Target className="h-4 w-4 mr-2" />
                          Fit Scoring
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Chest/Bust Fit:</span>
                            <span className="font-medium">96%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Waist Fit:</span>
                            <span className="font-medium">94%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Length Fit:</span>
                            <span className="font-medium">98%</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Size Recommendations
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-green-700">Primary Size:</span>
                            <span className="font-medium">Medium</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Alternative:</span>
                            <span className="font-medium">Small</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Confidence:</span>
                            <span className="font-medium">97.2%</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                          <Shield className="h-4 w-4 mr-2" />
                          Return Risk
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-purple-700">Fit Issues:</span>
                            <span className="font-medium">2.8%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Size Exchange:</span>
                            <span className="font-medium">1.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Return Rate:</span>
                            <span className="font-medium">0.6%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Globe className="h-5 w-5 mr-2" />
                        Brand Compatibility Matrix
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Top Compatible Brands</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Zara:</span>
                              <span className="font-medium text-green-600">98% match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>H&M:</span>
                              <span className="font-medium text-green-600">96% match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>ASOS:</span>
                              <span className="font-medium text-green-600">94% match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Uniqlo:</span>
                              <span className="font-medium text-green-600">93% match</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Size Mapping Accuracy</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>European Sizing:</span>
                              <span className="font-medium">99.1%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>US Sizing:</span>
                              <span className="font-medium">97.8%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Asian Sizing:</span>
                              <span className="font-medium">96.3%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>UK Sizing:</span>
                              <span className="font-medium">98.4%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {tryOnDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎨 Style Analytics & Coordination</h3>
                      <p className="text-gray-600 mb-6">AI-powered style analysis with outfit coordination and trend matching</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                        <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                          <Palette className="h-5 w-5 mr-2" />
                          Style DNA Analysis
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-pink-600 mb-1">Primary Style</div>
                            <div className="text-lg font-bold text-pink-800">Modern Minimalist</div>
                            <Progress value={94} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-pink-600 mb-1">Secondary Style</div>
                            <div className="text-lg font-bold text-pink-800">Classic Chic</div>
                            <Progress value={76} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-pink-600 mb-1">Style Confidence</div>
                            <div className="text-lg font-bold text-pink-800">89.7%</div>
                            <Progress value={89.7} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg">
                        <h4 className="font-bold text-yellow-800 text-lg mb-4 flex items-center">
                          <Crown className="h-5 w-5 mr-2" />
                          Outfit Coordination
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-yellow-600 mb-1">Color Harmony</div>
                            <div className="text-lg font-bold text-yellow-800">96.3%</div>
                            <div className="text-xs text-yellow-600">Perfect color palette match</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-yellow-600 mb-1">Pattern Balance</div>
                            <div className="text-lg font-bold text-yellow-800">92.1%</div>
                            <div className="text-xs text-yellow-600">Excellent pattern coordination</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-yellow-600 mb-1">Accessory Match</div>
                            <div className="text-lg font-bold text-yellow-800">88.9%</div>
                            <div className="text-xs text-yellow-600">Strong accessory harmony</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-purple-400" />
                        AI Style Intelligence
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Style Score</div>
                          <div className="text-2xl font-bold text-purple-400">94.7</div>
                          <div className="text-xs text-purple-300">Out of 100</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Trend Alignment</div>
                          <div className="text-2xl font-bold text-blue-400">89%</div>
                          <div className="text-xs text-blue-300">Current trends</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Versatility Index</div>
                          <div className="text-2xl font-bold text-green-400">92</div>
                          <div className="text-xs text-green-300">Outfit combinations</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {tryOnDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🛒 Smart Shopping Intelligence</h3>
                      <p className="text-gray-600 mb-6">Comprehensive shopping analytics with price optimization and purchase recommendations</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <DollarSign className="h-5 w-5 mr-2" />
                          Price Intelligence
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-green-200 rounded-lg">
                            <div className="font-medium text-green-800 mb-2">Current Price</div>
                            <div className="text-2xl font-bold text-green-600">$89</div>
                            <div className="text-sm text-green-700">20% below average</div>
                          </div>
                          <div className="p-4 bg-white border border-green-200 rounded-lg">
                            <div className="font-medium text-green-800 mb-2">Price History</div>
                            <div className="text-lg font-bold text-green-600">$67 - $124</div>
                            <div className="text-sm text-green-700">6 month range</div>
                          </div>
                          <div className="p-4 bg-white border border-green-200 rounded-lg">
                            <div className="font-medium text-green-800 mb-2">Best Time to Buy</div>
                            <div className="text-lg font-bold text-green-600">Now</div>
                            <div className="text-sm text-green-700">Price trending up</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <Award className="h-5 w-5 mr-2" />
                          Purchase Confidence
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Fit Confidence</div>
                            <div className="text-2xl font-bold text-blue-800">97.2%</div>
                            <div className="text-xs text-blue-600">Based on body scan</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Style Match</div>
                            <div className="text-2xl font-bold text-blue-800">94.7%</div>
                            <div className="text-xs text-blue-600">Personal style alignment</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Overall Score</div>
                            <div className="text-2xl font-bold text-blue-800">96.0%</div>
                            <div className="text-xs text-blue-600">Recommended purchase</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Wand2 className="h-5 w-5 mr-2 text-blue-400" />
                        Virtual Try-On Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-blue-300 mb-3">Key Metrics</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Fit Accuracy:</span>
                              <span className="text-green-400 font-medium">97.2%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Style Confidence:</span>
                              <span className="text-blue-400 font-medium">94.7%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Price Value:</span>
                              <span className="text-yellow-400 font-medium">Excellent</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Return Risk:</span>
                              <span className="text-green-400 font-medium">0.6%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-blue-300 mb-3">Recommendations</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Recommended Size: Medium</div>
                              <div className="text-sm text-gray-400">97.2% fit confidence</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Best Color: Navy Blue</div>
                              <div className="text-sm text-gray-400">Matches your style DNA</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Purchase Now</div>
                              <div className="text-sm text-gray-400">Price trending upward</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {tryOnDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setTryOnDetailsStep(tryOnDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {tryOnDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to virtually try on this item?</div>
                        <div className="text-lg font-bold text-black">96.0% confidence • Perfect fit</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (tryOnDetailsStep < 4) {
                          setTryOnDetailsStep(tryOnDetailsStep + 1);
                        } else {
                          // Complete virtual try-on
                          toast({
                            title: "👗 Virtual Try-On Complete!",
                            description: "Comprehensive fit analysis complete. 96.0% confidence score with perfect size match and style alignment.",
                          });
                          setIsTryOnDetailsModalOpen(false);
                          setTryOnDetailsStep(1);
                        }
                      }}
                    >
                      {tryOnDetailsStep === 4 ? (
                        <>
                          <Wand2 className="h-4 w-4 mr-2" />
                          Complete Virtual Try-On
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Send Gift Details Modal */}
          <Dialog open={isSendGiftDetailsModalOpen} onOpenChange={setIsSendGiftDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Gift className="h-6 w-6 mr-2 text-pink-600" />
                  Fashion Gift Intelligence Hub - Step {sendGiftDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= sendGiftDetailsStep ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < sendGiftDetailsStep ? 'bg-pink-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {sendGiftDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎁 Smart Gift Intelligence</h3>
                      <p className="text-gray-600 mb-6">AI-powered gifting recommendations with personalization analytics and style matching</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                        <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                          <Heart className="h-5 w-5 mr-2" />
                          Personalization Engine
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-pink-700">Style Match Score:</span>
                            <span className="font-bold text-pink-900">96.8%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-pink-700">Preference Analysis:</span>
                            <span className="font-bold text-pink-900">94.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-pink-700">Gift Success Rate:</span>
                            <span className="font-bold text-pink-900">98.1%</span>
                          </div>
                          <Progress value={96.8} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg">
                        <h4 className="font-bold text-yellow-800 text-lg mb-4 flex items-center">
                          <Sparkles className="h-5 w-5 mr-2" />
                          AI Gift Curator
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-yellow-700">Recommendation Accuracy:</span>
                            <span className="font-bold text-yellow-900">97.3%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-700">Trend Alignment:</span>
                            <span className="font-bold text-yellow-900">93.6%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-700">Surprise Factor:</span>
                            <span className="font-bold text-yellow-900">89.4%</span>
                          </div>
                          <Progress value={93.6} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Gift className="h-5 w-5 mr-2 text-pink-400" />
                        Real-Time Gifting Intelligence
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-pink-400">1,847</div>
                          <div className="text-sm text-gray-300">Gifts Sent Today</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-yellow-400">234</div>
                          <div className="text-sm text-gray-300">Gift Categories</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-400">96.8%</div>
                          <div className="text-sm text-gray-300">Recipient Satisfaction</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-400">47</div>
                          <div className="text-sm text-gray-300">Active Gift Sessions</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {sendGiftDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎯 Recipient Analysis</h3>
                      <p className="text-gray-600 mb-6">Comprehensive recipient profiling with style preferences and gifting history</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                          <Users className="h-4 w-4 mr-2" />
                          Style Profile
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Primary Style:</span>
                            <span className="font-medium">Minimalist</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Color Palette:</span>
                            <span className="font-medium">Neutrals</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Brand Preference:</span>
                            <span className="font-medium">Premium</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                          <Award className="h-4 w-4 mr-2" />
                          Gifting History
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-green-700">Gifts Received:</span>
                            <span className="font-medium">47</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Favorite Category:</span>
                            <span className="font-medium">Accessories</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Avg. Price Range:</span>
                            <span className="font-medium">$50-150</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                          <Target className="h-4 w-4 mr-2" />
                          Perfect Match
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-purple-700">Match Score:</span>
                            <span className="font-medium">96.8%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Timing:</span>
                            <span className="font-medium">Perfect</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Surprise Level:</span>
                            <span className="font-medium">High</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Crown className="h-5 w-5 mr-2" />
                        AI Recommendation Engine
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Top Gift Categories</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Designer Handbags:</span>
                              <span className="font-medium text-green-600">98% match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Silk Scarves:</span>
                              <span className="font-medium text-green-600">96% match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Statement Jewelry:</span>
                              <span className="font-medium text-green-600">94% match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Luxury Skincare:</span>
                              <span className="font-medium text-green-600">92% match</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Timing Intelligence</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Best Send Time:</span>
                              <span className="font-medium">2:30 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Delivery Preference:</span>
                              <span className="font-medium">Next Day</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Occasion Score:</span>
                              <span className="font-medium">95.2%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Surprise Impact:</span>
                              <span className="font-medium">Maximum</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {sendGiftDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">💝 Gift Curation & Personalization</h3>
                      <p className="text-gray-600 mb-6">Curated gift selections with personalization options and styling recommendations</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                        <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                          <ShoppingBag className="h-5 w-5 mr-2" />
                          Curated Selection
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Premium Option</div>
                            <div className="text-lg font-bold text-rose-800">Designer Silk Scarf</div>
                            <div className="text-sm text-rose-600">Hermès • $340</div>
                            <Progress value={98} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Classic Choice</div>
                            <div className="text-lg font-bold text-rose-800">Luxury Handbag</div>
                            <div className="text-sm text-rose-600">Coach • $295</div>
                            <Progress value={96} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Surprise Pick</div>
                            <div className="text-lg font-bold text-rose-800">Statement Jewelry</div>
                            <div className="text-sm text-rose-600">Pandora • $127</div>
                            <Progress value={94} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                        <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                          <Palette className="h-5 w-5 mr-2" />
                          Personalization Options
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-amber-600 mb-1">Custom Message</div>
                            <div className="text-lg font-bold text-amber-800">Personal Note</div>
                            <div className="text-xs text-amber-600">AI-generated thoughtful message</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-amber-600 mb-1">Gift Wrapping</div>
                            <div className="text-lg font-bold text-amber-800">Premium Packaging</div>
                            <div className="text-xs text-amber-600">Elegant presentation box</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-amber-600 mb-1">Delivery Timing</div>
                            <div className="text-lg font-bold text-amber-800">Perfect Moment</div>
                            <div className="text-xs text-amber-600">Optimized for maximum impact</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Crown className="h-5 w-5 mr-2 text-pink-400" />
                        Gift Intelligence Summary
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Perfect Match</div>
                          <div className="text-2xl font-bold text-pink-400">96.8%</div>
                          <div className="text-xs text-pink-300">Compatibility score</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Surprise Factor</div>
                          <div className="text-2xl font-bold text-yellow-400">High</div>
                          <div className="text-xs text-yellow-300">Delight guaranteed</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Gift Success</div>
                          <div className="text-2xl font-bold text-green-400">98.1%</div>
                          <div className="text-xs text-green-300">Historical rate</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {sendGiftDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🚀 Gift Delivery Intelligence</h3>
                      <p className="text-gray-600 mb-6">Comprehensive delivery optimization with impact tracking and follow-up analytics</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <MapPin className="h-5 w-5 mr-2" />
                          Delivery Optimization
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-green-200 rounded-lg">
                            <div className="font-medium text-green-800 mb-2">Optimal Delivery Time</div>
                            <div className="text-2xl font-bold text-green-600">2:30 PM</div>
                            <div className="text-sm text-green-700">Thursday • Best impact window</div>
                          </div>
                          <div className="p-4 bg-white border border-green-200 rounded-lg">
                            <div className="font-medium text-green-800 mb-2">Delivery Method</div>
                            <div className="text-lg font-bold text-green-600">Premium Express</div>
                            <div className="text-sm text-green-700">White-glove service</div>
                          </div>
                          <div className="p-4 bg-white border border-green-200 rounded-lg">
                            <div className="font-medium text-green-800 mb-2">Surprise Impact</div>
                            <div className="text-lg font-bold text-green-600">Maximum</div>
                            <div className="text-sm text-green-700">Perfect timing achieved</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <CheckCircle className="h-5 w-5 mr-2" />
                          Impact Tracking
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Delivery Confirmation</div>
                            <div className="text-2xl font-bold text-blue-800">Real-time</div>
                            <div className="text-xs text-blue-600">Instant notifications</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Recipient Reaction</div>
                            <div className="text-2xl font-bold text-blue-800">AI Analysis</div>
                            <div className="text-xs text-blue-600">Sentiment tracking</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Social Impact</div>
                            <div className="text-2xl font-bold text-blue-800">Amplified</div>
                            <div className="text-xs text-blue-600">Shareability boost</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Gift className="h-5 w-5 mr-2 text-pink-400" />
                        Fashion Gift Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-pink-300 mb-3">Key Metrics</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Style Match:</span>
                              <span className="text-pink-400 font-medium">96.8%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Surprise Factor:</span>
                              <span className="text-yellow-400 font-medium">Maximum</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Timing Score:</span>
                              <span className="text-green-400 font-medium">Perfect</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Success Rate:</span>
                              <span className="text-blue-400 font-medium">98.1%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-pink-300 mb-3">Gift Recommendations</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Designer Silk Scarf</div>
                              <div className="text-sm text-gray-400">Hermès • $340 • 98% match</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Premium Delivery</div>
                              <div className="text-sm text-gray-400">Thursday 2:30 PM • Perfect timing</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Personalized Message</div>
                              <div className="text-sm text-gray-400">AI-crafted thoughtful note</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {sendGiftDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setSendGiftDetailsStep(sendGiftDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {sendGiftDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to send the perfect fashion gift?</div>
                        <div className="text-lg font-bold text-black">96.8% match • Maximum surprise</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (sendGiftDetailsStep < 4) {
                          setSendGiftDetailsStep(sendGiftDetailsStep + 1);
                        } else {
                          // Complete gift sending
                          toast({
                            title: "🎁 Fashion Gift Sent Successfully!",
                            description: "Gift intelligence analysis complete. 96.8% compatibility with premium delivery scheduled for perfect timing.",
                          });
                          setIsSendGiftDetailsModalOpen(false);
                          setSendGiftDetailsStep(1);
                        }
                      }}
                    >
                      {sendGiftDetailsStep === 4 ? (
                        <>
                          <Gift className="h-4 w-4 mr-2" />
                          Send Perfect Gift
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Join Now Details Modal */}
          <Dialog open={isJoinNowDetailsModalOpen} onOpenChange={setIsJoinNowDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Radio className="h-6 w-6 mr-2 text-red-600" />
                  Live Stream Intelligence Hub - Step {joinNowDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= joinNowDetailsStep ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < joinNowDetailsStep ? 'bg-red-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {joinNowDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🔴 Live Stream Technology</h3>
                      <p className="text-gray-600 mb-6">Advanced live streaming platform with real-time interaction, HD broadcasting, and intelligent audience engagement</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg">
                        <h4 className="font-bold text-red-800 text-lg mb-4 flex items-center">
                          <Video className="h-5 w-5 mr-2" />
                          Streaming Quality
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-red-700">Video Quality:</span>
                            <span className="font-bold text-red-900">4K Ultra HD</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-700">Audio Quality:</span>
                            <span className="font-bold text-red-900">Dolby Atmos</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-700">Latency:</span>
                            <span className="font-bold text-red-900">0.8 seconds</span>
                          </div>
                          <Progress value={95} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg">
                        <h4 className="font-bold text-orange-800 text-lg mb-4 flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Live Interaction
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-orange-700">Chat System:</span>
                            <span className="font-bold text-orange-900">Real-time</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Reactions:</span>
                            <span className="font-bold text-orange-900">Instant</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Q&A Support:</span>
                            <span className="font-bold text-orange-900">Active</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Radio className="h-5 w-5 mr-2 text-red-400" />
                        Real-Time Live Stream Stats
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-red-400">23,847</div>
                          <div className="text-sm text-gray-300">Live Viewers</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-orange-400">4.9</div>
                          <div className="text-sm text-gray-300">Stream Rating</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-400">98.2%</div>
                          <div className="text-sm text-gray-300">Uptime</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-400">156</div>
                          <div className="text-sm text-gray-300">Active Streamers</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinNowDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">💬 Interactive Features</h3>
                      <p className="text-gray-600 mb-6">Comprehensive engagement tools with real-time participation and community interaction</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Live Chat
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Messages/min:</span>
                            <span className="font-medium">847</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Active Chatters:</span>
                            <span className="font-medium">2,341</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Moderation:</span>
                            <span className="font-medium">AI-powered</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                          <Heart className="h-4 w-4 mr-2" />
                          Live Reactions
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-green-700">Total Reactions:</span>
                            <span className="font-medium">45,672</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Reaction Types:</span>
                            <span className="font-medium">12</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Response Time:</span>
                            <span className="font-medium">0.1s</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                          <Target className="h-4 w-4 mr-2" />
                          Q&A Session
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-purple-700">Questions Queue:</span>
                            <span className="font-medium">23</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Response Rate:</span>
                            <span className="font-medium">94%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Avg. Response:</span>
                            <span className="font-medium">2.3 min</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Zap className="h-5 w-5 mr-2" />
                        Engagement Analytics
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Participation Metrics</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Active Participants:</span>
                              <span className="font-medium text-green-600">67% of viewers</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Engagement Rate:</span>
                              <span className="font-medium text-green-600">89.3%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Session Duration:</span>
                              <span className="font-medium text-green-600">42 minutes</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Return Viewers:</span>
                              <span className="font-medium text-green-600">78%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Real-time Features</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Screen Sharing:</span>
                              <span className="font-medium">Available</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Virtual Backgrounds:</span>
                              <span className="font-medium">35 options</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Filters & Effects:</span>
                              <span className="font-medium">42 available</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Recording Quality:</span>
                              <span className="font-medium">Full HD</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinNowDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎯 Fashion Analytics & Insights</h3>
                      <p className="text-gray-600 mb-6">AI-powered fashion analysis with style insights and trend recognition during live streams</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                        <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                          <Eye className="h-5 w-5 mr-2" />
                          Style Recognition
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-indigo-600 mb-1">Outfit Analysis</div>
                            <div className="text-lg font-bold text-indigo-800">Real-time</div>
                            <div className="text-xs text-indigo-600">AI fashion scanning</div>
                            <Progress value={96} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-indigo-600 mb-1">Style Matching</div>
                            <div className="text-lg font-bold text-indigo-800">94.7%</div>
                            <div className="text-xs text-indigo-600">Accuracy rate</div>
                            <Progress value={94.7} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-indigo-600 mb-1">Trend Detection</div>
                            <div className="text-lg font-bold text-indigo-800">Advanced</div>
                            <div className="text-xs text-indigo-600">ML-powered insights</div>
                            <Progress value={92} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                        <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Live Fashion Insights
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-teal-600 mb-1">Current Trends</div>
                            <div className="text-lg font-bold text-teal-800">Minimalist Chic</div>
                            <div className="text-xs text-teal-600">89% trend strength</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-teal-600 mb-1">Color Palette</div>
                            <div className="text-lg font-bold text-teal-800">Earth Tones</div>
                            <div className="text-xs text-teal-600">Trending today</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-teal-600 mb-1">Style Influence</div>
                            <div className="text-lg font-bold text-teal-800">High Impact</div>
                            <div className="text-xs text-teal-600">Fashion authority rating</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-red-400" />
                        Live Fashion Intelligence
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Style Analysis</div>
                          <div className="text-2xl font-bold text-red-400">Real-time</div>
                          <div className="text-xs text-red-300">AI-powered scanning</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Trend Accuracy</div>
                          <div className="text-2xl font-bold text-orange-400">96.8%</div>
                          <div className="text-xs text-orange-300">Prediction rate</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Style Insights</div>
                          <div className="text-2xl font-bold text-green-400">247</div>
                          <div className="text-xs text-green-300">Generated per stream</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinNowDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🌟 Community & Networking</h3>
                      <p className="text-gray-600 mb-6">Advanced community features with networking opportunities and collaboration tools</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                        <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Community Building
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-violet-200 rounded-lg">
                            <div className="font-medium text-violet-800 mb-2">Active Members</div>
                            <div className="text-2xl font-bold text-violet-600">23,847</div>
                            <div className="text-sm text-violet-700">Live participants</div>
                          </div>
                          <div className="p-4 bg-white border border-violet-200 rounded-lg">
                            <div className="font-medium text-violet-800 mb-2">Networking Score</div>
                            <div className="text-lg font-bold text-violet-600">94.7%</div>
                            <div className="text-sm text-violet-700">Connection success rate</div>
                          </div>
                          <div className="p-4 bg-white border border-violet-200 rounded-lg">
                            <div className="font-medium text-violet-800 mb-2">Collaboration</div>
                            <div className="text-lg font-bold text-violet-600">Live</div>
                            <div className="text-sm text-violet-700">Real-time opportunities</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                        <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                          <Handshake className="h-5 w-5 mr-2" />
                          Networking Features
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-emerald-600 mb-1">Connection Requests</div>
                            <div className="text-2xl font-bold text-emerald-800">847</div>
                            <div className="text-xs text-emerald-600">Active this session</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-emerald-600 mb-1">Live Collaborations</div>
                            <div className="text-2xl font-bold text-emerald-800">156</div>
                            <div className="text-xs text-emerald-600">Projects started</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-emerald-600 mb-1">Success Rate</div>
                            <div className="text-2xl font-bold text-emerald-800">89.3%</div>
                            <div className="text-xs text-emerald-600">Partnership formation</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Radio className="h-5 w-5 mr-2 text-red-400" />
                        Live Stream Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-red-300 mb-3">Key Features</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Video Quality:</span>
                              <span className="text-red-400 font-medium">4K Ultra HD</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Interaction Rate:</span>
                              <span className="text-orange-400 font-medium">89.3%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Fashion Analysis:</span>
                              <span className="text-green-400 font-medium">Real-time</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Community Size:</span>
                              <span className="text-blue-400 font-medium">23,847</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-red-300 mb-3">Live Benefits</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Live Fashion Insights</div>
                              <div className="text-sm text-gray-400">Real-time style analysis & trends</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Expert Interaction</div>
                              <div className="text-sm text-gray-400">Direct access to fashion experts</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Community Networking</div>
                              <div className="text-sm text-gray-400">Connect with fashion enthusiasts</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {joinNowDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setJoinNowDetailsStep(joinNowDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {joinNowDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to join the live fashion stream?</div>
                        <div className="text-lg font-bold text-black">23,847 viewers • 4K quality • Real-time interaction</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (joinNowDetailsStep < 4) {
                          setJoinNowDetailsStep(joinNowDetailsStep + 1);
                        } else {
                          // Complete live stream joining
                          toast({
                            title: "🔴 Live Stream Joined Successfully!",
                            description: "Connected to live fashion stream with 4K quality, real-time interaction, and AI-powered style analysis.",
                          });
                          setIsJoinNowDetailsModalOpen(false);
                          setJoinNowDetailsStep(1);
                        }
                      }}
                    >
                      {joinNowDetailsStep === 4 ? (
                        <>
                          <Radio className="h-4 w-4 mr-2" />
                          Join Live Stream
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Join Stream Details Modal */}
          <Dialog open={isJoinStreamDetailsModalOpen} onOpenChange={setIsJoinStreamDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Play className="h-6 w-6 mr-2 text-blue-600" />
                  Stream Intelligence Hub - Step {joinStreamDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= joinStreamDetailsStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < joinStreamDetailsStep ? 'bg-blue-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {joinStreamDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎬 Stream Participation Intelligence</h3>
                      <p className="text-gray-600 mb-6">Advanced streaming technology with high-definition video, interactive features, and real-time engagement analytics</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <Video className="h-5 w-5 mr-2" />
                          Streaming Technology
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Video Resolution:</span>
                            <span className="font-bold text-blue-900">1080p HD</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Audio Quality:</span>
                            <span className="font-bold text-blue-900">Crystal Clear</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Stream Latency:</span>
                            <span className="font-bold text-blue-900">Ultra-low</span>
                          </div>
                          <Progress value={94} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Participation Features
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-green-700">Live Chat:</span>
                            <span className="font-bold text-green-900">Interactive</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Reactions:</span>
                            <span className="font-bold text-green-900">Real-time</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-700">Q&A Sessions:</span>
                            <span className="font-bold text-green-900">Live</span>
                          </div>
                          <Progress value={96} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Play className="h-5 w-5 mr-2 text-blue-400" />
                        Real-Time Stream Statistics
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-blue-400">12,547</div>
                          <div className="text-sm text-gray-300">Active Viewers</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-400">4.8</div>
                          <div className="text-sm text-gray-300">Stream Quality</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-yellow-400">97.5%</div>
                          <div className="text-sm text-gray-300">Engagement Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-400">89</div>
                          <div className="text-sm text-gray-300">Active Streams</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinStreamDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">💬 Interactive Engagement</h3>
                      <p className="text-gray-600 mb-6">Comprehensive engagement tools with live chat, reactions, and collaborative features</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                        <h4 className="font-semibold text-cyan-800 mb-3 flex items-center">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Live Chat System
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-cyan-700">Messages/min:</span>
                            <span className="font-medium">234</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-cyan-700">Active Chatters:</span>
                            <span className="font-medium">1,847</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-cyan-700">Moderation:</span>
                            <span className="font-medium">Auto + Human</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <h4 className="font-semibold text-amber-800 mb-3 flex items-center">
                          <Heart className="h-4 w-4 mr-2" />
                          Real-time Reactions
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-amber-700">Total Reactions:</span>
                            <span className="font-medium">23,456</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-amber-700">Reaction Types:</span>
                            <span className="font-medium">15</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-amber-700">Response Time:</span>
                            <span className="font-medium">0.2s</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-violet-50 border border-violet-200 rounded-lg">
                        <h4 className="font-semibold text-violet-800 mb-3 flex items-center">
                          <Mic className="h-4 w-4 mr-2" />
                          Voice Interaction
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-violet-700">Voice Chat:</span>
                            <span className="font-medium">Available</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-violet-700">Q&A Queue:</span>
                            <span className="font-medium">12 questions</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-violet-700">Response Rate:</span>
                            <span className="font-medium">92%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Zap className="h-5 w-5 mr-2" />
                        Engagement Analytics
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Participation Metrics</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Active Participants:</span>
                              <span className="font-medium text-green-600">78% of viewers</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Chat Engagement:</span>
                              <span className="font-medium text-green-600">85.7%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Avg. Watch Time:</span>
                              <span className="font-medium text-green-600">38 minutes</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Return Viewers:</span>
                              <span className="font-medium text-green-600">82%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Stream Features</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Multi-camera Views:</span>
                              <span className="font-medium">4 angles</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Interactive Polls:</span>
                              <span className="font-medium">Live voting</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Screen Sharing:</span>
                              <span className="font-medium">HD quality</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Recording:</span>
                              <span className="font-medium">Auto-saved</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinStreamDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">📊 Fashion Stream Analytics</h3>
                      <p className="text-gray-600 mb-6">AI-powered fashion analysis with style insights and trend detection during live streams</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                        <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                          <Eye className="h-5 w-5 mr-2" />
                          Style Detection
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-purple-600 mb-1">Real-time Analysis</div>
                            <div className="text-lg font-bold text-purple-800">AI Fashion Scan</div>
                            <div className="text-xs text-purple-600">Live outfit identification</div>
                            <Progress value={91} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-purple-600 mb-1">Style Matching</div>
                            <div className="text-lg font-bold text-purple-800">93.4%</div>
                            <div className="text-xs text-purple-600">Recognition accuracy</div>
                            <Progress value={93.4} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-purple-600 mb-1">Trend Analysis</div>
                            <div className="text-lg font-bold text-purple-800">Live Updates</div>
                            <div className="text-xs text-purple-600">Fashion trend tracking</div>
                            <Progress value={89} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                        <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Fashion Insights
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Current Style</div>
                            <div className="text-lg font-bold text-rose-800">Contemporary Chic</div>
                            <div className="text-xs text-rose-600">92% trend confidence</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Color Analysis</div>
                            <div className="text-lg font-bold text-rose-800">Warm Tones</div>
                            <div className="text-xs text-rose-600">Seasonal palette</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Brand Recognition</div>
                            <div className="text-lg font-bold text-rose-800">Premium Labels</div>
                            <div className="text-xs text-rose-600">Luxury fashion focus</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-blue-400" />
                        Stream Fashion Intelligence
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Style Analysis</div>
                          <div className="text-2xl font-bold text-blue-400">Live AI</div>
                          <div className="text-xs text-blue-300">Real-time processing</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Accuracy Rate</div>
                          <div className="text-2xl font-bold text-green-400">93.4%</div>
                          <div className="text-xs text-green-300">Fashion recognition</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Insights Generated</div>
                          <div className="text-2xl font-bold text-purple-400">156</div>
                          <div className="text-xs text-purple-300">Per stream session</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinStreamDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🌟 Community & Learning</h3>
                      <p className="text-gray-600 mb-6">Educational content delivery with expert insights and community collaboration</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                        <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                          <GraduationCap className="h-5 w-5 mr-2" />
                          Learning Experience
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-emerald-200 rounded-lg">
                            <div className="font-medium text-emerald-800 mb-2">Active Learners</div>
                            <div className="text-2xl font-bold text-emerald-600">12,547</div>
                            <div className="text-sm text-emerald-700">Participating in session</div>
                          </div>
                          <div className="p-4 bg-white border border-emerald-200 rounded-lg">
                            <div className="font-medium text-emerald-800 mb-2">Expert Rating</div>
                            <div className="text-lg font-bold text-emerald-600">4.9/5</div>
                            <div className="text-sm text-emerald-700">Stream quality score</div>
                          </div>
                          <div className="p-4 bg-white border border-emerald-200 rounded-lg">
                            <div className="font-medium text-emerald-800 mb-2">Content Value</div>
                            <div className="text-lg font-bold text-emerald-600">Premium</div>
                            <div className="text-sm text-emerald-700">Educational content</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-sky-50 to-sky-100 border border-sky-200 rounded-lg">
                        <h4 className="font-bold text-sky-800 text-lg mb-4 flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Community Features
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-sky-600 mb-1">Live Collaboration</div>
                            <div className="text-2xl font-bold text-sky-800">Active</div>
                            <div className="text-xs text-sky-600">Real-time participation</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-sky-600 mb-1">Networking</div>
                            <div className="text-2xl font-bold text-sky-800">234</div>
                            <div className="text-xs text-sky-600">New connections made</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-sky-600 mb-1">Knowledge Sharing</div>
                            <div className="text-2xl font-bold text-sky-800">Expert</div>
                            <div className="text-xs text-sky-600">Professional insights</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Play className="h-5 w-5 mr-2 text-blue-400" />
                        Stream Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-blue-300 mb-3">Key Features</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Video Quality:</span>
                              <span className="text-blue-400 font-medium">1080p HD</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Engagement Rate:</span>
                              <span className="text-green-400 font-medium">85.7%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Fashion Analysis:</span>
                              <span className="text-purple-400 font-medium">AI-powered</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Community Size:</span>
                              <span className="text-yellow-400 font-medium">12,547</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-blue-300 mb-3">Stream Benefits</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Live Fashion Education</div>
                              <div className="text-sm text-gray-400">Expert styling tutorials & insights</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Interactive Learning</div>
                              <div className="text-sm text-gray-400">Real-time Q&A with professionals</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Community Network</div>
                              <div className="text-sm text-gray-400">Connect with fashion enthusiasts</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {joinStreamDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setJoinStreamDetailsStep(joinStreamDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {joinStreamDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to join this fashion stream?</div>
                        <div className="text-lg font-bold text-black">12,547 viewers • HD quality • AI fashion analysis</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (joinStreamDetailsStep < 4) {
                          setJoinStreamDetailsStep(joinStreamDetailsStep + 1);
                        } else {
                          // Complete stream joining
                          toast({
                            title: "🎬 Stream Joined Successfully!",
                            description: "Connected to fashion stream with HD quality, interactive features, and AI-powered style analysis.",
                          });
                          setIsJoinStreamDetailsModalOpen(false);
                          setJoinStreamDetailsStep(1);
                        }
                      }}
                    >
                      {joinStreamDetailsStep === 4 ? (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Join Fashion Stream
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Join Event Details Modal */}
          <Dialog open={isJoinEventDetailsModalOpen} onOpenChange={setIsJoinEventDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Calendar className="h-6 w-6 mr-2 text-purple-600" />
                  Event Intelligence Hub - Step {joinEventDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= joinEventDetailsStep ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < joinEventDetailsStep ? 'bg-purple-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {joinEventDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎪 Virtual Event Experience</h3>
                      <p className="text-gray-600 mb-6">Immersive virtual fashion events with expert sessions, networking opportunities, and exclusive access to industry professionals</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                        <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                          <Monitor className="h-5 w-5 mr-2" />
                          Event Technology
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-purple-700">Platform:</span>
                            <span className="font-bold text-purple-900">VR Ready</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Video Quality:</span>
                            <span className="font-bold text-purple-900">4K Streaming</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Capacity:</span>
                            <span className="font-bold text-purple-900">Unlimited</span>
                          </div>
                          <Progress value={98} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                        <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                          <Star className="h-5 w-5 mr-2" />
                          Event Features
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-pink-700">Expert Sessions:</span>
                            <span className="font-bold text-pink-900">Live</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-pink-700">Networking:</span>
                            <span className="font-bold text-pink-900">Interactive</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-pink-700">Resources:</span>
                            <span className="font-bold text-pink-900">Premium</span>
                          </div>
                          <Progress value={95} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Calendar className="h-5 w-5 mr-2 text-purple-400" />
                        Real-Time Event Statistics
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-purple-400">45,892</div>
                          <div className="text-sm text-gray-300">Registered</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-pink-400">247</div>
                          <div className="text-sm text-gray-300">Expert Speakers</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-400">96.8%</div>
                          <div className="text-sm text-gray-300">Satisfaction Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-400">156</div>
                          <div className="text-sm text-gray-300">Global Events</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinEventDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎯 Expert Sessions & Workshops</h3>
                      <p className="text-gray-600 mb-6">Comprehensive learning experiences with industry leaders and hands-on fashion masterclasses</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                          <GraduationCap className="h-4 w-4 mr-2" />
                          Masterclasses
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Sessions Available:</span>
                            <span className="font-medium">24</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Expert Instructors:</span>
                            <span className="font-medium">18</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Duration:</span>
                            <span className="font-medium">2-4 hours</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                        <h4 className="font-semibold text-teal-800 mb-3 flex items-center">
                          <Users className="h-4 w-4 mr-2" />
                          Panel Discussions
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-teal-700">Live Panels:</span>
                            <span className="font-medium">12</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-teal-700">Industry Leaders:</span>
                            <span className="font-medium">36</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-teal-700">Q&A Sessions:</span>
                            <span className="font-medium">Interactive</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3 flex items-center">
                          <Award className="h-4 w-4 mr-2" />
                          Certifications
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-orange-700">Certificates:</span>
                            <span className="font-medium">Professional</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Completion Rate:</span>
                            <span className="font-medium">89%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Industry Recognition:</span>
                            <span className="font-medium">Accredited</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        Session Schedule
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Today's Sessions</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>10:00 AM - Fashion Trends 2025:</span>
                              <span className="font-medium text-green-600">Live Now</span>
                            </div>
                            <div className="flex justify-between">
                              <span>2:00 PM - Sustainable Fashion:</span>
                              <span className="font-medium text-blue-600">Upcoming</span>
                            </div>
                            <div className="flex justify-between">
                              <span>4:00 PM - Digital Marketing:</span>
                              <span className="font-medium text-purple-600">Premium</span>
                            </div>
                            <div className="flex justify-between">
                              <span>6:00 PM - Brand Building:</span>
                              <span className="font-medium text-orange-600">Workshop</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Featured Speakers</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Anna Wintour:</span>
                              <span className="font-medium">Vogue Editor</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Virgil Abloh:</span>
                              <span className="font-medium">Off-White Founder</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Stella McCartney:</span>
                              <span className="font-medium">Sustainable Fashion</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Marc Jacobs:</span>
                              <span className="font-medium">Design Innovation</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinEventDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🤝 Networking & Collaboration</h3>
                      <p className="text-gray-600 mb-6">Professional networking opportunities with AI-powered matchmaking and collaborative project platforms</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                        <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                          <Handshake className="h-5 w-5 mr-2" />
                          Smart Networking
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-cyan-600 mb-1">AI Matchmaking</div>
                            <div className="text-lg font-bold text-cyan-800">96% Success</div>
                            <div className="text-xs text-cyan-600">Professional connections</div>
                            <Progress value={96} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-cyan-600 mb-1">Active Connections</div>
                            <div className="text-lg font-bold text-cyan-800">12,847</div>
                            <div className="text-xs text-cyan-600">Real-time networking</div>
                            <Progress value={89} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-cyan-600 mb-1">Collaboration Rate</div>
                            <div className="text-lg font-bold text-cyan-800">84.3%</div>
                            <div className="text-xs text-cyan-600">Project partnerships</div>
                            <Progress value={84.3} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                        <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                          <Target className="h-5 w-5 mr-2" />
                          Project Opportunities
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-emerald-600 mb-1">Active Projects</div>
                            <div className="text-lg font-bold text-emerald-800">347</div>
                            <div className="text-xs text-emerald-600">Collaboration opportunities</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-emerald-600 mb-1">Success Stories</div>
                            <div className="text-lg font-bold text-emerald-800">1,847</div>
                            <div className="text-xs text-emerald-600">Completed collaborations</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-emerald-600 mb-1">Industry Reach</div>
                            <div className="text-lg font-bold text-emerald-800">Global</div>
                            <div className="text-xs text-emerald-600">Worldwide connections</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Users className="h-5 w-5 mr-2 text-purple-400" />
                        Event Networking Intelligence
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Connection Quality</div>
                          <div className="text-2xl font-bold text-purple-400">Premium</div>
                          <div className="text-xs text-purple-300">Industry professionals</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Match Accuracy</div>
                          <div className="text-2xl font-bold text-cyan-400">96%</div>
                          <div className="text-xs text-cyan-300">AI-powered matching</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Collaboration Rate</div>
                          <div className="text-2xl font-bold text-emerald-400">84.3%</div>
                          <div className="text-xs text-emerald-300">Project success rate</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {joinEventDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎁 Exclusive Access & Benefits</h3>
                      <p className="text-gray-600 mb-6">Premium resources, exclusive content, and post-event benefits for comprehensive fashion education</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                        <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                          <Crown className="h-5 w-5 mr-2" />
                          Premium Resources
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-amber-200 rounded-lg">
                            <div className="font-medium text-amber-800 mb-2">Resource Library</div>
                            <div className="text-2xl font-bold text-amber-600">2,847</div>
                            <div className="text-sm text-amber-700">Premium materials</div>
                          </div>
                          <div className="p-4 bg-white border border-amber-200 rounded-lg">
                            <div className="font-medium text-amber-800 mb-2">Video Content</div>
                            <div className="text-lg font-bold text-amber-600">450+ Hours</div>
                            <div className="text-sm text-amber-700">Exclusive recordings</div>
                          </div>
                          <div className="p-4 bg-white border border-amber-200 rounded-lg">
                            <div className="font-medium text-amber-800 mb-2">Access Duration</div>
                            <div className="text-lg font-bold text-amber-600">Lifetime</div>
                            <div className="text-sm text-amber-700">Unlimited access</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                        <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                          <Gift className="h-5 w-5 mr-2" />
                          Event Benefits
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Certificate</div>
                            <div className="text-2xl font-bold text-rose-800">Professional</div>
                            <div className="text-xs text-rose-600">Industry recognized</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Community Access</div>
                            <div className="text-2xl font-bold text-rose-800">VIP</div>
                            <div className="text-xs text-rose-600">Exclusive networking</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-rose-600 mb-1">Future Events</div>
                            <div className="text-2xl font-bold text-rose-800">Priority</div>
                            <div className="text-xs text-rose-600">Early bird access</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Calendar className="h-5 w-5 mr-2 text-purple-400" />
                        Event Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-purple-300 mb-3">Key Features</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Event Type:</span>
                              <span className="text-purple-400 font-medium">Virtual Fashion Week</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Speakers:</span>
                              <span className="text-pink-400 font-medium">247 Experts</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Networking:</span>
                              <span className="text-cyan-400 font-medium">AI-Powered</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Resources:</span>
                              <span className="text-amber-400 font-medium">Premium</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-purple-300 mb-3">Event Benefits</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Expert Masterclasses</div>
                              <div className="text-sm text-gray-400">24 live sessions with industry leaders</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Professional Networking</div>
                              <div className="text-sm text-gray-400">Connect with 45,892 fashion professionals</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Lifetime Access</div>
                              <div className="text-sm text-gray-400">450+ hours of premium content</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {joinEventDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setJoinEventDetailsStep(joinEventDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {joinEventDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to join this exclusive fashion event?</div>
                        <div className="text-lg font-bold text-black">45,892 registered • 247 experts • Premium resources</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (joinEventDetailsStep < 4) {
                          setJoinEventDetailsStep(joinEventDetailsStep + 1);
                        } else {
                          // Complete event joining
                          toast({
                            title: "🎪 Event Registration Successful!",
                            description: "Registered for virtual fashion event with expert sessions, premium networking, and lifetime access to resources.",
                          });
                          setIsJoinEventDetailsModalOpen(false);
                          setJoinEventDetailsStep(1);
                        }
                      }}
                    >
                      {joinEventDetailsStep === 4 ? (
                        <>
                          <Calendar className="h-4 w-4 mr-2" />
                          Join Fashion Event
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Apply Now Details Modal */}
          <Dialog open={isApplyNowDetailsModalOpen} onOpenChange={setIsApplyNowDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Handshake className="h-6 w-6 mr-2 text-emerald-600" />
                  Collaboration Intelligence Hub - Step {applyNowDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= applyNowDetailsStep ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < applyNowDetailsStep ? 'bg-emerald-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {applyNowDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🤝 Brand Collaboration Intelligence</h3>
                      <p className="text-gray-600 mb-6">Advanced partnership application system with AI-powered brand matching, monetization tracking, and comprehensive campaign analytics</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                        <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                          <Target className="h-5 w-5 mr-2" />
                          Smart Matching
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-emerald-700">Brand Compatibility:</span>
                            <span className="font-bold text-emerald-900">97.3%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-emerald-700">Audience Match:</span>
                            <span className="font-bold text-emerald-900">94.7%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-emerald-700">Success Rate:</span>
                            <span className="font-bold text-emerald-900">89.2%</span>
                          </div>
                          <Progress value={97.3} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                        <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                          <DollarSign className="h-5 w-5 mr-2" />
                          Monetization Potential
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-teal-700">Est. Revenue:</span>
                            <span className="font-bold text-teal-900">$2,847</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-teal-700">Commission Rate:</span>
                            <span className="font-bold text-teal-900">12.5%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-teal-700">Payment Terms:</span>
                            <span className="font-bold text-teal-900">Net 30</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Handshake className="h-5 w-5 mr-2 text-emerald-400" />
                        Real-Time Collaboration Statistics
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-emerald-400">1,847</div>
                          <div className="text-sm text-gray-300">Active Brands</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-teal-400">89.2%</div>
                          <div className="text-sm text-gray-300">Success Rate</div>
                        </div>
                        <div className="flex-direction">
                          <div className="text-2xl font-bold text-cyan-400">$4.2M</div>
                          <div className="text-sm text-gray-300">Total Revenue</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-400">247</div>
                          <div className="text-sm text-gray-300">Active Campaigns</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {applyNowDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">📊 Application Analytics</h3>
                      <p className="text-gray-600 mb-6">Comprehensive application tracking with AI-powered optimization and performance insights</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Application Status
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Processing Time:</span>
                            <span className="font-medium">24-48 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Approval Rate:</span>
                            <span className="font-medium">89.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Fast Track:</span>
                            <span className="font-medium">Available</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3 flex items-center">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Performance Metrics
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-orange-700">Profile Views:</span>
                            <span className="font-medium">12,847</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Engagement Rate:</span>
                            <span className="font-medium">8.7%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Brand Matches:</span>
                            <span className="font-medium">247</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                          <Award className="h-4 w-4 mr-2" />
                          Qualifications
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-purple-700">Profile Score:</span>
                            <span className="font-medium">8.9/10</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Compliance:</span>
                            <span className="font-medium">Verified</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-700">Portfolio Quality:</span>
                            <span className="font-medium">Premium</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Bot className="h-5 w-5 mr-2" />
                        AI Application Optimizer
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Optimization Suggestions</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Profile Completion:</span>
                              <span className="font-medium text-green-600">97% Complete</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Portfolio Quality:</span>
                              <span className="font-medium text-blue-600">Premium Level</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Brand Alignment:</span>
                              <span className="font-medium text-purple-600">94.7% Match</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Application Strength:</span>
                              <span className="font-medium text-orange-600">High Priority</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Success Probability</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Current Application:</span>
                              <span className="font-medium">89.2%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>With Optimizations:</span>
                              <span className="font-medium">96.8%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Time to Approval:</span>
                              <span className="font-medium">24-48 hours</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Revenue Potential:</span>
                              <span className="font-medium">$2,847+</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {applyNowDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">💰 Revenue & Monetization</h3>
                      <p className="text-gray-600 mb-6">Comprehensive revenue tracking with advanced monetization strategies and performance analytics</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <DollarSign className="h-5 w-5 mr-2" />
                          Revenue Breakdown
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Base Commission</div>
                            <div className="text-lg font-bold text-green-800">$1,247</div>
                            <div className="text-xs text-green-600">12.5% of campaign value</div>
                            <Progress value={75} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Performance Bonus</div>
                            <div className="text-lg font-bold text-green-800">$892</div>
                            <div className="text-xs text-green-600">Engagement-based rewards</div>
                            <Progress value={65} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Referral Income</div>
                            <div className="text-lg font-bold text-green-800">$708</div>
                            <div className="text-xs text-green-600">Network expansion bonus</div>
                            <Progress value={45} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Growth Opportunities
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Campaign Scaling</div>
                            <div className="text-2xl font-bold text-blue-800">3x</div>
                            <div className="text-xs text-blue-600">Revenue multiplier potential</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Brand Partnerships</div>
                            <div className="text-2xl font-bold text-blue-800">47</div>
                            <div className="text-xs text-blue-600">Available opportunities</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Market Potential</div>
                            <div className="text-2xl font-bold text-blue-800">$15K+</div>
                            <div className="text-xs text-blue-600">Monthly earning potential</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Crown className="h-5 w-5 mr-2 text-emerald-400" />
                        Collaboration Intelligence
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Revenue Tracking</div>
                          <div className="text-2xl font-bold text-emerald-400">Real-time</div>
                          <div className="text-xs text-emerald-300">Live analytics dashboard</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Payment Security</div>
                          <div className="text-2xl font-bold text-teal-400">Guaranteed</div>
                          <div className="text-xs text-teal-300">Protected transactions</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Growth Rate</div>
                          <div className="text-2xl font-bold text-blue-400">247%</div>
                          <div className="text-xs text-blue-300">Annual revenue increase</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {applyNowDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎯 Campaign Management</h3>
                      <p className="text-gray-600 mb-6">Advanced campaign tools with AI optimization, performance tracking, and collaborative project management</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                        <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                          <Target className="h-5 w-5 mr-2" />
                          Campaign Tools
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-purple-200 rounded-lg">
                            <div className="font-medium text-purple-800 mb-2">Content Planner</div>
                            <div className="text-2xl font-bold text-purple-600">AI-Powered</div>
                            <div className="text-sm text-purple-700">Automated scheduling & optimization</div>
                          </div>
                          <div className="p-4 bg-white border border-purple-200 rounded-lg">
                            <div className="font-medium text-purple-800 mb-2">Performance Analytics</div>
                            <div className="text-lg font-bold text-purple-600">Real-time</div>
                            <div className="text-sm text-purple-700">Comprehensive tracking dashboard</div>
                          </div>
                          <div className="p-4 bg-white border border-purple-200 rounded-lg">
                            <div className="font-medium text-purple-800 mb-2">Brand Communication</div>
                            <div className="text-lg font-bold text-purple-600">Integrated</div>
                            <div className="text-sm text-purple-700">Seamless collaboration tools</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                        <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                          <Sparkles className="h-5 w-5 mr-2" />
                          Success Metrics
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-amber-600 mb-1">Campaign Success</div>
                            <div className="text-2xl font-bold text-amber-800">89.2%</div>
                            <div className="text-xs text-amber-600">Completion rate</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-amber-600 mb-1">Brand Satisfaction</div>
                            <div className="text-2xl font-bold text-amber-800">4.9/5</div>
                            <div className="text-xs text-amber-600">Average rating</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-amber-600 mb-1">ROI Growth</div>
                            <div className="text-2xl font-bold text-amber-800">347%</div>
                            <div className="text-xs text-amber-600">Performance improvement</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Handshake className="h-5 w-5 mr-2 text-emerald-400" />
                        Application Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-emerald-300 mb-3">Key Features</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Brand Matching:</span>
                              <span className="text-emerald-400 font-medium">97.3% Compatibility</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Revenue Potential:</span>
                              <span className="text-teal-400 font-medium">$2,847+</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Success Rate:</span>
                              <span className="text-blue-400 font-medium">89.2%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Campaign Tools:</span>
                              <span className="text-purple-400 font-medium">AI-Powered</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-emerald-300 mb-3">Application Benefits</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Smart Brand Matching</div>
                              <div className="text-sm text-gray-400">AI-powered compatibility analysis</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Revenue Optimization</div>
                              <div className="text-sm text-gray-400">Maximize earning potential</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Campaign Management</div>
                              <div className="text-sm text-gray-400">Complete collaboration tools</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {applyNowDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setApplyNowDetailsStep(applyNowDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {applyNowDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to apply for this brand collaboration?</div>
                        <div className="text-lg font-bold text-black">97.3% compatibility • $2,847+ revenue • AI optimization</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (applyNowDetailsStep < 4) {
                          setApplyNowDetailsStep(applyNowDetailsStep + 1);
                        } else {
                          // Complete application
                          toast({
                            title: "🤝 Application Submitted Successfully!",
                            description: "Brand collaboration application submitted with AI optimization, smart matching, and comprehensive campaign tools.",
                          });
                          setIsApplyNowDetailsModalOpen(false);
                          setApplyNowDetailsStep(1);
                        }
                      }}
                    >
                      {applyNowDetailsStep === 4 ? (
                        <>
                          <Handshake className="h-4 w-4 mr-2" />
                          Submit Application
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Share Style Details Modal */}
          <Dialog open={isShareStyleDetailsModalOpen} onOpenChange={setIsShareStyleDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Camera className="h-6 w-6 mr-2 text-indigo-600" />
                  Content Creation Intelligence Hub - Step {shareStyleDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= shareStyleDetailsStep ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < shareStyleDetailsStep ? 'bg-indigo-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {shareStyleDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">📸 Content Creation Intelligence</h3>
                      <p className="text-gray-600 mb-6">Advanced style sharing platform with AI-powered content optimization, trend analysis, and comprehensive engagement analytics</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                        <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                          <Sparkles className="h-5 w-5 mr-2" />
                          AI Content Optimizer
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Content Quality:</span>
                            <span className="font-bold text-indigo-900">94.8%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Trend Relevance:</span>
                            <span className="font-bold text-indigo-900">91.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-700">Engagement Score:</span>
                            <span className="font-bold text-indigo-900">88.7%</span>
                          </div>
                          <Progress value={94.8} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                        <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                          <Camera className="h-5 w-5 mr-2" />
                          Media Enhancement
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-cyan-700">Image Quality:</span>
                            <span className="font-bold text-cyan-900">4K Ready</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-cyan-700">Filters Available:</span>
                            <span className="font-bold text-cyan-900">247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-cyan-700">AI Enhancement:</span>
                            <span className="font-bold text-cyan-900">Active</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2 text-indigo-400" />
                        Real-Time Content Statistics
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-indigo-400">2.3M</div>
                          <div className="text-sm text-gray-300">Daily Posts</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-cyan-400">94.8%</div>
                          <div className="text-sm text-gray-300">Quality Score</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-400">847K</div>
                          <div className="text-sm text-gray-300">Active Creators</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-400">12.4M</div>
                          <div className="text-sm text-gray-300">Daily Views</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {shareStyleDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎨 Style Analysis & Trends</h3>
                      <p className="text-gray-600 mb-6">AI-powered style recognition with real-time trend analysis and personalized content recommendations</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-violet-50 border border-violet-200 rounded-lg">
                        <h4 className="font-semibold text-violet-800 mb-3 flex items-center">
                          <Eye className="h-4 w-4 mr-2" />
                          Style Recognition
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-violet-700">AI Accuracy:</span>
                            <span className="font-medium">96.3%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-violet-700">Style Categories:</span>
                            <span className="font-medium">247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-violet-700">Brand Detection:</span>
                            <span className="font-medium">Active</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
                        <h4 className="font-semibold text-rose-800 mb-3 flex items-center">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Trend Analysis
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-rose-700">Current Trends:</span>
                            <span className="font-medium">147</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-rose-700">Trend Score:</span>
                            <span className="font-medium">91.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-rose-700">Viral Potential:</span>
                            <span className="font-medium">High</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <h4 className="font-semibold text-amber-800 mb-3 flex items-center">
                          <Palette className="h-4 w-4 mr-2" />
                          Color Analysis
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-amber-700">Color Harmony:</span>
                            <span className="font-medium">88.9%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-amber-700">Seasonal Match:</span>
                            <span className="font-medium">94.1%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-amber-700">Palette Score:</span>
                            <span className="font-medium">Premium</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Bot className="h-5 w-5 mr-2" />
                        AI Style Insights
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Style Analysis</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Current Style:</span>
                              <span className="font-medium text-purple-600">Contemporary Chic</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Style Confidence:</span>
                              <span className="font-medium text-blue-600">96.3%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Outfit Cohesion:</span>
                              <span className="font-medium text-green-600">94.7%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Trend Alignment:</span>
                              <span className="font-medium text-orange-600">91.2%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Content Optimization</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Optimal Posting Time:</span>
                              <span className="font-medium">2:30 PM PST</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Best Hashtags:</span>
                              <span className="font-medium">Generated</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Caption Optimization:</span>
                              <span className="font-medium">AI-Enhanced</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Engagement Prediction:</span>
                              <span className="font-medium">88.7%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {shareStyleDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">📈 Engagement & Analytics</h3>
                      <p className="text-gray-600 mb-6">Comprehensive engagement tracking with AI-powered analytics and performance optimization</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Audience Analytics
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Active Followers</div>
                            <div className="text-lg font-bold text-green-800">247,892</div>
                            <div className="text-xs text-green-600">+12.7% this week</div>
                            <Progress value={87} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Engagement Rate</div>
                            <div className="text-lg font-bold text-green-800">8.7%</div>
                            <div className="text-xs text-green-600">Above industry average</div>
                            <Progress value={87} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Reach Growth</div>
                            <div className="text-lg font-bold text-green-800">347%</div>
                            <div className="text-xs text-green-600">Monthly increase</div>
                            <Progress value={95} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Performance Insights
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Best Content Type</div>
                            <div className="text-2xl font-bold text-blue-800">Outfit Posts</div>
                            <div className="text-xs text-blue-600">92% engagement rate</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Optimal Time</div>
                            <div className="text-2xl font-bold text-blue-800">2:30 PM</div>
                            <div className="text-xs text-blue-600">Peak audience activity</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Viral Score</div>
                            <div className="text-2xl font-bold text-blue-800">89.4%</div>
                            <div className="text-xs text-blue-600">High viral potential</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-indigo-400" />
                        Content Intelligence Analytics
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Content Quality</div>
                          <div className="text-2xl font-bold text-green-400">94.8%</div>
                          <div className="text-xs text-green-300">AI-optimized content</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Trend Alignment</div>
                          <div className="text-2xl font-bold text-blue-400">91.2%</div>
                          <div className="text-xs text-blue-300">Current fashion trends</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Viral Potential</div>
                          <div className="text-2xl font-bold text-purple-400">89.4%</div>
                          <div className="text-xs text-purple-300">High engagement score</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {shareStyleDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🚀 Publishing & Optimization</h3>
                      <p className="text-gray-600 mb-6">Advanced publishing tools with AI-powered scheduling, hashtag optimization, and cross-platform distribution</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                        <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                          <Clock className="h-5 w-5 mr-2" />
                          Smart Scheduling
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-purple-200 rounded-lg">
                            <div className="font-medium text-purple-800 mb-2">Optimal Time</div>
                            <div className="text-2xl font-bold text-purple-600">2:30 PM</div>
                            <div className="text-sm text-purple-700">PST - Peak engagement window</div>
                          </div>
                          <div className="p-4 bg-white border border-purple-200 rounded-lg">
                            <div className="font-medium text-purple-800 mb-2">Audience Activity</div>
                            <div className="text-lg font-bold text-purple-600">94.7%</div>
                            <div className="text-sm text-purple-700">Active followers online</div>
                          </div>
                          <div className="p-4 bg-white border border-purple-200 rounded-lg">
                            <div className="font-medium text-purple-800 mb-2">Cross-Platform</div>
                            <div className="text-lg font-bold text-purple-600">Enabled</div>
                            <div className="text-sm text-purple-700">Multi-platform distribution</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg">
                        <h4 className="font-bold text-orange-800 text-lg mb-4 flex items-center">
                          <Sparkles className="h-5 w-5 mr-2" />
                          Content Optimization
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-orange-600 mb-1">Hashtag Generation</div>
                            <div className="text-2xl font-bold text-orange-800">AI-Powered</div>
                            <div className="text-xs text-orange-600">247 trending hashtags</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-orange-600 mb-1">Caption Enhancement</div>
                            <div className="text-2xl font-bold text-orange-800">Active</div>
                            <div className="text-xs text-orange-600">Natural language processing</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-orange-600 mb-1">SEO Optimization</div>
                            <div className="text-2xl font-bold text-orange-800">Premium</div>
                            <div className="text-xs text-orange-600">Search visibility boost</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Camera className="h-5 w-5 mr-2 text-indigo-400" />
                        Content Creation Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-indigo-300 mb-3">Key Features</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">AI Enhancement:</span>
                              <span className="text-indigo-400 font-medium">94.8% Quality</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Style Analysis:</span>
                              <span className="text-cyan-400 font-medium">96.3% Accuracy</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Engagement Prediction:</span>
                              <span className="text-purple-400 font-medium">88.7%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Publishing Tools:</span>
                              <span className="text-orange-400 font-medium">Advanced</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-indigo-300 mb-3">Content Benefits</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">AI Content Optimization</div>
                              <div className="text-sm text-gray-400">Smart enhancement & quality improvement</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Trend Intelligence</div>
                              <div className="text-sm text-gray-400">Real-time fashion trend analysis</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Smart Publishing</div>
                              <div className="text-sm text-gray-400">Optimal timing & cross-platform distribution</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {shareStyleDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setShareStyleDetailsStep(shareStyleDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {shareStyleDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to share your style with AI optimization?</div>
                        <div className="text-lg font-bold text-black">94.8% quality • 91.2% trend • Smart publishing</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (shareStyleDetailsStep < 4) {
                          setShareStyleDetailsStep(shareStyleDetailsStep + 1);
                        } else {
                          // Complete content creation
                          toast({
                            title: "📸 Style Content Created Successfully!",
                            description: "Fashion content published with AI optimization, trend analysis, and smart scheduling for maximum engagement.",
                          });
                          setIsShareStyleDetailsModalOpen(false);
                          setShareStyleDetailsStep(1);
                        }
                      }}
                    >
                      {shareStyleDetailsStep === 4 ? (
                        <>
                          <Camera className="h-4 w-4 mr-2" />
                          Publish Style Content
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* AI Insights Details Modal */}
          <Dialog open={isAiInsightsDetailsModalOpen} onOpenChange={setIsAiInsightsDetailsModalOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Bot className="h-6 w-6 mr-2 text-violet-600" />
                  AI Intelligence Hub - Step {aiInsightsDetailsStep} of 4
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Step Indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          step <= aiInsightsDetailsStep ? 'bg-violet-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step}
                        </div>
                        {step < 4 && (
                          <div className={`w-12 h-1 ${
                            step < aiInsightsDetailsStep ? 'bg-violet-600' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                {aiInsightsDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🤖 AI Intelligence System</h3>
                      <p className="text-gray-600 mb-6">Advanced artificial intelligence platform with personalized recommendations, trend analysis, and comprehensive fashion intelligence</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                        <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                          <Brain className="h-5 w-5 mr-2" />
                          Neural Fashion Analysis
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-violet-700">AI Accuracy:</span>
                            <span className="font-bold text-violet-900">98.7%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-violet-700">Processing Speed:</span>
                            <span className="font-bold text-violet-900">0.2ms</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-violet-700">Model Version:</span>
                            <span className="font-bold text-violet-900">v4.2</span>
                          </div>
                          <Progress value={98.7} className="h-2" />
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-lime-50 to-lime-100 border border-lime-200 rounded-lg">
                        <h4 className="font-bold text-lime-800 text-lg mb-4 flex items-center">
                          <Zap className="h-5 w-5 mr-2" />
                          Real-Time Intelligence
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-lime-700">Live Insights:</span>
                            <span className="font-bold text-lime-900">24/7</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-lime-700">Data Sources:</span>
                            <span className="font-bold text-lime-900">247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-lime-700">Update Frequency:</span>
                            <span className="font-bold text-lime-900">Real-time</span>
                          </div>
                          <Progress value={95} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-violet-400" />
                        AI Performance Metrics
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-violet-400">98.7%</div>
                          <div className="text-sm text-gray-300">Accuracy Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-lime-400">2.4M</div>
                          <div className="text-sm text-gray-300">Daily Analyses</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-cyan-400">0.2ms</div>
                          <div className="text-sm text-gray-300">Response Time</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-pink-400">99.9%</div>
                          <div className="text-sm text-gray-300">Uptime</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {aiInsightsDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🎯 Personalized Recommendations</h3>
                      <p className="text-gray-600 mb-6">AI-powered personalization engine with advanced user profiling and predictive analytics</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <h4 className="font-semibold text-emerald-800 mb-3 flex items-center">
                          <User className="h-4 w-4 mr-2" />
                          User Profiling
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-emerald-700">Profile Completion:</span>
                            <span className="font-medium">94.3%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-emerald-700">Behavioral Data:</span>
                            <span className="font-medium">2,847 points</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-emerald-700">Preference Score:</span>
                            <span className="font-medium">8.9/10</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Trend Prediction
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-700">Accuracy Rate:</span>
                            <span className="font-medium">91.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Trends Tracked:</span>
                            <span className="font-medium">1,247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700">Forecast Range:</span>
                            <span className="font-medium">3 months</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-3 flex items-center">
                          <Star className="h-4 w-4 mr-2" />
                          Recommendation Engine
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-orange-700">Match Quality:</span>
                            <span className="font-medium">96.8%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Daily Suggestions:</span>
                            <span className="font-medium">247</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-orange-700">Success Rate:</span>
                            <span className="font-medium">89.4%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                        <Bot className="h-5 w-5 mr-2" />
                        AI Learning System
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Machine Learning Metrics</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Model Training:</span>
                              <span className="font-medium text-green-600">Continuous</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Data Quality:</span>
                              <span className="font-medium text-blue-600">98.7%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Learning Rate:</span>
                              <span className="font-medium text-purple-600">Adaptive</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Neural Networks:</span>
                              <span className="font-medium text-orange-600">47 Active</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-3">Personalization Depth</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Style Preferences:</span>
                              <span className="font-medium">2,847 analyzed</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Behavioral Patterns:</span>
                              <span className="font-medium">147 identified</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Trend Alignment:</span>
                              <span className="font-medium">94.3%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Prediction Accuracy:</span>
                              <span className="font-medium">91.2%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {aiInsightsDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">📊 Analytics & Intelligence</h3>
                      <p className="text-gray-600 mb-6">Comprehensive analytics dashboard with AI-powered insights and predictive modeling</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                        <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                          <BarChart3 className="h-5 w-5 mr-2" />
                          Performance Analytics
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">Content Engagement</div>
                            <div className="text-lg font-bold text-blue-800">247,892</div>
                            <div className="text-xs text-blue-600">+18.7% vs last month</div>
                            <Progress value={87} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">AI Accuracy</div>
                            <div className="text-lg font-bold text-blue-800">98.7%</div>
                            <div className="text-xs text-blue-600">Continuous improvement</div>
                            <Progress value={98.7} className="h-2 mt-2" />
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-blue-600 mb-1">User Satisfaction</div>
                            <div className="text-lg font-bold text-blue-800">9.4/10</div>
                            <div className="text-xs text-blue-600">Industry-leading score</div>
                            <Progress value={94} className="h-2 mt-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                        <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                          <Zap className="h-5 w-5 mr-2" />
                          Intelligence Insights
                        </h4>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-purple-600 mb-1">Pattern Recognition</div>
                            <div className="text-2xl font-bold text-purple-800">Advanced</div>
                            <div className="text-xs text-purple-600">247 patterns identified</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-purple-600 mb-1">Predictive Modeling</div>
                            <div className="text-2xl font-bold text-purple-800">Real-time</div>
                            <div className="text-xs text-purple-600">0.2ms response time</div>
                          </div>
                          <div className="p-3 bg-white rounded-lg">
                            <div className="text-sm text-purple-600 mb-1">Smart Automation</div>
                            <div className="text-2xl font-bold text-purple-800">Active</div>
                            <div className="text-xs text-purple-600">89.4% efficiency gain</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Brain className="h-5 w-5 mr-2 text-violet-400" />
                        AI Intelligence Dashboard
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Neural Processing</div>
                          <div className="text-2xl font-bold text-violet-400">98.7%</div>
                          <div className="text-xs text-violet-300">Accuracy rate</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Machine Learning</div>
                          <div className="text-2xl font-bold text-lime-400">24/7</div>
                          <div className="text-xs text-lime-300">Continuous training</div>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <div className="text-sm text-gray-300 mb-2">Prediction Engine</div>
                          <div className="text-2xl font-bold text-cyan-400">91.2%</div>
                          <div className="text-xs text-cyan-300">Forecast accuracy</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {aiInsightsDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-black mb-4">🚀 Advanced AI Features</h3>
                      <p className="text-gray-600 mb-6">Cutting-edge artificial intelligence capabilities with neural networks, deep learning, and autonomous systems</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                        <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                          <Cpu className="h-5 w-5 mr-2" />
                          Neural Networks
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                            <div className="font-medium text-indigo-800 mb-2">Deep Learning</div>
                            <div className="text-2xl font-bold text-indigo-600">47 Layers</div>
                            <div className="text-sm text-indigo-700">Advanced neural architecture</div>
                          </div>
                          <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                            <div className="font-medium text-indigo-800 mb-2">Processing Power</div>
                            <div className="text-lg font-bold text-indigo-600">2.4M ops/sec</div>
                            <div className="text-sm text-indigo-700">Real-time analysis capability</div>
                          </div>
                          <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                            <div className="font-medium text-indigo-800 mb-2">Auto-Learning</div>
                            <div className="text-lg font-bold text-indigo-600">Continuous</div>
                            <div className="text-sm text-indigo-700">Self-improving algorithms</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                        <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                          <Sparkles className="h-5 w-5 mr-2" />
                          Smart Automation
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Automated Insights</div>
                            <div className="text-2xl font-bold text-green-800">Real-time</div>
                            <div className="text-xs text-green-600">Instant intelligence delivery</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Smart Filtering</div>
                            <div className="text-2xl font-bold text-green-800">Dynamic</div>
                            <div className="text-xs text-green-600">Adaptive content curation</div>
                          </div>
                          <div className="p-4 bg-white rounded-lg">
                            <div className="text-sm text-green-600 mb-1">Predictive Actions</div>
                            <div className="text-2xl font-bold text-green-800">Active</div>
                            <div className="text-xs text-green-600">Proactive recommendations</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <Bot className="h-5 w-5 mr-2 text-violet-400" />
                        AI Intelligence Summary
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-violet-300 mb-3">Core Capabilities</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-300">Neural Processing:</span>
                              <span className="text-violet-400 font-medium">98.7% Accuracy</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Real-time Analysis:</span>
                              <span className="text-lime-400 font-medium">0.2ms Response</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Prediction Engine:</span>
                              <span className="text-cyan-400 font-medium">91.2% Success</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-300">Smart Automation:</span>
                              <span className="text-green-400 font-medium">Advanced</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-violet-300 mb-3">AI Benefits</h5>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Neural Fashion Intelligence</div>
                              <div className="text-sm text-gray-400">Advanced pattern recognition & analysis</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Predictive Personalization</div>
                              <div className="text-sm text-gray-400">AI-powered user preference modeling</div>
                            </div>
                            <div className="p-3 bg-gray-800 rounded-lg">
                              <div className="font-medium text-white">Real-time Intelligence</div>
                              <div className="text-sm text-gray-400">Instant insights & recommendations</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-2">
                    {aiInsightsDetailsStep > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={() => setAiInsightsDetailsStep(aiInsightsDetailsStep - 1)}
                        className="border-gray-300"
                      >
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {aiInsightsDetailsStep === 4 && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Ready to activate full AI intelligence system?</div>
                        <div className="text-lg font-bold text-black">98.7% accuracy • 0.2ms response • Advanced automation</div>
                      </div>
                    )}
                    
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (aiInsightsDetailsStep < 4) {
                          setAiInsightsDetailsStep(aiInsightsDetailsStep + 1);
                        } else {
                          // Complete AI activation
                          toast({
                            title: "🤖 AI Intelligence System Activated!",
                            description: "Full AI intelligence activated with neural processing, predictive analytics, and smart automation.",
                          });
                          setIsAiInsightsDetailsModalOpen(false);
                          setAiInsightsDetailsStep(1);
                        }
                      }}
                    >
                      {aiInsightsDetailsStep === 4 ? (
                        <>
                          <Bot className="h-4 w-4 mr-2" />
                          Activate AI Intelligence
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

        </div>
      </div>
    </div>
  );
}