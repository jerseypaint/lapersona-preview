import { useState } from "react";
import { useAppMode } from "@/contexts/AppModeContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  User, UserCheck, ShieldCheck, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, Plus, Edit, Camera, Video, Image,
  Sparkles, TrendingUp, Star, Eye, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy,
  BarChart3, Activity, Briefcase, Clock, Play,
  Database, Lock, Gift, CreditCard, Store,
  Headphones, Coffee, Monitor, Bell, Search,
  Filter, Flag, Ban, AlertTriangle, CheckCircle
} from "lucide-react";

// Mock data for demonstration
const creatorData = {
  username: "fashionista_alex",
  displayName: "Alexandra Chen",
  bio: "Fashion content creator, stylist, and entrepreneur. Sharing daily outfit inspiration and style tips.",
  profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=400&h=400&fit=crop&crop=face",
  coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop",
  isVerified: true,
  category: "Fashion & Style",
  followerCount: 847263,
  followingCount: 892,
  postCount: 2847,
  totalRevenue: 125847,
  monthlyRevenue: 12847,
  tokenPrice: 0.0234,
  tokenHolders: 4892,
  engagementRate: 8.4,
  avgViewTime: "5:23"
};

export default function ModeAwareCreatorProfile() {
  const { mode, setMode, isCreatorMode, isSubscriberMode, isAdminMode } = useAppMode();
  const [selectedTab, setSelectedTab] = useState("overview");

  // Creator Mode - Business Dashboard View
  const CreatorModeContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-purple-50 to-pink-50 min-h-screen">
      {/* Creator Business Header */}
      <div className="bg-white border-2 border-purple-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-4 border-purple-600">
              <AvatarImage src={creatorData.profileImage} />
              <AvatarFallback>AC</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-black">{creatorData.displayName}</h1>
                <Badge className="bg-purple-600 text-white">Creator Business Mode</Badge>
                <Verified className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-gray-600">@{creatorData.username}</p>
              <p className="text-black mt-2">Revenue Dashboard & Business Management</p>
            </div>
          </div>
          <Button className="bg-purple-600 text-white hover:bg-purple-700">
            <Settings className="h-4 w-4 mr-2" />
            Business Settings
          </Button>
        </div>

        {/* Business Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-6 rounded-xl border border-green-200">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-700">${creatorData.monthlyRevenue.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Monthly Revenue</div>
              </div>
            </div>
            <div className="text-green-600 text-sm">↗ +23.4% from last month</div>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-6 rounded-xl border border-blue-200">
            <div className="flex items-center gap-3 mb-2">
              <Users className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-blue-700">{creatorData.followerCount.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Subscribers</div>
              </div>
            </div>
            <div className="text-blue-600 text-sm">↗ +1,247 this week</div>
          </div>

          <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-xl border border-orange-200">
            <div className="flex items-center gap-3 mb-2">
              <BarChart3 className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold text-orange-700">{creatorData.engagementRate}%</div>
                <div className="text-sm text-gray-600">Engagement Rate</div>
              </div>
            </div>
            <div className="text-orange-600 text-sm">↗ Above industry avg</div>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-6 rounded-xl border border-purple-200">
            <div className="flex items-center gap-3 mb-2">
              <Coins className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold text-purple-700">${creatorData.tokenPrice}</div>
                <div className="text-sm text-gray-600">Token Price</div>
              </div>
            </div>
            <div className="text-purple-600 text-sm">↗ +5.7% today</div>
          </div>
        </div>
      </div>

      {/* Creator Business Tools */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="bg-white border-2 border-purple-200 mb-6">
          <TabsTrigger value="overview">Business Overview</TabsTrigger>
          <TabsTrigger value="content">Content Studio</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Analytics</TabsTrigger>
          <TabsTrigger value="audience">Audience Manager</TabsTrigger>
          <TabsTrigger value="monetization">Monetization</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-600">
                  <TrendingUp className="h-5 w-5" />
                  Performance Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Revenue Growth</span>
                      <span className="font-medium">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Subscriber Growth</span>
                      <span className="font-medium">93%</span>
                    </div>
                    <Progress value={93} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Content Performance</span>
                      <span className="font-medium">76%</span>
                    </div>
                    <Progress value={76} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-600">
                  <Briefcase className="h-5 w-5" />
                  Business Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Video className="h-4 w-4 mr-2" />
                    Create Content
                  </Button>
                  <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Audience
                  </Button>
                  <Button className="w-full bg-orange-600 text-white hover:bg-orange-700">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Optimize Revenue
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="content">
          <Card className="bg-white border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-600">Professional Content Creation Studio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="p-6 h-auto bg-purple-600 text-white hover:bg-purple-700">
                  <div className="text-center">
                    <Camera className="h-8 w-8 mx-auto mb-2" />
                    <div className="font-medium">Photo Studio</div>
                    <div className="text-sm opacity-90">Professional photo editing</div>
                  </div>
                </Button>
                <Button className="p-6 h-auto bg-blue-600 text-white hover:bg-blue-700">
                  <div className="text-center">
                    <Video className="h-8 w-8 mx-auto mb-2" />
                    <div className="font-medium">Video Studio</div>
                    <div className="text-sm opacity-90">Advanced video production</div>
                  </div>
                </Button>
                <Button className="p-6 h-auto bg-green-600 text-white hover:bg-green-700">
                  <div className="text-center">
                    <Sparkles className="h-8 w-8 mx-auto mb-2" />
                    <div className="font-medium">AI Enhancement</div>
                    <div className="text-sm opacity-90">Automated optimization</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue">
          <Card className="bg-white border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-600">Revenue Analytics & Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <div className="text-lg font-bold text-green-700">$8,400</div>
                    <div className="text-sm text-gray-600">Subscription Revenue</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <div className="text-lg font-bold text-blue-700">$2,847</div>
                    <div className="text-sm text-gray-600">Tips & Donations</div>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                    <div className="text-lg font-bold text-orange-700">$1,600</div>
                    <div className="text-sm text-gray-600">Merchandise Sales</div>
                  </div>
                </div>
                <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Advanced Revenue Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience">
          <Card className="bg-white border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-600">Professional Audience Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button className="p-4 h-auto bg-blue-600 text-white hover:bg-blue-700">
                    <div className="text-center">
                      <Users className="h-6 w-6 mx-auto mb-2" />
                      <div>Subscriber Analytics</div>
                    </div>
                  </Button>
                  <Button className="p-4 h-auto bg-purple-600 text-white hover:bg-purple-700">
                    <div className="text-center">
                      <MessageCircle className="h-6 w-6 mx-auto mb-2" />
                      <div>Engagement Manager</div>
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monetization">
          <Card className="bg-white border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-600">Monetization Hub</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button className="p-4 h-auto bg-green-600 text-white hover:bg-green-700">
                  <div className="text-center">
                    <Coins className="h-6 w-6 mx-auto mb-2" />
                    <div>Creator Tokens</div>
                  </div>
                </Button>
                <Button className="p-4 h-auto bg-blue-600 text-white hover:bg-blue-700">
                  <div className="text-center">
                    <CreditCard className="h-6 w-6 mx-auto mb-2" />
                    <div>Subscriptions</div>
                  </div>
                </Button>
                <Button className="p-4 h-auto bg-purple-600 text-white hover:bg-purple-700">
                  <div className="text-center">
                    <Store className="h-6 w-6 mx-auto mb-2" />
                    <div>Merchandise</div>
                  </div>
                </Button>
                <Button className="p-4 h-auto bg-orange-600 text-white hover:bg-orange-700">
                  <div className="text-center">
                    <Gift className="h-6 w-6 mx-auto mb-2" />
                    <div>Virtual Gifts</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  // Subscriber Mode - Fan Experience View
  const SubscriberModeContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen">
      {/* Subscriber Experience Header */}
      <div className="bg-white border-2 border-blue-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-4 border-blue-600">
              <AvatarImage src={creatorData.profileImage} />
              <AvatarFallback>AC</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-black">{creatorData.displayName}</h1>
                <Badge className="bg-blue-600 text-white">Subscriber Experience</Badge>
                <Verified className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-gray-600">@{creatorData.username}</p>
              <p className="text-black mt-2">Fashion Content Creator & Style Influencer</p>
            </div>
          </div>
          <div className="space-y-2">
            <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
              <Heart className="h-4 w-4 mr-2" />
              Following
            </Button>
            <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Button>
          </div>
        </div>

        {/* Subscriber Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-6 rounded-xl border border-blue-200">
            <div className="text-center">
              <Video className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-700">{creatorData.postCount.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Videos to Watch</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-6 rounded-xl border border-purple-200">
            <div className="text-center">
              <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-700">{creatorData.avgViewTime}</div>
              <div className="text-sm text-gray-600">Avg Watch Time</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-6 rounded-xl border border-green-200">
            <div className="text-center">
              <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-700">{creatorData.followerCount.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Fellow Subscribers</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-xl border border-orange-200">
            <div className="text-center">
              <Star className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-700">VIP</div>
              <div className="text-sm text-gray-600">Membership Status</div>
            </div>
          </div>
        </div>
      </div>

      {/* Subscriber Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="bg-white border-2 border-blue-200 mb-6">
          <TabsTrigger value="content">Latest Content</TabsTrigger>
          <TabsTrigger value="live">Live & Exclusive</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
          <TabsTrigger value="shop">Creator Shop</TabsTrigger>
          <TabsTrigger value="support">Support Creator</TabsTrigger>
        </TabsList>

        <TabsContent value="content">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="bg-white border-2 border-blue-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-cyan-100 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-12 w-12 text-blue-600" />
                  </div>
                  <Badge className="absolute top-2 left-2 bg-red-500 text-white">LIVE</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-black mb-2">Summer Fashion Haul #{i}</h3>
                  <p className="text-gray-600 text-sm mb-3">Trying on the latest summer pieces!</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-gray-600">
                      <span className="flex items-center gap-1 text-sm">
                        <Eye className="h-4 w-4" />
                        {(Math.random() * 50 + 10).toFixed(1)}K
                      </span>
                      <span className="flex items-center gap-1 text-sm">
                        <Heart className="h-4 w-4" />
                        {(Math.random() * 5 + 1).toFixed(1)}K
                      </span>
                    </div>
                    <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      Watch
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="live">
          <Card className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-500 font-bold text-lg">LIVE</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">Exclusive VIP Live Stream</h2>
                  <p className="text-red-100">Behind-the-scenes content creation session</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Button className="bg-white text-red-500 hover:bg-red-50 font-bold">
                  🎥 Join Live Stream
                </Button>
                <Button className="bg-red-400 text-white hover:bg-red-300 font-bold">
                  💝 Send Virtual Gift
                </Button>
                <Button className="bg-purple-600 text-white hover:bg-purple-700 font-bold">
                  💬 Join Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="community">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-600">Community Chat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="font-medium text-blue-700">Sarah_Style_123</div>
                    <div className="text-sm text-gray-600">Love today's outfit inspiration! 💕</div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="font-medium text-purple-700">FashionFan_Emma</div>
                    <div className="text-sm text-gray-600">Where did you get that jacket?</div>
                  </div>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Join Chat Room
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-600">Watch Party</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-lg">
                    <h3 className="font-bold text-purple-700 mb-2">Fashion Week Highlights</h3>
                    <p className="text-sm text-gray-600 mb-3">34 subscribers watching together</p>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      🍿 Join Watch Party
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="shop">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Summer Collection Tee", price: "$29.99", image: "👕" },
              { name: "Style Guide eBook", price: "$19.99", image: "📚" },
              { name: "Signature Fragrance", price: "$89.99", image: "🌸" },
              { name: "Fashion Accessories Kit", price: "$49.99", image: "💍" }
            ].map((product, i) => (
              <Card key={i} className="bg-white border-2 border-blue-200">
                <CardContent className="p-4">
                  <div className="text-4xl text-center mb-3">{product.image}</div>
                  <h3 className="font-bold text-black mb-2">{product.name}</h3>
                  <div className="text-xl font-bold text-blue-600 mb-3">{product.price}</div>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="support">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-green-100 to-emerald-100 border-2 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-600">Send Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <Button className="bg-green-600 text-white hover:bg-green-700">$5</Button>
                    <Button className="bg-green-600 text-white hover:bg-green-700">$10</Button>
                    <Button className="bg-green-600 text-white hover:bg-green-700">$25</Button>
                  </div>
                  <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                    <Heart className="h-4 w-4 mr-2" />
                    Send Custom Tip
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="text-purple-600">Buy Creator Tokens</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">${creatorData.tokenPrice}</div>
                    <div className="text-sm text-gray-600">per ALEX token</div>
                  </div>
                  <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Coins className="h-4 w-4 mr-2" />
                    Buy Tokens
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-100 to-cyan-100 border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-600">VIP Membership</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">$9.99</div>
                    <div className="text-sm text-gray-600">per month</div>
                  </div>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to VIP
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );

  // Admin Mode - System Management View
  const AdminModeContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-red-50 to-orange-50 min-h-screen">
      {/* Admin Control Header */}
      <div className="bg-white border-2 border-red-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-4 border-red-600">
              <AvatarImage src={creatorData.profileImage} />
              <AvatarFallback>AC</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-black">{creatorData.displayName}</h1>
                <Badge className="bg-red-600 text-white">Admin Control Panel</Badge>
                <ShieldCheck className="h-6 w-6 text-red-600" />
              </div>
              <p className="text-gray-600">@{creatorData.username}</p>
              <p className="text-black mt-2">System Administration & Content Moderation</p>
            </div>
          </div>
          <Button className="bg-red-600 text-white hover:bg-red-700">
            <Shield className="h-4 w-4 mr-2" />
            Admin Settings
          </Button>
        </div>

        {/* Admin System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-red-100 to-pink-100 p-6 rounded-xl border border-red-200">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-red-700">23</div>
                <div className="text-sm text-gray-600">Pending Reports</div>
              </div>
            </div>
            <div className="text-red-600 text-sm">Requires attention</div>
          </div>

          <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-xl border border-orange-200">
            <div className="flex items-center gap-3 mb-2">
              <Users className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold text-orange-700">1.2M</div>
                <div className="text-sm text-gray-600">Total Users</div>
              </div>
            </div>
            <div className="text-orange-600 text-sm">Platform-wide</div>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-indigo-100 p-6 rounded-xl border border-purple-200">
            <div className="flex items-center gap-3 mb-2">
              <Database className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold text-purple-700">847K</div>
                <div className="text-sm text-gray-600">Active Creators</div>
              </div>
            </div>
            <div className="text-purple-600 text-sm">Content creators</div>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-6 rounded-xl border border-green-200">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-700">99.2%</div>
                <div className="text-sm text-gray-600">System Health</div>
              </div>
            </div>
            <div className="text-green-600 text-sm">All systems operational</div>
          </div>
        </div>
      </div>

      {/* Admin Control Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="bg-white border-2 border-red-200 mb-6">
          <TabsTrigger value="moderation">Content Moderation</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="analytics">Platform Analytics</TabsTrigger>
          <TabsTrigger value="system">System Controls</TabsTrigger>
          <TabsTrigger value="reports">Reports & Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="moderation">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white border-2 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">Pending Content Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { user: "@fashion_rebel", type: "Video", reason: "Inappropriate content", severity: "High" },
                    { user: "@style_guru_22", type: "Comment", reason: "Spam", severity: "Medium" },
                    { user: "@trendy_teen", type: "Post", reason: "Copyright claim", severity: "High" }
                  ].map((item, i) => (
                    <div key={i} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">{item.user}</div>
                        <Badge className={item.severity === 'High' ? 'bg-red-600 text-white' : 'bg-orange-600 text-white'}>
                          {item.severity}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        {item.type} • {item.reason}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">
                          <Ban className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                        <Button size="sm" variant="outline" className="border-gray-300">
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">Moderation Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full bg-red-600 text-white hover:bg-red-700">
                    <Shield className="h-4 w-4 mr-2" />
                    Auto-Moderation Settings
                  </Button>
                  <Button className="w-full bg-orange-600 text-white hover:bg-orange-700">
                    <Flag className="h-4 w-4 mr-2" />
                    Content Guidelines
                  </Button>
                  <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                    <Database className="h-4 w-4 mr-2" />
                    Banned Content Database
                  </Button>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <Search className="h-4 w-4 mr-2" />
                    Content Search & Filter
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users">
          <Card className="bg-white border-2 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">User Management Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Button className="p-4 h-auto bg-blue-600 text-white hover:bg-blue-700">
                    <div className="text-center">
                      <Users className="h-6 w-6 mx-auto mb-2" />
                      <div>User Accounts</div>
                      <div className="text-sm opacity-90">1.2M active</div>
                    </div>
                  </Button>
                  <Button className="p-4 h-auto bg-purple-600 text-white hover:bg-purple-700">
                    <div className="text-center">
                      <Crown className="h-6 w-6 mx-auto mb-2" />
                      <div>Creator Profiles</div>
                      <div className="text-sm opacity-90">847K creators</div>
                    </div>
                  </Button>
                  <Button className="p-4 h-auto bg-orange-600 text-white hover:bg-orange-700">
                    <div className="text-center">
                      <Ban className="h-6 w-6 mx-auto mb-2" />
                      <div>Suspended Users</div>
                      <div className="text-sm opacity-90">2.3K banned</div>
                    </div>
                  </Button>
                  <Button className="p-4 h-auto bg-green-600 text-white hover:bg-green-700">
                    <div className="text-center">
                      <Verified className="h-6 w-6 mx-auto mb-2" />
                      <div>Verified Accounts</div>
                      <div className="text-sm opacity-90">12K verified</div>
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="bg-white border-2 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Platform Analytics & Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="h-8 w-8 text-blue-600" />
                    <div>
                      <div className="text-2xl font-bold text-blue-700">2.8M</div>
                      <div className="text-sm text-gray-600">Daily Active Users</div>
                    </div>
                  </div>
                  <div className="text-blue-600 text-sm">↗ +12.4% vs last week</div>
                </div>

                <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                    <div>
                      <div className="text-2xl font-bold text-green-700">$2.1M</div>
                      <div className="text-sm text-gray-600">Daily Revenue</div>
                    </div>
                  </div>
                  <div className="text-green-600 text-sm">↗ +8.7% vs last month</div>
                </div>

                <div className="bg-purple-50 border border-purple-200 p-6 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Video className="h-8 w-8 text-purple-600" />
                    <div>
                      <div className="text-2xl font-bold text-purple-700">847K</div>
                      <div className="text-sm text-gray-600">Content Uploads</div>
                    </div>
                  </div>
                  <div className="text-purple-600 text-sm">↗ +15.2% vs yesterday</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card className="bg-white border-2 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">System Administration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button className="p-4 h-auto bg-gray-800 text-white hover:bg-gray-700">
                  <div className="text-center">
                    <Database className="h-6 w-6 mx-auto mb-2" />
                    <div>Database</div>
                    <div className="text-sm opacity-90">Monitor</div>
                  </div>
                </Button>
                <Button className="p-4 h-auto bg-blue-600 text-white hover:bg-blue-700">
                  <div className="text-center">
                    <Monitor className="h-6 w-6 mx-auto mb-2" />
                    <div>Servers</div>
                    <div className="text-sm opacity-90">99.2% uptime</div>
                  </div>
                </Button>
                <Button className="p-4 h-auto bg-green-600 text-white hover:bg-green-700">
                  <div className="text-center">
                    <Activity className="h-6 w-6 mx-auto mb-2" />
                    <div>Performance</div>
                    <div className="text-sm opacity-90">Excellent</div>
                  </div>
                </Button>
                <Button className="p-4 h-auto bg-red-600 text-white hover:bg-red-700">
                  <div className="text-center">
                    <Lock className="h-6 w-6 mx-auto mb-2" />
                    <div>Security</div>
                    <div className="text-sm opacity-90">All secure</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card className="bg-white border-2 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">System Reports & Activity Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="p-4 h-auto bg-orange-600 text-white hover:bg-orange-700">
                    <div className="text-center">
                      <AlertTriangle className="h-6 w-6 mx-auto mb-2" />
                      <div>Error Reports</div>
                      <div className="text-sm opacity-90">23 new</div>
                    </div>
                  </Button>
                  <Button className="p-4 h-auto bg-purple-600 text-white hover:bg-purple-700">
                    <div className="text-center">
                      <Activity className="h-6 w-6 mx-auto mb-2" />
                      <div>Activity Logs</div>
                      <div className="text-sm opacity-90">Real-time</div>
                    </div>
                  </Button>
                  <Button className="p-4 h-auto bg-blue-600 text-white hover:bg-blue-700">
                    <div className="text-center">
                      <BarChart3 className="h-6 w-6 mx-auto mb-2" />
                      <div>Usage Reports</div>
                      <div className="text-sm opacity-90">Daily/Weekly</div>
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Mode Selection Header */}
      <div className="bg-gray-50 border-b-2 border-black p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-black mb-4">Creator Profile - Mode Demonstration</h1>
            <p className="text-gray-600 text-lg mb-6">
              Experience how the same creator profile adapts completely based on your role and perspective
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-6">
            <Button
              onClick={() => setMode('creator')}
              className={`flex items-center gap-2 px-6 py-3 font-medium ${
                isCreatorMode 
                  ? 'bg-purple-600 text-white hover:bg-purple-700' 
                  : 'bg-white text-purple-600 border-2 border-purple-600 hover:bg-purple-50'
              }`}
            >
              <User className="h-5 w-5" />
              Creator Mode
              {isCreatorMode && <Badge className="bg-white text-purple-600 ml-2">Active</Badge>}
            </Button>

            <Button
              onClick={() => setMode('subscriber')}
              className={`flex items-center gap-2 px-6 py-3 font-medium ${
                isSubscriberMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50'
              }`}
            >
              <UserCheck className="h-5 w-5" />
              Subscriber Mode
              {isSubscriberMode && <Badge className="bg-white text-blue-600 ml-2">Active</Badge>}
            </Button>

            <Button
              onClick={() => setMode('admin')}
              className={`flex items-center gap-2 px-6 py-3 font-medium ${
                isAdminMode 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
              }`}
            >
              <ShieldCheck className="h-5 w-5" />
              Admin Mode
              {isAdminMode && <Badge className="bg-white text-red-600 ml-2">Active</Badge>}
            </Button>
          </div>

          <div className="text-center">
            <Card className="inline-block bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {isCreatorMode && <User className="h-5 w-5 text-purple-600" />}
                    {isSubscriberMode && <UserCheck className="h-5 w-5 text-blue-600" />}
                    {isAdminMode && <ShieldCheck className="h-5 w-5 text-red-600" />}
                    <span className="font-medium text-black">
                      Currently viewing as: {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </span>
                  </div>
                  <Badge 
                    className={`${
                      isCreatorMode ? 'bg-purple-100 text-purple-800' :
                      isSubscriberMode ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}
                  >
                    {isCreatorMode && 'Business Management Interface'}
                    {isSubscriberMode && 'Fan Experience Interface'}
                    {isAdminMode && 'Administrative Control Interface'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Mode-Specific Content */}
      <div className="p-6">
        {isCreatorMode && <CreatorModeContent />}
        {isSubscriberMode && <SubscriberModeContent />}
        {isAdminMode && <AdminModeContent />}
      </div>
    </div>
  );
}