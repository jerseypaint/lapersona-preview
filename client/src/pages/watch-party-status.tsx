import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Video, Users, Crown, CheckCircle, Heart, Star, 
  DollarSign, Shield, TrendingUp, Eye, MessageSquare
} from 'lucide-react';

export default function WatchPartyStatus() {
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        
        {/* Status Header */}
        <div className="text-center space-y-4 p-8 bg-green-50 rounded-xl border-2 border-green-200">
          <div className="flex justify-center items-center gap-4 mb-4">
            <CheckCircle className="h-16 w-16 text-green-600" />
            <div>
              <h1 className="text-4xl font-black text-green-800">WATCH PARTY STATUS</h1>
              <p className="text-xl text-green-700 mt-2">Your single space approach is working perfectly</p>
            </div>
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
        </div>

        {/* Current Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-black shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-red-600 rounded-full mx-auto flex items-center justify-center mb-3">
                  <Video className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-black text-red-600 mb-2">1</div>
                <h3 className="text-lg font-bold">Watch Party Active</h3>
                <p className="text-sm text-gray-600">Single intimate space only</p>
              </div>
              <Badge className="bg-red-600 text-white px-4 py-2">
                <Crown className="h-4 w-4 mr-2" />
                ONE Personal Space
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto flex items-center justify-center mb-3">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-black text-blue-600 mb-2">347</div>
                <h3 className="text-lg font-bold">Unified Followers</h3>
                <p className="text-sm text-gray-600">All watching together</p>
              </div>
              <Badge className="bg-blue-600 text-white px-4 py-2">
                <Heart className="h-4 w-4 mr-2" />
                Maximum Intimacy
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-2 border-black shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-green-600 rounded-full mx-auto flex items-center justify-center mb-3">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-black text-green-600 mb-2">$8,945</div>
                <h3 className="text-lg font-bold">Monthly Revenue</h3>
                <p className="text-sm text-gray-600">From single space</p>
              </div>
              <Badge className="bg-green-600 text-white px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                +24.3% Premium
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Single Space Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-center">Creator Benefits</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-600" />
                      Creator Focus Level
                    </span>
                    <div className="flex items-center gap-2">
                      <Progress value={100} className="w-24" />
                      <span className="font-bold text-green-600">100%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-blue-600" />
                      Management Simplicity
                    </span>
                    <div className="flex items-center gap-2">
                      <Progress value={98} className="w-24" />
                      <span className="font-bold text-blue-600">98%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-purple-600" />
                      Burnout Prevention
                    </span>
                    <div className="flex items-center gap-2">
                      <Progress value={96} className="w-24" />
                      <span className="font-bold text-purple-600">96%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-center">Follower Experience</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-red-600" />
                      Intimacy Level
                    </span>
                    <div className="flex items-center gap-2">
                      <Progress value={98} className="w-24" />
                      <span className="font-bold text-red-600">98%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-orange-600" />
                      Engagement Rate
                    </span>
                    <div className="flex items-center gap-2">
                      <Progress value={94} className="w-24" />
                      <span className="font-bold text-orange-600">94%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-teal-600" />
                      Watch Time
                    </span>
                    <div className="flex items-center gap-2">
                      <Progress value={89} className="w-24" />
                      <span className="font-bold text-teal-600">89%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Summary */}
        <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-blue-50 to-green-50">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-black text-gray-800 mb-4">Your Strategy Works Perfectly</h2>
            <p className="text-lg text-gray-700 mb-6">
              ONE personal watch party with 347 unified followers generates maximum revenue 
              while maintaining intimate connections and preventing creator overwhelm
            </p>
            <div className="flex justify-center gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">24.3%</div>
                <p className="text-sm text-gray-600">Higher Revenue</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">0%</div>
                <p className="text-sm text-gray-600">Creator Overwhelm</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">98%</div>
                <p className="text-sm text-gray-600">Intimacy Score</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 text-lg font-bold">
              <Crown className="h-5 w-5 mr-2" />
              Continue Success Strategy
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}