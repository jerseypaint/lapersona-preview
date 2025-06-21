import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, TrendingUp, Calendar, Users, DollarSign, 
  Star, Clock, Target, Brain, Sparkles, Crown, Gift,
  Eye, Heart, ShoppingBag, Bell, Share2, Lock, Unlock,
  ChevronRight, ArrowUpRight, Timer, Flame, Diamond
} from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

interface TrendPrediction {
  id: string;
  name: string;
  description: string;
  confidence: number;
  timeToTrend: string;
  predictedDemand: number;
  priceEstimate: { min: number; max: number };
  category: string;
  influencers: string[];
  culturalTriggers: string[];
  seasonality: string;
  exclusivityLevel: 'ultra-rare' | 'limited' | 'exclusive' | 'premium';
  presaleStatus: 'crystal-ball' | 'pre-launch' | 'early-access' | 'sold-out';
  aiAnalysis: {
    trendScore: number;
    virality: number;
    longevity: number;
    profitability: number;
  };
}

export default function FashionCrystalBall() {
  const [selectedTrend, setSelectedTrend] = useState<TrendPrediction | null>(null);
  const [presaleSlots, setPresaleSlots] = useState<{ [key: string]: number }>({});
  const [activeTab, setActiveTab] = useState('predictions');
  const [starAnimation, setStarAnimation] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setStarAnimation(true);
      setTimeout(() => setStarAnimation(false), 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Fetch trend predictions from API
  const { data: trendPredictions = [], isLoading: predictionsLoading } = useQuery({
    queryKey: ['/api/trend-predictions'],
    queryFn: async () => {
      const response = await fetch('/api/trend-predictions');
      return response.json();
    }
  });

  const { data: presaleOpportunities = [], isLoading: presalesLoading } = useQuery({
    queryKey: ['/api/presale-opportunities'],
    queryFn: async () => {
      const response = await fetch('/api/presale-opportunities');
      return response.json();
    }
  });

  const { data: trendAnalytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/trend-analytics'],
    queryFn: async () => {
      const response = await fetch('/api/trend-analytics');
      return response.json();
    }
  });

  const staticTrendPredictions: TrendPrediction[] = [
    {
      id: 'neo-baroque-2024',
      name: 'Neo-Baroque Maximalism',
      description: 'Ornate, gilded fashion with modern materials - predicted to dominate Fall 2024',
      confidence: 94,
      timeToTrend: '3-4 months',
      predictedDemand: 85000,
      priceEstimate: { min: 400, max: 2800 },
      category: 'Luxury Ready-to-Wear',
      influencers: ['@versace_official', '@dolcegabbana', '@moschino'],
      culturalTriggers: ['Economic uncertainty driving luxury escapism', 'TikTok baroque trend surge'],
      seasonality: 'Fall/Winter dominant',
      exclusivityLevel: 'ultra-rare',
      presaleStatus: 'crystal-ball',
      aiAnalysis: {
        trendScore: 94,
        virality: 88,
        longevity: 76,
        profitability: 92
      }
    },
    {
      id: 'quantum-textiles-2025',
      name: 'Quantum-Responsive Textiles',
      description: 'Color-changing fabrics that respond to mood, temperature, and environment',
      confidence: 89,
      timeToTrend: '6-8 months',
      predictedDemand: 120000,
      priceEstimate: { min: 800, max: 5000 },
      category: 'Tech Fashion',
      influencers: ['@isseymiyake_official', '@nike', '@adidas'],
      culturalTriggers: ['Wearable tech adoption', 'Climate adaptation fashion'],
      seasonality: 'Year-round appeal',
      exclusivityLevel: 'limited',
      presaleStatus: 'pre-launch',
      aiAnalysis: {
        trendScore: 89,
        virality: 95,
        longevity: 85,
        profitability: 88
      }
    },
    {
      id: 'desert-punk-2024',
      name: 'Desert Punk Aesthetic',
      description: 'Post-apocalyptic meets high fashion with sustainable earth tones',
      confidence: 92,
      timeToTrend: '2-3 months',
      predictedDemand: 95000,
      priceEstimate: { min: 200, max: 1500 },
      category: 'Streetwear',
      influencers: ['@yeezy', '@fearofgod', '@rickowens'],
      culturalTriggers: ['Climate anxiety fashion', 'Dune cultural impact'],
      seasonality: 'Spring/Summer focused',
      exclusivityLevel: 'exclusive',
      presaleStatus: 'early-access',
      aiAnalysis: {
        trendScore: 92,
        virality: 87,
        longevity: 82,
        profitability: 85
      }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'crystal-ball': return 'bg-purple-500';
      case 'pre-launch': return 'bg-blue-500';
      case 'early-access': return 'bg-green-500';
      case 'sold-out': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'crystal-ball': return 'Crystal Ball Vision';
      case 'pre-launch': return 'Pre-Launch Alert';
      case 'early-access': return 'Early Access';
      case 'sold-out': return 'Sold Out';
      default: return status;
    }
  };

  const getExclusivityIcon = (level: string) => {
    switch (level) {
      case 'ultra-rare': return <Diamond className="w-4 h-4 text-purple-500" />;
      case 'limited': return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'exclusive': return <Star className="w-4 h-4 text-blue-500" />;
      case 'premium': return <Sparkles className="w-4 h-4 text-green-500" />;
      default: return <Gift className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Crystal Ball Animation */}
      <div className="relative bg-black text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-black"></div>
        
        {/* Animated Star */}
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={starAnimation ? {
            scale: [1, 1.2, 1],
            rotate: [0, 360],
            opacity: [0.3, 0.8, 0.3]
          } : {}}
          transition={{ duration: 2, ease: "easeInOut" }}
        >
          <Star className="w-32 h-32 text-purple-400 opacity-20" />
        </motion.div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Fashion Crystal Ball
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              AI predicts the future of fashion before it happens. Secure presale access to trends 
              6 months before they go viral. Be the trendsetter, not the follower.
            </p>
            <div className="flex justify-center space-x-4">
              <Badge className="bg-purple-500 text-white px-4 py-2 text-lg">
                <Brain className="w-4 h-4 mr-2" />
                AI Powered
              </Badge>
              <Badge className="bg-blue-500 text-white px-4 py-2 text-lg">
                <Zap className="w-4 h-4 mr-2" />
                Future Fashion
              </Badge>
              <Badge className="bg-green-500 text-white px-4 py-2 text-lg">
                <Lock className="w-4 h-4 mr-2" />
                Exclusive Access
              </Badge>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="predictions">Crystal Predictions</TabsTrigger>
            <TabsTrigger value="presales">Active Presales</TabsTrigger>
            <TabsTrigger value="analytics">Trend Analytics</TabsTrigger>
            <TabsTrigger value="vault">Prediction Vault</TabsTrigger>
          </TabsList>

          <TabsContent value="predictions" className="space-y-6">
            {predictionsLoading ? (
              <div className="text-center py-12">
                <Star className="w-16 h-16 mx-auto text-purple-500 mb-4 animate-spin" />
                <p className="text-gray-600">Loading trend predictions...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {(trendPredictions.length > 0 ? trendPredictions : staticTrendPredictions).map((trend) => (
                <motion.div
                  key={trend.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedTrend(trend)}
                >
                  <Card className="h-full border-black/10 hover:border-black/30 transition-all duration-300">
                    <CardHeader className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getExclusivityIcon(trend.exclusivityLevel)}
                          <Badge className={`${getStatusColor(trend.presaleStatus)} text-white`}>
                            {getStatusText(trend.presaleStatus)}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">Confidence</div>
                          <div className="text-2xl font-bold text-green-600">{trend.confidence}%</div>
                        </div>
                      </div>
                      
                      <CardTitle className="text-xl">{trend.name}</CardTitle>
                      <p className="text-gray-600 text-sm leading-relaxed">{trend.description}</p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Clock className="w-3 h-3" />
                            <span>Time to Trend</span>
                          </div>
                          <div className="font-medium">{trend.timeToTrend}</div>
                        </div>
                        <div>
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <DollarSign className="w-3 h-3" />
                            <span>Price Range</span>
                          </div>
                          <div className="font-medium">${trend.priceEstimate.min} - ${trend.priceEstimate.max}</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Predicted Demand</span>
                          <span className="font-medium">{trend.predictedDemand.toLocaleString()} units</span>
                        </div>
                        <Progress value={(trend.predictedDemand / 150000) * 100} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm text-gray-500">AI Analysis</div>
                        <div className="grid grid-cols-4 gap-2 text-xs">
                          <div className="text-center">
                            <div className="font-bold text-purple-600">{trend.aiAnalysis.trendScore}</div>
                            <div className="text-gray-500">Trend</div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-blue-600">{trend.aiAnalysis.virality}</div>
                            <div className="text-gray-500">Viral</div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-green-600">{trend.aiAnalysis.longevity}</div>
                            <div className="text-gray-500">Lasting</div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-yellow-600">{trend.aiAnalysis.profitability}</div>
                            <div className="text-gray-500">Profit</div>
                          </div>
                        </div>
                      </div>

                      <Button className="w-full bg-black text-white hover:bg-gray-800">
                        <Eye className="w-4 h-4 mr-2" />
                        View Full Prediction
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="presales" className="space-y-6">
            {presalesLoading ? (
              <div className="text-center py-12">
                <Star className="w-16 h-16 mx-auto text-purple-500 mb-4 animate-spin" />
                <p className="text-gray-600">Loading presale opportunities...</p>
              </div>
            ) : presaleOpportunities.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {presaleOpportunities.map((opportunity: any) => (
                  <Card key={opportunity.id} className="border-black/10 hover:border-black/30 transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{opportunity.itemName}</CardTitle>
                          <p className="text-gray-600">{opportunity.brandName}</p>
                        </div>
                        <Badge className="bg-green-500 text-white">
                          {Math.round(((opportunity.retailPrice - opportunity.presalePrice) / opportunity.retailPrice) * 100)}% OFF
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-500 mb-1">Presale Price</div>
                          <div className="text-2xl font-bold text-green-600">${opportunity.presalePrice}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1">Retail Price</div>
                          <div className="text-lg font-medium line-through text-gray-400">${opportunity.retailPrice}</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Available Slots</span>
                          <span className="font-medium">{opportunity.availableSlots - opportunity.reservedSlots} / {opportunity.availableSlots}</span>
                        </div>
                        <Progress value={(opportunity.reservedSlots / opportunity.availableSlots) * 100} className="h-2" />
                      </div>

                      <div className="text-sm text-gray-600">
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>Launch: {new Date(opportunity.launchDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Backed by: {opportunity.influencerBacking.join(", ")}</span>
                        </div>
                      </div>

                      <Button className="w-full bg-black text-white hover:bg-gray-800">
                        <Lock className="w-4 h-4 mr-2" />
                        Reserve Presale Slot
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Star className="w-16 h-16 mx-auto text-purple-500 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Presale Innovation Hub</h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Revolutionary presale features including AI-powered demand prediction, 
                  celebrity trend influence tracking, and exclusive brand partnerships for 
                  pre-release access to future fashion trends.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {analyticsLoading ? (
              <div className="text-center py-12">
                <TrendingUp className="w-16 h-16 mx-auto text-blue-500 mb-4 animate-spin" />
                <p className="text-gray-600">Loading trend analytics...</p>
              </div>
            ) : trendAnalytics ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="text-center">
                    <CardContent className="p-6">
                      <div className="text-3xl font-bold text-purple-600">{trendAnalytics.totalPredictions}</div>
                      <div className="text-gray-600">Total Predictions</div>
                    </CardContent>
                  </Card>
                  <Card className="text-center">
                    <CardContent className="p-6">
                      <div className="text-3xl font-bold text-green-600">{trendAnalytics.accuracyRate}%</div>
                      <div className="text-gray-600">Accuracy Rate</div>
                    </CardContent>
                  </Card>
                  <Card className="text-center">
                    <CardContent className="p-6">
                      <div className="text-3xl font-bold text-blue-600">${(trendAnalytics.totalRevenue / 1000000).toFixed(1)}M</div>
                      <div className="text-gray-600">Total Revenue</div>
                    </CardContent>
                  </Card>
                  <Card className="text-center">
                    <CardContent className="p-6">
                      <div className="text-3xl font-bold text-yellow-600">{trendAnalytics.averageROI}%</div>
                      <div className="text-gray-600">Average ROI</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Top Categories</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {trendAnalytics.topCategories?.map((category: any, index: number) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="font-medium">{category.name}</span>
                            <Badge className="bg-green-100 text-green-800">+{category.growth}%</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Top Influencers</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {trendAnalytics.influencerImpact?.topInfluencers?.map((influencer: any, index: number) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="font-medium">{influencer.name}</span>
                            <div className="text-right">
                              <div className="text-sm font-bold">{influencer.avgImpact}% impact</div>
                              <div className="text-xs text-gray-500">{influencer.trendsMoved} trends</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <TrendingUp className="w-16 h-16 mx-auto text-blue-500 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Advanced Trend Analytics</h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Deep dive into fashion trend patterns, seasonal predictions, and 
                  cultural influence mapping powered by our proprietary AI algorithms.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="vault" className="space-y-6">
            <div className="text-center py-12">
              <Lock className="w-16 h-16 mx-auto text-green-500 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Prediction Vault</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Archive of past predictions with accuracy tracking, 
                success stories, and lessons learned from fashion forecasting.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Innovation Features */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Revolutionary Presale Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 text-center">
                <Brain className="w-12 h-12 mx-auto text-purple-500 mb-4" />
                <h3 className="text-xl font-bold mb-3">AI Trend Prediction</h3>
                <p className="text-gray-600">
                  Our AI analyzes millions of fashion data points to predict trends 
                  6 months before they hit mainstream.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 mx-auto text-blue-500 mb-4" />
                <h3 className="text-xl font-bold mb-3">Influencer Impact Tracking</h3>
                <p className="text-gray-600">
                  Track which celebrities and influencers are driving future trends 
                  before they go viral.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6 text-center">
                <Target className="w-12 h-12 mx-auto text-green-500 mb-4" />
                <h3 className="text-xl font-bold mb-3">Demand Forecasting</h3>
                <p className="text-gray-600">
                  Predict exact demand levels and optimal pricing for maximum 
                  profitability on presale items.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}