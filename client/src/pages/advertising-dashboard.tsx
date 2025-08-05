import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Eye, 
  DollarSign, 
  Users, 
  Target, 
  BarChart3, 
  Calendar,
  Clock,
  Award,
  Zap,
  Crown,
  Star,
  ChevronRight,
  PlusCircle,
  Settings
} from "lucide-react";

export default function AdvertisingDashboard() {
  const campaigns = [
    { 
      id: 1, 
      name: "Luxury Spring Collection", 
      brand: "Hermès", 
      status: "Active", 
      budget: "$50,000", 
      spent: "$32,450", 
      impressions: "2.4M", 
      clicks: "145K",
      conversions: "2,890",
      roi: "285%",
      progress: 65
    },
    { 
      id: 2, 
      name: "Designer Handbag Campaign", 
      brand: "Chanel", 
      status: "Active", 
      budget: "$75,000", 
      spent: "$45,200", 
      impressions: "3.8M", 
      clicks: "220K",
      conversions: "4,150",
      roi: "320%",
      progress: 60
    },
    { 
      id: 3, 
      name: "Sustainable Fashion Focus", 
      brand: "Stella McCartney", 
      status: "Paused", 
      budget: "$25,000", 
      spent: "$18,900", 
      impressions: "1.2M", 
      clicks: "85K",
      conversions: "1,650",
      roi: "195%",
      progress: 76
    }
  ];

  const brandPartners = [
    { name: "Louis Vuitton", tier: "Platinum", campaigns: 12, revenue: "$485K", logo: "🏷️" },
    { name: "Gucci", tier: "Gold", campaigns: 8, revenue: "$320K", logo: "👑" },
    { name: "Prada", tier: "Gold", campaigns: 6, revenue: "$275K", logo: "✨" },
    { name: "Bottega Veneta", tier: "Silver", campaigns: 4, revenue: "$150K", logo: "💎" }
  ];

  const performanceMetrics = [
    { icon: Eye, label: "Total Impressions", value: "18.5M", change: "+24%", color: "text-blue-500" },
    { icon: Users, label: "Reach", value: "12.3M", change: "+18%", color: "text-green-500" },
    { icon: Target, label: "Click-Through Rate", value: "3.8%", change: "+12%", color: "text-purple-500" },
    { icon: DollarSign, label: "Revenue Generated", value: "$1.2M", change: "+35%", color: "text-yellow-500" }
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="border-b border-black bg-white sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-black">
                Advertising Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Manage brand partnerships and advertising campaigns across the Ultra platform
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button className="bg-black text-white">
                <PlusCircle className="h-4 w-4 mr-2" />
                Create Campaign
              </Button>
              <Button variant="outline" className="border-black text-black bg-white">
                <Settings className="h-4 w-4 text-black" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-black">
            <TabsTrigger value="overview" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">Overview</TabsTrigger>
            <TabsTrigger value="campaigns" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">Campaigns</TabsTrigger>
            <TabsTrigger value="partners" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">Brand Partners</TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map(({ icon: Icon, label, value, change }) => (
                <Card key={label} className="bg-white border-black">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="h-8 w-8 text-black" />
                      <span className="text-black text-sm font-bold">{change}</span>
                    </div>
                    <div className="text-2xl font-bold text-black mb-1">{value}</div>
                    <div className="text-gray-600 text-sm">{label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Active Campaigns Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black">Active Campaigns</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {campaigns.slice(0, 3).map((campaign) => (
                      <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-100 border border-gray-300 rounded-lg">
                        <div>
                          <h4 className="text-black font-medium">{campaign.name}</h4>
                          <p className="text-gray-600 text-sm">{campaign.brand}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold">{campaign.roi}</div>
                          <div className="text-gray-600 text-sm">ROI</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black">Revenue Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-black mb-2">$1.2M</div>
                      <p className="text-gray-600">Total Revenue This Month</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-black">$450K</div>
                        <p className="text-gray-600 text-sm">Brand Partnerships</p>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-black">$750K</div>
                        <p className="text-gray-600 text-sm">Sponsored Content</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Brand Partners */}
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black">Top Brand Partners</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {brandPartners.map((partner) => (
                    <div key={partner.name} className="p-4 bg-gray-100 border border-gray-300 rounded-lg text-center">
                      <div className="text-2xl mb-2">{partner.logo}</div>
                      <h4 className="text-black font-medium mb-1">{partner.name}</h4>
                      <Badge className="mb-2 bg-white text-black border border-black">
                        {partner.tier}
                      </Badge>
                      <div className="text-black font-bold">{partner.revenue}</div>
                      <div className="text-gray-600 text-sm">{partner.campaigns} campaigns</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="campaigns" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {campaigns.map((campaign) => (
                <Card key={campaign.id} className="bg-white border-black">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-black">{campaign.name}</h3>
                        <p className="text-gray-600">{campaign.brand}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="bg-white text-black border border-black">
                          {campaign.status}
                        </Badge>
                        <Button size="sm" variant="outline" className="border-black text-black bg-white">
                          View Details
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">Budget</div>
                        <div className="text-black font-bold">{campaign.budget}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Spent</div>
                        <div className="text-black font-bold">{campaign.spent}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Impressions</div>
                        <div className="text-black font-bold">{campaign.impressions}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Clicks</div>
                        <div className="text-black font-bold">{campaign.clicks}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Conversions</div>
                        <div className="text-black font-bold">{campaign.conversions}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">ROI</div>
                        <div className="text-black font-bold">{campaign.roi}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Campaign Progress</span>
                        <span className="text-black">{campaign.progress}%</span>
                      </div>
                      <Progress value={campaign.progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="partners" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandPartners.map((partner) => (
                <Card key={partner.name} className="bg-white border-black">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl">{partner.logo}</div>
                      <Badge className="bg-white text-black border border-black">
                        {partner.tier}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-black mb-2">{partner.name}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Active Campaigns</span>
                        <span className="text-black font-bold">{partner.campaigns}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Revenue</span>
                        <span className="text-black font-bold">{partner.revenue}</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      View Partnership
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black">Performance Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Impressions Growth</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+24%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Click-through Rate</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+12%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Conversion Rate</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+8%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black">Revenue Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-black mb-2">$1.2M</div>
                    <p className="text-gray-600">Monthly Revenue</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Brand Partnerships</span>
                      <span className="text-black font-bold">37.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sponsored Content</span>
                      <span className="text-black font-bold">62.5%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}