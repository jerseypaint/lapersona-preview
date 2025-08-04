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
  ChevronRight, ArrowUpRight, Timer, Flame, Diamond,
  BarChart3, PieChart, LineChart, Layers, MapPin,
  Compass, Filter, Search, Download, Globe, Award,
  Bookmark, MessageCircle, ThumbsUp, ExternalLink,
  Play, Pause, SkipForward, Volume2, Mic, Camera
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

export default function FutureTrends() {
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

  const { data: trendPredictions, isLoading: predictionsLoading } = useQuery({
    queryKey: ['/api/fashion/trend-predictions'],
  });

  const { data: trendAnalytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/fashion/trend-analytics'],
  });

  const mockPredictions: TrendPrediction[] = [
    {
      id: '1',
      name: 'Neo-Baroque Maximalism',
      description: 'Ornate, architectural fashion with dramatic silhouettes and golden embellishments inspired by digital art and classical architecture.',
      confidence: 94,
      timeToTrend: '2-3 months',
      predictedDemand: 87,
      priceEstimate: { min: 800, max: 2400 },
      category: 'Luxury Evening',
      influencers: ['Bella Hadid', 'Zendaya', 'Lady Gaga'],
      culturalTriggers: ['Digital Renaissance', 'Maximalist Architecture', 'Luxury Recovery'],
      seasonality: 'Fall/Winter 2024',
      exclusivityLevel: 'ultra-rare',
      presaleStatus: 'pre-launch',
      aiAnalysis: {
        trendScore: 94,
        virality: 89,
        longevity: 78,
        profitability: 92
      }
    },
    {
      id: '2',
      name: 'Responsive Textile Tech',
      description: 'Color-changing and temperature-responsive fabrics that adapt to environment and mood through embedded nanotechnology.',
      confidence: 89,
      timeToTrend: '4-6 months',
      predictedDemand: 72,
      priceEstimate: { min: 400, max: 1200 },
      category: 'Tech Fashion',
      influencers: ['Grimes', 'ASAP Rocky', 'Billie Eilish'],
      culturalTriggers: ['Wearable Tech', 'Smart Textiles', 'Mood Fashion'],
      seasonality: 'Spring/Summer 2025',
      exclusivityLevel: 'limited',
      presaleStatus: 'crystal-ball',
      aiAnalysis: {
        trendScore: 89,
        virality: 95,
        longevity: 85,
        profitability: 88
      }
    },
    {
      id: '3',
      name: 'Desert Punk Utilitarian',
      description: 'Post-apocalyptic inspired functional wear with sand-toned palettes and modular, multi-purpose design elements.',
      confidence: 92,
      timeToTrend: '1-2 months',
      predictedDemand: 78,
      priceEstimate: { min: 200, max: 800 },
      category: 'Streetwear',
      influencers: ['Travis Scott', 'Willow Smith', 'Jaden Smith'],
      culturalTriggers: ['Climate Awareness', 'Utility Fashion', 'Desert Aesthetics'],
      seasonality: 'Year-round',
      exclusivityLevel: 'exclusive',
      presaleStatus: 'early-access',
      aiAnalysis: {
        trendScore: 92,
        virality: 88,
        longevity: 90,
        profitability: 85
      }
    }
  ];

  const displayPredictions: TrendPrediction[] = trendPredictions || mockPredictions;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-gray-800 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-6">
              <Star className={`w-16 h-16 mr-4 ${starAnimation ? 'animate-spin text-yellow-400' : 'text-white'}`} />
              <h1 className="text-6xl font-bold">Future Trends</h1>
              <Star className={`w-16 h-16 ml-4 ${starAnimation ? 'animate-spin text-yellow-400' : 'text-white'}`} />
            </div>
            <p className="text-2xl mb-8 max-w-4xl mx-auto">
              AI-powered fashion trend prediction platform that identifies tomorrow's styles today. 
              Powered by <span className="text-yellow-400 font-bold">Sophia</span>, your AI styling assistant.
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                <Brain className="w-5 h-5 mr-2" />
                Explore Predictions
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                <Lock className="w-5 h-5 mr-2" />
                Presale Access
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
            <TabsTrigger value="presales">Exclusive Presales</TabsTrigger>
            <TabsTrigger value="analytics">Advanced Analytics</TabsTrigger>
            <TabsTrigger value="insights">Market Insights</TabsTrigger>
            <TabsTrigger value="timeline">Trend Timeline</TabsTrigger>
            <TabsTrigger value="vault">Prediction Vault</TabsTrigger>
          </TabsList>

          <TabsContent value="predictions" className="space-y-6">
            {/* Enhanced Filter Controls */}
            <div className="bg-white border rounded-lg p-6 mb-6">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Filter by:</span>
                </div>
                <Button variant="outline" size="sm" className="text-xs">
                  <Crown className="w-3 h-3 mr-1" />
                  Luxury Only
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  High Confidence (90%+)
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <Timer className="w-3 h-3 mr-1" />
                  Short Term (0-3 months)
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <Flame className="w-3 h-3 mr-1" />
                  Viral Potential
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <Diamond className="w-3 h-3 mr-1" />
                  Ultra-Rare
                </Button>
              </div>
              
              {/* AI Summary Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 rounded-lg p-4 text-center">
                  <Brain className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                  <div className="text-2xl font-bold text-purple-700">147</div>
                  <div className="text-sm text-purple-600">Active Predictions</div>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-green-100 border-green-200 rounded-lg p-4 text-center">
                  <Target className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <div className="text-2xl font-bold text-green-700">94.7%</div>
                  <div className="text-sm text-green-600">Success Rate</div>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 rounded-lg p-4 text-center">
                  <Zap className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <div className="text-2xl font-bold text-blue-700">$47M</div>
                  <div className="text-sm text-blue-600">Market Impact</div>
                </div>
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200 rounded-lg p-4 text-center">
                  <Sparkles className="w-8 h-8 mx-auto text-yellow-600 mb-2" />
                  <div className="text-2xl font-bold text-yellow-700">23</div>
                  <div className="text-sm text-yellow-600">Trending Now</div>
                </div>
              </div>
            </div>

            {predictionsLoading ? (
              <div className="text-center py-12">
                <Star className="w-16 h-16 mx-auto text-purple-500 mb-4 animate-spin" />
                <p className="text-gray-600">Loading trend predictions...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayPredictions.map((prediction: TrendPrediction, index: number) => (
                  <motion.div
                    key={prediction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow border border-gray-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Badge className={`${
                            prediction.exclusivityLevel === 'ultra-rare' ? 'bg-purple-100 text-purple-800' :
                            prediction.exclusivityLevel === 'limited' ? 'bg-blue-100 text-blue-800' :
                            prediction.exclusivityLevel === 'exclusive' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {prediction.exclusivityLevel.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge className={`${
                            prediction.confidence >= 90 ? 'bg-green-100 text-green-800' :
                            prediction.confidence >= 80 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {prediction.confidence}% confidence
                          </Badge>
                        </div>

                        <h3 className="text-xl font-bold mb-3">{prediction.name}</h3>
                        <p className="text-gray-600 mb-4 text-sm">{prediction.description}</p>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="text-sm text-gray-500 mb-1">Time to Trend</div>
                              <div className="font-medium">{prediction.timeToTrend}</div>
                            </div>
                            <div className="flex-1 text-right">
                              <div className="text-sm text-gray-500 mb-1">Price Range</div>
                              <div className="font-medium">${prediction.priceEstimate.min} - ${prediction.priceEstimate.max}</div>
                            </div>
                          </div>

                          {/* AI Analysis Metrics */}
                          <div className="space-y-2">
                            <div className="text-sm text-gray-500">AI Analysis</div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="flex justify-between">
                                <span>Trend Score:</span>
                                <span className="font-medium">{prediction.aiAnalysis.trendScore}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Virality:</span>
                                <span className="font-medium">{prediction.aiAnalysis.virality}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Longevity:</span>
                                <span className="font-medium">{prediction.aiAnalysis.longevity}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Profit Potential:</span>
                                <span className="font-medium">{prediction.aiAnalysis.profitability}%</span>
                              </div>
                            </div>
                          </div>

                          {/* Influencer Tags */}
                          <div className="space-y-2">
                            <div className="text-sm text-gray-500">Key Influencers</div>
                            <div className="flex flex-wrap gap-1">
                              {prediction.influencers.slice(0, 2).map((influencer, i) => (
                                <Badge key={i} variant="outline" className="text-xs">
                                  {influencer}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <Button className="flex-1 bg-black text-white hover:bg-gray-800">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" className="px-3">
                            <Bookmark className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="px-3">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Social Engagement Indicators */}
                        <div className="flex items-center justify-between mt-3 pt-3 border-t text-xs text-gray-500">
                          <div className="flex items-center space-x-3">
                            <span className="flex items-center">
                              <MessageCircle className="w-3 h-3 mr-1" />
                              2.4k
                            </span>
                            <span className="flex items-center">
                              <ThumbsUp className="w-3 h-3 mr-1" />
                              8.9k
                            </span>
                            <span className="flex items-center">
                              <Share2 className="w-3 h-3 mr-1" />
                              1.2k
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            Updated 2h ago
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="presales" className="space-y-6">
            {/* Presale Opportunities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Holographic Silk Collection</h3>
                      <p className="text-gray-600 text-sm mb-2">by AURORA LABS</p>
                      <Badge className="bg-purple-100 text-purple-800">ULTRA-RARE</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">$1,680</div>
                      <div className="text-lg font-medium line-through text-gray-400">$2,400</div>
                      <div className="text-xs text-green-600 font-medium">30% OFF</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Available Slots</span>
                      <span className="font-medium">18 / 50</span>
                    </div>
                    <Progress value={64} className="h-2" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Launch Date</span>
                      <span className="font-medium">Dec 15, 2024</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-4 h-4" />
                      <span>Backed by: Zendaya, Bella Hadid</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Predicted 94% trend success rate</span>
                    </div>
                  </div>

                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    <Lock className="w-4 h-4 mr-2" />
                    Reserve Presale Slot
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Biomimetic Streetwear</h3>
                      <p className="text-gray-600 text-sm mb-2">by NATURE TECH</p>
                      <Badge className="bg-blue-100 text-blue-800">LIMITED</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">$560</div>
                      <div className="text-lg font-medium line-through text-gray-400">$800</div>
                      <div className="text-xs text-green-600 font-medium">30% OFF</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Available Slots</span>
                      <span className="font-medium">55 / 200</span>
                    </div>
                    <Progress value={72.5} className="h-2" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Launch Date</span>
                      <span className="font-medium">Jan 20, 2025</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-4 h-4" />
                      <span>Backed by: Grimes, ASAP Rocky</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Predicted 89% trend success rate</span>
                    </div>
                  </div>

                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    <Lock className="w-4 h-4 mr-2" />
                    Reserve Presale Slot
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Presale Benefits */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-6 text-center">Exclusive Presale Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-bold mb-2">30% Early Bird Discount</h4>
                  <p className="text-gray-600 text-sm">Secure trending pieces at pre-launch prices before public release</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Crown className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-bold mb-2">Exclusive Access</h4>
                  <p className="text-gray-600 text-sm">First access to limited collections and celebrity-backed designs</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-bold mb-2">AI Trend Insights</h4>
                  <p className="text-gray-600 text-sm">Detailed trend analysis and personalized recommendations</p>
                </div>
              </div>
            </div>

            {/* Upcoming Presales Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Presale Calendar</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Neo-Baroque Evening Collection</div>
                        <div className="text-sm text-gray-500">Luxury • ULTRA-RARE</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Nov 28, 2024</div>
                      <div className="text-sm text-gray-500">Presale Opens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Responsive Tech Fabrics</div>
                        <div className="text-sm text-gray-500">Tech Fashion • LIMITED</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Dec 5, 2024</div>
                      <div className="text-sm text-gray-500">Presale Opens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Desert Utility Wear</div>
                        <div className="text-sm text-gray-500">Streetwear • EXCLUSIVE</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Dec 12, 2024</div>
                      <div className="text-sm text-gray-500">Presale Opens</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Real-time Analytics Dashboard */}
            <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold flex items-center">
                  <BarChart3 className="w-6 h-6 mr-2" />
                  Real-Time Analytics Dashboard
                </h3>
                <Badge className="bg-green-500 text-white animate-pulse">
                  <div className="w-2 h-2 bg-green-300 rounded-full mr-2"></div>
                  Live
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-1">94.7%</div>
                  <div className="text-sm text-gray-300">Prediction Accuracy</div>
                  <div className="text-xs text-green-400">↑ +2.3% vs last month</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-1">$47.2M</div>
                  <div className="text-sm text-gray-300">Market Impact</div>
                  <div className="text-xs text-blue-400">↑ +156% YoY</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">2.8M</div>
                  <div className="text-sm text-gray-300">Users Reached</div>
                  <div className="text-xs text-purple-400">↑ +45% vs last quarter</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">147</div>
                  <div className="text-sm text-gray-300">Active Predictions</div>
                  <div className="text-xs text-yellow-400">23 trending now</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PieChart className="w-5 h-5" />
                    <span>Prediction Breakdown</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ultra High Confidence (95%+)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-green-200 rounded-full">
                          <div className="w-12 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">18</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">High Confidence (90-94%)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-blue-200 rounded-full">
                          <div className="w-10 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">45</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Medium Confidence (80-89%)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-yellow-200 rounded-full">
                          <div className="w-8 h-2 bg-yellow-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">61</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Emerging Trends (<80%)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full">
                          <div className="w-4 h-2 bg-gray-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">23</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Luxury Evening</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-purple-100 text-purple-800 text-xs">+245%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">96% acc</Badge>
                        </div>
                      </div>
                      <Progress value={82} className="h-1" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Tech Fashion</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-blue-100 text-blue-800 text-xs">+189%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">89% acc</Badge>
                        </div>
                      </div>
                      <Progress value={67} className="h-1" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Streetwear</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-orange-100 text-orange-800 text-xs">+134%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">92% acc</Badge>
                        </div>
                      </div>
                      <Progress value={54} className="h-1" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Sustainable</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800 text-xs">+98%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">87% acc</Badge>
                        </div>
                      </div>
                      <Progress value={41} className="h-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="w-5 h-5" />
                    <span>Global Trend Heat Map</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-2 bg-red-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-sm font-medium">Asia-Pacific</span>
                      </div>
                      <Badge className="bg-red-100 text-red-800">Very Hot</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-orange-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-sm font-medium">North America</span>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">Hot</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-yellow-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm font-medium">Europe</span>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Warming</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-medium">South America</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Emerging</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Influencer Impact Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Influencer Trend Impact Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        ZE
                      </div>
                      <div>
                        <div className="font-medium">Zendaya</div>
                        <div className="text-sm text-gray-500">152M+ followers</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">12 trends</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">94% impact</Badge>
                      </div>
                      <Progress value={94} className="h-1 w-20" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        BH
                      </div>
                      <div>
                        <div className="font-medium">Bella Hadid</div>
                        <div className="text-sm text-gray-500">59M+ followers</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">8 trends</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">87% impact</Badge>
                      </div>
                      <Progress value={87} className="h-1 w-20" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        AS
                      </div>
                      <div>
                        <div className="font-medium">A$AP Rocky</div>
                        <div className="text-sm text-gray-500">18M+ followers</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">6 trends</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">82% impact</Badge>
                      </div>
                      <Progress value={82} className="h-1 w-20" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="w-5 h-5" />
                    <span>Global Fashion Sentiment</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Luxury Market</span>
                      <Badge className="bg-green-100 text-green-800">Bullish +12%</Badge>
                    </div>
                    <Progress value={75} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Streetwear</span>
                      <Badge className="bg-yellow-100 text-yellow-800">Stable +3%</Badge>
                    </div>
                    <Progress value={60} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sustainable Fashion</span>
                      <Badge className="bg-green-100 text-green-800">Growing +24%</Badge>
                    </div>
                    <Progress value={85} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Tech Fashion</span>
                      <Badge className="bg-blue-100 text-blue-800">Emerging +67%</Badge>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Compass className="w-5 h-5" />
                    <span>Regional Trend Leaders</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">NY</div>
                        <div>
                          <div className="font-medium">New York</div>
                          <div className="text-sm text-gray-500">Luxury Minimalism</div>
                        </div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-800">Leading</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-bold">LA</div>
                        <div>
                          <div className="font-medium">Los Angeles</div>
                          <div className="text-sm text-gray-500">Casual Tech Wear</div>
                        </div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">Rising</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">MI</div>
                        <div>
                          <div className="font-medium">Milan</div>
                          <div className="text-sm text-gray-500">Neo-Baroque</div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Hot</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">TK</div>
                        <div>
                          <div className="font-medium">Tokyo</div>
                          <div className="text-sm text-gray-500">Kawaii Tech</div>
                        </div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">Trending</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>Trend Accuracy Score</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">94.7%</div>
                  <p className="text-sm text-gray-600">12-month accuracy rate</p>
                  <div className="flex items-center justify-center space-x-1 mt-3">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Badge className="bg-green-100 text-green-800 mt-3">Industry Leading</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Market Impact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">$47M</div>
                  <p className="text-sm text-gray-600">Revenue generated from predictions</p>
                  <Badge className="bg-blue-100 text-blue-800 mt-3">+156% YoY</Badge>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Q1 2024</span>
                      <span>$8.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Q2 2024</span>
                      <span>$11.5M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Q3 2024</span>
                      <span>$14.8M</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span>Q4 2024</span>
                      <span>$12.5M</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Community Reach</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">2.8M</div>
                  <p className="text-sm text-gray-600">Fashion professionals influenced</p>
                  <Badge className="bg-purple-100 text-purple-800 mt-3">Global Network</Badge>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Designers</span>
                      <span>1.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Retailers</span>
                      <span>890K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Influencers</span>
                      <span>520K</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span>Consumers</span>
                      <span>190K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Market Intelligence Dashboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Fashion Market Intelligence</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Trend Velocity</div>
                    <div className="text-2xl font-bold">2.3x</div>
                    <div className="text-xs text-green-600">↑ Faster than average</div>
                    <Progress value={76} className="h-1" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Social Buzz</div>
                    <div className="text-2xl font-bold">89K</div>
                    <div className="text-xs text-blue-600">↑ Daily mentions</div>
                    <Progress value={67} className="h-1" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Brand Adoption</div>
                    <div className="text-2xl font-bold">245</div>
                    <div className="text-xs text-purple-600">↑ Active brands</div>
                    <Progress value={54} className="h-1" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Cultural Impact</div>
                    <div className="text-2xl font-bold">8.7</div>
                    <div className="text-xs text-orange-600">↑ Impact score</div>
                    <Progress value={87} className="h-1" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Movement Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5" />
                    <span>Price Movement Predictions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Luxury Handbags</span>
                        <Badge className="bg-green-100 text-green-800">↑ +15%</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Expected price increase in Q1 2025</div>
                      <Progress value={85} className="h-1 mt-2" />
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Streetwear Sneakers</span>
                        <Badge className="bg-yellow-100 text-yellow-800">→ Stable</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Price stability expected through 2025</div>
                      <Progress value={60} className="h-1 mt-2" />
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Tech Accessories</span>
                        <Badge className="bg-blue-100 text-blue-800">↑ +28%</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Strong growth anticipated in wearables</div>
                      <Progress value={92} className="h-1 mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Layers className="w-5 h-5" />
                    <span>Trend Convergence Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Sustainability × Luxury</span>
                        <Badge className="bg-purple-100 text-purple-800">Hot Combo</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Eco-luxury driving premium prices</div>
                      <div className="flex space-x-1 mt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Tech × Fashion</span>
                        <Badge className="bg-blue-100 text-blue-800">Emerging</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Wearable tech integration accelerating</div>
                      <div className="flex space-x-1 mt-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Retro × Modern</span>
                        <Badge className="bg-orange-100 text-orange-800">Cyclical</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Y2K revival meets contemporary design</div>
                      <div className="flex space-x-1 mt-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Fashion Trend Timeline 2024-2025
              </h3>
              
              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute left-6 top-0 h-full w-0.5 bg-gray-300"></div>
                  
                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q4
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Neo-Baroque Peak</h4>
                          <Badge className="bg-purple-100 text-purple-800">Active</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Ornate maximalism reaches mainstream adoption with major luxury brands launching baroque-inspired collections.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Star className="w-4 h-4 mr-1" />94% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$15M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />2.1M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Luxury</Badge>
                          <Badge variant="outline" className="text-xs">Evening Wear</Badge>
                          <Badge variant="outline" className="text-xs">Maximalism</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q1
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Responsive Textiles Launch</h4>
                          <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Color-changing and temperature-responsive fabrics enter luxury market with exclusive designer partnerships.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Star className="w-4 h-4 mr-1" />89% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$22M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />3.5M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Tech Fashion</Badge>
                          <Badge variant="outline" className="text-xs">Smart Textiles</Badge>
                          <Badge variant="outline" className="text-xs">Innovation</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q2
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Desert Punk Mainstream</h4>
                          <Badge className="bg-green-100 text-green-800">Predicted</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Post-apocalyptic utilitarian fashion transitions from niche to mainstream streetwear market.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Star className="w-4 h-4 mr-1" />92% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$18M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />4.2M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Streetwear</Badge>
                          <Badge variant="outline" className="text-xs">Utilitarian</Badge>
                          <Badge variant="outline" className="text-xs">Sustainable</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q3
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Digital Fashion Integration</h4>
                          <Badge className="bg-orange-100 text-orange-800">Emerging</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Virtual fashion experiences and AR try-on technology become standard retail features.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Star className="w-4 h-4 mr-1" />87% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$25M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />5.8M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Digital</Badge>
                          <Badge variant="outline" className="text-xs">AR/VR</Badge>
                          <Badge variant="outline" className="text-xs">Retail Tech</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q4
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Metamodern Synthesis</h4>
                          <Badge className="bg-pink-100 text-pink-800">Future</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Convergence of multiple trend movements creating new hybrid aesthetic categories.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Star className="w-4 h-4 mr-1" />82% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$30M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />7.1M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Hybrid</Badge>
                          <Badge variant="outline" className="text-xs">Cultural</Badge>
                          <Badge variant="outline" className="text-xs">Movement</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seasonal Trend Mapping */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>Seasonal Trend Cycles</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg bg-blue-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Winter 2024</span>
                        <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Neo-Baroque maximalism peaks</div>
                      <Progress value={85} className="h-1" />
                    </div>
                    <div className="p-3 border rounded-lg bg-green-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Spring 2025</span>
                        <Badge className="bg-green-100 text-green-800">Upcoming</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Tech textiles enter market</div>
                      <Progress value={65} className="h-1" />
                    </div>
                    <div className="p-3 border rounded-lg bg-yellow-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Summer 2025</span>
                        <Badge className="bg-yellow-100 text-yellow-800">Predicted</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Desert utility mainstreams</div>
                      <Progress value={45} className="h-1" />
                    </div>
                    <div className="p-3 border rounded-lg bg-purple-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Fall 2025</span>
                        <Badge className="bg-purple-100 text-purple-800">Future</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Digital integration standard</div>
                      <Progress value={25} className="h-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Cultural Trigger Events</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Met Gala 2025</span>
                        <Badge className="bg-red-100 text-red-800">May 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Expected to drive baroque revival</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Paris Fashion Week</span>
                        <Badge className="bg-blue-100 text-blue-800">Mar 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Tech textile showcase platform</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Climate Fashion Summit</span>
                        <Badge className="bg-green-100 text-green-800">Jun 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Sustainable trend acceleration</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Digital Fashion Week</span>
                        <Badge className="bg-purple-100 text-purple-800">Sep 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Virtual fashion milestone</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vault" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>Success Stories</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Y2K Revival 2023</h4>
                        <Badge className="bg-green-100 text-green-800">98% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Predicted 3 months before mainstream adoption
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$4.1M Revenue</span>
                        <span className="text-gray-500">Mar 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Nostalgic</Badge>
                        <Badge variant="outline" className="text-xs">Youth Culture</Badge>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Normcore Revival</h4>
                        <Badge className="bg-green-100 text-green-800">94% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Anti-fashion movement prediction success
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$2.3M Revenue</span>
                        <span className="text-gray-500">Jun 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Minimalism</Badge>
                        <Badge variant="outline" className="text-xs">Anti-fashion</Badge>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Cottagecore Peak</h4>
                        <Badge className="bg-yellow-100 text-yellow-800">85% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Rural aesthetic mainstream adoption
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$1.8M Revenue</span>
                        <span className="text-gray-500">Sep 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Rural</Badge>
                        <Badge variant="outline" className="text-xs">Vintage</Badge>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Dark Academia</h4>
                        <Badge className="bg-green-100 text-green-800">91% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Intellectual aesthetic surge during pandemic
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$3.2M Revenue</span>
                        <span className="text-gray-500">Nov 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Academic</Badge>
                        <Badge variant="outline" className="text-xs">Gothic</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Prediction Archive</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Sustainable Luxury</h4>
                        <Badge className="bg-green-100 text-green-800">Archive</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Fully realized trend</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Jan 2023 | Peak: Dec 2023</div>
                      <div className="flex justify-between text-xs">
                        <span>Market Impact: $8.7M</span>
                        <span>Accuracy: 96%</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Gender-Neutral Luxury</h4>
                        <Badge className="bg-green-100 text-green-800">Archive</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Mainstream adoption complete</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Sep 2022 | Peak: Aug 2023</div>
                      <div className="flex justify-between text-xs">
                        <span>Market Impact: $5.4M</span>
                        <span>Accuracy: 89%</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">AI Fashion Design</h4>
                        <Badge className="bg-blue-100 text-blue-800">Emerging</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Early adoption phase</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Jun 2023 | Expected Peak: Q2 2025</div>
                      <div className="flex justify-between text-xs">
                        <span>Projected Impact: $12.8M</span>
                        <span>Current: 73%</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Metamodernist Fashion</h4>
                        <Badge className="bg-purple-100 text-purple-800">Future</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Pre-trend development</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Dec 2023 | Expected Peak: Q4 2025</div>
                      <div className="flex justify-between text-xs">
                        <span>Projected Impact: $18.2M</span>
                        <span>Current: 45%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Prediction Performance</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-5xl font-bold text-green-600 mb-2">94.7%</div>
                  <div className="text-sm text-gray-600 mb-4">Overall Accuracy Rate</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Ultra-High (95%+)</span>
                      <span className="font-medium">18 predictions</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>High (90-94%)</span>
                      <span className="font-medium">45 predictions</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Medium (80-89%)</span>
                      <span className="font-medium">61 predictions</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Learning (<80%)</span>
                      <span className="font-medium">23 predictions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Revenue Generated</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-2">$47M</div>
                  <div className="text-sm text-gray-600 mb-4">Total Market Impact</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>2024 YTD</span>
                      <span className="font-medium">$47.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>2023 Full Year</span>
                      <span className="font-medium">$18.4M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>2022 Full Year</span>
                      <span className="font-medium">$7.1M</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-green-600">
                      <span>Growth Rate</span>
                      <span>+156% YoY</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Community Impact</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-5xl font-bold text-purple-600 mb-2">2.8M</div>
                  <div className="text-sm text-gray-600 mb-4">Professionals Influenced</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Fashion Designers</span>
                      <span className="font-medium">1.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Retail Buyers</span>
                      <span className="font-medium">890K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Content Creators</span>
                      <span className="font-medium">520K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Fashion Students</span>
                      <span className="font-medium">190K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trend Learning & Evolution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5" />
                  <span>AI Model Performance & Learning</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">v4.7</div>
                    <div className="text-sm text-gray-600 mb-2">Model Version</div>
                    <Badge className="bg-blue-100 text-blue-800">Latest</Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">45TB</div>
                    <div className="text-sm text-gray-600 mb-2">Training Data</div>
                    <Badge className="bg-green-100 text-green-800">Expanding</Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">12ms</div>
                    <div className="text-sm text-gray-600 mb-2">Prediction Speed</div>
                    <Badge className="bg-purple-100 text-purple-800">Real-time</Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">99.9%</div>
                    <div className="text-sm text-gray-600 mb-2">Uptime</div>
                    <Badge className="bg-orange-100 text-orange-800">Reliable</Badge>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-bold mb-3">Latest Model Improvements (v4.7)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Enhanced cultural context analysis</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Real-time social media integration</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-sm">Improved seasonal pattern recognition</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-sm">Celebrity influence weight optimization</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm">Multi-regional trend correlation</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">Price impact prediction accuracy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}