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
import { Switch } from "@/components/ui/switch";
import { 
  TrendingUp, Target, Users, Zap, Brain, Coins, 
  BarChart3, PieChart, Calendar, Settings, Crown,
  Globe, Sparkles, Gift, Award, Megaphone, ChevronRight,
  Bot, Network, Shield, Flame
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function RevenueOptimization() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedOptimization, setSelectedOptimization] = useState("ai-targeting");

  // AI-Powered Revenue Optimization Features
  const optimizationFeatures = [
    {
      id: "ai-targeting",
      name: "AI Ad Targeting",
      description: "Machine learning algorithms for precision audience targeting",
      revenue: "$234,890",
      improvement: "+47%",
      icon: Brain,
      color: "bg-purple-500",
      status: "active"
    },
    {
      id: "real-time-bidding",
      name: "Real-Time Bidding",
      description: "Automated ad auction optimization for maximum CPM",
      revenue: "$189,450",
      improvement: "+38%",
      icon: Zap,
      color: "bg-yellow-500",
      status: "active"
    },
    {
      id: "influencer-network",
      name: "Influencer Network",
      description: "Automated influencer matching and campaign management",
      revenue: "$156,730",
      improvement: "+52%",
      icon: Network,
      color: "bg-pink-500",
      status: "testing"
    },
    {
      id: "blockchain-rewards",
      name: "Blockchain Rewards",
      description: "Cryptocurrency rewards for user engagement and loyalty",
      revenue: "$98,340",
      improvement: "+73%",
      icon: Coins,
      color: "bg-green-500",
      status: "beta"
    }
  ];

  // Advanced Analytics Data
  const analyticsData = {
    totalOptimizedRevenue: 679410,
    revenueGrowth: 42.7,
    aiEfficiency: {
      targetingAccuracy: 94.3,
      conversionLift: 47.2,
      costReduction: 28.5,
      audienceExpansion: 156.8
    },
    realTimeBidding: {
      winRate: 87.4,
      avgCPM: 24.50,
      fillRate: 96.2,
      latency: "12ms"
    },
    influencerMetrics: {
      activeInfluencers: 2847,
      avgEngagement: 8.9,
      brandSafety: 99.1,
      contentQuality: 9.2
    },
    blockchainMetrics: {
      activeWallets: 15670,
      tokensDistributed: 2450000,
      stakingAPY: 12.4,
      transactionVolume: 89450
    }
  };

  // AI Targeting Configuration
  const aiTargetingConfig = {
    behavioralSignals: [
      { name: "Purchase Intent", weight: 0.35, accuracy: 92.1 },
      { name: "Brand Affinity", weight: 0.28, accuracy: 88.7 },
      { name: "Style Preferences", weight: 0.22, accuracy: 94.3 },
      { name: "Price Sensitivity", weight: 0.15, accuracy: 86.5 }
    ],
    audienceSegments: [
      { name: "Luxury Shoppers", size: 45230, value: "$2,847", conversion: 12.4 },
      { name: "Trend Followers", size: 78450, value: "$1,234", conversion: 8.9 },
      { name: "Eco-Conscious", size: 32180, value: "$1,876", conversion: 15.2 },
      { name: "Budget Fashion", size: 92340, value: "$567", conversion: 6.7 }
    ]
  };

  const optimizeCampaignMutation = useMutation({
    mutationFn: async (optimizationData: any) => {
      return apiRequest("POST", "/api/revenue/optimize", optimizationData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["/api/revenue/analytics"]);
      toast({
        title: "Optimization Applied!",
        description: "Revenue optimization has been successfully implemented",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to optimize revenue",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Optimization failed",
        description: "Unable to apply optimization. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Revenue Optimization Center</h1>
              <p className="text-xl text-gray-600">
                AI-powered optimization generating ${(analyticsData.totalOptimizedRevenue / 1000).toFixed(0)}K+ additional monthly revenue
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                +{analyticsData.revenueGrowth}% Growth
              </Badge>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                <Bot className="h-4 w-4 mr-2" />
                Auto-Optimize
              </Button>
            </div>
          </div>

          {/* Optimization Features */}
          <div className="grid lg:grid-cols-4 gap-6 mb-8">
            {optimizationFeatures.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <Card key={feature.id} className="relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
                  <div className={`absolute top-0 right-0 w-20 h-20 ${feature.color} opacity-10 rounded-full -mr-10 -mt-10`}></div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <IconComponent className="h-6 w-6 text-gray-600" />
                      <Badge variant={feature.status === 'active' ? 'default' : 'secondary'}>
                        {feature.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {feature.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">{feature.revenue}</div>
                    <div className="flex items-center text-sm text-green-600 mb-2">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      {feature.improvement}
                    </div>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Tabs defaultValue="ai-targeting" className="space-y-8">
            <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4">
              <TabsTrigger value="ai-targeting">AI Targeting</TabsTrigger>
              <TabsTrigger value="real-time-bidding">RTB Engine</TabsTrigger>
              <TabsTrigger value="influencer-network">Influencers</TabsTrigger>
              <TabsTrigger value="blockchain-rewards">Blockchain</TabsTrigger>
            </TabsList>

            <TabsContent value="ai-targeting" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>AI Targeting Performance</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>Targeting Accuracy</span>
                        <span className="font-bold">{analyticsData.aiEfficiency.targetingAccuracy}%</span>
                      </div>
                      <Progress value={analyticsData.aiEfficiency.targetingAccuracy} />
                      
                      <div className="flex items-center justify-between">
                        <span>Conversion Lift</span>
                        <span className="font-bold text-green-600">+{analyticsData.aiEfficiency.conversionLift}%</span>
                      </div>
                      <Progress value={analyticsData.aiEfficiency.conversionLift} />
                      
                      <div className="flex items-center justify-between">
                        <span>Cost Reduction</span>
                        <span className="font-bold text-blue-600">-{analyticsData.aiEfficiency.costReduction}%</span>
                      </div>
                      <Progress value={analyticsData.aiEfficiency.costReduction} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Behavioral Signals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {aiTargetingConfig.behavioralSignals.map((signal, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{signal.name}</span>
                            <span className="text-sm text-gray-600">{signal.accuracy}%</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Progress value={signal.weight * 100} className="flex-1" />
                            <span className="text-xs text-gray-500 w-12">{Math.round(signal.weight * 100)}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>High-Value Audience Segments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {aiTargetingConfig.audienceSegments.map((segment, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:bg-gray-50">
                        <h3 className="font-medium mb-2">{segment.name}</h3>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>Size:</span>
                            <span className="font-medium">{segment.size.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Avg Value:</span>
                            <span className="font-medium text-green-600">{segment.value}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Conversion:</span>
                            <span className="font-medium">{segment.conversion}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="real-time-bidding" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Zap className="h-5 w-5" />
                      <span>Bidding Performance</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-2">{analyticsData.realTimeBidding.winRate}%</div>
                    <div className="text-sm text-gray-600 mb-4">Win Rate</div>
                    <Progress value={analyticsData.realTimeBidding.winRate} />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Average CPM</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-2">${analyticsData.realTimeBidding.avgCPM}</div>
                    <div className="text-sm text-green-600">+23% vs industry avg</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Response Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold mb-2">{analyticsData.realTimeBidding.latency}</div>
                    <div className="text-sm text-blue-600">Ultra-fast execution</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Real-Time Bidding Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>Auto-Bidding</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Budget Optimization</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Frequency Capping</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">Max CPM Bid</label>
                        <Input type="number" placeholder="50.00" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Target ROAS</label>
                        <Input type="number" placeholder="3.5" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="influencer-network" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Network className="h-5 w-5" />
                      <span>Influencer Network Stats</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{analyticsData.influencerMetrics.activeInfluencers.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Active Influencers</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{analyticsData.influencerMetrics.avgEngagement}%</div>
                        <div className="text-sm text-gray-600">Avg Engagement</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{analyticsData.influencerMetrics.brandSafety}%</div>
                        <div className="text-sm text-gray-600">Brand Safety</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{analyticsData.influencerMetrics.contentQuality}/10</div>
                        <div className="text-sm text-gray-600">Content Quality</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Performing Influencers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "@fashionista_maya", followers: "2.4M", engagement: "12.3%", revenue: "$45,670" },
                        { name: "@luxury_lifestyle", followers: "1.8M", engagement: "9.7%", revenue: "$34,580" },
                        { name: "@sustainable_style", followers: "890K", engagement: "15.2%", revenue: "$28,940" }
                      ].map((influencer, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{influencer.name}</div>
                            <div className="text-sm text-gray-600">{influencer.followers} followers</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-green-600">{influencer.revenue}</div>
                            <div className="text-sm text-gray-600">{influencer.engagement} engagement</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="blockchain-rewards" className="space-y-6">
              <div className="grid md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Coins className="h-5 w-5" />
                      <span>Active Wallets</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analyticsData.blockchainMetrics.activeWallets.toLocaleString()}</div>
                    <div className="text-sm text-green-600">+34% this month</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tokens Distributed</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{(analyticsData.blockchainMetrics.tokensDistributed / 1000000).toFixed(1)}M</div>
                    <div className="text-sm text-blue-600">FSNS Tokens</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Staking APY</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analyticsData.blockchainMetrics.stakingAPY}%</div>
                    <div className="text-sm text-purple-600">Annual yield</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Transaction Volume</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${analyticsData.blockchainMetrics.transactionVolume.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Daily volume</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Reward Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      { activity: "Product Reviews", reward: "10 FSNS", participants: "12,450" },
                      { activity: "Social Sharing", reward: "5 FSNS", participants: "34,680" },
                      { activity: "Purchase Cashback", reward: "2%", participants: "8,920" },
                      { activity: "Referral Bonus", reward: "50 FSNS", participants: "2,340" },
                      { activity: "Style Challenges", reward: "25 FSNS", participants: "5,670" },
                      { activity: "Premium Staking", reward: "12% APY", participants: "1,890" }
                    ].map((reward, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <h3 className="font-medium mb-2">{reward.activity}</h3>
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-sm">Reward:</span>
                            <span className="font-bold text-green-600">{reward.reward}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Participants:</span>
                            <span className="text-sm">{reward.participants}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}