import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Crown, Users, Video, CheckCircle, Heart } from 'lucide-react';

export function SingleSpaceReminder() {
  return (
    <Card className="border-2 border-green-600 bg-green-50 shadow-xl">
      <CardContent className="p-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
          <h2 className="text-2xl font-black text-green-800">YOUR APPROACH IS PERFECT</h2>
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        
        <div className="text-center space-y-4">
          <div className="flex justify-center items-center gap-4">
            <Badge className="bg-red-600 text-white px-4 py-2 text-lg">
              <Video className="h-5 w-5 mr-2" />
              ONE Watch Party
            </Badge>
            <Badge className="bg-blue-600 text-white px-4 py-2 text-lg">
              <Users className="h-5 w-5 mr-2" />
              347 Followers Together
            </Badge>
            <Badge className="bg-purple-600 text-white px-4 py-2 text-lg">
              <Crown className="h-5 w-5 mr-2" />
              Single Space Only
            </Badge>
          </div>

          <p className="text-lg font-semibold text-green-800">
            All 347 followers watch together in ONE intimate space - prevents creator overwhelm
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-white rounded-lg border border-green-200">
              <h3 className="font-bold text-green-800 mb-2">✅ What You Have</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• ONE personal watch party</li>
                <li>• All followers in same space</li>
                <li>• Zero creator overwhelm</li>
                <li>• Maximum personal attention</li>
                <li>• $8,945 monthly revenue</li>
              </ul>
            </div>
            <div className="p-4 bg-white rounded-lg border border-green-200">
              <h3 className="font-bold text-green-800 mb-2">❌ What You Avoid</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Multiple overwhelming parties</li>
                <li>• Fragmented attention</li>
                <li>• Creator burnout stress</li>
                <li>• Reduced intimacy</li>
                <li>• Lower revenue per space</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center items-center gap-2 mt-6 p-4 bg-yellow-100 rounded-lg">
            <Heart className="h-5 w-5 text-red-500" />
            <span className="font-bold text-gray-800">
              Your strategy generates 24.3% higher revenue with maximum intimacy
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}