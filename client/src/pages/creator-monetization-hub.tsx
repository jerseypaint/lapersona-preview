import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DollarSign, TrendingUp, Users, Video, ShoppingCart, Gift, 
  Coins, Heart, Star, Target, Zap, Crown, BarChart3,
  ArrowUp, Calendar, Activity, Eye, MessageSquare, Sparkles
} from 'lucide-react';

export default function CreatorMonetizationHub() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-black">Creator Monetization Hub</h1>
            <p className="text-gray-600 mt-1">Maximize revenue through your single personal space strategy</p>
          </div>
          <div className="flex gap-3">
            <Badge className="bg-green-600 text-white px-4 py-2 text-lg">
              <Crown className="h-4 w-4 mr-2" />
              Single Space Active
            </Badge>
          </div>
        </div>

        {/* Revenue Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-green-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Monthly Revenue</p>
                  <p className="text-3xl font-bold text-green-600">$24,580</p>
                  <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
                    <ArrowUp className="h-4 w-4" />
                    <span>+18.5% vs multi-space</span>
                  </div>
                </div>
                <div className="p-3 bg-green-600 rounded-full">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-blue-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Watch Party Revenue</p>
                  <p className="text-3xl font-bold text-blue-600">$8,945</p>
                  <div className="flex items-center gap-1 text-blue-600 text-sm mt-1">
                    <Video className="h-4 w-4" />
                    <span>Single space only</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-600 rounded-full">
                  <Video className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-purple-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Shop Integration</p>
                  <p className="text-3xl font-bold text-purple-600">$12,340</p>
                  <div className="flex items-center gap-1 text-purple-600 text-sm mt-1">
                    <ShoppingCart className="h-4 w-4" />
                    <span>Unified experience</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-600 rounded-full">
                  <ShoppingCart className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-orange-50 to-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Token Economy</p>
                  <p className="text-3xl font-bold text-orange-600">$3,295</p>
                  <div className="flex items-center gap-1 text-orange-600 text-sm mt-1">
                    <Coins className="h-4 w-4" />
                    <span>Personal rewards</span>
                  </div>
                </div>
                <div className="p-3 bg-orange-600 rounded-full">
                  <Coins className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 border-2 border-black">
            <TabsTrigger value="overview" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Revenue Overview
            </TabsTrigger>
            <TabsTrigger value="watchparty" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Watch Party Monetization
            </TabsTrigger>
            <TabsTrigger value="engagement" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Engagement Revenue
            </TabsTrigger>
            <TabsTrigger value="optimization" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Revenue Optimization
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-green-500" />
                    Single Space Revenue Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Creator Shop (Unified)</span>
                        <span className="font-bold text-green-600">$12,340</span>
                      </div>
                      <Progress value={50} className="mb-1" />
                      <p className="text-xs text-gray-600">50.2% of total revenue - integrated seamlessly</p>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Watch Party (Single Space)</span>
                        <span className="font-bold text-blue-600">$8,945</span>
                      </div>
                      <Progress value={36} className="mb-1" />
                      <p className="text-xs text-gray-600">36.4% - ALL 347 followers in one intimate space</p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Token Economy</span>
                        <span className="font-bold text-purple-600">$3,295</span>
                      </div>
                      <Progress value={13} className="mb-1" />
                      <p className="text-xs text-gray-600">13.4% - personal reward system</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    Single Space Advantage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg">
                    <h3 className="text-lg font-bold mb-4">Revenue Efficiency</h3>
                    <p className="text-4xl font-black text-black mb-2">24.3%</p>
                    <p className="text-sm text-gray-600 mb-4">Higher revenue vs multi-party models</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="p-3 bg-white rounded border">
                        <p className="font-semibold">Creator Focus</p>
                        <p className="text-green-600">98% efficiency</p>
                      </div>
                      <div className="p-3 bg-white rounded border">
                        <p className="font-semibold">Follower Intimacy</p>
                        <p className="text-blue-600">96% satisfaction</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="watchparty" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <Video className="h-12 w-12 mx-auto text-red-600 mb-3" />
                  <p className="text-2xl font-bold mb-1">1</p>
                  <p className="text-sm text-gray-600 mb-2">Personal Watch Party</p>
                  <Badge className="bg-green-600 text-white">Active & Profitable</Badge>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 mx-auto text-blue-600 mb-3" />
                  <p className="text-2xl font-bold mb-1">347</p>
                  <p className="text-sm text-gray-600 mb-2">Unified Viewers</p>
                  <Badge className="bg-blue-600 text-white">All Together</Badge>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-12 w-12 mx-auto text-green-600 mb-3" />
                  <p className="text-2xl font-bold mb-1">$289</p>
                  <p className="text-sm text-gray-600 mb-2">Revenue per Session</p>
                  <Badge className="bg-green-600 text-white">High Conversion</Badge>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Watch Party Revenue Streams
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Active Revenue Sources</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Gift className="h-4 w-4 text-green-600" />
                            <span className="font-medium">Live Gifts</span>
                          </div>
                          <span className="font-bold text-green-600">$5,670</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">63% of watch party revenue</p>
                      </div>

                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <ShoppingCart className="h-4 w-4 text-blue-600" />
                            <span className="font-medium">Shop Integration</span>
                          </div>
                          <span className="font-bold text-blue-600">$2,890</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">32% via live product showcases</p>
                      </div>

                      <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-purple-600" />
                            <span className="font-medium">Exclusive Access</span>
                          </div>
                          <span className="font-bold text-purple-600">$385</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">5% premium content fees</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Performance Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Gift Conversion Rate</span>
                        <div className="flex items-center gap-2">
                          <Progress value={67} className="w-20" />
                          <span className="font-bold text-green-600">67%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm">Shop Click-through</span>
                        <div className="flex items-center gap-2">
                          <Progress value={45} className="w-20" />
                          <span className="font-bold text-blue-600">45%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm">Session Engagement</span>
                        <div className="flex items-center gap-2">
                          <Progress value={89} className="w-20" />
                          <span className="font-bold text-purple-600">89%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm">Follower Retention</span>
                        <div className="flex items-center gap-2">
                          <Progress value={91} className="w-20" />
                          <span className="font-bold text-orange-600">91%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="engagement" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Personal Connection Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Intimacy-Driven Revenue</h4>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h5 className="font-medium text-red-800 mb-2">Personal Interactions</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Direct Messages Revenue:</span>
                          <span className="font-bold">$1,890</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Personal Shout-outs:</span>
                          <span className="font-bold">$2,340</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Exclusive Content Access:</span>
                          <span className="font-bold">$1,560</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-2">Community Building</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Group Activities:</span>
                          <span className="font-bold">$890</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fan Spotlights:</span>
                          <span className="font-bold">$670</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Community Challenges:</span>
                          <span className="font-bold">$445</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Engagement Quality Metrics</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Personal Connection Score</span>
                          <Badge className="bg-green-600 text-white">98%</Badge>
                        </div>
                        <Progress value={98} />
                        <p className="text-xs text-gray-600 mt-1">Followers feel personally connected to creator</p>
                      </div>

                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Response Rate</span>
                          <Badge className="bg-blue-600 text-white">94%</Badge>
                        </div>
                        <Progress value={94} />
                        <p className="text-xs text-gray-600 mt-1">Creator personally responds to followers</p>
                      </div>

                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Community Cohesion</span>
                          <Badge className="bg-purple-600 text-white">92%</Badge>
                        </div>
                        <Progress value={92} />
                        <p className="text-xs text-gray-600 mt-1">Followers interact with each other positively</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="optimization" className="space-y-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  Revenue Optimization Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-yellow-800">High Impact Optimizations</h3>
                      <Badge className="bg-yellow-600 text-white">+$4,580 potential</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded border border-green-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-green-800">Peak Hours Scheduling</h4>
                            <p className="text-sm text-green-600">Schedule watch parties during 7-9 PM for maximum engagement</p>
                          </div>
                          <Badge className="bg-green-600 text-white">+$1,890</Badge>
                        </div>
                      </div>

                      <div className="p-3 bg-blue-50 rounded border border-blue-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-blue-800">Exclusive Merchandise Drops</h4>
                            <p className="text-sm text-blue-600">Launch limited items during watch party sessions</p>
                          </div>
                          <Badge className="bg-blue-600 text-white">+$2,690</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border border-green-200 bg-green-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-green-800 mb-3">Single Space Benefits</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>✓ Creator focuses 100% attention on one space</li>
                          <li>✓ All followers feel equally valued</li>
                          <li>✓ Maximum personal connection achieved</li>
                          <li>✓ 24.3% higher revenue vs multi-party</li>
                          <li>✓ Zero creator overwhelm or burnout</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border border-purple-200 bg-purple-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-purple-800 mb-3">Revenue Projections</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Current Monthly:</span>
                            <span className="font-bold">$24,580</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Optimized Potential:</span>
                            <span className="font-bold text-purple-600">$32,850</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Growth Potential:</span>
                            <span className="font-bold text-green-600">+33.6%</span>
                          </div>
                        </div>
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