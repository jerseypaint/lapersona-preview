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
import { SiInstagram, SiTiktok, SiYoutube, SiFacebook, SiSnapchat, SiPinterest } from "react-icons/si";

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
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showShippingForm, setShowShippingForm] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [applicationForm, setApplicationForm] = useState({
    socialHandle: "",
    platform: "instagram",
    followers: "",
    engagement: "",
    contentStyle: "",
    whyApply: ""
  });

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
    }
  ];

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you within 24 hours.",
    });
    setShowApplicationModal(false);
  };

  const handleSubmitShipping = () => {
    toast({
      title: "Shipping Info Saved!",
      description: "Your gift will be shipped within 3-5 business days.",
    });
    setShowShippingForm(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-black rounded-full">
              <Gift className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-black">Product Gifting Marketplace</h1>
          </div>
          <p className="text-lg text-black max-w-3xl mx-auto">
            Connect with premium brands and receive free products in exchange for authentic content creation. 
            No upfront costs, just quality engagement and creativity.
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border-2 border-black">
            <TabsTrigger value="discover" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <Search className="h-4 w-4 mr-2" />
              Discover Campaigns
            </TabsTrigger>
            <TabsTrigger value="applications" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <FileText className="h-4 w-4 mr-2" />
              My Applications
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="guide" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <BookmarkPlus className="h-4 w-4 mr-2" />
              How It Works
            </TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg border-2 border-black">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40 border-black">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="outline" size="sm" className="border-black text-black">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
              
              <div className="ml-auto flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-black text-white" : "border-black text-black"}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-black text-white" : "border-black text-black"}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Campaign Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {giftingCampaigns.map((campaign) => (
                <Card key={campaign.id} className="border-2 border-black hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                          {campaign.brandLogo}
                        </div>
                        <div>
                          <CardTitle className="text-lg text-black">{campaign.brandName}</CardTitle>
                          <div className="flex items-center gap-2">
                            {campaign.verified && <Verified className="h-4 w-4 text-blue-500" />}
                            <Badge variant="outline" className="text-xs border-black text-black">
                              {campaign.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-2xl">{campaign.productImage}</div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-black mb-2">{campaign.productName}</h4>
                      <p className="text-sm text-gray-600 mb-3">{campaign.description}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-bold text-black">{campaign.productValue} Value</span>
                        <Badge className="bg-green-100 text-green-800">
                          {campaign.availableUnits} available
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="text-black">Min {campaign.minFollowers.toLocaleString()} followers</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-gray-500" />
                        <span className="text-black">{campaign.minEngagement}% min engagement</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-black">Apply by {campaign.deadline}</span>
                      </div>
                    </div>

                    {campaign.requiresPost && (
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-start gap-2">
                          <Camera className="h-4 w-4 text-blue-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-900">Content Required</p>
                            <p className="text-xs text-blue-700">{campaign.postRequirements}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-gray-600">{campaign.applicants} applicants</span>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          setSelectedCampaign(campaign);
                          setShowApplicationModal(true);
                        }}
                      >
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Other tabs content can be added here */}
          <TabsContent value="applications" className="space-y-6">
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-black mb-2">No Applications Yet</h3>
              <p className="text-gray-600">Apply to campaigns to see your application status here.</p>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-black mb-2">Analytics Coming Soon</h3>
              <p className="text-gray-600">Track your application success rate and campaign performance.</p>
            </div>
          </TabsContent>

          <TabsContent value="guide" className="space-y-8">
            {/* How It Works Overview */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-black mb-4">How Product Gifting Works</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Connect with premium brands, receive free products, and create authentic content. 
                Here's your complete guide to successful product gifting campaigns.
              </p>
            </div>

            {/* Step-by-Step Process */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Target className="h-6 w-6" />
                  5-Step Process to Success
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Follow these steps to maximize your product gifting opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Browse & Discover Campaigns</h4>
                      <p className="text-gray-600 mb-3">
                        Explore campaigns from verified brands across beauty, fashion, and lifestyle categories. 
                        Use filters to find opportunities that match your audience and engagement level.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-black text-black">Filter by Category</Badge>
                        <Badge variant="outline" className="border-black text-black">Check Requirements</Badge>
                        <Badge variant="outline" className="border-black text-black">View Product Value</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Submit Your Application</h4>
                      <p className="text-gray-600 mb-3">
                        Complete your profile with authentic follower counts, engagement rates, and explain 
                        why you're the perfect fit for the campaign. Be genuine and specific.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-black text-black">Social Media Handle</Badge>
                        <Badge variant="outline" className="border-black text-black">Follower Count</Badge>
                        <Badge variant="outline" className="border-black text-black">Engagement Rate</Badge>
                        <Badge variant="outline" className="border-black text-black">Personal Message</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Wait for Brand Approval</h4>
                      <p className="text-gray-600 mb-3">
                        Brands typically review applications within 24-48 hours. They consider your audience 
                        alignment, content quality, and engagement authenticity.
                      </p>
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">
                            Average approval time: 24-48 hours
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Receive Your Gift</h4>
                      <p className="text-gray-600 mb-3">
                        Once approved, provide your shipping details. Products are sent directly from the brand, 
                        usually within 3-5 business days.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-black text-black">Free Shipping</Badge>
                        <Badge variant="outline" className="border-black text-black">Direct from Brand</Badge>
                        <Badge variant="outline" className="border-black text-black">3-5 Days Delivery</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      5
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Create Content (If Required)</h4>
                      <p className="text-gray-600 mb-3">
                        Some campaigns require posts, others are "no strings attached" gifts. 
                        Always check requirements and follow brand guidelines for content creation.
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-medium text-green-900">Content Required</span>
                          </div>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                          <div className="flex items-center gap-2">
                            <Gift className="h-4 w-4 text-purple-600" />
                            <span className="text-sm font-medium text-purple-900">No Strings Attached</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Requirements & Guidelines */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Shield className="h-6 w-6" />
                  Requirements & Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Audience Requirements
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Minimum follower counts vary by campaign (typically 1K-50K+)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Engagement rate of 2-10% is generally expected</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Authentic, active audience with real engagement</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Content style aligned with brand aesthetic</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Content Guidelines
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>High-quality photos and videos</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Authentic product usage and reviews</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Include required hashtags and mentions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Post within specified timeframes</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Success Tips */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Trophy className="h-6 w-6" />
                  Tips for Success
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Star className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-black">Build Authentic Engagement</h4>
                    <p className="text-sm text-gray-600">
                      Focus on genuine interactions rather than follower count. Brands value quality over quantity.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Palette className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-black">Develop Your Aesthetic</h4>
                    <p className="text-sm text-gray-600">
                      Create a consistent visual style that brands can easily identify and align with.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-black">Personalize Applications</h4>
                    <p className="text-sm text-gray-600">
                      Explain why you genuinely want the product and how it fits your content style.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Platform Stats */}
            <Card className="border-2 border-black bg-gray-50">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Activity className="h-6 w-6" />
                  Platform Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">500+</div>
                    <div className="text-sm text-gray-600">Active Brands</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">50K+</div>
                    <div className="text-sm text-gray-600">Registered Creators</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">$2M+</div>
                    <div className="text-sm text-gray-600">Products Gifted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">85%</div>
                    <div className="text-sm text-gray-600">Success Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <AlertCircle className="h-6 w-6" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">Do I have to pay anything?</h4>
                    <p className="text-gray-600">No, product gifting is completely free. You receive products at no cost in exchange for potential content creation.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">What if I don't get approved?</h4>
                    <p className="text-gray-600">Keep applying to different campaigns. Each brand has different criteria, so rejection from one doesn't mean rejection from all.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">Can I sell the gifted products?</h4>
                    <p className="text-gray-600">Most brands prefer you keep and use the products authentically. Check individual campaign terms for specific guidelines.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">How often can I apply?</h4>
                    <p className="text-gray-600">You can apply to multiple campaigns simultaneously. There's no limit, but focus on campaigns that truly align with your audience.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Application Modal */}
        {showApplicationModal && selectedCampaign && (
          <Dialog open={showApplicationModal} onOpenChange={setShowApplicationModal}>
            <DialogContent className="max-w-2xl bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-black">Apply to {selectedCampaign.brandName}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="platform" className="text-black">Primary Platform</Label>
                  <Select value={applicationForm.platform} onValueChange={(value) => 
                    setApplicationForm({...applicationForm, platform: value})
                  }>
                    <SelectTrigger className="border-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="handle" className="text-black">Social Media Handle</Label>
                  <Input
                    id="handle"
                    value={applicationForm.socialHandle}
                    onChange={(e) => setApplicationForm({...applicationForm, socialHandle: e.target.value})}
                    placeholder="@yourusername"
                    className="border-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="followers" className="text-black">Followers</Label>
                    <Input
                      id="followers"
                      value={applicationForm.followers}
                      onChange={(e) => setApplicationForm({...applicationForm, followers: e.target.value})}
                      placeholder="10,000"
                      className="border-black"
                    />
                  </div>
                  <div>
                    <Label htmlFor="engagement" className="text-black">Engagement Rate %</Label>
                    <Input
                      id="engagement"
                      value={applicationForm.engagement}
                      onChange={(e) => setApplicationForm({...applicationForm, engagement: e.target.value})}
                      placeholder="4.5"
                      className="border-black"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="why" className="text-black">Why do you want this product?</Label>
                  <Textarea
                    id="why"
                    value={applicationForm.whyApply}
                    onChange={(e) => setApplicationForm({...applicationForm, whyApply: e.target.value})}
                    placeholder="Tell us why you're the perfect fit for this campaign..."
                    className="border-black"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setShowApplicationModal(false)} className="border-black text-black">
                  Cancel
                </Button>
                <Button onClick={handleSubmitApplication} className="bg-black text-white">
                  Submit Application
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}