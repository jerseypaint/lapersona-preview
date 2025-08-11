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

          <TabsContent value="guide" className="space-y-6">
            <div className="text-center py-12">
              <BookmarkPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-black mb-2">Getting Started Guide</h3>
              <p className="text-gray-600">Learn how to maximize your success in product gifting campaigns.</p>
            </div>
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