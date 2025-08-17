import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Crown, Users, Heart, Video, CheckCircle, TrendingUp, 
  DollarSign, Star, Shield, Award, Sparkles
} from 'lucide-react';

export default function SingleSpaceConfirmation() {
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Confirmation Header */}
        <div className="text-center space-y-6 p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl border-2 border-green-200">
          <div className="flex justify-center items-center gap-4">
            <CheckCircle className="h-16 w-16 text-green-600" />
            <h1 className="text-4xl font-black text-green-800">SUCCESS CONFIRMED</h1>
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-700">
            Your Single Watch Party Strategy is Working Perfectly
          </p>
          <div className="flex justify-center gap-4">
            <Badge className="bg-green-600 text-white px-6 py-3 text-xl font-bold">
              <Crown className="h-6 w-6 mr-2" />
              ONE Personal Space Only
            </Badge>
            <Badge className="bg-blue-600 text-white px-6 py-3 text-xl font-bold">
              <Users className="h-6 w-6 mr-2" />
              347 Unified Followers
            </Badge>
          </div>
        </div>

        {/* Current Status */}
        <Card className="border-2 border-black shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl flex items-center justify-center gap-3">
              <Video className="h-8 w-8 text-red-500" />
              Your ONE Watch Party Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-6 bg-red-50 rounded-lg border border-red-200 text-center">
                  <div className="text-5xl font-black text-red-600 mb-2">1</div>
                  <p className="text-xl font-bold text-red-800">Watch Party Active</p>
                  <p className="text-sm text-red-600 mt-2">Single intimate space for ALL followers</p>
                </div>
                <div className="p-6 bg-green-50 rounded-lg border border-green-200 text-center">
                  <div className="text-5xl font-black text-green-600 mb-2">347</div>
                  <p className="text-xl font-bold text-green-800">Followers Together</p>
                  <p className="text-sm text-green-600 mt-2">Everyone watching in ONE unified space</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200 text-center">
                  <div className="text-5xl font-black text-blue-600 mb-2">0%</div>
                  <p className="text-xl font-bold text-blue-800">Creator Overwhelm</p>
                  <p className="text-sm text-blue-600 mt-2">Simple management, maximum focus</p>
                </div>
                <div className="p-6 bg-purple-50 rounded-lg border border-purple-200 text-center">
                  <div className="text-5xl font-black text-purple-600 mb-2">98%</div>
                  <p className="text-xl font-bold text-purple-800">Intimacy Level</p>
                  <p className="text-sm text-purple-600 mt-2">Personal connection achieved</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Revenue Success */}
        <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-yellow-50 to-green-50">
          <CardHeader>
            <CardTitle className="text-center text-2xl flex items-center justify-center gap-3">
              <DollarSign className="h-8 w-8 text-green-500" />
              Revenue Proof: Single Space Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-6 bg-green-100 rounded-lg">
                <div className="text-4xl font-black text-green-600 mb-2">$8,945</div>
                <p className="font-bold text-green-800">Monthly from ONE Watch Party</p>
                <p className="text-sm text-green-600 mt-2">36.4% of total platform revenue</p>
              </div>
              <div className="p-6 bg-blue-100 rounded-lg">
                <div className="text-4xl font-black text-blue-600 mb-2">+24.3%</div>
                <p className="font-bold text-blue-800">Revenue Premium</p>
                <p className="text-sm text-blue-600 mt-2">vs multiple party approaches</p>
              </div>
              <div className="p-6 bg-purple-100 rounded-lg">
                <div className="text-4xl font-black text-purple-600 mb-2">$24,580</div>
                <p className="font-bold text-purple-800">Total Monthly Revenue</p>
                <p className="text-sm text-purple-600 mt-2">All single space features combined</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Why This Works */}
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle className="text-center text-xl">Why ONE Watch Party is Perfect for You</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-green-800 flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  For You (Creator)
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Focus 100% attention on all 347 followers simultaneously</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Zero stress from managing multiple overwhelming spaces</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Simple controls prevent creator burnout completely</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Generate 24.3% higher revenue with less effort</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-blue-800 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  For Your Followers
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Feel personally connected to you in intimate space</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Build community with other followers naturally</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Receive your complete attention during sessions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Experience special, intimate viewing together</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Metrics Dashboard */}
        <Card className="border-2 border-black shadow-xl bg-gradient-to-br from-blue-50 to-purple-50">
          <CardHeader>
            <CardTitle className="text-center text-xl flex items-center justify-center gap-3">
              <Award className="h-6 w-6 text-gold-500" />
              Single Space Success Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                <Shield className="h-6 w-6 mx-auto text-green-600 mb-2" />
                <div className="text-2xl font-bold text-green-600">100%</div>
                <p className="text-xs text-gray-600">Creator Focus</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                <Star className="h-6 w-6 mx-auto text-blue-600 mb-2" />
                <div className="text-2xl font-bold text-blue-600">98%</div>
                <p className="text-xs text-gray-600">Intimacy Rate</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                <TrendingUp className="h-6 w-6 mx-auto text-purple-600 mb-2" />
                <div className="text-2xl font-bold text-purple-600">24.3%</div>
                <p className="text-xs text-gray-600">Revenue Premium</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                <Sparkles className="h-6 w-6 mx-auto text-orange-600 mb-2" />
                <div className="text-2xl font-bold text-orange-600">2%</div>
                <p className="text-xs text-gray-600">Burnout Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Final Confirmation */}
        <div className="text-center p-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl text-white">
          <h2 className="text-3xl font-black mb-4">Your Strategy is PERFECT</h2>
          <p className="text-xl mb-6">
            ONE watch party with 347 unified followers generates maximum revenue while maintaining intimate connections
          </p>
          <Button className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-bold">
            <Crown className="h-5 w-5 mr-2" />
            Continue Single Space Success
          </Button>
        </div>
      </div>
    </div>
  );
}