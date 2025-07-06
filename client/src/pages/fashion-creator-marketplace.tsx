import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { 
  Star, 
  TrendingUp, 
  Users, 
  DollarSign,
  Camera,
  Heart,
  MessageSquare,
  Sparkles,
  Briefcase,
  Trophy,
  Target,
  Zap,
  Globe,
  Video,
  ShoppingBag,
  BarChart,
  Award,
  Crown,
  Rocket,
  Eye,
  CheckCircle,
  Shield,
  Filter,
  Search,
  Calendar,
  Link,
  Instagram,
  Youtube,
  ArrowRight,
  Verified,
  ChartBar,
  Clock,
  UserCheck,
  Megaphone,
  Package,
  CreditCard,
  Send,
  Gift,
  AlertCircle,
  Hash,
  Percent,
  Store
} from "lucide-react";
import { SiTiktok, SiPinterest, SiLinkedin, SiX } from "react-icons/si";

interface Campaign {
  id: string;
  brandName: string;
  brandLogo: string;
  title: string;
  description: string;
  budget: string;
  duration: string;
  platforms: string[];
  contentTypes: string[];
  requirements: {
    followers: string;
    engagement: string;
    niche: string[];
    location?: string;
  };
  deliverables: string[];
  paymentType: 'fixed' | 'performance' | 'hybrid';
  commissionRate?: string;
  status: 'open' | 'in-progress' | 'completed';
  applicants: number;
  spotsAvailable: number;
  deadline: string;
  tags: string[];
  verified: boolean;
  exclusivity?: boolean;
  bonuses?: string[];
}

interface CreatorProfile {
  id: string;
  name: string;
  avatar: string;
  followers: {
    instagram?: number;
    tiktok?: number;
    youtube?: number;
    pinterest?: number;
  };
  engagement: number;
  niche: string[];
  location: string;
  rating: number;
  completedCampaigns: number;
  earnings: string;
  verified: boolean;
  topBrands: string[];
}

export default function FashionCreatorMarketplace() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("discover");
  const [filterPlatform, setFilterPlatform] = useState("all");
  const [budgetRange, setBudgetRange] = useState([0, 50000]);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data for campaigns
  const campaigns: Campaign[] = [
    {
      id: "1",
      brandName: "Balenciaga",
      brandLogo: "B",
      title: "Spring 2024 Campaign - Street Style Creators",
      description: "Looking for authentic street style creators to showcase our new Triple S collection. Creative freedom encouraged.",
      budget: "$10,000 - $25,000",
      duration: "3 months",
      platforms: ["Instagram", "TikTok", "YouTube"],
      contentTypes: ["Reels", "Stories", "Posts", "Videos"],
      requirements: {
        followers: "50K+",
        engagement: "5%+",
        niche: ["Streetwear", "Luxury Fashion", "Sneakers"],
        location: "US, UK, France"
      },
      deliverables: ["10 Instagram Posts", "5 Reels", "20 Stories", "2 YouTube Videos"],
      paymentType: "hybrid",
      commissionRate: "15%",
      status: "open",
      applicants: 127,
      spotsAvailable: 5,
      deadline: "Feb 15, 2025",
      tags: ["Luxury", "Streetwear", "High-Fashion"],
      verified: true,
      exclusivity: true,
      bonuses: ["Fashion Week Tickets", "Product Gifting", "Store Credit"]
    },
    {
      id: "2",
      brandName: "Reformation",
      brandLogo: "R",
      title: "Sustainable Fashion Ambassador Program",
      description: "Join our ambassador program promoting sustainable fashion. Long-term partnership opportunities available.",
      budget: "$5,000 - $15,000",
      duration: "6 months",
      platforms: ["Instagram", "TikTok", "Pinterest"],
      contentTypes: ["Posts", "Stories", "Pins"],
      requirements: {
        followers: "25K+",
        engagement: "4%+",
        niche: ["Sustainable Fashion", "Eco-Friendly", "Minimalist"]
      },
      deliverables: ["15 Posts", "30 Stories", "10 Pinterest Pins"],
      paymentType: "performance",
      commissionRate: "20%",
      status: "open",
      applicants: 89,
      spotsAvailable: 10,
      deadline: "Feb 20, 2025",
      tags: ["Sustainable", "Eco-Friendly", "Ethical"],
      verified: true,
      bonuses: ["Monthly Product Box", "Exclusive Previews"]
    },
    {
      id: "3",
      brandName: "Off-White",
      brandLogo: "OW",
      title: "TikTok Shop Holiday Collection",
      description: "Create viral TikTok content for our exclusive TikTok Shop collection. High commission rates!",
      budget: "$3,000 - $8,000",
      duration: "1 month",
      platforms: ["TikTok"],
      contentTypes: ["TikTok Videos", "Live Streams"],
      requirements: {
        followers: "100K+",
        engagement: "7%+",
        niche: ["Streetwear", "Fashion", "Gen-Z Style"]
      },
      deliverables: ["15 TikTok Videos", "2 Live Streams"],
      paymentType: "performance",
      commissionRate: "30%",
      status: "open",
      applicants: 256,
      spotsAvailable: 3,
      deadline: "Feb 10, 2025",
      tags: ["TikTok Shop", "Viral", "High-Commission"],
      verified: true
    }
  ];

  // Mock creator profiles
  const topCreators: CreatorProfile[] = [
    {
      id: "1",
      name: "Emma Chen",
      avatar: "EC",
      followers: {
        instagram: 250000,
        tiktok: 500000,
        youtube: 100000
      },
      engagement: 8.5,
      niche: ["Luxury Fashion", "Street Style", "Minimalist"],
      location: "New York, US",
      rating: 4.9,
      completedCampaigns: 47,
      earnings: "$185,000",
      verified: true,
      topBrands: ["Celine", "Bottega Veneta", "The Row"]
    },
    {
      id: "2",
      name: "Marcus Williams",
      avatar: "MW",
      followers: {
        instagram: 180000,
        tiktok: 320000,
        pinterest: 50000
      },
      engagement: 6.2,
      niche: ["Menswear", "Streetwear", "Sneakers"],
      location: "Los Angeles, US",
      rating: 4.8,
      completedCampaigns: 35,
      earnings: "$142,000",
      verified: true,
      topBrands: ["Off-White", "Fear of God", "Stone Island"]
    }
  ];

  const handleApplyCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    toast({
      title: "Application Started",
      description: `Starting application for ${campaign.brandName} campaign`
    });
  };

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted!",
      description: "Your application has been sent to the brand. You'll hear back within 48 hours."
    });
    setSelectedCampaign(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Fashion Creator Marketplace</h1>
              <p className="text-xl text-purple-100">
                Connect with luxury brands, earn premium rates, and grow your fashion influence
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">$2.5M+</div>
              <div className="text-purple-100">Paid to Creators</div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Active Campaigns</p>
                    <p className="text-2xl font-bold text-white">847</p>
                  </div>
                  <Briefcase className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Verified Brands</p>
                    <p className="text-2xl font-bold text-white">350+</p>
                  </div>
                  <Verified className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Avg Commission</p>
                    <p className="text-2xl font-bold text-white">22%</p>
                  </div>
                  <Percent className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Success Rate</p>
                    <p className="text-2xl font-bold text-white">94%</p>
                  </div>
                  <Trophy className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid grid-cols-5 w-full max-w-2xl mx-auto">
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="my-campaigns">My Campaigns</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search brands, campaigns, or keywords..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced Filters
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Platform</label>
                    <select 
                      className="w-full p-2 border rounded-md"
                      value={filterPlatform}
                      onChange={(e) => setFilterPlatform(e.target.value)}
                    >
                      <option value="all">All Platforms</option>
                      <option value="instagram">Instagram</option>
                      <option value="tiktok">TikTok</option>
                      <option value="youtube">YouTube</option>
                      <option value="pinterest">Pinterest</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Campaign Type</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Types</option>
                      <option>Product Launch</option>
                      <option>Brand Ambassador</option>
                      <option>Seasonal Campaign</option>
                      <option>TikTok Shop</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Payment Model</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>All Models</option>
                      <option>Fixed Payment</option>
                      <option>Performance Based</option>
                      <option>Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Budget Range</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">${budgetRange[0]}</span>
                      <Slider 
                        value={budgetRange}
                        onValueChange={setBudgetRange}
                        max={50000}
                        step={1000}
                        className="flex-1"
                      />
                      <span className="text-sm">${budgetRange[1]}+</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Featured Campaigns */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Featured Campaigns</h2>
                <Button variant="outline">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {campaigns.map((campaign) => (
                  <Card key={campaign.id} className="hover:shadow-xl transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                            {campaign.brandLogo}
                          </div>
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {campaign.brandName}
                              {campaign.verified && (
                                <Verified className="h-4 w-4 text-blue-600" />
                              )}
                            </CardTitle>
                            <CardDescription>{campaign.title}</CardDescription>
                          </div>
                        </div>
                        {campaign.exclusivity && (
                          <Badge className="bg-purple-100 text-purple-700">Exclusive</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {campaign.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {campaign.platforms.map((platform) => (
                          <Badge key={platform} variant="outline">
                            {platform === "Instagram" && <Instagram className="h-3 w-3 mr-1" />}
                            {platform === "TikTok" && <SiTiktok className="h-3 w-3 mr-1" />}
                            {platform === "YouTube" && <Youtube className="h-3 w-3 mr-1" />}
                            {platform}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Budget</p>
                          <p className="font-semibold">{campaign.budget}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Duration</p>
                          <p className="font-semibold">{campaign.duration}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Commission</p>
                          <p className="font-semibold text-green-600">{campaign.commissionRate || "Fixed"}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Deadline</p>
                          <p className="font-semibold">{campaign.deadline}</p>
                        </div>
                      </div>

                      {campaign.bonuses && (
                        <div className="border-t pt-3">
                          <p className="text-sm font-medium mb-2">Bonus Perks:</p>
                          <div className="flex flex-wrap gap-2">
                            {campaign.bonuses.map((bonus) => (
                              <Badge key={bonus} className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700">
                                <Gift className="h-3 w-3 mr-1" />
                                {bonus}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {campaign.applicants} applied
                          </span>
                          <span className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            {campaign.spotsAvailable} spots
                          </span>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => handleApplyCampaign(campaign)}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        >
                          Apply Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Top Performing Creators */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-600" />
                  Top Performing Creators
                </CardTitle>
                <CardDescription>
                  Learn from the best in the fashion creator community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topCreators.map((creator) => (
                    <div key={creator.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                          {creator.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{creator.name}</p>
                            {creator.verified && (
                              <Verified className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>{creator.location}</span>
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-yellow-500" />
                              {creator.rating}
                            </span>
                            <span>{creator.completedCampaigns} campaigns</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{creator.earnings}</p>
                        <p className="text-sm text-gray-500">Total Earnings</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Campaigns Tab */}
          <TabsContent value="my-campaigns" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-xs text-muted-foreground">2 ending this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">Awaiting brand response</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Content Due</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground">Upload by Feb 12</p>
                </CardContent>
              </Card>
            </div>

            {/* Campaign Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                          C
                        </div>
                        <div>
                          <p className="font-semibold">Celine - Summer Campaign</p>
                          <p className="text-sm text-gray-500">Due: Feb 15, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">On Track</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>7/10 deliverables</span>
                      </div>
                      <Progress value={70} className="h-2" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center font-bold text-sm">
                          GV
                        </div>
                        <div>
                          <p className="font-semibold">Givenchy - TikTok Shop</p>
                          <p className="text-sm text-gray-500">Due: Feb 20, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>3/15 videos</span>
                      </div>
                      <Progress value={20} className="h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Reach</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2.5M</div>
                  <p className="text-xs text-green-600">+12% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.7%</div>
                  <p className="text-xs text-green-600">+0.5% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Click-Through Rate</CardTitle>
                  <Link className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.2%</div>
                  <p className="text-xs text-green-600">+1.1% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2.8%</div>
                  <p className="text-xs text-green-600">+0.3% from last month</p>
                </CardContent>
              </Card>
            </div>

            {/* Performance by Platform */}
            <Card>
              <CardHeader>
                <CardTitle>Performance by Platform</CardTitle>
                <CardDescription>Your content performance across different platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Instagram className="h-5 w-5" />
                      <span className="font-medium">Instagram</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">850K reach</span>
                      <Progress value={85} className="w-32 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <SiTiktok className="h-5 w-5" />
                      <span className="font-medium">TikTok</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">1.2M reach</span>
                      <Progress value={95} className="w-32 h-2" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Youtube className="h-5 w-5" />
                      <span className="font-medium">YouTube</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">450K reach</span>
                      <Progress value={45} className="w-32 h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$12,450</div>
                  <Button size="sm" className="mt-2 w-full">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Withdraw
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$3,200</div>
                  <p className="text-xs text-muted-foreground">Processing in 2-3 days</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$87,650</div>
                  <p className="text-xs text-muted-foreground">Since Jan 2024</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Balenciaga Campaign</p>
                        <p className="text-sm text-gray-500">Fixed payment + commission</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">+$5,200</p>
                      <p className="text-xs text-gray-500">Feb 5, 2025</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <Store className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">TikTok Shop Commission</p>
                        <p className="text-sm text-gray-500">30% commission on sales</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">+$1,850</p>
                      <p className="text-xs text-gray-500">Feb 3, 2025</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Creator Community Hub</CardTitle>
                <CardDescription>Connect, learn, and grow with other fashion creators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Community Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <MessageSquare className="h-12 w-12 mx-auto mb-3 text-purple-600" />
                      <h3 className="font-semibold mb-2">Creator Forums</h3>
                      <p className="text-sm text-gray-600">Share tips, ask questions, and network</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Video className="h-12 w-12 mx-auto mb-3 text-pink-600" />
                      <h3 className="font-semibold mb-2">Live Workshops</h3>
                      <p className="text-sm text-gray-600">Weekly sessions with top creators</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Award className="h-12 w-12 mx-auto mb-3 text-yellow-600" />
                      <h3 className="font-semibold mb-2">Creator Awards</h3>
                      <p className="text-sm text-gray-600">Monthly recognition and prizes</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Trending Topics */}
                <div>
                  <h3 className="font-semibold mb-3">Trending in Community</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      TikTokShopTips
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      LuxuryBrandCollab
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      ContentStrategy2025
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                      <Hash className="h-3 w-3 mr-1" />
                      FashionWeekAccess
                    </Badge>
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
                <CardTitle>Apply to {selectedCampaign.brandName}</CardTitle>
                <CardDescription>{selectedCampaign.title}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Why are you perfect for this campaign?</h3>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[100px]"
                    placeholder="Tell the brand why you're the ideal creator for this campaign..."
                  />
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Content Proposal</h3>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[100px]"
                    placeholder="Describe your creative ideas and content strategy..."
                  />
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Portfolio Links</h3>
                  <Input placeholder="Add links to your best work..." />
                </div>

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setSelectedCampaign(null)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSubmitApplication}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Application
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