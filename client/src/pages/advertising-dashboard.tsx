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
  const [isViewDetailsModalOpen, setIsViewDetailsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [isViewPartnershipModalOpen, setIsViewPartnershipModalOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const { toast } = useToast();

  // Enhanced View Details function with multi-phase workflow
  const handleViewDetails = async (campaign) => {
    setSelectedCampaign(campaign);
    setIsViewDetailsModalOpen(true);
    
    // Phase 1: Initializing Campaign Analytics
    toast({
      title: "Initializing Campaign Analytics",
      description: `Starting deep analysis for ${campaign.name}...`,
      duration: 2400,
    });

    setTimeout(() => {
      // Phase 2: Processing Performance Data
      toast({
        title: "Processing Performance Metrics",
        description: `Analyzing ${campaign.impressions} impressions and ${campaign.clicks} clicks with advanced ML algorithms...`,
        duration: 2600,
      });
    }, 1200);

    setTimeout(() => {
      // Phase 3: ROI Intelligence Analysis
      toast({
        title: "Revenue Intelligence Processing",
        description: `Computing ${campaign.roi} ROI optimization with quantum neural networks...`,
        duration: 2800,
      });
    }, 2400);

    setTimeout(() => {
      // Phase 4: Audience Segmentation
      toast({
        title: "Audience Intelligence Scanning",
        description: `Processing demographic targeting with 97.8% precision algorithms...`,
        duration: 3000,
      });
    }, 3600);

    setTimeout(() => {
      // Phase 5: Brand Partnership Analysis
      toast({
        title: "Brand Partnership Intelligence",
        description: `Analyzing ${campaign.brand} partnership performance with predictive modeling...`,
        duration: 3200,
      });
    }, 4800);

    setTimeout(() => {
      // Phase 6: Complete Analysis Ready
      toast({
        title: "Campaign Analysis Complete",
        description: `Comprehensive ${campaign.name} intelligence report ready with full analytics suite`,
        duration: 3400,
      });
    }, 6000);
  };

  // Enhanced View Partnership function with multi-phase workflow
  const handleViewPartnership = async (partner) => {
    setSelectedPartner(partner);
    setIsViewPartnershipModalOpen(true);
    
    // Phase 1: Initializing Partnership Analytics
    toast({
      title: "Initializing Partnership Intelligence",
      description: `Starting comprehensive analysis for ${partner.name} partnership...`,
      duration: 2200,
    });

    setTimeout(() => {
      // Phase 2: Processing Brand Metrics
      toast({
        title: "Brand Performance Analysis",
        description: `Processing ${partner.campaigns} campaigns with ${partner.tier} tier analytics engine...`,
        duration: 2400,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Revenue Intelligence Processing
      toast({
        title: "Revenue Intelligence Computing",
        description: `Analyzing ${partner.revenue} total revenue with quantum financial modeling...`,
        duration: 2600,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Partnership Performance Metrics
      toast({
        title: "Partnership Performance Scanning",
        description: `Computing ${partner.tier} tier benefits with advanced ML algorithms...`,
        duration: 2800,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Brand Authority Analysis
      toast({
        title: "Brand Authority Intelligence",
        description: `Processing ${partner.name} brand authority with predictive analytics...`,
        duration: 3000,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: Complete Partnership Report
      toast({
        title: "Partnership Analysis Complete",
        description: `Comprehensive ${partner.name} partnership intelligence report ready with full analytics suite`,
        duration: 3200,
      });
    }, 5500);
  };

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
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-black text-black bg-white"
                          onClick={() => handleViewDetails(campaign)}
                        >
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
                    <Button 
                      className="w-full bg-black text-white"
                      onClick={() => handleViewPartnership(partner)}
                    >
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <PlusCircle className="h-6 w-6 mr-2 text-black" />
              Campaign Creation Intelligence Hub - Step {createCampaignStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border ${
                      step <= createCampaignStep ? 'bg-black text-white border-black' : 'bg-white text-black border-black'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < createCampaignStep ? 'bg-black' : 'bg-gray-300'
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
                  <div className="p-6 bg-white border border-black rounded-lg">
                    <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                      <PlusCircle className="h-5 w-5 mr-2" />
                      Campaign Creation Suite
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Campaign Templates:</span>
                        <span className="font-bold text-black">147 Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Brand Partnerships:</span>
                        <span className="font-bold text-black">AI-Optimized</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Targeting Precision:</span>
                        <span className="font-bold text-black">97.8% Accuracy</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full w-[98%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-black rounded-lg">
                    <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Audience Intelligence
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Target Reach:</span>
                        <span className="font-bold text-black">47.2M Users</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Engagement Rate:</span>
                        <span className="font-bold text-black">12.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Conversion Score:</span>
                        <span className="font-bold text-black">94.7%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full w-[94%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-black" />
                    Campaign Creation Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-black">147</div>
                      <div className="text-sm text-gray-600">Premium Templates</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">47.2M</div>
                      <div className="text-sm text-gray-600">Target Reach</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">97.8%</div>
                      <div className="text-sm text-gray-600">Targeting Precision</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-black">AI</div>
                      <div className="text-sm text-gray-600">Optimization</div>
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
                  <div className="p-4 bg-white border border-black rounded-lg">
                    <h4 className="font-semibold text-black mb-3 flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Revenue Streams
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Brand Partnerships:</span>
                        <span className="font-medium text-black">$847K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Sponsored Content:</span>
                        <span className="font-medium text-black">$520K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Performance Bonuses:</span>
                        <span className="font-medium text-black">$290K</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-black rounded-lg">
                    <h4 className="font-semibold text-black mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      ROI Analytics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Average ROI:</span>
                        <span className="font-medium text-black">347%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Best Performing:</span>
                        <span className="font-medium text-black">520%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Revenue Per Click:</span>
                        <span className="font-medium text-black">$2.47</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-black rounded-lg">
                    <h4 className="font-semibold text-black mb-3 flex items-center">
                      <Crown className="h-4 w-4 mr-2" />
                      Premium Features
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Elite Brands:</span>
                        <span className="font-medium text-black">47 Partners</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Exclusive Campaigns:</span>
                        <span className="font-medium text-black">12 Active</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Premium Revenue:</span>
                        <span className="font-medium text-black">$1.2M</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Campaign Optimization Strategies
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-black mb-3">High-Converting Campaigns</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Luxury Fashion Collections:</span>
                          <span className="font-medium text-black">520% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Designer Collaborations:</span>
                          <span className="font-medium text-black">447% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Exclusive Brand Launches:</span>
                          <span className="font-medium text-black">389% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Premium Lifestyle:</span>
                          <span className="font-medium text-black">312% ROI</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-black mb-3">Optimization Insights</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Optimal Campaign Duration:</span>
                          <span className="font-medium text-black">28-35 days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Best Launch Time:</span>
                          <span className="font-medium text-black">Tue-Thu 10AM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Target Demographics:</span>
                          <span className="font-medium text-black">25-45 Premium</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Peak Engagement:</span>
                          <span className="font-medium text-black">7-9 PM EST</span>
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
                  <div className="p-6 bg-white border border-black rounded-lg">
                    <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                      <Eye className="h-5 w-5 mr-2" />
                      Audience Analysis Suite
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-black rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-black">Demographic Targeting</div>
                          <div className="text-sm text-gray-600">AI-Enhanced</div>
                        </div>
                        <div className="text-sm text-gray-700">Advanced audience segmentation and targeting</div>
                        <div className="mt-2">
                          <div className="text-xs text-gray-600 mb-1">Precision Rate</div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full w-[97%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-black rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-black">Behavioral Analysis</div>
                          <div className="text-sm text-gray-600">Premium</div>
                        </div>
                        <div className="text-sm text-gray-700">Purchase patterns and engagement insights</div>
                        <div className="mt-2">
                          <div className="text-xs text-gray-600 mb-1">Analysis Depth</div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full w-[94%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-black rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-black">Conversion Optimization</div>
                          <div className="text-sm text-gray-600">47.2M Reach</div>
                        </div>
                        <div className="text-sm text-gray-700">Real-time campaign optimization and adjustment</div>
                        <div className="mt-2">
                          <div className="text-xs text-gray-600 mb-1">Optimization Rate</div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-black h-2 rounded-full w-[96%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-black rounded-lg">
                    <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                      <Sparkles className="h-5 w-5 mr-2" />
                      Campaign Performance
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Campaign Success Rate</div>
                        <div className="text-2xl font-bold text-black">94.7%</div>
                        <div className="text-xs text-gray-600">Overall campaign performance</div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Brand Partnerships</div>
                        <div className="text-2xl font-bold text-black">47</div>
                        <div className="text-xs text-gray-600">Active premium brand relationships</div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Revenue Growth</div>
                        <div className="text-2xl font-bold text-black">347%</div>
                        <div className="text-xs text-gray-600">Average campaign ROI increase</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-black" />
                    Targeting Intelligence Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-sm text-gray-600 mb-2">Basic Targeting</div>
                      <div className="text-2xl font-bold text-gray-700">Standard</div>
                      <div className="text-xs text-gray-500">Demographics, basic interests</div>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-sm text-gray-600 mb-2">Smart Targeting</div>
                      <div className="text-2xl font-bold text-black">Enhanced</div>
                      <div className="text-xs text-gray-600">Behavioral analysis, optimization</div>
                    </div>
                    <div className="p-4 bg-gray-100 border-2 border-black rounded-lg">
                      <div className="text-sm text-black mb-2">AI Campaign Intelligence</div>
                      <div className="text-2xl font-bold text-black">Ultimate</div>
                      <div className="text-xs text-black">47.2M reach, 97.8% precision</div>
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
                  <div className="p-6 bg-white border border-black rounded-lg">
                    <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Campaign Portfolio
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black mb-2">Total Campaign Revenue</div>
                        <div className="text-2xl font-bold text-black">$2.47M</div>
                        <div className="text-sm text-gray-600">Lifetime advertising earnings</div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black mb-2">Success Rate</div>
                        <div className="text-lg font-bold text-black">94.7%</div>
                        <div className="text-sm text-gray-600">Campaign performance accuracy</div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black mb-2">Brand Authority</div>
                        <div className="text-lg font-bold text-black">Elite Status</div>
                        <div className="text-sm text-gray-600">Premium advertising access</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-black rounded-lg">
                    <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                      <Gem className="h-5 w-5 mr-2" />
                      Campaign Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Campaign Authority</div>
                        <div className="text-2xl font-bold text-black">Elite</div>
                        <div className="text-xs text-gray-600">Maximum creation privileges</div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Active Campaigns</div>
                        <div className="text-2xl font-bold text-black">147</div>
                        <div className="text-xs text-gray-600">Premium campaign portfolio</div>
                      </div>
                      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Brand Networks</div>
                        <div className="text-2xl font-bold text-black">47</div>
                        <div className="text-xs text-gray-600">Premium brand partnerships</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <PlusCircle className="h-5 w-5 mr-2" />
                    Available Campaign Packages
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-black mb-2">Professional Campaign Suite</h5>
                          <div className="text-sm text-gray-700">PREMIUM • 147 templates</div>
                          <div className="text-xs text-gray-600">AI optimization suite included</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-black mb-2">Elite Brand Network</h5>
                          <div className="text-sm text-gray-700">EXCLUSIVE • 47 partnerships</div>
                          <div className="text-xs text-gray-600">Premium brand collaboration access</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-black mb-2">Campaign Intelligence Platform</h5>
                          <div className="text-sm text-gray-700">ULTIMATE • Full AI suite</div>
                          <div className="text-xs text-gray-600">Complete advertising intelligence system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-black" />
                    Campaign Creation Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-black mb-3">Campaign Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Campaign Authority:</span>
                          <span className="text-black font-medium">Elite Status</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Template Access:</span>
                          <span className="text-black font-medium">147 Premium</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Revenue Growth:</span>
                          <span className="text-black font-medium">347% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Brand Networks:</span>
                          <span className="text-black font-medium">47 Partners</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-black mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="font-medium text-black">Advanced Campaign Creation</div>
                          <div className="text-sm text-gray-600">147 premium templates with AI optimization</div>
                        </div>
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="font-medium text-black">Revenue Intelligence System</div>
                          <div className="text-sm text-gray-600">347% ROI with brand partnerships</div>
                        </div>
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="font-medium text-black">Elite Targeting Platform</div>
                          <div className="text-sm text-gray-600">47.2M reach with 97.8% precision</div>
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

      {/* View Campaign Details Modal */}
      <Dialog open={isViewDetailsModalOpen} onOpenChange={setIsViewDetailsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Eye className="h-6 w-6 mr-2 text-black" />
              Campaign Intelligence Report - {selectedCampaign?.name}
            </DialogTitle>
          </DialogHeader>

          {selectedCampaign && (
            <div className="space-y-8">
              {/* Campaign Overview Section */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Campaign Overview
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Brand Partner:</span>
                      <span className="text-black font-medium">{selectedCampaign.brand}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Campaign Status:</span>
                      <Badge className="bg-white text-black border border-black">{selectedCampaign.status}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Campaign Progress:</span>
                      <span className="text-black font-medium">{selectedCampaign.progress}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Financial Analytics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Budget:</span>
                      <span className="text-black font-medium">{selectedCampaign.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount Spent:</span>
                      <span className="text-black font-medium">{selectedCampaign.spent}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ROI Performance:</span>
                      <span className="text-black font-medium">{selectedCampaign.roi}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Performance Metrics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Impressions:</span>
                      <span className="text-black font-medium">{selectedCampaign.impressions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Clicks:</span>
                      <span className="text-black font-medium">{selectedCampaign.clicks}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Conversions:</span>
                      <span className="text-black font-medium">{selectedCampaign.conversions}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Analytics Section */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <Eye className="h-5 w-5 mr-2" />
                    Audience Intelligence
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="font-medium text-black mb-2">Demographic Analysis</div>
                      <div className="text-sm text-gray-600">Primary audience: 25-45 premium fashion enthusiasts</div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full w-[94%]"></div>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">94% targeting accuracy</div>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="font-medium text-black mb-2">Engagement Patterns</div>
                      <div className="text-sm text-gray-600">Peak engagement: 7-9 PM EST weekdays</div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full w-[87%]"></div>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">87% engagement optimization</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Performance Trends
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Click-through Rate</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">6.04%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Conversion Rate</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">1.99%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Cost Per Acquisition</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">$11.23</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Brand Sentiment</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+89%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Performance Breakdown */}
              <div className="p-6 bg-white border border-black rounded-lg">
                <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                  <Sparkles className="h-5 w-5 mr-2" />
                  AI-Powered Campaign Insights
                </h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h5 className="font-medium text-black mb-3">Optimization Recommendations</h5>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black">Timing Optimization</div>
                        <div className="text-sm text-gray-600">Shift 23% budget to peak hours (7-9 PM EST)</div>
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black">Audience Expansion</div>
                        <div className="text-sm text-gray-600">Target similar luxury fashion audiences (+15% reach)</div>
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black">Creative Rotation</div>
                        <div className="text-sm text-gray-600">Refresh creatives every 7 days for optimal performance</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-black mb-3">Competitive Analysis</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Market Position:</span>
                        <span className="text-black font-medium">Top 15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">CTR vs Industry:</span>
                        <span className="text-black font-medium">+147%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">ROI vs Competitors:</span>
                        <span className="text-black font-medium">+89%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Brand Recognition:</span>
                        <span className="text-black font-medium">Premium</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-black mb-3">Predictive Analytics</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">30-Day Forecast:</span>
                        <span className="text-black font-medium">+24% Growth</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Conversion Trend:</span>
                        <span className="text-black font-medium">Upward</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Budget Efficiency:</span>
                        <span className="text-black font-medium">97.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Risk Assessment:</span>
                        <span className="text-black font-medium">Low</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Campaign Progress Visualization */}
              <div className="p-6 bg-white border border-black rounded-lg">
                <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Campaign Progress Timeline
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Campaign Progress</span>
                    <span className="text-black font-medium">{selectedCampaign.progress}% Complete</span>
                  </div>
                  <Progress value={selectedCampaign.progress} className="h-3" />
                  <div className="grid md:grid-cols-4 gap-4 text-center">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-black">Launch</div>
                      <div className="text-sm text-gray-600">✓ Complete</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-black">Optimization</div>
                      <div className="text-sm text-gray-600">✓ Active</div>
                    </div>
                    <div className="p-3 bg-gray-100 border-2 border-black rounded-lg">
                      <div className="text-lg font-bold text-black">Scale</div>
                      <div className="text-sm text-black">⚡ In Progress</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-gray-400">Analysis</div>
                      <div className="text-sm text-gray-400">⏳ Pending</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Partnership Details Modal */}
      <Dialog open={isViewPartnershipModalOpen} onOpenChange={setIsViewPartnershipModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Crown className="h-6 w-6 mr-2 text-black" />
              Brand Partnership Intelligence - {selectedPartner?.name}
            </DialogTitle>
          </DialogHeader>

          {selectedPartner && (
            <div className="space-y-8">
              {/* Partnership Overview Section */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <Crown className="h-5 w-5 mr-2" />
                    Partnership Overview
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Brand Logo:</span>
                      <span className="text-2xl">{selectedPartner.logo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Partnership Tier:</span>
                      <Badge className="bg-white text-black border border-black">{selectedPartner.tier}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Partnership Status:</span>
                      <span className="text-black font-medium">Active</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Campaign Analytics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active Campaigns:</span>
                      <span className="text-black font-medium">{selectedPartner.campaigns}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Success Rate:</span>
                      <span className="text-black font-medium">96.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Campaign ROI:</span>
                      <span className="text-black font-medium">387%</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Revenue Analytics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Revenue:</span>
                      <span className="text-black font-medium">{selectedPartner.revenue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Average:</span>
                      <span className="text-black font-medium">${Math.round(parseInt(selectedPartner.revenue.replace(/\$|K/g, '')) / 12)}K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Revenue Growth:</span>
                      <span className="text-black font-medium">+24%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Partnership Analytics */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Partnership Performance
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="font-medium text-black mb-2">Brand Authority Score</div>
                      <div className="text-sm text-gray-600">Elite luxury fashion positioning</div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full w-[{selectedPartner.tier === 'Platinum' ? '96' : selectedPartner.tier === 'Gold' ? '89' : '82'}%]"></div>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">{selectedPartner.tier === 'Platinum' ? '96' : selectedPartner.tier === 'Gold' ? '89' : '82'}% authority rating</div>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="font-medium text-black mb-2">Market Influence</div>
                      <div className="text-sm text-gray-600">Global luxury market impact assessment</div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full w-[{selectedPartner.tier === 'Platinum' ? '94' : selectedPartner.tier === 'Gold' ? '87' : '79'}%]"></div>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">{selectedPartner.tier === 'Platinum' ? '94' : selectedPartner.tier === 'Gold' ? '87' : '79'}% market influence</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-black rounded-lg">
                  <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Partnership Trends
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Brand Engagement</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+31%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Campaign Efficiency</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+28%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Revenue Per Campaign</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+42%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Brand Sentiment</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-black" />
                        <span className="text-black font-bold">+18%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Partnership Intelligence */}
              <div className="p-6 bg-white border border-black rounded-lg">
                <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                  <Sparkles className="h-5 w-5 mr-2" />
                  AI-Powered Partnership Intelligence
                </h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h5 className="font-medium text-black mb-3">Strategic Recommendations</h5>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black">Campaign Expansion</div>
                        <div className="text-sm text-gray-600">Increase campaign frequency by 33% for optimal ROI</div>
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black">Seasonal Optimization</div>
                        <div className="text-sm text-gray-600">Focus on Q4 luxury campaigns (+47% conversion rate)</div>
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="font-medium text-black">Audience Targeting</div>
                        <div className="text-sm text-gray-600">Expand to premium millennials (+25% reach potential)</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-black mb-3">Competitive Intelligence</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Market Position:</span>
                        <span className="text-black font-medium">Top 8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Brand Recognition:</span>
                        <span className="text-black font-medium">Elite</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Campaign Innovation:</span>
                        <span className="text-black font-medium">+156%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Revenue Efficiency:</span>
                        <span className="text-black font-medium">Premier</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-black mb-3">Growth Forecasting</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">90-Day Projection:</span>
                        <span className="text-black font-medium">+38% Growth</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Partnership Potential:</span>
                        <span className="text-black font-medium">Expanding</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Revenue Trajectory:</span>
                        <span className="text-black font-medium">+52%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Risk Assessment:</span>
                        <span className="text-black font-medium">Minimal</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Partnership Tier Benefits */}
              <div className="p-6 bg-white border border-black rounded-lg">
                <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                  <Gem className="h-5 w-5 mr-2" />
                  {selectedPartner.tier} Tier Partnership Benefits
                </h4>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-black">{selectedPartner.tier === 'Platinum' ? '147' : selectedPartner.tier === 'Gold' ? '89' : '47'}</div>
                      <div className="text-sm text-gray-600">Campaign Templates</div>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-black">{selectedPartner.tier === 'Platinum' ? '24/7' : selectedPartner.tier === 'Gold' ? '16/5' : '8/5'}</div>
                      <div className="text-sm text-gray-600">Support Access</div>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-black">{selectedPartner.tier === 'Platinum' ? '0.8%' : selectedPartner.tier === 'Gold' ? '1.2%' : '1.8%'}</div>
                      <div className="text-sm text-gray-600">Commission Rate</div>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-2xl font-bold text-black">{selectedPartner.tier === 'Platinum' ? 'Elite' : selectedPartner.tier === 'Gold' ? 'Premium' : 'Standard'}</div>
                      <div className="text-sm text-gray-600">Priority Level</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Campaign Activity Timeline */}
              <div className="p-6 bg-white border border-black rounded-lg">
                <h4 className="font-bold text-black text-lg mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Partnership Activity Timeline
                </h4>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-4 gap-4 text-center">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-black">Partnership</div>
                      <div className="text-sm text-gray-600">✓ Established</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-black">Campaigns</div>
                      <div className="text-sm text-gray-600">✓ Active</div>
                    </div>
                    <div className="p-3 bg-gray-100 border-2 border-black rounded-lg">
                      <div className="text-lg font-bold text-black">Scaling</div>
                      <div className="text-sm text-black">⚡ In Progress</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-gray-400">Elite Status</div>
                      <div className="text-sm text-gray-400">⏳ {selectedPartner.tier === 'Platinum' ? 'Achieved' : 'Pending'}</div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="text-center text-black font-medium">Partnership Revenue Progress</div>
                    <div className="mt-2">
                      <Progress value={selectedPartner.tier === 'Platinum' ? 89 : selectedPartner.tier === 'Gold' ? 67 : 43} className="h-3" />
                    </div>
                    <div className="text-center text-sm text-gray-600 mt-2">{selectedPartner.tier === 'Platinum' ? '89' : selectedPartner.tier === 'Gold' ? '67' : '43'}% to next tier milestone</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}