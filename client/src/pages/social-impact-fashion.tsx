import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  ImageIcon,
  Bell,
  Settings,
  Filter,
  Search,
  RefreshCw,
  Lock,
  Unlock
} from "lucide-react";

export default function SocialImpactFashion() {
  const [selectedCause, setSelectedCause] = useState("sustainability");
  const [activeTab, setActiveTab] = useState("overview");
  const [impactCalculatorOpen, setImpactCalculatorOpen] = useState(false);
  const [activismStudioOpen, setActivismStudioOpen] = useState(false);
  const [socialShareOpen, setSocialShareOpen] = useState(false);
  const [challengeModalOpen, setChallengeModalOpen] = useState(false);
  const [donationAmount, setDonationAmount] = useState("");
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);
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
    setChallengeModalOpen(true);
    toast({
      title: "Challenge Accepted!",
      description: `You've joined "${challenge.title}". Start making impact!`,
    });
  };

  const shareImpact = (platform: string) => {
    toast({
      title: "Impact Shared!",
      description: `Your fashion activism journey has been shared on ${platform}!`,
    });
    setSocialShareOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50 py-8">
      <div className="container mx-auto px-4">
        {/* Enhanced Header with Live Stats */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Fashion Activism Hub
            </h1>
            <p className="text-lg text-black max-w-3xl mx-auto">
              Transform fashion through collective action. Calculate your impact, join global movements, and earn rewards for positive change.
            </p>
          </div>

          {/* Live Global Impact Counter */}
          <Card className="mb-6 bg-gradient-to-r from-green-100 to-blue-100 border-2 border-green-200">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-black mb-2 flex items-center justify-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Live Global Impact
                  <Badge className="ml-2 bg-green-500 text-white animate-pulse">LIVE</Badge>
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-1">{liveStats.globalImpact.toLocaleString()}</div>
                  <div className="text-sm text-black">Items Saved from Waste</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{liveStats.activeCampaigns}</div>
                  <div className="text-sm text-black">Active Campaigns</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-1">{liveStats.onlineActivists.toLocaleString()}</div>
                  <div className="text-sm text-black">Online Activists</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-1">${(liveStats.fundsRaised / 1000000).toFixed(1)}M</div>
                  <div className="text-sm text-black">Funds Raised</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Level Progress */}
          <Card className="mb-6 bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="text-4xl mr-3">{currentLevel?.badge}</div>
                  <div>
                    <h3 className="text-xl font-bold text-black">{currentLevel?.title}</h3>
                    <p className="text-sm text-black">Level {userLevel} Fashion Activist</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">{userXP} XP</div>
                  <div className="text-sm text-black">{nextLevelXP - userXP} XP to next level</div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300" 
                  style={{ width: `${progressToNext}%` }}
                ></div>
              </div>
              <p className="text-sm text-black text-center">{progressToNext.toFixed(1)}% to Level {userLevel + 1}</p>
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

                  {/* Quick Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Dialog open={impactCalculatorOpen} onOpenChange={setImpactCalculatorOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-black text-white">
                          <Calculator className="h-4 w-4 mr-2" />
                          Calculate Impact
                        </Button>
                      </DialogTrigger>
                    </Dialog>

                    <Dialog open={socialShareOpen} onOpenChange={setSocialShareOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Progress
                        </Button>
                      </DialogTrigger>
                    </Dialog>

                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Quick Donate
                    </Button>

                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <Trophy className="h-4 w-4 mr-2" />
                      View Rewards
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Social Causes */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center text-black">
                    <Heart className="h-5 w-5 mr-2" />
                    Social Causes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {socialCauses.map((cause) => (
                    <div
                      key={cause.id}
                      className={`cursor-pointer p-3 rounded-lg border-2 transition-all ${
                        selectedCause === cause.id 
                          ? 'border-black bg-gray-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedCause(cause.id)}
                    >
                      <div className="flex items-center mb-2">
                        <cause.icon className="h-4 w-4 mr-2 text-black" />
                        <Badge className={`${cause.color} text-xs`}>
                          {cause.trending}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-sm mb-1 text-black">{cause.title}</h4>
                      <p className="text-xs text-black mb-2">{cause.description}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">{cause.participants} supporters</span>
                        <span className="font-medium text-green-600">{cause.impact}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Featured Brands */}
            <Card className="mt-6 border-2 border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Featured Impactful Brands</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {impactfulBrands.map((brand) => (
                    <div key={brand.id} className="p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors">
                      <div className="flex items-center mb-3">
                        <img 
                          src={brand.thumbnail} 
                          alt={brand.name}
                          className="w-12 h-12 rounded-lg mr-3"
                        />
                        <div>
                          <h4 className="font-medium text-black">{brand.name}</h4>
                          <div className="flex items-center">
                            <div className="flex items-center mr-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < Math.floor(brand.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                              ))}
                            </div>
                            <span className="text-sm text-black">{brand.rating}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-black mb-2">{brand.cause}</p>
                      <p className="text-sm text-green-600 mb-3">{brand.impact}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {brand.certifications.map((cert, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-black text-black">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                      <Button size="sm" className="w-full bg-black text-white">
                        Shop Now
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activism Tools Tab */}
          <TabsContent value="activism" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Virtual Activism Tools */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Virtual Activism Tools</CardTitle>
                  <p className="text-sm text-black">Create change from anywhere with our digital activism platform</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {virtualActivismTools.map((tool) => (
                    <div key={tool.id} className="p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors">
                      <div className="flex items-start">
                        <tool.icon className="h-6 w-6 mr-3 mt-1 text-black" />
                        <div className="flex-1">
                          <h4 className="font-medium text-black mb-1">{tool.name}</h4>
                          <p className="text-sm text-black mb-2">{tool.description}</p>
                          <div className="flex items-center justify-between text-xs mb-3">
                            <span className="text-green-600">{tool.usage}</span>
                            <span className="text-blue-600">{tool.impact}</span>
                          </div>
                          <Button size="sm" className="bg-black text-white">
                            Launch Tool
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions Studio */}
              <Card className="border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Quick Impact Actions</CardTitle>
                  <p className="text-sm text-black">Take immediate action for positive change</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Social Media Campaign Builder */}
                  <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <h4 className="font-medium text-black mb-2 flex items-center">
                      <Camera className="h-4 w-4 mr-2" />
                      Create Social Campaign
                    </h4>
                    <p className="text-sm text-black mb-3">Generate engaging posts about sustainable fashion</p>
                    <div className="space-y-2">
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
                      <Button className="w-full bg-black text-white">
                        Generate Campaign
                      </Button>
                    </div>
                  </div>

                  {/* Petition Starter */}
                  <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                    <h4 className="font-medium text-black mb-2 flex items-center">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Start a Petition
                    </h4>
                    <p className="text-sm text-black mb-3">Rally support for fashion industry changes</p>
                    <div className="space-y-2">
                      <Input 
                        placeholder="Petition title" 
                        className="border-black"
                      />
                      <Textarea 
                        placeholder="Describe the change you want to see..." 
                        className="border-black"
                      />
                      <Button className="w-full bg-black text-white">
                        Create Petition
                      </Button>
                    </div>
                  </div>

                  {/* Brand Rating Tool */}
                  <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                    <h4 className="font-medium text-black mb-2 flex items-center">
                      <Star className="h-4 w-4 mr-2" />
                      Rate a Fashion Brand
                    </h4>
                    <p className="text-sm text-black mb-3">Help others make informed sustainable choices</p>
                    <div className="space-y-2">
                      <Input 
                        placeholder="Brand name" 
                        className="border-black"
                      />
                      <Select>
                        <SelectTrigger className="border-black">
                          <SelectValue placeholder="Sustainability rating" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5">Excellent (5 stars)</SelectItem>
                          <SelectItem value="4">Good (4 stars)</SelectItem>
                          <SelectItem value="3">Average (3 stars)</SelectItem>
                          <SelectItem value="2">Poor (2 stars)</SelectItem>
                          <SelectItem value="1">Very Poor (1 star)</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button className="w-full bg-black text-white">
                        Submit Rating
                      </Button>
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
                <CardContent className="space-y-4">
                  {activeCampaigns.map((campaign) => (
                    <div key={campaign.id} className="p-4 border-2 border-gray-200 rounded-lg hover:border-black transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-black">{campaign.title}</h4>
                        <Badge className={`${
                          campaign.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                          campaign.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          +{campaign.reward} XP
                        </Badge>
                      </div>
                      <p className="text-sm text-black mb-2">{campaign.organizer}</p>
                      <p className="text-sm text-black mb-3">{campaign.goal}</p>
                      
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Progress</span>
                          <span className="font-medium text-black">{campaign.progress}%</span>
                        </div>
                        <Progress value={campaign.progress} className="h-2" />
                      </div>

                      <div className="text-sm text-black mb-3">
                        <div className="flex items-center mb-1">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center mb-1">
                          <Users className="h-3 w-3 mr-1" />
                          {campaign.participants} participants
                        </div>
                        <div className="font-medium text-blue-600">{campaign.hashtag}</div>
                      </div>

                      <Button size="sm" className="w-full bg-black text-white">
                        Join Campaign
                      </Button>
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

      </div>
    </div>
  );
}