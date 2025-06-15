import { useState } from "react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, TrendingUp, Target, Users, Eye, Click, 
  BarChart3, PieChart, Calendar, Settings, Zap, Crown,
  Globe, Sparkles, Gift, Award, Megaphone, ChevronRight
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function AdvertisingDashboard() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [adBudget, setAdBudget] = useState(1000);

  // Revenue streams data
  const revenueStreams = [
    {
      id: "affiliate",
      name: "Affiliate Commissions",
      revenue: "$45,230",
      growth: "+23%",
      description: "Earn 8-15% on every sale through partner links",
      partners: ["Amazon Fashion", "Nordstrom", "Net-a-Porter", "SSENSE"],
      icon: DollarSign,
      color: "bg-green-500"
    },
    {
      id: "sponsored",
      name: "Sponsored Content",
      revenue: "$32,890",
      growth: "+18%",
      description: "Premium brand partnerships and product placements",
      partners: ["Chanel", "Gucci", "Louis Vuitton", "Prada"],
      icon: Crown,
      color: "bg-purple-500"
    },
    {
      id: "display",
      name: "Display Advertising",
      revenue: "$28,450",
      growth: "+31%",
      description: "Strategic ad placements across the platform",
      partners: ["Google Ads", "Meta Business", "TikTok Ads", "Pinterest"],
      icon: Target,
      color: "bg-blue-500"
    },
    {
      id: "subscriptions",
      name: "Premium Subscriptions",
      revenue: "$67,120",
      growth: "+42%",
      description: "Exclusive features and early access memberships",
      partners: ["FashionSense Pro", "Style Expert", "VIP Access"],
      icon: Sparkles,
      color: "bg-gold-500"
    }
  ];

  // Active campaigns
  const campaigns = [
    {
      id: 1,
      name: "Luxury Spring Collection",
      brand: "Chanel",
      budget: "$50,000",
      spent: "$23,450",
      impressions: "2.4M",
      clicks: "45.2K",
      conversions: "1,234",
      revenue: "$185,670",
      roi: "273%",
      status: "active",
      endDate: "2024-07-15"
    },
    {
      id: 2,
      name: "Sustainable Fashion Week",
      brand: "Stella McCartney",
      budget: "$35,000",
      spent: "$31,200",
      impressions: "1.8M",
      clicks: "32.1K",
      conversions: "987",
      revenue: "$142,340",
      roi: "356%",
      status: "active",
      endDate: "2024-07-20"
    },
    {
      id: 3,
      name: "Summer Accessories Drive",
      brand: "Hermès",
      budget: "$75,000",
      spent: "$18,900",
      impressions: "3.1M",
      clicks: "67.8K",
      conversions: "2,145",
      revenue: "$324,580",
      roi: "417%",
      status: "active",
      endDate: "2024-08-01"
    }
  ];

  const createCampaignMutation = useMutation({
    mutationFn: async (campaignData: any) => {
      return apiRequest("POST", "/api/advertising/campaigns", campaignData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["/api/advertising/campaigns"]);
      toast({
        title: "Campaign Created!",
        description: "Your advertising campaign has been launched successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to create campaigns",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Campaign creation failed",
        description: "Unable to create campaign. Please try again.",
        variant: "destructive",
      });
    },
  });

  const totalRevenue = revenueStreams.reduce((sum, stream) => 
    sum + parseInt(stream.revenue.replace(/[$,]/g, '')), 0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Advertising Command Center</h1>
              <p className="text-xl text-gray-600">
                Advanced monetization and advertising platform generating ${(totalRevenue / 1000).toFixed(0)}K+ monthly revenue
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                +32% This Month
              </Badge>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                <Megaphone className="h-4 w-4 mr-2" />
                Create Campaign
              </Button>
            </div>
          </div>

          {/* Revenue Overview */}
          <div className="grid lg:grid-cols-4 gap-6 mb-8">
            {revenueStreams.map((stream) => {
              const IconComponent = stream.icon;
              return (
                <Card key={stream.id} className="relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-20 h-20 ${stream.color} opacity-10 rounded-full -mr-10 -mt-10`}></div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <IconComponent className="h-6 w-6 text-gray-600" />
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        {stream.growth}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {stream.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">{stream.revenue}</div>
                    <p className="text-sm text-gray-500 mb-3">{stream.description}</p>
                    <div className="space-y-1">
                      {stream.partners.slice(0, 2).map((partner, index) => (
                        <div key={index} className="text-xs text-gray-400">• {partner}</div>
                      ))}
                      {stream.partners.length > 2 && (
                        <div className="text-xs text-purple-600">+{stream.partners.length - 2} more</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="monetization">Monetization</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Performance Metrics */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Eye className="h-5 w-5" />
                      <span>Total Impressions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-2">7.3M</div>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +18% from last month
                    </div>
                    <Progress value={78} className="mt-4" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Click className="h-5 w-5" />
                      <span>Click-Through Rate</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-2">2.85%</div>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +0.42% improvement
                    </div>
                    <Progress value={85} className="mt-4" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="h-5 w-5" />
                      <span>Conversion Rate</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-2">4.12%</div>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +1.23% increase
                    </div>
                    <Progress value={92} className="mt-4" />
                  </CardContent>
                </Card>
              </div>

              {/* Top Performing Ad Placements */}
              <Card>
                <CardHeader>
                  <CardTitle>Premium Ad Placements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Homepage Hero Banner", revenue: "$12,450", ctr: "3.2%", position: "Above fold" },
                      { name: "Product Carousel Spots", revenue: "$8,920", ctr: "2.8%", position: "Product pages" },
                      { name: "Social Feed Native Ads", revenue: "$7,340", ctr: "4.1%", position: "Social timeline" },
                      { name: "Search Results Promoted", revenue: "$6,890", ctr: "5.3%", position: "Search results" }
                    ].map((placement, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex-1">
                          <h3 className="font-medium">{placement.name}</h3>
                          <p className="text-sm text-gray-600">{placement.position}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">{placement.revenue}</p>
                          <p className="text-sm text-gray-500">CTR: {placement.ctr}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400 ml-4" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="campaigns" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Active Campaigns</h2>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                  <Zap className="h-4 w-4 mr-2" />
                  Launch New Campaign
                </Button>
              </div>

              <div className="grid gap-6">
                {campaigns.map((campaign) => (
                  <Card key={campaign.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{campaign.name}</CardTitle>
                          <p className="text-gray-600">{campaign.brand}</p>
                        </div>
                        <Badge className={`${campaign.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {campaign.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-6 gap-4 mb-4">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Budget</p>
                          <p className="font-bold">{campaign.budget}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Spent</p>
                          <p className="font-bold">{campaign.spent}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Impressions</p>
                          <p className="font-bold">{campaign.impressions}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Clicks</p>
                          <p className="font-bold">{campaign.clicks}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Revenue</p>
                          <p className="font-bold text-green-600">{campaign.revenue}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">ROI</p>
                          <p className="font-bold text-purple-600">{campaign.roi}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex-1 mr-4">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span>Budget Progress</span>
                            <span>{Math.round((parseInt(campaign.spent.replace(/[$,]/g, '')) / parseInt(campaign.budget.replace(/[$,]/g, ''))) * 100)}%</span>
                          </div>
                          <Progress 
                            value={(parseInt(campaign.spent.replace(/[$,]/g, '')) / parseInt(campaign.budget.replace(/[$,]/g, ''))) * 100} 
                            className="h-2"
                          />
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">Analytics</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Revenue by Source</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {revenueStreams.map((stream, index) => (
                        <div key={stream.id} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${stream.color}`}></div>
                            <span className="font-medium">{stream.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{stream.revenue}</p>
                            <p className="text-sm text-gray-500">{((parseInt(stream.revenue.replace(/[$,]/g, '')) / totalRevenue) * 100).toFixed(1)}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <PieChart className="h-5 w-5" />
                      <span>Audience Demographics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { segment: "Luxury Shoppers", percentage: 35, color: "bg-purple-500" },
                        { segment: "Fashion Enthusiasts", percentage: 28, color: "bg-pink-500" },
                        { segment: "Trend Followers", percentage: 22, color: "bg-blue-500" },
                        { segment: "Sustainable Fashion", percentage: 15, color: "bg-green-500" }
                      ].map((segment, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{segment.segment}</span>
                            <span className="text-sm text-gray-600">{segment.percentage}%</span>
                          </div>
                          <Progress value={segment.percentage} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="monetization" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="h-5 w-5" />
                      <span>Affiliate Partner Network</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { name: "Amazon Fashion", commission: "8-12%", status: "Active", revenue: "$15,420" },
                      { name: "Nordstrom", commission: "10-15%", status: "Active", revenue: "$12,890" },
                      { name: "Net-a-Porter", commission: "12-18%", status: "Active", revenue: "$8,940" },
                      { name: "SSENSE", commission: "6-10%", status: "Pending", revenue: "$6,780" }
                    ].map((partner, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{partner.name}</h3>
                          <p className="text-sm text-gray-600">Commission: {partner.commission}</p>
                        </div>
                        <div className="text-right">
                          <Badge className={`${partner.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'} mb-1`}>
                            {partner.status}
                          </Badge>
                          <p className="text-sm font-medium">{partner.revenue}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Gift className="h-5 w-5" />
                      <span>Premium Subscriptions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { tier: "FashionSense Pro", price: "$19/month", features: "AI Styling, Early Access", subscribers: 2847 },
                      { tier: "Style Expert", price: "$39/month", features: "Personal Consultant, VIP Events", subscribers: 1203 },
                      { tier: "VIP Access", price: "$99/month", features: "Exclusive Drops, Private Sales", subscribers: 456 }
                    ].map((tier, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{tier.tier}</h3>
                          <span className="font-bold text-purple-600">{tier.price}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{tier.features}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">{tier.subscribers.toLocaleString()} subscribers</span>
                          <Badge variant="outline">${(tier.subscribers * parseInt(tier.price.match(/\d+/)[0])).toLocaleString()}/month</Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}