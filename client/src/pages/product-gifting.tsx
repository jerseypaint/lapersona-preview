import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { 
  Gift, Package, Heart, Users, Star, Send, Check, X, AlertCircle,
  Instagram, Youtube, Camera, Sparkles, Crown, MapPin, Truck,
  Clock, TrendingUp, Target, Mail, Phone, Building, CheckCircle,
  Filter, Grid, List, Search, Calendar, BarChart3, Award, Zap,
  Eye, BookmarkPlus, Share2, Download, ShoppingBag, Gem, Palette,
  Settings, Bell, Wallet, DollarSign, Plus, Minus, ArrowUp, ArrowDown,
  Globe, Shield, Verified, ThumbsUp, MessageSquare, Bookmark,
  Archive, FileText, Calculator, PieChart, Activity, Layers, Trophy
} from "lucide-react";
import { SiInstagram, SiTiktok, SiYoutube } from "react-icons/si";
import { SiTiktok, SiInstagram, SiYoutube, SiTwitter, SiFacebook, SiSnapchat, SiPinterest } from "react-icons/si";

interface GiftingCampaign {
  id: string;
  brandName: string;
  brandLogo: string;
  productName: string;
  productImage: string;
  productValue: string;
  category: string;
  minFollowers: number;
  minEngagement: number;
  availableUnits: number;
  applicants: number;
  requiresPost: boolean;
  postRequirements?: string;
  deadline: string;
  description: string;
  verified: boolean;
}

interface Application {
  id: string;
  campaignId: string;
  status: 'pending' | 'approved' | 'rejected' | 'shipped';
  appliedDate: string;
  influencerStats: {
    followers: string;
    engagement: string;
    platform: string;
  };
  shippingInfo?: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
    email: string;
  };
}

export default function ProductGifting() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("discover");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCampaign, setSelectedCampaign] = useState<GiftingCampaign | null>(null);
  const [showShippingForm, setShowShippingForm] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [followerRange, setFollowerRange] = useState([1000, 100000]);
  const [sortBy, setSortBy] = useState("newest");
  const [savedCampaigns, setSavedCampaigns] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Enhanced analytics data
  const analyticsData = {
    totalApplied: 47,
    approved: 23,
    rejected: 8,
    pending: 16,
    totalGiftsValue: 15240,
    averageApprovalRate: 68,
    topCategories: ["Beauty", "Fashion", "Lifestyle"],
    monthlyGrowth: 34
  };

  const giftingCampaigns: GiftingCampaign[] = [
    {
      id: "1",
      brandName: "Glossier",
      brandLogo: "G",
      productName: "The Complete Skincare Set",
      productImage: "✨",
      productValue: "$150",
      category: "beauty",
      minFollowers: 5000,
      minEngagement: 3.5,
      availableUnits: 50,
      applicants: 127,
      requiresPost: true,
      postRequirements: "One Instagram Story mentioning @glossier within 7 days",
      deadline: "Feb 20, 2025",
      description: "Full-size skincare essentials including cleanser, serum, and moisturizer",
      verified: true
    },
    {
      id: "2",
      brandName: "Reformation",
      brandLogo: "R",
      productName: "Sustainable Summer Dress Collection",
      productImage: "👗",
      productValue: "$298",
      category: "fashion",
      minFollowers: 10000,
      minEngagement: 4.0,
      availableUnits: 25,
      applicants: 89,
      requiresPost: false,
      deadline: "Feb 25, 2025",
      description: "Choose any dress from our new eco-friendly summer collection - no posting required!",
      verified: true
    },
    {
      id: "3",
      brandName: "Away",
      brandLogo: "A",
      productName: "The Carry-On Travel Set",
      productImage: "🧳",
      productValue: "$445",
      category: "lifestyle",
      minFollowers: 15000,
      minEngagement: 5.0,
      availableUnits: 10,
      applicants: 234,
      requiresPost: true,
      postRequirements: "One TikTok video showcasing travel packing tips with Away luggage",
      deadline: "Mar 1, 2025",
      description: "Premium carry-on luggage with packing cubes and travel accessories",
      verified: true
    },
    {
      id: "4",
      brandName: "Rhode",
      brandLogo: "RH",
      productName: "Lip Treatment Trio",
      productImage: "💄",
      productValue: "$48",
      category: "beauty",
      minFollowers: 3000,
      minEngagement: 3.0,
      availableUnits: 100,
      applicants: 456,
      requiresPost: true,
      postRequirements: "Instagram Reel showing your lip care routine featuring Rhode",
      deadline: "Feb 18, 2025",
      description: "All three signature peptide lip treatments in full size",
      verified: true
    },
    {
      id: "5",
      brandName: "Dyson",
      brandLogo: "D",
      productName: "Airwrap Complete Styler",
      productImage: "💨",
      productValue: "$599",
      category: "tech",
      minFollowers: 25000,
      minEngagement: 6.0,
      availableUnits: 15,
      applicants: 892,
      requiresPost: true,
      postRequirements: "YouTube tutorial showing hair styling routine with Dyson Airwrap",
      deadline: "Mar 5, 2025",
      description: "Complete hair styling tool with multiple attachments and case",
      verified: true
    },
    {
      id: "6",
      brandName: "Lululemon",
      brandLogo: "L",
      productName: "Workout Essentials Bundle",
      productImage: "🏃‍♀️",
      productValue: "$245",
      category: "fitness",
      minFollowers: 8000,
      minEngagement: 4.5,
      availableUnits: 75,
      applicants: 324,
      requiresPost: true,
      postRequirements: "TikTok workout video wearing Lululemon gear",
      deadline: "Feb 28, 2025",
      description: "Leggings, sports bra, and tank top in your choice of colors",
      verified: true
    },
    {
      id: "7",
      brandName: "Charlotte Tilbury",
      brandLogo: "CT",
      productName: "Pillow Talk Collection",
      productImage: "💋",
      productValue: "$185",
      category: "beauty",
      minFollowers: 12000,
      minEngagement: 5.5,
      availableUnits: 40,
      applicants: 567,
      requiresPost: true,
      postRequirements: "Instagram makeup tutorial using Charlotte Tilbury products",
      deadline: "Feb 22, 2025",
      description: "Complete makeup look featuring lipstick, liner, and eyeshadow palette",
      verified: true
    },
    {
      id: "8",
      brandName: "Ganni",
      brandLogo: "GA",
      productName: "Responsible Knitwear Set",
      productImage: "🧶",
      productValue: "$320",
      category: "fashion",
      minFollowers: 18000,
      minEngagement: 4.8,
      availableUnits: 30,
      applicants: 198,
      requiresPost: false,
      deadline: "Mar 8, 2025",
      description: "Sustainable knitwear pieces made from organic materials",
      verified: true
    }
  ];

  const myApplications: Application[] = [
    {
      id: "1",
      campaignId: "1",
      status: "approved",
      appliedDate: "Feb 5, 2025",
      influencerStats: {
        followers: "12.5K",
        engagement: "5.2%",
        platform: "Instagram"
      }
    },
    {
      id: "2",
      campaignId: "3",
      status: "pending",
      appliedDate: "Feb 8, 2025",
      influencerStats: {
        followers: "18.3K",
        engagement: "6.1%",
        platform: "TikTok"
      }
    }
  ];

  const handleApply = (campaign: GiftingCampaign) => {
    setSelectedCampaign(campaign);
  };

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted!",
      description: `Your application for ${selectedCampaign?.brandName} has been submitted successfully.`,
    });
    setSelectedCampaign(null);
  };

  const handleProvideShipping = () => {
    setShowShippingForm(true);
  };

  const handleSubmitShipping = () => {
    toast({
      title: "Shipping Information Saved!",
      description: "The brand will ship your gift to the provided address.",
    });
    setShowShippingForm(false);
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Hero Header */}
        <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 rounded-2xl p-8 mb-8 text-white border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  LAPERSONA Gifting Hub
                </h1>
                <p className="text-gray-400 text-lg">Premium Product Gifting Marketplace</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">${analyticsData.totalGiftsValue.toLocaleString()}</div>
              <div className="text-purple-400 text-sm">Total Gifts Received</div>
            </div>
          </div>
          
          <p className="text-gray-300 text-lg mb-8 max-w-3xl">
            Discover exclusive product gifting opportunities from premium brands. Connect with luxury fashion houses, 
            beauty giants, and lifestyle brands seeking authentic influencer partnerships.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-300 text-sm font-medium">Live Campaigns</p>
                    <p className="text-3xl font-bold text-white">347</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                      <span className="text-xs text-green-400">+23% this week</span>
                    </div>
                  </div>
                  <Package className="h-10 w-10 text-purple-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-pink-300 text-sm font-medium">Total Gift Value</p>
                    <p className="text-3xl font-bold text-white">$2.8M</p>
                    <div className="flex items-center mt-2">
                      <DollarSign className="h-3 w-3 text-green-400 mr-1" />
                      <span className="text-xs text-green-400">Available now</span>
                    </div>
                  </div>
                  <TrendingUp className="h-10 w-10 text-pink-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-300 text-sm font-medium">Premium Brands</p>
                    <p className="text-3xl font-bold text-white">156</p>
                    <div className="flex items-center mt-2">
                      <Crown className="h-3 w-3 text-yellow-400 mr-1" />
                      <span className="text-xs text-yellow-400">Verified partners</span>
                    </div>
                  </div>
                  <Crown className="h-10 w-10 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-300 text-sm font-medium">Success Rate</p>
                    <p className="text-3xl font-bold text-white">{analyticsData.averageApprovalRate}%</p>
                    <div className="flex items-center mt-2">
                      <Star className="h-3 w-3 text-yellow-400 mr-1" />
                      <span className="text-xs text-yellow-400">Above average</span>
                    </div>
                  </div>
                  <Star className="h-10 w-10 text-green-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Enhanced Navigation Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="grid grid-cols-6 w-full max-w-4xl bg-gray-900 border border-gray-800">
              <TabsTrigger value="discover" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <Search className="h-4 w-4 mr-2" />
                Discover
              </TabsTrigger>
              <TabsTrigger value="applications" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <Send className="h-4 w-4 mr-2" />
                Applications
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="brands" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <Crown className="h-4 w-4 mr-2" />
                Premium Brands
              </TabsTrigger>
              <TabsTrigger value="rewards" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <Gift className="h-4 w-4 mr-2" />
                Reward Center
              </TabsTrigger>
              <TabsTrigger value="how-it-works" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <AlertCircle className="h-4 w-4 mr-2" />
                Guide
              </TabsTrigger>
            </TabsList>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
              >
                {viewMode === "grid" ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          {/* Enhanced Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Advanced Filters Section */}
            {showFilters && (
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Filter className="h-5 w-5 mr-2 text-purple-400" />
                    Advanced Filters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label className="text-gray-300 mb-2 block">Category</Label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                          <SelectValue placeholder="All Categories" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="beauty">Beauty & Skincare</SelectItem>
                          <SelectItem value="fashion">Fashion & Accessories</SelectItem>
                          <SelectItem value="lifestyle">Lifestyle & Home</SelectItem>
                          <SelectItem value="tech">Tech & Electronics</SelectItem>
                          <SelectItem value="fitness">Fitness & Wellness</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                          <SelectValue placeholder="Sort by..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="newest">Newest First</SelectItem>
                          <SelectItem value="value_high">Highest Value</SelectItem>
                          <SelectItem value="value_low">Lowest Value</SelectItem>
                          <SelectItem value="deadline">Deadline Soon</SelectItem>
                          <SelectItem value="popularity">Most Popular</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">Post Requirements</Label>
                      <Select>
                        <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                          <SelectValue placeholder="Any requirement" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any</SelectItem>
                          <SelectItem value="none">No Post Required</SelectItem>
                          <SelectItem value="instagram">Instagram Post</SelectItem>
                          <SelectItem value="tiktok">TikTok Video</SelectItem>
                          <SelectItem value="youtube">YouTube Video</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">Search</Label>
                      <Input 
                        placeholder="Search brands, products..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-gray-300 mb-3 block">Product Value Range: ${priceRange[0]} - ${priceRange[1]}</Label>
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000}
                        min={0}
                        step={50}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-3 block">Follower Range: {followerRange[0]} - {followerRange[1]}</Label>
                      <Slider
                        value={followerRange}
                        onValueChange={setFollowerRange}
                        max={100000}
                        min={1000}
                        step={1000}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                      <Search className="h-4 w-4 mr-2" />
                      Apply Filters
                    </Button>
                    <Button variant="outline" className="border-gray-600 text-gray-300">
                      Reset All
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Filter Tags */}
            <div className="flex flex-wrap gap-3">
              <Badge 
                className="cursor-pointer bg-purple-500/20 text-purple-400 hover:bg-purple-500/30"
                onClick={() => setSelectedCategory("beauty")}
              >
                <Sparkles className="h-3 w-3 mr-1" />
                Beauty
              </Badge>
              <Badge 
                className="cursor-pointer bg-pink-500/20 text-pink-400 hover:bg-pink-500/30"
                onClick={() => setSelectedCategory("fashion")}
              >
                <Crown className="h-3 w-3 mr-1" />
                Fashion
              </Badge>
              <Badge className="cursor-pointer bg-green-500/20 text-green-400 hover:bg-green-500/30">
                <Zap className="h-3 w-3 mr-1" />
                No Post Required
              </Badge>
              <Badge className="cursor-pointer bg-blue-500/20 text-blue-400 hover:bg-blue-500/30">
                <Calendar className="h-3 w-3 mr-1" />
                Ending Soon
              </Badge>
              <Badge className="cursor-pointer bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30">
                <Trophy className="h-3 w-3 mr-1" />
                High Value
              </Badge>
            </div>

            {/* Enhanced Campaigns Display */}
            <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {giftingCampaigns.map((campaign) => (
                <Card 
                  key={campaign.id} 
                  className={`group bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 ${
                    viewMode === "list" ? "flex" : ""
                  }`}
                >
                  <div className={`${viewMode === "list" ? "flex-shrink-0" : ""} relative`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                            {campaign.brandLogo}
                          </div>
                          <div>
                            <CardTitle className="flex items-center gap-2 text-white group-hover:text-purple-400 transition-colors">
                              {campaign.brandName}
                              {campaign.verified && (
                                <CheckCircle className="h-5 w-5 text-blue-400" />
                              )}
                            </CardTitle>
                            <CardDescription className="text-gray-400 text-base font-medium">
                              {campaign.productName}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-4xl mb-2">{campaign.productImage}</div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSavedCampaigns(prev => 
                              prev.includes(campaign.id) 
                                ? prev.filter(id => id !== campaign.id)
                                : [...prev, campaign.id]
                            )}
                            className="p-1 h-8 w-8 text-gray-400 hover:text-pink-400"
                          >
                            <Bookmark className={`h-4 w-4 ${savedCampaigns.includes(campaign.id) ? 'fill-current text-pink-400' : ''}`} />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                  </div>

                  <div className="flex-1">
                    <CardContent className="space-y-5">
                      <p className="text-gray-300 leading-relaxed">
                        {campaign.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-green-400">{campaign.productValue}</span>
                          <Badge 
                            className={`px-3 py-1 ${
                              campaign.category === 'beauty' ? 'bg-purple-500/20 text-purple-400' :
                              campaign.category === 'fashion' ? 'bg-pink-500/20 text-pink-400' :
                              campaign.category === 'tech' ? 'bg-blue-500/20 text-blue-400' :
                              campaign.category === 'fitness' ? 'bg-green-500/20 text-green-400' :
                              'bg-gray-500/20 text-gray-400'
                            }`}
                          >
                            {campaign.category.charAt(0).toUpperCase() + campaign.category.slice(1)}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">Competitiveness</div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-3 w-3 ${
                                  i < Math.floor(campaign.applicants / 100) ? 'text-yellow-400 fill-current' : 'text-gray-600'
                                }`} 
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Min Followers</div>
                          <div className="text-white font-semibold">{campaign.minFollowers.toLocaleString()}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Engagement</div>
                          <div className="text-white font-semibold">{campaign.minEngagement}%+</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Available</div>
                          <div className="text-white font-semibold">{campaign.availableUnits}</div>
                        </div>
                      </div>

                      {campaign.requiresPost ? (
                        <div className="p-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg border border-purple-500/30">
                          <div className="flex items-start gap-3">
                            <Camera className="h-5 w-5 text-purple-400 mt-0.5" />
                            <div>
                              <p className="text-purple-300 font-medium text-sm mb-1">
                                Content Requirement
                              </p>
                              <p className="text-purple-200 text-sm">
                                {campaign.postRequirements}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-lg border border-green-500/30">
                          <div className="flex items-center gap-3">
                            <Sparkles className="h-5 w-5 text-green-400" />
                            <span className="text-green-300 font-medium">No posting required - Just enjoy the gift!</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <span className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            {campaign.applicants} applied
                          </span>
                          <span className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {campaign.deadline}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Button 
                            variant="outline"
                            size="sm"
                            className="border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Preview
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApply(campaign)}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Apply Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Enhanced Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Applications Sent</p>
                      <p className="text-3xl font-bold text-white">{analyticsData.totalApplied}</p>
                      <div className="flex items-center mt-2">
                        <ArrowUp className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+{analyticsData.monthlyGrowth}% this month</span>
                      </div>
                    </div>
                    <Send className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Approved</p>
                      <p className="text-3xl font-bold text-white">{analyticsData.approved}</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">{Math.round((analyticsData.approved/analyticsData.totalApplied)*100)}% success rate</span>
                      </div>
                    </div>
                    <CheckCircle className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Gifts Value</p>
                      <p className="text-3xl font-bold text-white">${analyticsData.totalGiftsValue.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-yellow-400 mr-1" />
                        <span className="text-xs text-yellow-400">Received value</span>
                      </div>
                    </div>
                    <Gift className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Pending</p>
                      <p className="text-3xl font-bold text-white">{analyticsData.pending}</p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-orange-400 mr-1" />
                        <span className="text-xs text-orange-400">Awaiting response</span>
                      </div>
                    </div>
                    <Clock className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-purple-400" />
                    Performance Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Approval Rate</span>
                      <span className="text-white font-semibold">{analyticsData.averageApprovalRate}%</span>
                    </div>
                    <Progress value={analyticsData.averageApprovalRate} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Response Time</span>
                      <span className="text-white font-semibold">3.2 days avg</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Profile Strength</span>
                      <span className="text-white font-semibold">89/100</span>
                    </div>
                    <Progress value={89} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <PieChart className="h-5 w-5 mr-2 text-pink-400" />
                    Top Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.topCategories.map((category, index) => (
                      <div key={category} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            index === 0 ? 'bg-purple-400' :
                            index === 1 ? 'bg-pink-400' : 'bg-blue-400'
                          }`} />
                          <span className="text-gray-300">{category}</span>
                        </div>
                        <span className="text-white font-semibold">{Math.floor(Math.random() * 40) + 20}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Premium Brands Tab */}
          <TabsContent value="brands" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Glossier", logo: "G", tier: "Platinum", campaigns: 12, value: "$2,400", color: "from-purple-600 to-purple-800" },
                { name: "Reformation", logo: "R", tier: "Gold", campaigns: 8, value: "$1,800", color: "from-pink-600 to-pink-800" },
                { name: "Charlotte Tilbury", logo: "CT", tier: "Platinum", campaigns: 15, value: "$3,200", color: "from-blue-600 to-blue-800" },
                { name: "Dyson", logo: "D", tier: "Diamond", campaigns: 6, value: "$4,500", color: "from-yellow-600 to-yellow-800" },
                { name: "Lululemon", logo: "L", tier: "Gold", campaigns: 10, value: "$2,100", color: "from-green-600 to-green-800" },
                { name: "Away", logo: "A", tier: "Silver", campaigns: 5, value: "$1,200", color: "from-gray-600 to-gray-800" }
              ].map((brand) => (
                <Card key={brand.name} className="bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${brand.color} flex items-center justify-center text-white font-bold`}>
                          {brand.logo}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{brand.name}</h3>
                          <Badge className={`text-xs ${
                            brand.tier === 'Diamond' ? 'bg-yellow-500/20 text-yellow-400' :
                            brand.tier === 'Platinum' ? 'bg-purple-500/20 text-purple-400' :
                            brand.tier === 'Gold' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {brand.tier} Partner
                          </Badge>
                        </div>
                      </div>
                      <Crown className="h-6 w-6 text-yellow-400" />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Active Campaigns</span>
                        <span className="text-white font-medium">{brand.campaigns}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Total Value</span>
                        <span className="text-green-400 font-medium">{brand.value}</span>
                      </div>
                    </div>

                    <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                      View Campaigns
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reward Center Tab */}
          <TabsContent value="rewards" className="space-y-6">
            <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Trophy className="h-8 w-8 mr-3 text-yellow-400" />
                  LAPERSONA Rewards Program
                </CardTitle>
                <CardDescription className="text-purple-200 text-lg">
                  Earn points for every successful application and unlock exclusive perks
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-yellow-400">2,847</div>
                    <div className="text-purple-300 text-sm">Points Earned</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400">Gold</div>
                    <div className="text-purple-300 text-sm">Current Tier</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-pink-400">1,153</div>
                    <div className="text-purple-300 text-sm">To Platinum</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white">Progress to Platinum Tier</span>
                    <span className="text-purple-300">71%</span>
                  </div>
                  <Progress value={71} className="h-3" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Early Access Pass", points: 500, description: "Get 24h early access to new campaigns", available: true },
                    { name: "Priority Review", points: 750, description: "Your applications get reviewed first", available: true },
                    { name: "Exclusive Brand Access", points: 1000, description: "Access to invite-only premium brands", available: false },
                    { name: "Personal Brand Manager", points: 2000, description: "Dedicated support for partnership growth", available: false }
                  ].map((reward) => (
                    <Card key={reward.name} className={`border ${reward.available ? 'border-green-500/30 bg-green-900/20' : 'border-gray-600 bg-gray-900/30'}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-white font-medium">{reward.name}</h4>
                          <Badge className={reward.available ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}>
                            {reward.points} pts
                          </Badge>
                        </div>
                        <p className="text-gray-300 text-sm mb-4">{reward.description}</p>
                        <Button 
                          size="sm" 
                          disabled={!reward.available}
                          className={reward.available ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 cursor-not-allowed'}
                        >
                          {reward.available ? 'Claim Reward' : 'Locked'}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced My Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Applications</p>
                      <p className="text-3xl font-bold text-white">{analyticsData.totalApplied}</p>
                      <div className="flex items-center mt-2">
                        <Send className="h-3 w-3 text-blue-400 mr-1" />
                        <span className="text-xs text-blue-400">All time</span>
                      </div>
                    </div>
                    <Send className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Approved</p>
                      <p className="text-3xl font-bold text-white">{analyticsData.approved}</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">{Math.round((analyticsData.approved/analyticsData.totalApplied)*100)}% success</span>
                      </div>
                    </div>
                    <CheckCircle className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Gifts Received</p>
                      <p className="text-3xl font-bold text-white">${analyticsData.totalGiftsValue.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <Package className="h-3 w-3 text-purple-400 mr-1" />
                        <span className="text-xs text-purple-400">Total value</span>
                      </div>
                    </div>
                    <Package className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-900/50 to-orange-800/50 border-orange-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-300 text-sm font-medium">Pending</p>
                      <p className="text-3xl font-bold text-white">{analyticsData.pending}</p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-orange-400 mr-1" />
                        <span className="text-xs text-orange-400">In review</span>
                      </div>
                    </div>
                    <Clock className="h-10 w-10 text-orange-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Applications List */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Archive className="h-5 w-5 mr-2 text-purple-400" />
                  Application History
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Track your gifting applications and shipping status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {myApplications.map((application) => {
                  const campaign = giftingCampaigns.find(c => c.id === application.campaignId);
                  if (!campaign) return null;

                  return (
                    <Card key={application.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xl">
                              {campaign.brandLogo}
                            </div>
                            <div>
                              <h3 className="text-white font-semibold text-lg">{campaign.brandName}</h3>
                              <p className="text-gray-400">{campaign.productName}</p>
                              <p className="text-green-400 font-medium">{campaign.productValue}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            {application.status === 'pending' && (
                              <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                                <Clock className="h-3 w-3 mr-1" />
                                Under Review
                              </Badge>
                            )}
                            {application.status === 'approved' && (
                              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Approved
                              </Badge>
                            )}
                            {application.status === 'rejected' && (
                              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                                <X className="h-3 w-3 mr-1" />
                                Not Selected
                              </Badge>
                            )}
                            {application.status === 'shipped' && (
                              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                <Truck className="h-3 w-3 mr-1" />
                                Shipped
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-900/50 rounded-lg mb-4">
                          <div className="text-center">
                            <div className="text-gray-500 text-xs mb-1">Applied</div>
                            <div className="text-white text-sm font-medium">{application.appliedDate}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-gray-500 text-xs mb-1">Platform</div>
                            <div className="text-white text-sm font-medium flex items-center justify-center gap-1">
                              {application.influencerStats.platform === 'Instagram' && <SiInstagram className="h-3 w-3" />}
                              {application.influencerStats.platform === 'TikTok' && <SiTiktok className="h-3 w-3" />}
                              {application.influencerStats.platform === 'YouTube' && <SiYoutube className="h-3 w-3" />}
                              {application.influencerStats.platform}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-gray-500 text-xs mb-1">Followers</div>
                            <div className="text-white text-sm font-medium">{application.influencerStats.followers}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-gray-500 text-xs mb-1">Engagement</div>
                            <div className="text-white text-sm font-medium">{application.influencerStats.engagement}</div>
                          </div>
                        </div>

                        {application.status === 'approved' && (
                          <div className="p-4 bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-lg border border-green-500/30">
                            <div className="flex items-start gap-3">
                              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-green-300 font-medium text-sm mb-2">
                                  Congratulations! Your application was approved
                                </p>
                                {!application.shippingInfo ? (
                                  <div className="flex items-center justify-between">
                                    <span className="text-green-200 text-sm">Please provide shipping information to receive your gift</span>
                                    <Button 
                                      size="sm" 
                                      onClick={handleProvideShipping}
                                      className="bg-green-600 hover:bg-green-700 text-white"
                                    >
                                      <MapPin className="h-4 w-4 mr-2" />
                                      Add Shipping Info
                                    </Button>
                                  </div>
                                ) : (
                                  <span className="text-green-200 text-sm">Shipping information provided - expect delivery within 5-7 business days</span>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {application.status === 'pending' && (
                          <div className="p-4 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-lg border border-yellow-500/30">
                            <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-yellow-400" />
                              <span className="text-yellow-300 text-sm">Your application is being reviewed by the brand team</span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Success Guide Tab */}
          <TabsContent value="how-it-works" className="space-y-6">
            <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Sparkles className="h-8 w-8 mr-3 text-yellow-400" />
                  LAPERSONA Gifting Mastery Guide
                </CardTitle>
                <CardDescription className="text-purple-200 text-lg">
                  Your complete roadmap to product gifting success and building lasting brand partnerships
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Creator Success Path */}
                  <Card className="bg-gray-900/50 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Star className="h-5 w-5 mr-2 text-yellow-400" />
                        Creator Success Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        {[
                          {
                            step: 1,
                            title: "Build Your Brand Profile",
                            description: "Complete your creator profile with authentic metrics, content examples, and audience demographics",
                            icon: <Users className="h-5 w-5" />,
                            color: "from-blue-600 to-blue-800"
                          },
                          {
                            step: 2,
                            title: "Discover Perfect Matches",
                            description: "Use our AI-powered matching to find campaigns that align with your content style and audience",
                            icon: <Target className="h-5 w-5" />,
                            color: "from-purple-600 to-purple-800"
                          },
                          {
                            step: 3,
                            title: "Apply Strategically",
                            description: "Submit thoughtful applications highlighting why you're the perfect fit for each brand",
                            icon: <Send className="h-5 w-5" />,
                            color: "from-pink-600 to-pink-800"
                          },
                          {
                            step: 4,
                            title: "Create Amazing Content",
                            description: "Produce authentic, engaging content that showcases the products naturally",
                            icon: <Camera className="h-5 w-5" />,
                            color: "from-green-600 to-green-800"
                          }
                        ].map((step) => (
                          <div key={step.step} className="flex gap-4">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white flex-shrink-0`}>
                              {step.icon}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-semibold mb-1">{step.title}</h4>
                              <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Brand Partnership Tiers */}
                  <Card className="bg-gray-900/50 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Crown className="h-5 w-5 mr-2 text-yellow-400" />
                        Partnership Tiers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        {
                          tier: "Bronze",
                          followers: "1K - 10K",
                          perks: ["Product samples", "Basic campaigns", "Monthly opportunities"],
                          color: "from-amber-600 to-amber-800"
                        },
                        {
                          tier: "Silver",
                          followers: "10K - 50K",
                          perks: ["Full-size products", "Exclusive access", "Higher-value items"],
                          color: "from-gray-500 to-gray-700"
                        },
                        {
                          tier: "Gold",
                          followers: "50K - 200K",
                          perks: ["Premium campaigns", "Early access", "Brand collaborations"],
                          color: "from-yellow-500 to-yellow-700"
                        },
                        {
                          tier: "Platinum",
                          followers: "200K+",
                          perks: ["Luxury brands", "Custom campaigns", "Personal brand manager"],
                          color: "from-purple-500 to-purple-700"
                        }
                      ].map((tier) => (
                        <div key={tier.tier} className="p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${tier.color} flex items-center justify-center`}>
                              <Crown className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <h4 className="text-white font-semibold">{tier.tier}</h4>
                              <p className="text-gray-400 text-sm">{tier.followers} followers</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            {tier.perks.map((perk, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-green-400" />
                                <span className="text-gray-300 text-sm">{perk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Success Tips */}
                <Card className="bg-gray-900/50 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Zap className="h-5 w-5 mr-2 text-yellow-400" />
                      Pro Tips for Maximum Success
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        {
                          title: "Optimize Your Profile",
                          tips: ["Use high-quality photos", "Write compelling bio", "Showcase best content", "Update metrics regularly"],
                          icon: <User className="h-5 w-5" />,
                          color: "text-blue-400"
                        },
                        {
                          title: "Application Strategy",
                          tips: ["Apply to relevant brands", "Personalize each application", "Highlight unique value", "Be authentic"],
                          icon: <Target className="h-5 w-5" />,
                          color: "text-purple-400"
                        },
                        {
                          title: "Content Excellence",
                          tips: ["Follow brand guidelines", "Create engaging visuals", "Use proper hashtags", "Tag brands correctly"],
                          icon: <Camera className="h-5 w-5" />,
                          color: "text-pink-400"
                        }
                      ].map((section) => (
                        <div key={section.title} className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className={`${section.color}`}>
                              {section.icon}
                            </div>
                            <h4 className="text-white font-semibold">{section.title}</h4>
                          </div>
                          <div className="space-y-2">
                            {section.tips.map((tip, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                                <span className="text-gray-300 text-sm">{tip}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* FAQ Section */}
                <Card className="bg-gray-900/50 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <HelpCircle className="h-5 w-5 mr-2 text-yellow-400" />
                      Frequently Asked Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        q: "How long does it take to get approved?",
                        a: "Most brands review applications within 3-7 business days. High-demand campaigns may take longer."
                      },
                      {
                        q: "Do I have to post about every product I receive?",
                        a: "Requirements vary by campaign. Some are 'no strings attached' gifts, others require specific content creation."
                      },
                      {
                        q: "Can I apply to multiple campaigns from the same brand?",
                        a: "Yes! Brands often run multiple campaigns and appreciate creators who are genuinely interested in their products."
                      },
                      {
                        q: "What if I don't meet the follower requirements?",
                        a: "Focus on engagement rate and content quality. Many brands value authentic audiences over large follower counts."
                      }
                    ].map((faq, index) => (
                      <div key={index} className="p-4 bg-gray-800/50 rounded-lg">
                        <h4 className="text-white font-medium mb-2">{faq.q}</h4>
                        <p className="text-gray-300 text-sm">{faq.a}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Application Modal */}
      {showApplicationModal && selectedCampaign && (
        <Dialog open={showApplicationModal} onOpenChange={setShowApplicationModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                  {selectedCampaign.brandLogo}
                </div>
                Apply to {selectedCampaign.brandName}
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {selectedCampaign.productName} - {selectedCampaign.productValue}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="p-4 bg-gray-800/50 rounded-lg">
                <h4 className="text-white font-medium mb-2">Campaign Requirements</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Minimum Followers:</span>
                    <span>{selectedCampaign.minFollowers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minimum Engagement:</span>
                    <span>{selectedCampaign.minEngagement}%</span>
                  </div>
                  {selectedCampaign.requiresPost && (
                    <div>
                      <span className="font-medium">Content Required:</span>
                      <p className="mt-1">{selectedCampaign.postRequirements}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-medium">Your Application</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Platform
                    </label>
                    <Select value={applicationForm.platform} onValueChange={(value) => 
                      setApplicationForm({...applicationForm, platform: value})
                    }>
                      <SelectTrigger className="bg-gray-800 border-gray-700">
                        <SelectValue placeholder="Select platform" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Instagram">Instagram</SelectItem>
                        <SelectItem value="TikTok">TikTok</SelectItem>
                        <SelectItem value="YouTube">YouTube</SelectItem>
                        <SelectItem value="Twitter">Twitter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Followers
                    </label>
                    <Input
                      type="number"
                      placeholder="e.g., 10000"
                      value={applicationForm.followers}
                      onChange={(e) => setApplicationForm({...applicationForm, followers: e.target.value})}
                      className="bg-gray-800 border-gray-700"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Engagement Rate (%)
                  </label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="e.g., 3.5"
                    value={applicationForm.engagement}
                    onChange={(e) => setApplicationForm({...applicationForm, engagement: e.target.value})}
                    className="bg-gray-800 border-gray-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Why are you perfect for this campaign?
                  </label>
                  <Textarea
                    placeholder="Tell the brand why you're the ideal creator for their product..."
                    value={applicationForm.message}
                    onChange={(e) => setApplicationForm({...applicationForm, message: e.target.value})}
                    className="bg-gray-800 border-gray-700 min-h-[100px]"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowApplicationModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitApplication}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Application
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function HelpCircle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
      <path d="M12 17h.01"/>
    </svg>
  );
}

function User({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">4</span>
                        </div>
                        <div>
                          <p className="font-medium">Receive Your Gift</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Provide shipping details and receive products directly from the brand
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">5</span>
                        </div>
                        <div>
                          <p className="font-medium">Create Content (If Required)</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Some brands request posts, others gift without obligations - check requirements
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Requirements & Guidelines</h3>
                    
                    <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start gap-3">
                          <Users className="h-5 w-5 text-purple-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-purple-900 dark:text-purple-100">Follower Requirements</p>
                            <p className="text-sm text-purple-700 dark:text-purple-300">
                              Each campaign has minimum follower counts, typically ranging from 1K to 50K+
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Heart className="h-5 w-5 text-purple-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-purple-900 dark:text-purple-100">Engagement Matters</p>
                            <p className="text-sm text-purple-700 dark:text-purple-300">
                              Quality over quantity - brands look for authentic engagement rates (usually 2-10%)
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Camera className="h-5 w-5 text-purple-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-purple-900 dark:text-purple-100">Content Expectations</p>
                            <p className="text-sm text-purple-700 dark:text-purple-300">
                              Some gifts require posts, others don't - always check before applying
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-purple-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-purple-900 dark:text-purple-100">Shipping Locations</p>
                            <p className="text-sm text-purple-700 dark:text-purple-300">
                              Most brands ship within US/Canada/UK/EU - check availability for your region
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-medium mb-2">Pro Tips:</h4>
                      <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <li>• Complete your profile with authentic metrics</li>
                        <li>• Apply to products that match your content style</li>
                        <li>• Read posting requirements carefully</li>
                        <li>• Respond to shipping requests promptly</li>
                        <li>• Build relationships with brands for future opportunities</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Application Modal */}
        {selectedCampaign && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Apply for {selectedCampaign.brandName} Gift</CardTitle>
                <CardDescription>{selectedCampaign.productName} - {selectedCampaign.productValue} value</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Select Your Primary Platform</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <Button variant="outline" className="h-24 flex-col gap-2">
                      <Instagram className="h-8 w-8" />
                      <span>Instagram</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2">
                      <SiTiktok className="h-8 w-8" />
                      <span>TikTok</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2">
                      <Youtube className="h-8 w-8" />
                      <span>YouTube</span>
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Follower Count</label>
                    <Input placeholder="e.g., 15000" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Engagement Rate (%)</label>
                    <Input placeholder="e.g., 4.5" />
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Why should {selectedCampaign.brandName} choose you?</h3>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[100px]"
                    placeholder="Tell the brand about your audience demographics, content style, and why this product aligns with your content..."
                  />
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Profile Link</h3>
                  <Input placeholder="https://instagram.com/yourhandle" />
                </div>

                {selectedCampaign.requiresPost && (
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <h4 className="font-medium text-purple-900 dark:text-purple-100 mb-2">
                      Post Requirement Agreement
                    </h4>
                    <p className="text-sm text-purple-700 dark:text-purple-300 mb-3">
                      {selectedCampaign.postRequirements}
                    </p>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      <span>I agree to create the requested content within the specified timeframe</span>
                    </label>
                  </div>
                )}

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setSelectedCampaign(null)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSubmitApplication}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Shipping Form Modal */}
        {showShippingForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Information
                </CardTitle>
                <CardDescription>Provide your shipping details to receive your gift</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Full Name *</label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email *</label>
                    <Input type="email" placeholder="john@example.com" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Street Address *</label>
                  <Input placeholder="123 Main Street, Apt 4B" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">City *</label>
                    <Input placeholder="New York" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">State/Province *</label>
                    <Input placeholder="NY" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">ZIP/Postal Code *</label>
                    <Input placeholder="10001" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Country *</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="au">Australia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                  <Input placeholder="+1 (555) 123-4567" />
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                        Privacy & Security
                      </p>
                      <p className="text-blue-700 dark:text-blue-300">
                        Your shipping information is encrypted and only shared with the brand for shipping purposes. 
                        We never sell or share your personal data.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setShowShippingForm(false)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSubmitShipping}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    Save Shipping Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}