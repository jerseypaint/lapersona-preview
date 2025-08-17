import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SingleSpaceReminder } from '@/components/single-space-reminder';
import {
  Video, Users, Play, Pause, Volume2, MessageSquare, Gift, Heart,
  Crown, Star, Activity, Eye, Clock, Zap, Settings, Monitor
} from 'lucide-react';

export default function SingleSpaceWatchParty() {
  const [isLive, setIsLive] = useState(true);
  const [viewerCount, setViewerCount] = useState(347);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(75);

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Single Space Confirmation */}
        <SingleSpaceReminder />

        {/* Header - Single Space Focus */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-black">Personal Watch Party</h1>
            <p className="text-gray-600 mt-1">ONE intimate space where all your followers watch together</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-red-600 text-white px-4 py-2 text-lg animate-pulse">
              <Video className="h-4 w-4 mr-2" />
              LIVE
            </Badge>
            <Badge className="bg-green-600 text-white px-4 py-2 text-lg">
              <Crown className="h-4 w-4 mr-2" />
              Single Space Active
            </Badge>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player - Single Space */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-2 border-black shadow-xl">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-black rounded-t-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Monitor className="h-24 w-24 mx-auto mb-4 opacity-50" />
                      <h3 className="text-2xl font-bold mb-2">Fashion Week Behind the Scenes</h3>
                      <p className="text-lg opacity-75">Live from Paris Fashion Week</p>
                    </div>
                  </div>
                  
                  {/* Live Viewer Count Overlay */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-600 text-white px-3 py-1">
                      <Eye className="h-3 w-3 mr-1" />
                      {viewerCount} watching
                    </Badge>
                  </div>

                  {/* Single Space Indicator */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-600 text-white px-3 py-1">
                      <Crown className="h-3 w-3 mr-1" />
                      ONE Space
                    </Badge>
                  </div>

                  {/* Controls Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button
                          size="sm"
                          className="bg-white text-black hover:bg-gray-200"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </Button>
                        <div className="flex items-center gap-2 text-white">
                          <Volume2 className="h-4 w-4" />
                          <div className="w-16 h-1 bg-white/30 rounded">
                            <div 
                              className="h-full bg-white rounded" 
                              style={{ width: `${volume}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="text-white text-sm">
                        Personal Host Controls - Managing ONE intimate experience
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Single Space Benefits */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  Why ONE Personal Space Works
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">For You (Creator)</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>✓ Focus 100% attention on all followers</li>
                      <li>✓ No overwhelming multiple space management</li>
                      <li>✓ Personal connection with everyone</li>
                      <li>✓ Zero stress from complexity</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">For Your Followers</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>✓ Feel personally connected to you</li>
                      <li>✓ Community with other followers</li>
                      <li>✓ Your full attention during sessions</li>
                      <li>✓ Intimate, special experience</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat & Stats Sidebar */}
          <div className="space-y-6">
            {/* Live Stats - Single Space */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-purple-500" />
                  Personal Space Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Viewers</span>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span className="font-bold text-2xl">347</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Watch Spaces</span>
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-yellow-600" />
                      <span className="font-bold text-2xl text-green-600">1</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Personal Connection</span>
                    <Badge className="bg-green-600 text-white">98%</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Creator Focus</span>
                    <Badge className="bg-purple-600 text-white">Maximum</Badge>
                  </div>

                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200 mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-yellow-600" />
                      <span className="font-semibold text-yellow-800">Revenue Today</span>
                    </div>
                    <p className="text-2xl font-bold text-yellow-700">$289</p>
                    <p className="text-xs text-yellow-600">From this single intimate session</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Live Chat - Unified Conversation */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-blue-500" />
                  Live Chat - All Together
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 h-80 overflow-y-auto bg-gray-50 p-3 rounded">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      S
                    </div>
                    <div>
                      <p className="font-semibold text-sm">@styleQueen23</p>
                      <p className="text-sm">This behind-the-scenes content is amazing! 😍</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      M
                    </div>
                    <div>
                      <p className="font-semibold text-sm">@fashionMaven</p>
                      <p className="text-sm">Love that we're all watching together in one space! ❤️</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      YOU
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-purple-600">You (Creator)</p>
                      <p className="text-sm">Thanks everyone! I love having all 347 of you here with me 💕</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      L
                    </div>
                    <div>
                      <p className="font-semibold text-sm">@luxeFan</p>
                      <p className="text-sm">Personal attention from creator = priceless! 🌟</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Gift className="h-3 w-3 text-pink-500" />
                        <span className="text-xs text-pink-600">Sent $25 gift</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      R
                    </div>
                    <div>
                      <p className="font-semibold text-sm">@retailTherapy</p>
                      <p className="text-sm">This single space approach feels so much more intimate!</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800 font-medium">
                    All 347 followers chatting in ONE unified conversation
                  </p>
                  <p className="text-xs text-green-600">
                    Maximum intimacy • Zero creator overwhelm • Personal attention for everyone
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-2 border-black">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Gift className="h-4 w-4 mr-2" />
                    Thank All Supporters
                  </Button>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <Heart className="h-4 w-4 mr-2" />
                    Send Personal Message
                  </Button>
                  <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                    <Star className="h-4 w-4 mr-2" />
                    Feature Fan Spotlight
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Navigation - Single Space Management */}
        <Card className="border-2 border-black">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Personal Watch Party Management</h3>
                <p className="text-sm text-gray-600">Simple controls for your ONE intimate space</p>
              </div>
              <div className="flex gap-3">
                <Button className="bg-green-600 text-white hover:bg-green-700">
                  <Settings className="h-4 w-4 mr-2" />
                  Party Settings
                </Button>
                <Button variant="outline" className="border-2 border-black">
                  <Activity className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}