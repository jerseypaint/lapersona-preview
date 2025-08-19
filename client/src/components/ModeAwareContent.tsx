import { useAppMode } from "@/contexts/AppModeContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  UserCheck, 
  ShieldCheck, 
  Settings, 
  PlusCircle, 
  BarChart3, 
  Users, 
  Heart, 
  MessageCircle,
  Star,
  TrendingUp,
  Shield,
  FileText,
  Database
} from "lucide-react";

interface ModeAwareContentProps {
  title: string;
  description?: string;
}

export function ModeAwareContent({ title, description }: ModeAwareContentProps) {
  const { mode, isCreatorMode, isSubscriberMode, isAdminMode } = useAppMode();

  const getCreatorContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-3xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-purple-600 text-white px-6 py-3 rounded-full mb-4">
          <User className="h-6 w-6" />
          <span className="font-bold text-lg">Creator Studio</span>
        </div>
        <h2 className="text-3xl font-bold text-black mb-2">Your Creative Dashboard</h2>
        <p className="text-gray-600 text-lg">Build, monetize, and grow your creative empire</p>
      </div>
      
      {/* Revenue Overview */}
      <div className="bg-white rounded-2xl p-6 border-2 border-purple-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-purple-600" />
          Revenue Overview - This Month
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">$8,247</div>
            <div className="text-gray-600">Total Earnings</div>
            <div className="text-green-600 text-sm">+24.3% from last month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">2.8K</div>
            <div className="text-gray-600">Subscribers</div>
            <div className="text-green-600 text-sm">+187 this week</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">47</div>
            <div className="text-gray-600">Posts Created</div>
            <div className="text-green-600 text-sm">+12 this week</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600">89.2%</div>
            <div className="text-gray-600">Engagement Rate</div>
            <div className="text-green-600 text-sm">Above average</div>
          </div>
        </div>
      </div>
      
      {/* Creator Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-purple-500 to-purple-700 text-white border-0 shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-white">
              <PlusCircle className="h-6 w-6" />
              Create Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-purple-100 mb-4">Studio-quality content creation tools</p>
            <Button className="w-full bg-white text-purple-600 hover:bg-purple-50 font-bold">
              Open Studio
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-white">
              <BarChart3 className="h-6 w-6" />
              Analytics Hub
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-100 mb-4">Deep insights and performance metrics</p>
            <Button className="w-full bg-white text-green-600 hover:bg-green-50 font-bold">
              View Analytics
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0 shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-white">
              <Users className="h-6 w-6" />
              Fan Community
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-100 mb-4">Engage with your loyal followers</p>
            <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold">
              Manage Fans
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0 shadow-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-white">
              <Star className="h-6 w-6" />
              Monetization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-orange-100 mb-4">Multiple revenue streams and tools</p>
            <Button className="w-full bg-white text-orange-600 hover:bg-orange-50 font-bold">
              Earn More
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 border-2 border-purple-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
              <PlusCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-medium text-black">New Fashion Haul Video</div>
              <div className="text-gray-600">Published 2 hours ago • 847 views already</div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-medium text-black">Subscriber Milestone Reached</div>
              <div className="text-gray-600">Hit 2.8K subscribers • +5% growth this week</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const getSubscriberContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-3xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-full mb-4">
          <UserCheck className="h-6 w-6" />
          <span className="font-bold text-lg">Subscriber Feed</span>
        </div>
        <h2 className="text-3xl font-bold text-black mb-2">Discover Amazing Content</h2>
        <p className="text-gray-600 text-lg">Follow your favorite creators and explore exclusive content</p>
      </div>

      {/* Live Content Feed */}
      <div className="bg-white rounded-2xl p-6 border-2 border-blue-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-blue-600" />
          Live Content Feed
        </h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-pink-200">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              FA
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-black">@fashionista_alex</span>
                <Badge className="bg-red-500 text-white animate-pulse">LIVE</Badge>
                <span className="text-sm text-gray-500">2.3K watching</span>
              </div>
              <p className="text-gray-700 mb-2">Just dropped my Summer Fashion Haul! 🌸 What do you think of these pieces?</p>
              <div className="flex gap-2">
                <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white">Join Live Chat</Button>
                <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white">Send Gift</Button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              SG
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-black">@style_guru_sam</span>
                <Badge className="bg-blue-100 text-blue-800">2 hours ago</Badge>
                <span className="text-sm text-gray-500">847 likes</span>
              </div>
              <p className="text-gray-700 mb-2">Exclusive styling tips for my subscribers! Swipe to see the transformation 📸</p>
              <div className="flex gap-2">
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">View Post</Button>
                <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-white">Save</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Your Subscriptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border-2 border-blue-200 shadow-lg">
          <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
            <Heart className="h-5 w-5 text-pink-600" />
            Your Subscriptions
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-pink-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  FA
                </div>
                <div>
                  <div className="font-medium text-black">@fashionista_alex</div>
                  <div className="text-sm text-gray-600">Fashion & Lifestyle</div>
                </div>
              </div>
              <Badge className="bg-pink-500 text-white">Premium</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  SG
                </div>
                <div>
                  <div className="font-medium text-black">@style_guru_sam</div>
                  <div className="text-sm text-gray-600">Style Transformation</div>
                </div>
              </div>
              <Badge className="bg-blue-500 text-white">VIP</Badge>
            </div>
          </div>
          <Button className="w-full mt-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600">
            Discover More Creators
          </Button>
        </div>

        <div className="bg-white rounded-2xl p-6 border-2 border-blue-200 shadow-lg">
          <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-600" />
            Exclusive Perks
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
              <div className="font-medium text-black mb-2">Early Access Pass</div>
              <p className="text-sm text-gray-600 mb-3">Get 24-hour early access to all new content from your subscribed creators</p>
              <Badge className="bg-yellow-500 text-white">Active</Badge>
            </div>
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
              <div className="font-medium text-black mb-2">Chat Room Access</div>
              <p className="text-sm text-gray-600 mb-3">Join exclusive subscriber-only chat rooms and Q&A sessions</p>
              <Badge className="bg-green-500 text-white">Available</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Trending & Recommended */}
      <div className="bg-white rounded-2xl p-6 border-2 border-blue-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-orange-600" />
          Trending Now
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 p-6 text-white">
            <h4 className="font-bold mb-2">#SummerVibes2024</h4>
            <p className="text-sm text-purple-100 mb-4">Summer fashion trends taking over social media</p>
            <Badge className="bg-white text-purple-600">2.8K posts</Badge>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 p-6 text-white">
            <h4 className="font-bold mb-2">#StyleTransformation</h4>
            <p className="text-sm text-blue-100 mb-4">Before and after makeover content</p>
            <Badge className="bg-white text-blue-600">1.2K posts</Badge>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-400 to-red-500 p-6 text-white">
            <h4 className="font-bold mb-2">#FashionHaul</h4>
            <p className="text-sm text-orange-100 mb-4">Latest haul videos and reviews</p>
            <Badge className="bg-white text-orange-600">954 posts</Badge>
          </div>
        </div>
      </div>
    </div>
  );

  const getAdminContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-3xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-red-600 text-white px-6 py-3 rounded-full mb-4">
          <ShieldCheck className="h-6 w-6" />
          <span className="font-bold text-lg">Admin Control Center</span>
        </div>
        <h2 className="text-3xl font-bold text-black mb-2">Platform Administration</h2>
        <p className="text-gray-600 text-lg">Monitor, manage, and maintain the entire platform ecosystem</p>
      </div>

      {/* System Status Dashboard */}
      <div className="bg-white rounded-2xl p-6 border-2 border-red-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
          <Database className="h-5 w-5 text-red-600" />
          System Status & Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
            <div className="text-2xl font-bold text-green-600">99.9%</div>
            <div className="text-gray-600 text-sm">Server Uptime</div>
            <Badge className="bg-green-500 text-white mt-2">Healthy</Badge>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">847K</div>
            <div className="text-gray-600 text-sm">Total Users</div>
            <Badge className="bg-blue-500 text-white mt-2">Growing</Badge>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
            <div className="text-2xl font-bold text-purple-600">12.3K</div>
            <div className="text-gray-600 text-sm">Active Creators</div>
            <Badge className="bg-purple-500 text-white mt-2">Active</Badge>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
            <div className="text-2xl font-bold text-orange-600">$1.2M</div>
            <div className="text-gray-600 text-sm">Monthly Revenue</div>
            <Badge className="bg-orange-500 text-white mt-2">+12.5%</Badge>
          </div>
        </div>
      </div>

      {/* Admin Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-red-500 to-red-700 text-white border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white text-lg">
              <Shield className="h-6 w-6" />
              Content Moderation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-red-100">Pending Reviews</span>
                <Badge className="bg-white text-red-600 font-bold">47</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-100">Flagged Content</span>
                <Badge className="bg-white text-red-600 font-bold">12</Badge>
              </div>
              <Button className="w-full bg-white text-red-600 hover:bg-red-50 font-bold mt-4">
                Review Queue
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-yellow-600 text-white border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white text-lg">
              <Users className="h-6 w-6" />
              User Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-orange-100">New Registrations</span>
                <Badge className="bg-white text-orange-600 font-bold">284</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-orange-100">Suspended Users</span>
                <Badge className="bg-white text-orange-600 font-bold">8</Badge>
              </div>
              <Button className="w-full bg-white text-orange-600 hover:bg-orange-50 font-bold mt-4">
                Manage Users
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white text-lg">
              <TrendingUp className="h-6 w-6" />
              Analytics Hub
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-purple-100">Daily Active Users</span>
                <Badge className="bg-white text-purple-600 font-bold">127K</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-100">Content Created</span>
                <Badge className="bg-white text-purple-600 font-bold">1.2K</Badge>
              </div>
              <Button className="w-full bg-white text-purple-600 hover:bg-purple-50 font-bold mt-4">
                View Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Admin Actions */}
      <div className="bg-white rounded-2xl p-6 border-2 border-red-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-red-600" />
          Recent Administrative Actions
        </h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-200">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-black">Content Policy Update</div>
              <div className="text-gray-600">Updated community guidelines for creator content standards</div>
              <div className="text-sm text-gray-500">2 hours ago by Admin Team</div>
            </div>
            <Badge className="bg-red-600 text-white">Policy</Badge>
          </div>
          
          <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl border border-orange-200">
            <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-black">User Account Review</div>
              <div className="text-gray-600">Suspended 3 accounts for policy violations, appealed 2 decisions</div>
              <div className="text-sm text-gray-500">4 hours ago by Moderation Team</div>
            </div>
            <Badge className="bg-orange-600 text-white">Moderation</Badge>
          </div>

          <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
              <Database className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-black">System Maintenance</div>
              <div className="text-gray-600">Completed scheduled database optimization and server updates</div>
              <div className="text-sm text-gray-500">6 hours ago by DevOps Team</div>
            </div>
            <Badge className="bg-green-600 text-white">System</Badge>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 border-2 border-red-200 shadow-lg">
        <h3 className="text-xl font-bold text-black mb-4">Quick Admin Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button className="bg-red-600 hover:bg-red-700 text-white p-4 h-auto flex-col gap-2">
            <Shield className="h-6 w-6" />
            Emergency Stop
          </Button>
          <Button className="bg-orange-600 hover:bg-orange-700 text-white p-4 h-auto flex-col gap-2">
            <Users className="h-6 w-6" />
            Bulk User Action
          </Button>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white p-4 h-auto flex-col gap-2">
            <Settings className="h-6 w-6" />
            Platform Settings
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white p-4 h-auto flex-col gap-2">
            <FileText className="h-6 w-6" />
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">{title}</h1>
          {description && <p className="text-gray-600 text-lg">{description}</p>}
        </div>

        {isCreatorMode && getCreatorContent()}
        {isSubscriberMode && getSubscriberContent()}
        {isAdminMode && getAdminContent()}
      </div>
    </div>
  );
}