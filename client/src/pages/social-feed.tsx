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
  Handshake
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
      await apiRequest("/api/social-feed", {
        method: "POST",
        body: JSON.stringify(postData),
        headers: { "Content-Type": "application/json" },
      });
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
      await apiRequest(`/api/social-feed/${postId}/like`, { method: "POST" });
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
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  Fashion Social Hub
                </h1>
                <p className="text-lg text-black">Discover, create, and share your style journey with the fashion community</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Badge className="bg-red-500 text-white animate-pulse flex items-center">
                  <Wifi className="h-3 w-3 mr-1" />
                  {liveViewers.toLocaleString()} live
                </Badge>
                
                <Dialog open={aiRecommendationsOpen} onOpenChange={setAiRecommendationsOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <Bot className="h-4 w-4 mr-2" />
                      AI Insights
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={isPosting} onOpenChange={setIsPosting}>
                  <DialogTrigger asChild>
                    <Button className="bg-black text-white hover:bg-gray-800">
                      <Camera className="h-4 w-4 mr-2" />
                      Share Style
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
            </div>

            {/* Live Activity Bar */}
            <Card className="mb-6 bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-200">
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
                                <Button size="sm" variant="secondary" className="text-black">
                                  <ShoppingBag className="h-3 w-3 mr-1" />
                                  Shop Look
                                </Button>
                                <Button size="sm" variant="secondary" className="text-black">
                                  <Wand2 className="h-3 w-3 mr-1" />
                                  Try On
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
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Gift className="h-4 w-4 mr-1" />
                              Send Gift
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
                              <Button size="sm" variant="secondary" className="text-black">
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
                      <Button variant="outline" className="w-full border-black text-black">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Shop The Look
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
                            className="text-black"
                            onClick={() => joinLiveStream(stream.id)}
                          >
                            <Play className="h-3 w-3 mr-1" />
                            {stream.isLive ? 'Join' : 'Watch'}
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
                          <Button size="sm" className="bg-red-500 text-white hover:bg-red-600">
                            Join Now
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
                        <Button size="sm" className="bg-black text-white">
                          {event.price === "Free" ? "Join Event" : "Register"}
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

                      <Button className="w-full bg-black text-white">
                        Apply Now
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

        </div>
      </div>
    </div>
  );
}