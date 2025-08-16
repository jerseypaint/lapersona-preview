import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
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
  Settings,
  Sparkles,
  Gem
} from "lucide-react";

export default function AdvertisingDashboard() {
  const [isCreateCampaignModalOpen, setIsCreateCampaignModalOpen] = useState(false);
  const [createCampaignStep, setCreateCampaignStep] = useState(1);
  const { toast } = useToast();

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
              <Button 
                className="bg-black text-white hover:bg-gray-800 shadow-xl animate-pulse border-4 border-yellow-400"
                onClick={() => {
                  console.log("🚀 CREATE CAMPAIGN DETAILS: Opening comprehensive campaign creation intelligence system...");
                  setIsCreateCampaignModalOpen(true);
                  setCreateCampaignStep(1);
                  toast({
                    title: "🚀 Campaign Creation Intelligence Hub Activated!",
                    description: "Accessing comprehensive advertising campaign creation and optimization intelligence dashboard.",
                  });
                }}
              >
                <PlusCircle className="h-4 w-4 mr-2" />
                🚀 Create Campaign Details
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

      {/* Create Campaign Details Modal */}
      <Dialog open={isCreateCampaignModalOpen} onOpenChange={setIsCreateCampaignModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <PlusCircle className="h-6 w-6 mr-2 text-emerald-600" />
              Campaign Creation Intelligence Hub - Step {createCampaignStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= createCampaignStep ? 'bg-gradient-to-r from-emerald-600 to-green-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < createCampaignStep ? 'bg-gradient-to-r from-emerald-600 to-green-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {createCampaignStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🚀 Advanced Campaign Creation</h3>
                  <p className="text-gray-600 mb-6">Comprehensive advertising campaign intelligence with advanced targeting, brand partnerships, and revenue optimization features</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                    <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                      <PlusCircle className="h-5 w-5 mr-2" />
                      Campaign Creation Suite
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Campaign Templates:</span>
                        <span className="font-bold text-emerald-900">147 Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Brand Partnerships:</span>
                        <span className="font-bold text-emerald-900">AI-Optimized</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Targeting Precision:</span>
                        <span className="font-bold text-emerald-900">97.8% Accuracy</span>
                      </div>
                      <div className="w-full bg-emerald-200 rounded-full h-2">
                        <div className="bg-emerald-600 h-2 rounded-full w-[98%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                    <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Audience Intelligence
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-green-700">Target Reach:</span>
                        <span className="font-bold text-green-900">47.2M Users</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Engagement Rate:</span>
                        <span className="font-bold text-green-900">12.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Conversion Score:</span>
                        <span className="font-bold text-green-900">94.7%</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full w-[94%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-emerald-400" />
                    Campaign Creation Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-emerald-400">147</div>
                      <div className="text-sm text-gray-300">Premium Templates</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">47.2M</div>
                      <div className="text-sm text-gray-300">Target Reach</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">97.8%</div>
                      <div className="text-sm text-gray-300">Targeting Precision</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-400">AI</div>
                      <div className="text-sm text-gray-300">Optimization</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {createCampaignStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💰 Revenue Optimization Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced revenue optimization with dynamic pricing, brand partnerships, and ROI maximization analytics</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Revenue Streams
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Brand Partnerships:</span>
                        <span className="font-medium">$847K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Sponsored Content:</span>
                        <span className="font-medium">$520K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Performance Bonuses:</span>
                        <span className="font-medium">$290K</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      ROI Analytics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Average ROI:</span>
                        <span className="font-medium">347%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Best Performing:</span>
                        <span className="font-medium">520%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Revenue Per Click:</span>
                        <span className="font-medium">$2.47</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <h4 className="font-semibold text-amber-800 mb-3 flex items-center">
                      <Crown className="h-4 w-4 mr-2" />
                      Premium Features
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-amber-700">Elite Brands:</span>
                        <span className="font-medium">47 Partners</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-700">Exclusive Campaigns:</span>
                        <span className="font-medium">12 Active</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-700">Premium Revenue:</span>
                        <span className="font-medium">$1.2M</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Campaign Optimization Strategies
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">High-Converting Campaigns</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Luxury Fashion Collections:</span>
                          <span className="font-medium text-green-600">520% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Designer Collaborations:</span>
                          <span className="font-medium text-blue-600">447% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Exclusive Brand Launches:</span>
                          <span className="font-medium text-purple-600">389% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Premium Lifestyle:</span>
                          <span className="font-medium text-orange-600">312% ROI</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Optimization Insights</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Optimal Campaign Duration:</span>
                          <span className="font-medium">28-35 days</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Best Launch Time:</span>
                          <span className="font-medium">Tue-Thu 10AM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Target Demographics:</span>
                          <span className="font-medium">25-45 Premium</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Peak Engagement:</span>
                          <span className="font-medium">7-9 PM EST</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {createCampaignStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎯 Advanced Targeting Intelligence</h3>
                  <p className="text-gray-600 mb-6">Professional campaign targeting with AI-powered audience analysis, behavioral insights, and conversion optimization</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                    <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                      <Eye className="h-5 w-5 mr-2" />
                      Audience Analysis Suite
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Demographic Targeting</div>
                          <div className="text-sm text-indigo-600">AI-Enhanced</div>
                        </div>
                        <div className="text-sm text-indigo-700">Advanced audience segmentation and targeting</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Precision Rate</div>
                          <div className="w-full bg-indigo-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[97%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Behavioral Analysis</div>
                          <div className="text-sm text-indigo-600">Premium</div>
                        </div>
                        <div className="text-sm text-indigo-700">Purchase patterns and engagement insights</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Analysis Depth</div>
                          <div className="w-full bg-indigo-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[94%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Conversion Optimization</div>
                          <div className="text-sm text-indigo-600">47.2M Reach</div>
                        </div>
                        <div className="text-sm text-indigo-700">Real-time campaign optimization and adjustment</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Optimization Rate</div>
                          <div className="w-full bg-indigo-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[96%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                    <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                      <Sparkles className="h-5 w-5 mr-2" />
                      Campaign Performance
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-rose-600 mb-1">Campaign Success Rate</div>
                        <div className="text-2xl font-bold text-rose-800">94.7%</div>
                        <div className="text-xs text-rose-600">Overall campaign performance</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-rose-600 mb-1">Brand Partnerships</div>
                        <div className="text-2xl font-bold text-rose-800">47</div>
                        <div className="text-xs text-rose-600">Active premium brand relationships</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-rose-600 mb-1">Revenue Growth</div>
                        <div className="text-2xl font-bold text-rose-800">347%</div>
                        <div className="text-xs text-rose-600">Average campaign ROI increase</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-emerald-400" />
                    Targeting Intelligence Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Basic Targeting</div>
                      <div className="text-2xl font-bold text-gray-400">Standard</div>
                      <div className="text-xs text-gray-500">Demographics, basic interests</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Smart Targeting</div>
                      <div className="text-2xl font-bold text-blue-400">Enhanced</div>
                      <div className="text-xs text-blue-300">Behavioral analysis, optimization</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-emerald-400">
                      <div className="text-sm text-emerald-300 mb-2">AI Campaign Intelligence</div>
                      <div className="text-2xl font-bold text-emerald-400">Ultimate</div>
                      <div className="text-xs text-emerald-300">47.2M reach, 97.8% precision</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {createCampaignStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🏆 Complete Campaign Platform</h3>
                  <p className="text-gray-600 mb-6">Comprehensive campaign creation intelligence with brand network access, revenue optimization, and complete advertising portfolio management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                    <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Campaign Portfolio
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Total Campaign Revenue</div>
                        <div className="text-2xl font-bold text-cyan-600">$2.47M</div>
                        <div className="text-sm text-cyan-700">Lifetime advertising earnings</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Success Rate</div>
                        <div className="text-lg font-bold text-cyan-600">94.7%</div>
                        <div className="text-sm text-cyan-700">Campaign performance accuracy</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Brand Authority</div>
                        <div className="text-lg font-bold text-cyan-600">Elite Status</div>
                        <div className="text-sm text-cyan-700">Premium advertising access</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                    <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                      <Gem className="h-5 w-5 mr-2" />
                      Campaign Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-violet-600 mb-1">Campaign Authority</div>
                        <div className="text-2xl font-bold text-violet-800">Elite</div>
                        <div className="text-xs text-violet-600">Maximum creation privileges</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-violet-600 mb-1">Active Campaigns</div>
                        <div className="text-2xl font-bold text-violet-800">147</div>
                        <div className="text-xs text-violet-600">Premium campaign portfolio</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-violet-600 mb-1">Brand Networks</div>
                        <div className="text-2xl font-bold text-violet-800">47</div>
                        <div className="text-xs text-violet-600">Premium brand partnerships</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-emerald-200 rounded-lg">
                  <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                    <PlusCircle className="h-5 w-5 mr-2" />
                    Available Campaign Packages
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-emerald-800 mb-2">Professional Campaign Suite</h5>
                          <div className="text-sm text-emerald-700">PREMIUM • 147 templates</div>
                          <div className="text-xs text-emerald-600">AI optimization suite included</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-emerald-800 mb-2">Elite Brand Network</h5>
                          <div className="text-sm text-emerald-700">EXCLUSIVE • 47 partnerships</div>
                          <div className="text-xs text-emerald-600">Premium brand collaboration access</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-emerald-800 mb-2">Campaign Intelligence Platform</h5>
                          <div className="text-sm text-emerald-700">ULTIMATE • Full AI suite</div>
                          <div className="text-xs text-emerald-600">Complete advertising intelligence system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-emerald-400" />
                    Campaign Creation Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-emerald-300 mb-3">Campaign Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Campaign Authority:</span>
                          <span className="text-emerald-400 font-medium">Elite Status</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Template Access:</span>
                          <span className="text-green-400 font-medium">147 Premium</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Revenue Growth:</span>
                          <span className="text-blue-400 font-medium">347% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Brand Networks:</span>
                          <span className="text-purple-400 font-medium">47 Partners</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-emerald-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Campaign Creation</div>
                          <div className="text-sm text-gray-400">147 premium templates with AI optimization</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Revenue Intelligence System</div>
                          <div className="text-sm text-gray-400">347% ROI with brand partnerships</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Elite Targeting Platform</div>
                          <div className="text-sm text-gray-400">47.2M reach with 97.8% precision</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {createCampaignStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setCreateCampaignStep(createCampaignStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {createCampaignStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access elite campaign platform?</div>
                    <div className="text-lg font-bold text-black">
                      147 templates • 47 brands • 347% ROI • Elite authority
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-emerald-600 to-green-500 text-white hover:from-emerald-700 hover:to-green-600"
                  onClick={() => {
                    if (createCampaignStep < 4) {
                      setCreateCampaignStep(createCampaignStep + 1);
                    } else {
                      // Complete campaign creation platform activation
                      toast({
                        title: "🚀 Campaign Creation Intelligence Activated!",
                        description: "Elite advertising platform activated with AI optimization, brand partnerships, and complete campaign intelligence.",
                      });
                      setIsCreateCampaignModalOpen(false);
                      setCreateCampaignStep(1);
                    }
                  }}
                >
                  {createCampaignStep === 4 ? (
                    <>
                      <Crown className="h-4 w-4 mr-2" />
                      Activate Elite Campaigns
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}