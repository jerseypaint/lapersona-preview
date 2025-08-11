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

          <TabsContent value="applications" className="space-y-8">
            {/* Applications Overview Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-black mb-2">My Applications</h2>
                <p className="text-gray-600">Track all your product gifting applications and their status</p>
              </div>
              <div className="flex items-center gap-4">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40 border-black">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Applications</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-black">47</div>
                  <div className="text-sm text-gray-600">Total Applied</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">23</div>
                  <div className="text-sm text-gray-600">Approved</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">16</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-black">$15.2K</div>
                  <div className="text-sm text-gray-600">Total Value</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Applications */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-black">Recent Applications</h3>
              
              {/* Application Card - Approved */}
              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        G
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Glossier - Complete Skincare Set</h4>
                          <Badge className="bg-green-100 text-green-800 border-green-300">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approved
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Feb 8, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle className="h-4 w-4" />
                              Approved: Feb 9, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $150 Value
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              Instagram: 12.4K followers
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              4.8% engagement
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-2">
                            <Camera className="h-4 w-4 text-blue-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">Content Required</p>
                              <p className="text-xs text-blue-700">One Instagram Story mentioning @glossier within 7 days</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" className="bg-black text-white">
                        <Truck className="h-4 w-4 mr-2" />
                        Track Shipping
                      </Button>
                      <Button variant="outline" size="sm" className="border-black text-black">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Card - Pending */}
              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        R
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Reformation - Summer Dress Collection</h4>
                          <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                            <Clock className="h-3 w-3 mr-1" />
                            Under Review
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Feb 10, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Est. Response: Feb 12, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $298 Value
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              Instagram: 12.4K followers
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              4.8% engagement
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-start gap-2">
                            <Gift className="h-4 w-4 text-green-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-green-900">No Content Required</p>
                              <p className="text-xs text-green-700">This is a no-strings-attached gift campaign</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" className="border-black text-black">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Follow Up
                      </Button>
                      <Button variant="outline" size="sm" className="border-black text-black">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Application Progress</span>
                      <span className="text-blue-600 font-medium">Under Review (2/3)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '67%'}}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Card - Rejected */}
              <Card className="border-2 border-black bg-red-50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        A
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Away - Carry-On Travel Set</h4>
                          <Badge className="bg-red-100 text-red-800 border-red-300">
                            <X className="h-3 w-3 mr-1" />
                            Not Selected
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Feb 5, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <X className="h-4 w-4" />
                              Declined: Feb 7, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $445 Value
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-gray-100 rounded-lg border border-gray-200">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 text-gray-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">Feedback</p>
                              <p className="text-xs text-gray-700">Great profile! This campaign was highly competitive. We encourage you to apply for future Away campaigns.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" className="border-black text-black">
                        <Search className="h-4 w-4 mr-2" />
                        Similar Campaigns
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Card - Shipped */}
              <Card className="border-2 border-black bg-green-50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        S
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Sephora - Holiday Beauty Box</h4>
                          <Badge className="bg-green-100 text-green-800 border-green-300">
                            <Truck className="h-3 w-3 mr-1" />
                            Shipped
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Jan 28, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <Truck className="h-4 w-4" />
                              Shipped: Feb 3, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $185 Value
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-blue-100 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-2">
                            <Truck className="h-4 w-4 text-blue-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">Tracking: #1Z999AA1234567890</p>
                              <p className="text-xs text-blue-700">Expected delivery: Feb 12, 2025 • Out for delivery</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" className="bg-black text-white">
                        <Camera className="h-4 w-4 mr-2" />
                        Upload Content
                      </Button>
                      <Button variant="outline" size="sm" className="border-black text-black">
                        <Truck className="h-4 w-4 mr-2" />
                        Track Package
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Delivery Progress</span>
                      <span className="text-green-600 font-medium">Out for Delivery</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Load More / Pagination */}
            <div className="text-center pt-6">
              <Button variant="outline" className="border-black text-black">
                <Plus className="h-4 w-4 mr-2" />
                Load More Applications
              </Button>
              <p className="text-sm text-gray-600 mt-2">Showing 4 of 47 applications</p>
            </div>

            {/* Quick Actions */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                    <Search className="h-5 w-5" />
                    <span className="font-medium">Find Similar Campaigns</span>
                    <span className="text-xs text-gray-600 text-center">Discover campaigns matching your approved applications</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                    <FileText className="h-5 w-5" />
                    <span className="font-medium">Export Applications</span>
                    <span className="text-xs text-gray-600 text-center">Download your application history as CSV</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                    <Bell className="h-5 w-5" />
                    <span className="font-medium">Set Alerts</span>
                    <span className="text-xs text-gray-600 text-center">Get notified when new campaigns match your profile</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-8">
            {/* Analytics Overview Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-black mb-4">Performance Analytics</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Track your gifting campaign performance, application success rates, and optimize your strategy with data-driven insights.
              </p>
            </div>

            {/* Key Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Applications</p>
                      <p className="text-3xl font-bold text-black">47</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +12% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Approved</p>
                      <p className="text-3xl font-bold text-black">23</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +18% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Success Rate</p>
                      <p className="text-3xl font-bold text-black">68%</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +5% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Target className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Value</p>
                      <p className="text-3xl font-bold text-black">$15.2K</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +34% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Status Overview */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <PieChart className="h-6 w-6" />
                  Application Status Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-black">Approved</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-700">23</div>
                        <div className="text-sm text-green-600">49%</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <span className="font-medium text-black">Pending</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-700">16</div>
                        <div className="text-sm text-blue-600">34%</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                        <span className="font-medium text-black">Rejected</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-red-700">8</div>
                        <div className="text-sm text-red-600">17%</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Performance Insights</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-gray-600">Your success rate is 18% above platform average</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Star className="h-4 w-4 text-yellow-600 mt-0.5" />
                        <span className="text-gray-600">Beauty campaigns show highest approval rate (78%)</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Calendar className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-gray-600">Best application time: Monday-Wednesday mornings</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Users className="h-4 w-4 text-purple-600 mt-0.5" />
                        <span className="text-gray-600">Campaigns requiring 5K-15K followers have best success</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category Performance */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  Performance by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Beauty</span>
                      <span className="text-sm text-gray-600">18 applications • 78% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-pink-500 h-2 rounded-full" style={{width: '78%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>14 approved • $4.2K value</span>
                      <span>Avg: $300/campaign</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Fashion</span>
                      <span className="text-sm text-gray-600">19 applications • 63% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '63%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>12 approved • $7.8K value</span>
                      <span>Avg: $650/campaign</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Lifestyle</span>
                      <span className="text-sm text-gray-600">10 applications • 60% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '60%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>6 approved • $3.2K value</span>
                      <span>Avg: $533/campaign</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Performance Trend */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Activity className="h-6 w-6" />
                  Monthly Performance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">December 2024</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Applications:</span>
                        <span className="font-medium text-black">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Approved:</span>
                        <span className="font-medium text-green-600">7</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium text-black">58%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium text-black">$3.1K</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">January 2025</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Applications:</span>
                        <span className="font-medium text-black">18</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Approved:</span>
                        <span className="font-medium text-green-600">11</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium text-black">61%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium text-black">$5.8K</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">February 2025</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Applications:</span>
                        <span className="font-medium text-black">17</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Approved:</span>
                        <span className="font-medium text-green-600">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium text-black">71%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium text-black">$6.3K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Brands */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Award className="h-6 w-6" />
                  Top Performing Brands
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Brands with highest approval rates and product values
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                        G
                      </div>
                      <div>
                        <h4 className="font-medium text-black">Glossier</h4>
                        <p className="text-sm text-gray-600">Beauty • 4 applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">100% approval</div>
                      <div className="text-sm text-gray-600">Avg. $150 value</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                        R
                      </div>
                      <div>
                        <h4 className="font-medium text-black">Reformation</h4>
                        <p className="text-sm text-gray-600">Fashion • 3 applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">100% approval</div>
                      <div className="text-sm text-gray-600">Avg. $298 value</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                        A
                      </div>
                      <div>
                        <h4 className="font-medium text-black">Away</h4>
                        <p className="text-sm text-gray-600">Lifestyle • 2 applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">50% approval</div>
                      <div className="text-sm text-gray-600">Avg. $445 value</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Optimization Recommendations */}
            <Card className="border-2 border-black bg-gray-50">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Zap className="h-6 w-6" />
                  Optimization Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      Opportunities
                    </h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <ArrowUp className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-gray-600">Focus on beauty campaigns - your approval rate is 20% higher than average</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-gray-600">Apply early in the week for 15% better success rates</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Target className="h-4 w-4 text-purple-600 mt-0.5" />
                        <span className="text-gray-600">Target campaigns requiring 5K-15K followers for optimal matching</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-orange-600" />
                      Areas to Improve
                    </h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <ArrowDown className="h-4 w-4 text-orange-600 mt-0.5" />
                        <span className="text-gray-600">Lifestyle campaign success below average - consider refining your pitch</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MessageSquare className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-gray-600">Personalize application messages more - generic applications have 30% lower success</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Camera className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-gray-600">Update your portfolio with recent high-quality content</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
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