import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DollarSign, TrendingUp, TrendingDown, Users, ShoppingCart, Gift, 
  Coins, Heart, Video, BarChart3, Target, Zap, Crown, Star,
  Calendar, Clock, ArrowUp, ArrowDown, Activity, Sparkles
} from 'lucide-react';

export default function AdvancedRevenueDashboard() {
  const [timeframe, setTimeframe] = useState('month');

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-black">Revenue Intelligence Dashboard</h1>
            <p className="text-gray-600 mt-1">Advanced monetization analytics for your single personal creator space</p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant={timeframe === 'week' ? 'default' : 'outline'} 
              onClick={() => setTimeframe('week')}
              className="border-2 border-black"
            >
              Week
            </Button>
            <Button 
              variant={timeframe === 'month' ? 'default' : 'outline'} 
              onClick={() => setTimeframe('month')}
              className="border-2 border-black"
            >
              Month
            </Button>
            <Button 
              variant={timeframe === 'year' ? 'default' : 'outline'} 
              onClick={() => setTimeframe('year')}
              className="border-2 border-black"
            >
              Year
            </Button>
          </div>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-black">$24,580</p>
                  <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+18.5%</span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Watch Party Revenue</p>
                  <p className="text-3xl font-bold text-black">$8,945</p>
                  <div className="flex items-center gap-1 text-blue-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+24.3%</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Video className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Shop Revenue</p>
                  <p className="text-3xl font-bold text-black">$12,340</p>
                  <div className="flex items-center gap-1 text-purple-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+15.7%</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <ShoppingCart className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Token Value</p>
                  <p className="text-3xl font-bold text-black">$3,295</p>
                  <div className="flex items-center gap-1 text-yellow-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+31.2%</span>
                  </div>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Coins className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 border-2 border-black">
            <TabsTrigger value="overview" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Revenue Overview
            </TabsTrigger>
            <TabsTrigger value="watchparty" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Watch Party Analytics
            </TabsTrigger>
            <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white">
              AI Optimization
            </TabsTrigger>
            <TabsTrigger value="predictions" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Revenue Predictions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Revenue Growth Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>This Month</span>
                      <div className="flex items-center gap-2">
                        <Progress value={85} className="w-24" />
                        <span className="font-bold">$24,580</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Last Month</span>
                      <div className="flex items-center gap-2">
                        <Progress value={72} className="w-24" />
                        <span className="font-bold">$20,750</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>3 Months Ago</span>
                      <div className="flex items-center gap-2">
                        <Progress value={58} className="w-24" />
                        <span className="font-bold">$16,890</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    Revenue Sources Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="h-4 w-4 text-purple-500" />
                        <span>Creator Shop</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={50} className="w-20" />
                        <span className="font-bold">50.2%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-blue-500" />
                        <span>Watch Party</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={36} className="w-20" />
                        <span className="font-bold">36.4%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Coins className="h-4 w-4 text-yellow-500" />
                        <span>Token Economy</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={13} className="w-20" />
                        <span className="font-bold">13.4%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="watchparty" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <Video className="h-8 w-8 mx-auto text-red-500 mb-2" />
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-sm text-gray-600">Personal Watch Party</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">Active</Badge>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                  <p className="text-2xl font-bold">347</p>
                  <p className="text-sm text-gray-600">Unified Viewers</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-800">Live Now</Badge>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <Gift className="h-8 w-8 mx-auto text-purple-500 mb-2" />
                  <p className="text-2xl font-bold">89</p>
                  <p className="text-sm text-gray-600">Gifts Received</p>
                  <Badge className="mt-2 bg-purple-100 text-purple-800">+12 Today</Badge>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <Heart className="h-8 w-8 mx-auto text-red-500 mb-2" />
                  <p className="text-2xl font-bold">2.8k</p>
                  <p className="text-sm text-gray-600">Total Engagement</p>
                  <Badge className="mt-2 bg-red-100 text-red-800">High Activity</Badge>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-green-500" />
                  Single Watch Party Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <div>
                      <h4 className="font-semibold">Intimate Connection Success</h4>
                      <p className="text-sm text-gray-600">All 347 followers engaged in one unified space</p>
                    </div>
                    <Badge className="bg-green-600 text-white">Optimal</Badge>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div>
                      <h4 className="font-semibold">Creator Engagement Level</h4>
                      <p className="text-sm text-gray-600">Personal interaction with all followers simultaneously</p>
                    </div>
                    <Badge className="bg-blue-600 text-white">High</Badge>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div>
                      <h4 className="font-semibold">Revenue Per Session</h4>
                      <p className="text-sm text-gray-600">$8,945 from single focused watch party experience</p>
                    </div>
                    <Badge className="bg-purple-600 text-white">Excellent</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="optimization" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  AI Revenue Optimization Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-600 rounded-full">
                        <Zap className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-800">High Priority</h4>
                        <p className="text-sm text-green-700 mt-1">Your single watch party model is generating 24.3% more revenue than multi-party approaches. Continue focusing on this intimate experience.</p>
                        <Badge className="mt-2 bg-green-600 text-white text-xs">+$2,150 potential</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-600 rounded-full">
                        <Target className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-800">Medium Priority</h4>
                        <p className="text-sm text-blue-700 mt-1">Optimize watch party content scheduling during peak follower hours (7-9 PM) for maximum engagement.</p>
                        <Badge className="mt-2 bg-blue-600 text-white text-xs">+$890 potential</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-600 rounded-full">
                        <Crown className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-800">Strategic Opportunity</h4>
                        <p className="text-sm text-purple-700 mt-1">Integrate exclusive watch party merchandise drops during live sessions for premium revenue streams.</p>
                        <Badge className="mt-2 bg-purple-600 text-white text-xs">+$1,540 potential</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    30-Day Revenue Forecast
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
                      <p className="text-3xl font-bold text-black">$32,850</p>
                      <p className="text-sm text-gray-600">Predicted Next Month Revenue</p>
                      <div className="flex items-center justify-center gap-1 text-green-600 mt-2">
                        <ArrowUp className="h-4 w-4" />
                        <span>+33.6% growth projected</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Watch Party Revenue:</span>
                        <span className="font-bold">$11,690 (+30.7%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shop Revenue:</span>
                        <span className="font-bold">$16,120 (+30.6%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Token Value:</span>
                        <span className="font-bold">$5,040 (+52.9%)</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    Success Metrics Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Single Space Effectiveness</span>
                      <div className="flex items-center gap-2">
                        <Progress value={96} className="w-20" />
                        <span className="font-bold text-green-600">96%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Follower Retention</span>
                      <div className="flex items-center gap-2">
                        <Progress value={89} className="w-20" />
                        <span className="font-bold text-blue-600">89%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Engagement Quality</span>
                      <div className="flex items-center gap-2">
                        <Progress value={94} className="w-20" />
                        <span className="font-bold text-purple-600">94%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Revenue Growth</span>
                      <div className="flex items-center gap-2">
                        <Progress value={92} className="w-20" />
                        <span className="font-bold text-green-600">92%</span>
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