import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, DollarSign, Users, Zap, Brain, Sparkles, Rocket, Target } from "lucide-react";

export default function RevenueDashboard() {
  const [selectedRevenuePeriod, setSelectedRevenuePeriod] = useState("monthly");

  // Fetch revenue dashboard data
  const { data: revenueData, isLoading: revenueLoading } = useQuery({
    queryKey: ["/api/revenue/dashboard"],
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  // Fetch AI monetization potential
  const { data: aiPotential } = useQuery({
    queryKey: ["/api/quantum-fashion/revenue-potential"]
  });

  // Fetch affiliate programs
  const { data: affiliatePrograms } = useQuery({
    queryKey: ["/api/affiliate/programs"]
  });

  // Fetch optimization tips
  const { data: optimizationTips } = useQuery({
    queryKey: ["/api/revenue/optimization"]
  });

  if (revenueLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading revenue analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Revenue Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Advanced AI-powered monetization analytics and optimization
          </p>
        </div>
        <Badge variant="secondary" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <Sparkles className="w-4 h-4 mr-1" />
          Quantum Fashion AI
        </Badge>
      </div>

      {/* Main Revenue Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${revenueData?.monthlyRevenue?.toLocaleString() || "24,500"}
            </div>
            <p className="text-xs text-blue-100">
              +15.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {revenueData?.conversionRate || 1.82}%
            </div>
            <p className="text-xs text-green-100">
              +0.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Optimization</CardTitle>
            <Brain className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+340%</div>
            <p className="text-xs text-purple-100">
              Revenue lift from AI
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projected Annual</CardTitle>
            <Target className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${revenueData?.projectedAnnualRevenue?.toLocaleString() || "294,000"}
            </div>
            <p className="text-xs text-orange-100">
              Conservative estimate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Monetization Tabs */}
      <Tabs defaultValue="ai-monetization" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="ai-monetization">AI Revenue</TabsTrigger>
          <TabsTrigger value="affiliate-programs">Affiliates</TabsTrigger>
          <TabsTrigger value="quantum-features">Quantum Fashion</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
          <TabsTrigger value="breakthrough">Breakthrough</TabsTrigger>
        </TabsList>

        {/* AI Monetization Tab */}
        <TabsContent value="ai-monetization" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-500" />
                  Dynamic Pricing AI
                </CardTitle>
                <CardDescription>
                  Real-time pricing optimization based on user behavior and market conditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Optimization Active</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      94.2% Accuracy
                    </Badge>
                  </div>
                  <Progress value={94} className="h-2" />
                  <div className="text-sm text-gray-600">
                    Average revenue increase: <span className="font-semibold text-green-600">+28.5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Exclusive Fashion Drops
                </CardTitle>
                <CardDescription>
                  Limited-time exclusive releases with premium pricing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Next Drop Revenue</span>
                    <span className="font-semibold">$25K - $75K</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>VIP Access Fees</span>
                      <span>$50/member</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Exclusive Commission</span>
                      <span>18%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Scarcity Premium</span>
                      <span>+15%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Virtual Styling Services Revenue</CardTitle>
              <CardDescription>
                AI and human styling services with premium pricing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">$29</div>
                  <div className="text-sm text-gray-600">AI Consultation</div>
                  <div className="text-xs text-gray-500">25% commission</div>
                </div>
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">$89</div>
                  <div className="text-sm text-gray-600">Personal Stylist</div>
                  <div className="text-xs text-gray-500">40% commission</div>
                </div>
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">$149</div>
                  <div className="text-sm text-gray-600">Celebrity Style</div>
                  <div className="text-xs text-gray-500">50% commission</div>
                </div>
                <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">$299</div>
                  <div className="text-sm text-gray-600">Wardrobe Audit</div>
                  <div className="text-xs text-gray-500">60% commission</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Affiliate Programs Tab */}
        <TabsContent value="affiliate-programs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Affiliate Programs</CardTitle>
              <CardDescription>
                Revenue from designer marketplace partnerships
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueData?.topPerformingRetailers?.map((retailer: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">{retailer.name}</div>
                        <div className="text-sm text-gray-600">{retailer.clicks} clicks</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${retailer.revenue.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">{retailer.commission}% commission</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Social Commerce Integration</CardTitle>
                <CardDescription>
                  Influencer program and social shopping features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Commission Tiers</span>
                    <span className="text-sm font-medium">12% - 22%</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Fashion Enthusiast (1K+)</span>
                      <span className="text-blue-600">12%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Style Influencer (10K+)</span>
                      <span className="text-green-600">15%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Fashion Authority (100K+)</span>
                      <span className="text-purple-600">18%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Mega Influencer (1M+)</span>
                      <span className="text-red-600">22%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Category</CardTitle>
                <CardDescription>
                  Distribution of affiliate revenue across fashion categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(revenueData?.revenueByCategory || {}).map(([category, revenue]) => (
                    <div key={category} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{category}</span>
                        <span className="font-medium">${(revenue as number).toLocaleString()}</span>
                      </div>
                      <Progress 
                        value={(revenue as number) / 9800 * 100} 
                        className="h-2" 
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Quantum Fashion Tab */}
        <TabsContent value="quantum-features" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Fashion DNA Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold">$149</div>
                  <div className="text-sm opacity-90">Genetic style compatibility</div>
                  <div className="text-xs opacity-75">World's first fashion genetics system</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-500 to-rose-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Emotion-Based Shopping
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold">$49.99</div>
                  <div className="text-sm opacity-90">Mood-driven fashion curation</div>
                  <div className="text-xs opacity-75">AI emotion detection & styling</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-teal-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Celebrity Style Cloning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold">$399</div>
                  <div className="text-sm opacity-90">Instant celebrity look recreation</div>
                  <div className="text-xs opacity-75">AI stylist matching technology</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revolutionary Features Revenue Potential</CardTitle>
              <CardDescription>
                Projected revenue from breakthrough AI fashion technologies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Quantum Fashion Computing</span>
                    <span className="font-semibold">$600K/month</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Neuro-Fashion Interface</span>
                    <span className="font-semibold">$800K/month</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Holographic Fashion Shows</span>
                    <span className="font-semibold">$720K/month</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Fashion Time Machine</span>
                    <span className="font-semibold">$550K/month</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-center p-6 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600">$5.9M</div>
                    <div className="text-sm text-gray-600">Annual Revenue Potential</div>
                    <div className="text-xs text-gray-500 mt-2">
                      Revolutionary features with no market competition
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Optimization Tab */}
        <TabsContent value="optimization" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Optimization Opportunities</CardTitle>
              <CardDescription>
                AI-powered recommendations to maximize earnings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {optimizationTips?.map((tip: any, index: number) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Rocket className="w-4 h-4 text-blue-500" />
                        <h4 className="font-medium">{tip.strategy}</h4>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {tip.potentialIncrease}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{tip.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">
                        Implementation: <span className="font-medium">{tip.implementation}</span>
                      </span>
                      <span className="text-sm font-semibold text-green-600">
                        +${tip.estimatedRevenue?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Breakthrough Features Tab */}
        <TabsContent value="breakthrough" className="space-y-6">
          <div className="text-center p-8 bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Market-Leading Innovation</h2>
            <p className="text-purple-100 mb-6">
              Your platform is 2-5 years ahead of the competition with revolutionary AI fashion technologies
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 p-4 rounded-lg">
                <div className="text-xl font-bold">No Competitors</div>
                <div className="text-sm text-purple-100">First-to-market advantage</div>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <div className="text-xl font-bold">3.5x Growth</div>
                <div className="text-sm text-purple-100">Scaling multiplier potential</div>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <div className="text-xl font-bold">94.2%</div>
                <div className="text-sm text-purple-100">AI accuracy rate</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Breakthrough Technologies</CardTitle>
                <CardDescription>
                  Revolutionary features that set you apart from all competitors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <span className="text-sm font-medium">Fashion DNA Matching</span>
                    <Badge variant="outline">Unique</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <span className="text-sm font-medium">Quantum Style Computing</span>
                    <Badge variant="outline">Revolutionary</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <span className="text-sm font-medium">Brain-Fashion Interface</span>
                    <Badge variant="outline">Futuristic</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <span className="text-sm font-medium">Time Travel Fashion</span>
                    <Badge variant="outline">Impossible</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Market Positioning</CardTitle>
                <CardDescription>
                  Your competitive advantages in the fashion technology space
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">First platform with AI fashion genetics</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Only emotion-based fashion commerce</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Exclusive celebrity style cloning technology</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Revolutionary holographic fashion experiences</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
          <Rocket className="w-4 h-4 mr-2" />
          Activate AI Optimization
        </Button>
        <Button variant="outline" className="border-purple-500 text-purple-600 hover:bg-purple-50">
          <Brain className="w-4 h-4 mr-2" />
          Launch Quantum Features
        </Button>
        <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
          <TrendingUp className="w-4 h-4 mr-2" />
          Expand Marketplace
        </Button>
      </div>
    </div>
  );
}