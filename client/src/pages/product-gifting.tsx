import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Gift, Package, Heart, Users, Star, Send, Check, X, AlertCircle,
  Instagram, Youtube, Camera, Sparkles, Crown, MapPin, Truck,
  Clock, TrendingUp, Target, Mail, Phone, Building, CheckCircle
} from "lucide-react";
import { SiTiktok } from "react-icons/si";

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Gift className="h-10 w-10" />
            <h1 className="text-4xl font-bold">Product Gifting Marketplace</h1>
          </div>
          <p className="text-lg mb-6 text-pink-100">
            Connect with brands offering free products to influencers. Apply based on your engagement and following!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-pink-100 text-sm">Active Campaigns</p>
                    <p className="text-2xl font-bold text-white">247</p>
                  </div>
                  <Package className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-pink-100 text-sm">Total Value</p>
                    <p className="text-2xl font-bold text-white">$125K</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-pink-100 text-sm">Brands Gifting</p>
                    <p className="text-2xl font-bold text-white">89</p>
                  </div>
                  <Crown className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-pink-100 text-sm">Success Rate</p>
                    <p className="text-2xl font-bold text-white">68%</p>
                  </div>
                  <Star className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid grid-cols-3 w-full max-w-lg mx-auto mb-6">
            <TabsTrigger value="discover">
              <Gift className="h-4 w-4 mr-2" />
              Discover Gifts
            </TabsTrigger>
            <TabsTrigger value="applications">
              <Send className="h-4 w-4 mr-2" />
              My Applications
            </TabsTrigger>
            <TabsTrigger value="how-it-works">
              <AlertCircle className="h-4 w-4 mr-2" />
              How It Works
            </TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <div className="flex flex-wrap gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="beauty">Beauty</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    <SelectItem value="tech">Tech</SelectItem>
                    <SelectItem value="fitness">Fitness</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Min Followers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1k">1K+</SelectItem>
                    <SelectItem value="5k">5K+</SelectItem>
                    <SelectItem value="10k">10K+</SelectItem>
                    <SelectItem value="25k">25K+</SelectItem>
                    <SelectItem value="50k">50K+</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Post Required" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>

                <Input placeholder="Search brands or products..." className="flex-1" />
                <Button>
                  Search
                </Button>
              </div>
            </div>

            {/* Gifting Campaigns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {giftingCampaigns.map((campaign) => (
                <Card key={campaign.id} className="hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                          {campaign.brandLogo}
                        </div>
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {campaign.brandName}
                            {campaign.verified && (
                              <CheckCircle className="h-4 w-4 text-blue-600" />
                            )}
                          </CardTitle>
                          <CardDescription>{campaign.productName}</CardDescription>
                        </div>
                      </div>
                      <div className="text-3xl">{campaign.productImage}</div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {campaign.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-green-600">{campaign.productValue} value</span>
                      <Badge variant="outline">{campaign.category}</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Min Followers</span>
                        <span className="font-medium">{campaign.minFollowers.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Min Engagement</span>
                        <span className="font-medium">{campaign.minEngagement}%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Available</span>
                        <span className="font-medium">{campaign.availableUnits} units</span>
                      </div>
                    </div>

                    {campaign.requiresPost && (
                      <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-md">
                        <p className="text-xs font-medium text-purple-700 dark:text-purple-300 mb-1">
                          Post Requirement:
                        </p>
                        <p className="text-xs text-purple-600 dark:text-purple-400">
                          {campaign.postRequirements}
                        </p>
                      </div>
                    )}

                    {!campaign.requiresPost && (
                      <Badge className="w-full justify-center bg-green-100 text-green-700">
                        <Sparkles className="h-3 w-3 mr-1" />
                        No Post Required!
                      </Badge>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {campaign.applicants} applied
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {campaign.deadline}
                        </span>
                      </div>
                      <Button 
                        size="sm" 
                        onClick={() => handleApply(campaign)}
                        className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                      >
                        Apply
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
                  <Send className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">3 this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Approved</CardTitle>
                  <Check className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-green-600">41.7% approval rate</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Products Received</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$1,847</div>
                  <p className="text-xs text-muted-foreground">Total value</p>
                </CardContent>
              </Card>
            </div>

            {/* Applications List */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Track your gifting applications and shipping status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {myApplications.map((application) => {
                  const campaign = giftingCampaigns.find(c => c.id === application.campaignId);
                  if (!campaign) return null;

                  return (
                    <div key={application.id} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                            {campaign.brandLogo}
                          </div>
                          <div>
                            <p className="font-semibold">{campaign.brandName}</p>
                            <p className="text-sm text-gray-500">{campaign.productName}</p>
                          </div>
                        </div>
                        {application.status === 'pending' && (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                            <Clock className="h-3 w-3 mr-1" />
                            Pending Review
                          </Badge>
                        )}
                        {application.status === 'approved' && (
                          <Badge className="bg-green-100 text-green-700">
                            <Check className="h-3 w-3 mr-1" />
                            Approved
                          </Badge>
                        )}
                        {application.status === 'rejected' && (
                          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">
                            <X className="h-3 w-3 mr-1" />
                            Not Selected
                          </Badge>
                        )}
                        {application.status === 'shipped' && (
                          <Badge className="bg-blue-100 text-blue-700">
                            <Truck className="h-3 w-3 mr-1" />
                            Shipped
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-6 text-sm text-gray-500">
                        <span>Applied: {application.appliedDate}</span>
                        <span>Platform: {application.influencerStats.platform}</span>
                        <span>Followers: {application.influencerStats.followers}</span>
                        <span>Engagement: {application.influencerStats.engagement}</span>
                      </div>

                      {application.status === 'approved' && !application.shippingInfo && (
                        <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-md flex items-center justify-between">
                          <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm font-medium">Shipping information required</span>
                          </div>
                          <Button size="sm" onClick={handleProvideShipping}>
                            Provide Address
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>

          {/* How It Works Tab */}
          <TabsContent value="how-it-works" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>How Product Gifting Works</CardTitle>
                <CardDescription>Everything you need to know about receiving free products from brands</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">For Influencers</h3>
                    
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">1</span>
                        </div>
                        <div>
                          <p className="font-medium">Browse Available Products</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Explore gifts from verified brands matching your follower count and engagement rate
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">2</span>
                        </div>
                        <div>
                          <p className="font-medium">Apply with Your Stats</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Submit your platform metrics - followers, engagement rate, and content style
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">3</span>
                        </div>
                        <div>
                          <p className="font-medium">Get Approved</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Brands review applications and select influencers that match their target audience
                          </p>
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