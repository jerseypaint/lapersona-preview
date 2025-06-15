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
  TrendingUp, Target, Users, Zap, Brain, Coins, Activity,
  BarChart3, PieChart, Calendar, Settings, Crown, Eye,
  Globe, Sparkles, Gift, Award, Megaphone, ChevronRight,
  Bot, Network, Shield, Flame, Radar, Lightbulb, Search,
  LineChart, MapPin, Clock, Rocket, Star, Diamond
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function MarketIntelligence() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedMarket, setSelectedMarket] = useState("global");
  const [predictionTimeframe, setPredictionTimeframe] = useState("30-days");

  // Real-time Market Intelligence Data
  const marketData = {
    globalTrends: {
      emergingTrends: [
        {
          trend: "Sustainable Luxury",
          growth: 347,
          confidence: 94.7,
          timeToMass: "3-6 months",
          revenue_potential: 2340000,
          brands_adopting: 78,
          consumer_interest: 89.4,
          social_mentions: 456789,
          regions: ["North America", "Europe", "Asia-Pacific"]
        },
        {
          trend: "AI-Generated Fashion",
          growth: 523,
          confidence: 87.3,
          timeToMass: "6-12 months",
          revenue_potential: 4560000,
          brands_adopting: 45,
          consumer_interest: 76.8,
          social_mentions: 234567,
          regions: ["North America", "Asia"]
        },
        {
          trend: "Metaverse Wearables",
          growth: 789,
          confidence: 82.1,
          timeToMass: "12-18 months",
          revenue_potential: 8900000,
          brands_adopting: 34,
          consumer_interest: 65.2,
          social_mentions: 345678,
          regions: ["Global"]
        },
        {
          trend: "Neo-Minimalism",
          growth: 234,
          confidence: 96.2,
          timeToMass: "1-3 months",
          revenue_potential: 1234000,
          brands_adopting: 156,
          consumer_interest: 92.7,
          social_mentions: 567890,
          regions: ["Europe", "Asia-Pacific"]
        }
      ],
      marketDynamics: {
        totalMarketSize: 847000000000,
        growthRate: 12.4,
        digitalPenetration: 78.9,
        mobileCommerce: 67.3,
        socialCommerce: 45.6,
        sustainabilityFocus: 83.2
      },
      competitorAnalysis: [
        {
          competitor: "Luxury Collective",
          marketShare: 23.4,
          growth: 18.7,
          strengths: ["Brand portfolio", "Premium positioning"],
          weaknesses: ["Digital adoption", "Sustainability"],
          threatLevel: "high",
          opportunities: ["Emerging markets", "Younger demographics"]
        },
        {
          competitor: "Fashion Forward",
          marketShare: 19.8,
          growth: 15.2,
          strengths: ["Technology integration", "User experience"],
          weaknesses: ["Brand recognition", "Premium segment"],
          threatLevel: "medium",
          opportunities: ["AI personalization", "Social features"]
        },
        {
          competitor: "Style Central",
          marketShare: 16.3,
          growth: 12.9,
          strengths: ["Price positioning", "Global reach"],
          weaknesses: ["Quality perception", "Innovation"],
          threatLevel: "low",
          opportunities: ["Premium upgrade", "Sustainability"]
        }
      ]
    },
    regionalInsights: {
      "North America": {
        marketValue: 234000000,
        growth: 14.7,
        topTrends: ["Sustainable fashion", "Tech integration", "Personalization"],
        consumerBehavior: {
          avgSpend: 1247,
          purchaseFrequency: 8.3,
          digitalPreference: 89.2,
          brandLoyalty: 67.4
        },
        opportunities: ["Gen Z engagement", "Luxury democratization", "Sustainability"]
      },
      "Europe": {
        marketValue: 198000000,
        growth: 11.3,
        topTrends: ["Circular fashion", "Heritage brands", "Local artisans"],
        consumerBehavior: {
          avgSpend: 1567,
          purchaseFrequency: 6.7,
          digitalPreference: 76.8,
          brandLoyalty: 78.9
        },
        opportunities: ["Sustainable luxury", "Digital experiences", "Cross-border"]
      },
      "Asia-Pacific": {
        marketValue: 345000000,
        growth: 18.9,
        topTrends: ["K-fashion", "Live commerce", "Social shopping"],
        consumerBehavior: {
          avgSpend: 934,
          purchaseFrequency: 12.4,
          digitalPreference: 94.7,
          brandLoyalty: 45.2
        },
        opportunities: ["Premium positioning", "Innovation showcase", "Cultural fusion"]
      }
    },
    aiPredictions: {
      next30Days: {
        trendingProducts: [
          { category: "Oversized Blazers", predicted_growth: 67, confidence: 93.2 },
          { category: "Sustainable Sneakers", predicted_growth: 89, confidence: 87.6 },
          { category: "Tech-Enhanced Accessories", predicted_growth: 134, confidence: 78.9 },
          { category: "Gender-Neutral Clothing", predicted_growth: 45, confidence: 95.1 }
        ],
        priceMovements: [
          { segment: "Luxury handbags", direction: "up", magnitude: 8.7, driver: "Supply constraints" },
          { segment: "Fast fashion", direction: "stable", magnitude: 0.3, driver: "Market saturation" },
          { segment: "Sustainable wear", direction: "up", magnitude: 12.4, driver: "Demand surge" },
          { segment: "Athletic wear", direction: "down", magnitude: 3.2, driver: "Competitive pressure" }
        ],
        consumerSentiment: {
          sustainability: 89.4,
          innovation: 76.8,
          value: 67.3,
          experience: 82.1,
          trust: 74.5
        }
      },
      seasonalForecasts: {
        spring2024: {
          keyColors: ["Sage Green", "Lavender", "Warm Coral", "Ocean Blue"],
          materials: ["Organic Cotton", "Recycled Polyester", "Hemp Blends", "Lab-grown Leather"],
          silhouettes: ["Flowing Midi", "Structured Shoulders", "Wide-leg Pants", "Cropped Tops"],
          accessories: ["Statement Earrings", "Chunky Chains", "Mini Bags", "Platform Shoes"]
        },
        summer2024: {
          keyColors: ["Electric Lime", "Hot Pink", "Sunset Orange", "Digital Blue"],
          materials: ["Breathable Tech Fabrics", "Bamboo Fiber", "Cooling Textiles", "UV-Protective"],
          silhouettes: ["Oversized Shirts", "Bike Shorts", "Flowy Dresses", "Cargo Shorts"],
          accessories: ["Tech Wearables", "Transparent Bags", "Sporty Sandals", "Sun Hats"]
        }
      }
    }
  };

  // Trend Analysis Functions
  const { data: trendAnalysis } = useQuery({
    queryKey: ["/api/analytics/trends", selectedMarket, predictionTimeframe],
    enabled: isAuthenticated,
  });

  const generateTrendReportMutation = useMutation({
    mutationFn: async (reportConfig: any) => {
      return apiRequest("POST", "/api/analytics/trend-report", reportConfig);
    },
    onSuccess: (data) => {
      toast({
        title: "Trend Report Generated",
        description: "Your market intelligence report is ready",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to generate reports",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Report generation failed",
        description: "Unable to generate trend report. Please try again.",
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
              <h1 className="text-4xl font-bold mb-2">Market Intelligence Center</h1>
              <p className="text-xl text-gray-600">
                AI-powered fashion trend prediction and market analysis platform
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
                <Radar className="h-4 w-4 mr-2" />
                Real-Time Tracking
              </Badge>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Bot className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>

          {/* Market Overview Cards */}
          <div className="grid lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <Globe className="h-4 w-4 mr-2" />
                  Global Market Size
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${(marketData.globalTrends.marketDynamics.totalMarketSize / 1000000000).toFixed(0)}B</div>
                <div className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +{marketData.globalTrends.marketDynamics.growthRate}% YoY
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <Activity className="h-4 w-4 mr-2" />
                  Digital Penetration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{marketData.globalTrends.marketDynamics.digitalPenetration}%</div>
                <Progress value={marketData.globalTrends.marketDynamics.digitalPenetration} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Emerging Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{marketData.globalTrends.emergingTrends.length}</div>
                <div className="text-sm text-blue-600">High-confidence predictions</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  Sustainability Focus
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{marketData.globalTrends.marketDynamics.sustainabilityFocus}%</div>
                <div className="text-sm text-green-600">Consumer priority</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="trending" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
              <TabsTrigger value="trending">Emerging Trends</TabsTrigger>
              <TabsTrigger value="regional">Regional Insights</TabsTrigger>
              <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
              <TabsTrigger value="competitors">Competitors</TabsTrigger>
              <TabsTrigger value="forecasts">Seasonal Forecasts</TabsTrigger>
            </TabsList>

            <TabsContent value="trending" className="space-y-6">
              <div className="grid gap-6">
                {marketData.globalTrends.emergingTrends.map((trend, index) => (
                  <Card key={index} className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -mr-16 -mt-16"></div>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{trend.trend}</CardTitle>
                        <Badge className="bg-green-100 text-green-800">
                          {trend.confidence}% Confidence
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-4 gap-6">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Growth Rate</div>
                          <div className="text-2xl font-bold text-green-600">+{trend.growth}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Revenue Potential</div>
                          <div className="text-lg font-bold">${(trend.revenue_potential / 1000000).toFixed(1)}M</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Brands Adopting</div>
                          <div className="text-lg font-bold">{trend.brands_adopting}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Time to Mass Market</div>
                          <div className="text-lg font-bold">{trend.timeToMass}</div>
                        </div>
                      </div>
                      
                      <div className="mt-6">
                        <div className="text-sm text-gray-600 mb-2">Consumer Interest</div>
                        <Progress value={trend.consumer_interest} />
                        <div className="text-right text-sm text-gray-500 mt-1">{trend.consumer_interest}%</div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="text-sm text-gray-600 mb-2">Key Regions</div>
                        <div className="flex space-x-2">
                          {trend.regions.map((region, i) => (
                            <Badge key={i} variant="outline">{region}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="text-sm text-gray-600 mb-2">Social Mentions</div>
                        <div className="text-lg font-bold">{trend.social_mentions.toLocaleString()}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="regional" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {Object.entries(marketData.regionalInsights).map(([region, data]) => (
                  <Card key={region}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5" />
                        <span>{region}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="text-sm text-gray-600">Market Value</div>
                        <div className="text-2xl font-bold">${(data.marketValue / 1000000).toFixed(0)}M</div>
                        <div className="text-sm text-green-600">+{data.growth}% growth</div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600 mb-2">Consumer Behavior</div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-xs">Avg Spend:</span>
                            <span className="text-xs font-bold">${data.consumerBehavior.avgSpend}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs">Purchase Frequency:</span>
                            <span className="text-xs font-bold">{data.consumerBehavior.purchaseFrequency}/year</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs">Digital Preference:</span>
                            <span className="text-xs font-bold">{data.consumerBehavior.digitalPreference}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs">Brand Loyalty:</span>
                            <span className="text-xs font-bold">{data.consumerBehavior.brandLoyalty}%</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600 mb-2">Top Trends</div>
                        <div className="space-y-1">
                          {data.topTrends.map((trend, i) => (
                            <Badge key={i} variant="outline" className="mr-1 mb-1 text-xs">{trend}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600 mb-2">Key Opportunities</div>
                        <div className="space-y-1">
                          {data.opportunities.map((opportunity, i) => (
                            <div key={i} className="text-xs text-blue-600 flex items-center">
                              <ChevronRight className="h-3 w-3 mr-1" />
                              {opportunity}
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="predictions" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5" />
                      <span>Trending Products (Next 30 Days)</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {marketData.aiPredictions.next30Days.trendingProducts.map((product, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{product.category}</div>
                            <div className="text-sm text-gray-600">{product.confidence}% confidence</div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-green-600">+{product.predicted_growth}%</div>
                            <div className="text-xs text-gray-500">Predicted growth</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Price Movement Predictions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {marketData.aiPredictions.next30Days.priceMovements.map((movement, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{movement.segment}</div>
                            <div className="text-sm text-gray-600">{movement.driver}</div>
                          </div>
                          <div className="text-right">
                            <div className={`text-lg font-bold ${movement.direction === 'up' ? 'text-green-600' : movement.direction === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {movement.direction === 'up' ? '+' : movement.direction === 'down' ? '-' : ''}{movement.magnitude}%
                            </div>
                            <div className="text-xs text-gray-500 capitalize">{movement.direction}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Consumer Sentiment Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-5 gap-6">
                    {Object.entries(marketData.aiPredictions.next30Days.consumerSentiment).map(([sentiment, score]) => (
                      <div key={sentiment} className="text-center">
                        <div className="text-2xl font-bold mb-2">{score}%</div>
                        <div className="text-sm text-gray-600 capitalize mb-2">{sentiment}</div>
                        <Progress value={score} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="competitors" className="space-y-6">
              <div className="grid gap-6">
                {marketData.globalTrends.competitorAnalysis.map((competitor, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{competitor.competitor}</CardTitle>
                        <Badge className={`${
                          competitor.threatLevel === 'high' ? 'bg-red-100 text-red-800' :
                          competitor.threatLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {competitor.threatLevel} threat
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-4 gap-6">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Market Share</div>
                          <div className="text-2xl font-bold">{competitor.marketShare}%</div>
                          <Progress value={competitor.marketShare} className="mt-2" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Growth Rate</div>
                          <div className="text-2xl font-bold text-green-600">+{competitor.growth}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-2">Strengths</div>
                          <div className="space-y-1">
                            {competitor.strengths.map((strength, i) => (
                              <Badge key={i} variant="outline" className="text-xs">{strength}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-2">Weaknesses</div>
                          <div className="space-y-1">
                            {competitor.weaknesses.map((weakness, i) => (
                              <Badge key={i} variant="outline" className="text-xs bg-red-50">{weakness}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="text-sm text-gray-600 mb-2">Market Opportunities</div>
                        <div className="space-y-1">
                          {competitor.opportunities.map((opportunity, i) => (
                            <div key={i} className="text-sm text-blue-600 flex items-center">
                              <Rocket className="h-3 w-3 mr-1" />
                              {opportunity}
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="forecasts" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(marketData.aiPredictions.seasonalForecasts).map(([season, forecast]) => (
                  <Card key={season}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 capitalize">
                        <Calendar className="h-5 w-5" />
                        <span>{season.replace('2024', ' 2024')}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-2">Key Colors</div>
                        <div className="flex flex-wrap gap-1">
                          {forecast.keyColors.map((color, i) => (
                            <Badge key={i} variant="outline" className="text-xs">{color}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-2">Materials</div>
                        <div className="flex flex-wrap gap-1">
                          {forecast.materials.map((material, i) => (
                            <Badge key={i} variant="outline" className="text-xs bg-green-50">{material}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-2">Silhouettes</div>
                        <div className="flex flex-wrap gap-1">
                          {forecast.silhouettes.map((silhouette, i) => (
                            <Badge key={i} variant="outline" className="text-xs bg-blue-50">{silhouette}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-2">Accessories</div>
                        <div className="flex flex-wrap gap-1">
                          {forecast.accessories.map((accessory, i) => (
                            <Badge key={i} variant="outline" className="text-xs bg-purple-50">{accessory}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}