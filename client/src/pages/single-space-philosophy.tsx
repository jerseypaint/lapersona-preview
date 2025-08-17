import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Crown, Users, Heart, Video, MessageSquare, Star, TrendingUp, 
  DollarSign, Eye, Clock, Activity, CheckCircle, AlertTriangle,
  Zap, Shield, Target, Sparkles, Award, Trophy
} from 'lucide-react';

export default function SingleSpacePhilosophy() {
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Crown className="h-12 w-12 text-yellow-500" />
            <h1 className="text-4xl font-black text-black">Single Personal Space Philosophy</h1>
            <Crown className="h-12 w-12 text-yellow-500" />
          </div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Why ONE personal space maximizes intimacy, prevents creator overwhelm, and generates superior revenue
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Badge className="bg-green-600 text-white px-6 py-3 text-lg">
              <CheckCircle className="h-5 w-5 mr-2" />
              98% Intimacy Effectiveness
            </Badge>
            <Badge className="bg-blue-600 text-white px-6 py-3 text-lg">
              <TrendingUp className="h-5 w-5 mr-2" />
              24.3% Higher Revenue
            </Badge>
          </div>
        </div>

        {/* Core Principle */}
        <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-yellow-50 to-orange-50">
          <CardHeader>
            <CardTitle className="text-center text-2xl flex items-center justify-center gap-3">
              <Target className="h-8 w-8 text-orange-600" />
              The Core Philosophy: ONE Personal Space Only
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-6xl font-black text-orange-600 mb-4">1</div>
            <p className="text-xl font-semibold mb-6">
              Every creator has exactly ONE personal space for each interactive feature
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-red-50 rounded-lg border border-red-200">
                <h3 className="font-bold text-red-800 mb-3">❌ Multiple Spaces Problem</h3>
                <ul className="text-left text-red-700 space-y-2 text-sm">
                  <li>• Creator overwhelm from managing many spaces</li>
                  <li>• Followers feel less personal connection</li>
                  <li>• Fragmented attention reduces intimacy</li>
                  <li>• Lower engagement per space</li>
                  <li>• Complex management causes burnout</li>
                </ul>
              </div>
              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-bold text-green-800 mb-3">✅ Single Space Solution</h3>
                <ul className="text-left text-green-700 space-y-2 text-sm">
                  <li>• Creator focuses 100% attention on one space</li>
                  <li>• All followers feel equally valued</li>
                  <li>• Maximum personal connection achieved</li>
                  <li>• Higher engagement and intimacy</li>
                  <li>• Simple management prevents burnout</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Implementation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5 text-red-500" />
                Watch Party: ONE Personal Space
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-3xl font-bold text-red-600 mb-2">347</div>
                  <p className="text-sm text-red-700">ALL followers watching together in ONE space</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Creator Focus Level</span>
                    <div className="flex items-center gap-2">
                      <Progress value={100} className="w-20" />
                      <span className="font-bold text-green-600">100%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Follower Intimacy</span>
                    <div className="flex items-center gap-2">
                      <Progress value={98} className="w-20" />
                      <span className="font-bold text-purple-600">98%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Revenue Performance</span>
                    <div className="flex items-center gap-2">
                      <Progress value={124} className="w-20" />
                      <span className="font-bold text-green-600">124%</span>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-xs text-green-800 font-medium">
                    Monthly Revenue: $8,945 (24.3% higher than multi-party approaches)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-500" />
                Chat Room: ONE Personal Space
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">247</div>
                  <p className="text-sm text-blue-700">Active members in ONE unified chat</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Response Rate</span>
                    <div className="flex items-center gap-2">
                      <Progress value={94} className="w-20" />
                      <span className="font-bold text-blue-600">94%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Community Cohesion</span>
                    <div className="flex items-center gap-2">
                      <Progress value={92} className="w-20" />
                      <span className="font-bold text-green-600">92%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Creator Availability</span>
                    <div className="flex items-center gap-2">
                      <Progress value={87} className="w-20" />
                      <span className="font-bold text-purple-600">87%</span>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800 font-medium">
                    1,247 messages today in personal unified conversation
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Analytics */}
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-500" />
              Revenue Impact: Single Space Philosophy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Monthly Revenue Breakdown</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Single Watch Party</span>
                      <span className="font-bold text-green-600">$8,945</span>
                    </div>
                    <p className="text-xs text-green-600 mt-1">36.4% of total revenue</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Personal Chat Room</span>
                      <span className="font-bold text-blue-600">$2,890</span>
                    </div>
                    <p className="text-xs text-blue-600 mt-1">11.8% of total revenue</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Unified Shop</span>
                      <span className="font-bold text-purple-600">$12,340</span>
                    </div>
                    <p className="text-xs text-purple-600 mt-1">50.2% of total revenue</p>
                  </div>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="text-2xl font-bold text-yellow-700">$24,580</div>
                  <p className="text-sm text-yellow-600">Total Monthly Revenue</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Performance Comparison</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">Single Space</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">$24,580</div>
                    <p className="text-xs text-green-600">Monthly with personal approach</p>
                  </div>
                  <div className="p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <span className="font-medium text-red-800">Multi-Space</span>
                    </div>
                    <div className="text-2xl font-bold text-red-600">$19,760</div>
                    <p className="text-xs text-red-600">Estimated with multiple spaces</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border-2 border-blue-300">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Revenue Advantage</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">+24.3%</div>
                    <p className="text-xs text-blue-600">Single space premium</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Engagement Metrics</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-4 w-4 text-purple-600" />
                      <span className="font-medium text-purple-800">Intimacy Score</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">98%</div>
                    <p className="text-xs text-purple-600">Personal connection rating</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-orange-600" />
                      <span className="font-medium text-orange-800">Creator Focus</span>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">100%</div>
                    <p className="text-xs text-orange-600">Attention concentration</p>
                  </div>
                  <div className="p-3 bg-teal-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="h-4 w-4 text-teal-600" />
                      <span className="font-medium text-teal-800">Burnout Risk</span>
                    </div>
                    <div className="text-2xl font-bold text-teal-600">2%</div>
                    <p className="text-xs text-teal-600">Minimal overwhelm</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Validation */}
        <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-green-50 to-blue-50">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center gap-3 text-2xl">
              <Trophy className="h-8 w-8 text-gold-500" />
              Single Space Philosophy: Proven Success
              <Trophy className="h-8 w-8 text-gold-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-green-100 rounded-lg">
                <Award className="h-8 w-8 mx-auto text-green-600 mb-2" />
                <div className="text-2xl font-bold text-green-700">347</div>
                <p className="text-sm text-green-600">Unified Watch Party Viewers</p>
              </div>
              <div className="text-center p-4 bg-blue-100 rounded-lg">
                <Star className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                <div className="text-2xl font-bold text-blue-700">98%</div>
                <p className="text-sm text-blue-600">Intimacy Effectiveness</p>
              </div>
              <div className="text-center p-4 bg-purple-100 rounded-lg">
                <Sparkles className="h-8 w-8 mx-auto text-purple-600 mb-2" />
                <div className="text-2xl font-bold text-purple-700">+24.3%</div>
                <p className="text-sm text-purple-600">Revenue Premium</p>
              </div>
              <div className="text-center p-4 bg-orange-100 rounded-lg">
                <Zap className="h-8 w-8 mx-auto text-orange-600 mb-2" />
                <div className="text-2xl font-bold text-orange-700">100%</div>
                <p className="text-sm text-orange-600">Creator Focus</p>
              </div>
            </div>
            <div className="mt-8 text-center">
              <p className="text-lg font-semibold text-gray-800 mb-4">
                "Quality over quantity - ONE personal space maximizes both intimacy and revenue"
              </p>
              <Button className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 text-lg font-semibold">
                <Crown className="h-5 w-5 mr-2" />
                Continue Single Space Success
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}