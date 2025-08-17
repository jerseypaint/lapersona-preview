import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Heart, Users, Video, MessageSquare, Gift, TrendingUp, 
  Target, Star, Activity, BarChart3, Crown, Zap,
  ArrowUp, Clock, Calendar, Eye, Coins
} from 'lucide-react';

export default function SingleSpaceAnalytics() {
  const [timeframe, setTimeframe] = useState('month');

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-black">Single Space Analytics</h1>
            <p className="text-gray-600 mt-1">Performance insights for your ONE personal creator space</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-green-600 text-white px-4 py-2 text-lg">
              <Crown className="h-4 w-4 mr-2" />
              ONE Personal Space Active
            </Badge>
          </div>
        </div>

        {/* Core Metrics - Single Space Focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-green-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Watch Party Space</p>
                  <p className="text-3xl font-bold text-green-600">1</p>
                  <p className="text-xs text-green-700">Single Intimate Experience</p>
                </div>
                <div className="p-3 bg-green-600 rounded-full">
                  <Video className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-blue-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Unified Followers</p>
                  <p className="text-3xl font-bold text-blue-600">347</p>
                  <p className="text-xs text-blue-700">All in One Space</p>
                </div>
                <div className="p-3 bg-blue-600 rounded-full">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-purple-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Personal Connection</p>
                  <p className="text-3xl font-bold text-purple-600">98%</p>
                  <p className="text-xs text-purple-700">Intimacy Score</p>
                </div>
                <div className="p-3 bg-purple-600 rounded-full">
                  <Heart className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-orange-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenue Focus</p>
                  <p className="text-3xl font-bold text-orange-600">$8,945</p>
                  <p className="text-xs text-orange-700">Single Space Monthly</p>
                </div>
                <div className="p-3 bg-orange-600 rounded-full">
                  <Coins className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 border-2 border-black">
            <TabsTrigger value="performance" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Single Space Performance
            </TabsTrigger>
            <TabsTrigger value="engagement" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Intimate Engagement
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Focused Revenue
            </TabsTrigger>
            <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Quality Over Quantity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-500" />
                  Single Personal Space Success Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-green-800">Intimate Connection Success</h3>
                      <Badge className="bg-green-600 text-white text-lg px-4 py-2">Optimal</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Creator-Follower Intimacy</span>
                        <div className="flex items-center gap-2">
                          <Progress value={98} className="w-32" />
                          <span className="font-bold text-green-600">98%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Personal Engagement Quality</span>
                        <div className="flex items-center gap-2">
                          <Progress value={96} className="w-32" />
                          <span className="font-bold text-green-600">96%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Single Space Effectiveness</span>
                        <div className="flex items-center gap-2">
                          <Progress value={99} className="w-32" />
                          <span className="font-bold text-green-600">99%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border border-blue-200 bg-blue-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-blue-800 mb-3">Watch Party Analytics</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Sessions This Month:</span>
                            <span className="font-bold">31</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Average Viewers:</span>
                            <span className="font-bold">347</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Personal Interaction Rate:</span>
                            <span className="font-bold text-blue-600">94%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Follower Retention:</span>
                            <span className="font-bold text-blue-600">89%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-purple-200 bg-purple-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-purple-800 mb-3">Creator Focus Benefits</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Stress Level:</span>
                            <span className="font-bold text-green-600">Low</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Management Overhead:</span>
                            <span className="font-bold text-green-600">Minimal</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Personal Connection:</span>
                            <span className="font-bold text-purple-600">Maximum</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Creator Satisfaction:</span>
                            <span className="font-bold text-purple-600">98%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="engagement" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Intimate Engagement Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Live Chat Activity</span>
                        <Badge className="bg-red-600 text-white">2,847 messages</Badge>
                      </div>
                      <Progress value={94} className="mb-2" />
                      <p className="text-sm text-gray-600">All followers chatting in one unified conversation</p>
                    </div>

                    <div className="p-4 bg-pink-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Gift Interactions</span>
                        <Badge className="bg-pink-600 text-white">189 gifts</Badge>
                      </div>
                      <Progress value={91} className="mb-2" />
                      <p className="text-sm text-gray-600">Personal gift exchanges during watch sessions</p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Direct Responses</span>
                        <Badge className="bg-purple-600 text-white">156 replies</Badge>
                      </div>
                      <Progress value={89} className="mb-2" />
                      <p className="text-sm text-gray-600">Creator personally responding to followers</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-500" />
                    Single Space Advantage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2">Why ONE Space Works</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Creator can focus on all followers simultaneously</li>
                        <li>• No overwhelming multiple conversation management</li>
                        <li>• Maximum personal attention per follower</li>
                        <li>• Unified community feeling among all followers</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Engagement Quality</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Personal Connection</span>
                          <Badge className="bg-blue-600 text-white text-xs">98%</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Follower Satisfaction</span>
                          <Badge className="bg-blue-600 text-white text-xs">96%</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Community Cohesion</span>
                          <Badge className="bg-blue-600 text-white text-xs">94%</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Single Space Revenue Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border border-green-200">
                    <h3 className="text-2xl font-bold text-black mb-2">Revenue Success Story</h3>
                    <p className="text-5xl font-black text-green-600 mb-2">$8,945</p>
                    <p className="text-lg text-gray-700 mb-4">Monthly Watch Party Revenue</p>
                    <div className="flex items-center justify-center gap-2 text-green-600 text-xl">
                      <ArrowUp className="h-6 w-6" />
                      <span className="font-bold">24.3% Higher than Multi-Party Models</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border border-green-200 bg-green-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-green-800 mb-3">Revenue Breakdown</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Watch Party Gifts:</span>
                            <span className="font-bold">$5,670</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Shop Integration:</span>
                            <span className="font-bold">$2,890</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Exclusive Access:</span>
                            <span className="font-bold">$385</span>
                          </div>
                          <div className="border-t pt-2 mt-2">
                            <div className="flex justify-between font-bold">
                              <span>Total:</span>
                              <span className="text-green-600">$8,945</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-purple-200 bg-purple-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-purple-800 mb-3">Efficiency Metrics</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Revenue per Session:</span>
                            <span className="font-bold">$289</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Revenue per Follower:</span>
                            <span className="font-bold">$25.78</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Conversion Rate:</span>
                            <span className="font-bold">67%</span>
                          </div>
                          <div className="border-t pt-2 mt-2">
                            <div className="flex justify-between font-bold">
                              <span>Efficiency Score:</span>
                              <span className="text-purple-600">96%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="optimization" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  Quality Over Quantity Philosophy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h3 className="text-xl font-bold text-yellow-800 mb-4">Single Space Advantages</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-yellow-700">For Creator:</h4>
                        <ul className="text-sm text-yellow-600 space-y-1">
                          <li>✓ No overwhelming multiple space management</li>
                          <li>✓ Focus all energy on one intimate experience</li>
                          <li>✓ Personal connection with every follower</li>
                          <li>✓ Reduced stress and complexity</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-semibold text-yellow-700">For Followers:</h4>
                        <ul className="text-sm text-yellow-600 space-y-1">
                          <li>✓ Direct access to creator in unified space</li>
                          <li>✓ Feel special and personally connected</li>
                          <li>✓ Community building with other followers</li>
                          <li>✓ Higher quality interaction time</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="border border-green-200 bg-green-50">
                      <CardContent className="p-4 text-center">
                        <Star className="h-8 w-8 mx-auto text-green-600 mb-2" />
                        <p className="font-bold text-green-800">Quality Focus</p>
                        <p className="text-sm text-green-600 mt-1">98% satisfaction rate</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-blue-200 bg-blue-50">
                      <CardContent className="p-4 text-center">
                        <Heart className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                        <p className="font-bold text-blue-800">Personal Connection</p>
                        <p className="text-sm text-blue-600 mt-1">96% intimacy score</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-purple-200 bg-purple-50">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="h-8 w-8 mx-auto text-purple-600 mb-2" />
                        <p className="font-bold text-purple-800">Revenue Excellence</p>
                        <p className="text-sm text-purple-600 mt-1">24.3% higher performance</p>
                      </CardContent>
                    </Card>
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