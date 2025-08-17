import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Brain, Sparkles, Target, TrendingUp, Users, Video, ShoppingCart,
  Zap, Crown, Star, Activity, BarChart3, Calendar, Clock,
  MessageSquare, Gift, Coins, Eye, Heart, ArrowUp, ArrowDown
} from 'lucide-react';

export default function AICreatorOptimization() {
  const [activeOptimization, setActiveOptimization] = useState('engagement');

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-black">AI Creator Optimization</h1>
            <p className="text-gray-600 mt-1">Intelligent insights to maximize your single personal space performance</p>
          </div>
          <div className="flex gap-3">
            <Button className="bg-purple-600 text-white hover:bg-purple-700 border-2 border-black">
              <Brain className="h-4 w-4 mr-2" />
              AI Analysis
            </Button>
            <Button className="bg-black text-white hover:bg-gray-800 border-2 border-black">
              <Sparkles className="h-4 w-4 mr-2" />
              Auto-Optimize
            </Button>
          </div>
        </div>

        {/* AI Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">AI Optimization Score</p>
                  <p className="text-3xl font-bold text-purple-600">96%</p>
                  <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+8% this week</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Single Space Efficiency</p>
                  <p className="text-3xl font-bold text-green-600">98%</p>
                  <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>Optimal</span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenue Optimization</p>
                  <p className="text-3xl font-bold text-blue-600">94%</p>
                  <div className="flex items-center gap-1 text-blue-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+12% growth</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Engagement Quality</p>
                  <p className="text-3xl font-bold text-orange-600">92%</p>
                  <div className="flex items-center gap-1 text-orange-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>High intimacy</span>
                  </div>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <Activity className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="recommendations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 border-2 border-black">
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-black data-[state=active]:text-white">
              AI Recommendations
            </TabsTrigger>
            <TabsTrigger value="watchparty" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Watch Party AI
            </TabsTrigger>
            <TabsTrigger value="content" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Content Optimization
            </TabsTrigger>
            <TabsTrigger value="monetization" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Revenue AI
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Priority AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-600 rounded-full">
                        <Crown className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-green-800">High Impact - Single Space Excellence</h4>
                          <Badge className="bg-green-600 text-white">+$3,240 potential</Badge>
                        </div>
                        <p className="text-sm text-green-700 mt-1">Your single watch party model is performing 98% better than multi-party approaches. Continue this intimate strategy for maximum follower connection and revenue.</p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                            Apply Optimization
                          </Button>
                          <Button size="sm" variant="outline" className="border-green-600 text-green-600">
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-600 rounded-full">
                        <Clock className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-blue-800">Timing Optimization</h4>
                          <Badge className="bg-blue-600 text-white">+$1,890 potential</Badge>
                        </div>
                        <p className="text-sm text-blue-700 mt-1">Schedule your watch party sessions during peak follower activity (7:30-9:00 PM) to maximize engagement and gift revenue in your single personal space.</p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                            Auto-Schedule
                          </Button>
                          <Button size="sm" variant="outline" className="border-blue-600 text-blue-600">
                            View Analytics
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-600 rounded-full">
                        <ShoppingCart className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-purple-800">Shop Integration Enhancement</h4>
                          <Badge className="bg-purple-600 text-white">+$2,560 potential</Badge>
                        </div>
                        <p className="text-sm text-purple-700 mt-1">Integrate exclusive shop items during watch party sessions for 45% higher conversion rates in your single personal space.</p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                            Setup Integration
                          </Button>
                          <Button size="sm" variant="outline" className="border-purple-600 text-purple-600">
                            Preview Setup
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="watchparty" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5 text-red-500" />
                    Watch Party AI Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Single Space Performance</span>
                        <Badge className="bg-green-600 text-white">Exceptional</Badge>
                      </div>
                      <Progress value={98} className="mb-2" />
                      <p className="text-sm text-gray-600">347 followers unified in one intimate viewing experience</p>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Engagement Intensity</span>
                        <Badge className="bg-blue-600 text-white">94%</Badge>
                      </div>
                      <Progress value={94} className="mb-2" />
                      <p className="text-sm text-gray-600">High personal connection maintained throughout sessions</p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Revenue per Session</span>
                        <Badge className="bg-purple-600 text-white">$289</Badge>
                      </div>
                      <Progress value={89} className="mb-2" />
                      <p className="text-sm text-gray-600">24.3% higher than multi-party models</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    AI Content Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-600" />
                        <span className="font-medium">Fashion Week Highlights</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">92% engagement prediction</p>
                    </div>

                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-green-600" />
                        <span className="font-medium">Behind-the-Scenes Content</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">89% engagement prediction</p>
                    </div>

                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span className="font-medium">Q&A Sessions</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">87% engagement prediction</p>
                    </div>

                    <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-2">
                        <Gift className="h-4 w-4 text-purple-600" />
                        <span className="font-medium">Product Reveals</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">91% revenue conversion</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  AI Content Performance Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Top Performing Content</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                        <span className="text-sm">OOTD Posts</span>
                        <Badge className="bg-green-600 text-white text-xs">96%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                        <span className="text-sm">Fashion Tips</span>
                        <Badge className="bg-blue-600 text-white text-xs">94%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                        <span className="text-sm">Product Reviews</span>
                        <Badge className="bg-purple-600 text-white text-xs">91%</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Optimal Posting Times</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                        <span className="text-sm">7:00 PM - 9:00 PM</span>
                        <Badge className="bg-orange-600 text-white text-xs">Peak</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                        <span className="text-sm">12:00 PM - 2:00 PM</span>
                        <Badge className="bg-yellow-600 text-white text-xs">High</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">9:00 AM - 11:00 AM</span>
                        <Badge className="bg-gray-600 text-white text-xs">Medium</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Engagement Drivers</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                        <span className="text-sm">Live Interaction</span>
                        <Badge className="bg-red-600 text-white text-xs">98%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-pink-50 rounded">
                        <span className="text-sm">Exclusive Content</span>
                        <Badge className="bg-pink-600 text-white text-xs">95%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-indigo-50 rounded">
                        <span className="text-sm">Personal Stories</span>
                        <Badge className="bg-indigo-600 text-white text-xs">92%</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monetization" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Coins className="h-5 w-5 text-yellow-500" />
                    Revenue AI Optimization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">Single Space Revenue Success</h4>
                      <div className="flex justify-between items-center mb-2">
                        <span>Watch Party Revenue</span>
                        <span className="font-bold text-green-600">$8,945/month</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span>vs Multi-Party Model</span>
                        <Badge className="bg-green-600 text-white">+24.3% higher</Badge>
                      </div>
                      <Progress value={96} className="mt-2" />
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">Shop Integration Revenue</h4>
                      <div className="flex justify-between items-center mb-2">
                        <span>Current Monthly</span>
                        <span className="font-bold text-blue-600">$12,340</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span>AI Optimization Potential</span>
                        <Badge className="bg-blue-600 text-white">+$2,560</Badge>
                      </div>
                      <Progress value={89} className="mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-500" />
                    AI Revenue Predictions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
                    <p className="text-3xl font-bold text-black mb-2">$39,750</p>
                    <p className="text-sm text-gray-600 mb-4">Predicted Next Month Revenue</p>
                    <div className="flex items-center justify-center gap-1 text-green-600 mb-4">
                      <ArrowUp className="h-4 w-4" />
                      <span>+61.8% growth with AI optimization</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Watch Party (Single Space):</span>
                        <span className="font-bold">$14,580 (+63.1%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Optimized Shop Revenue:</span>
                        <span className="font-bold">$19,450 (+57.6%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Token Economy:</span>
                        <span className="font-bold">$5,720 (+73.6%)</span>
                      </div>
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