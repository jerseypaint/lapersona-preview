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
  Database,
  Eye
} from "lucide-react";

interface ModeAwareContentProps {
  title: string;
  description?: string;
}

export function ModeAwareContent({ title, description }: ModeAwareContentProps) {
  const { mode, isCreatorMode, isSubscriberMode, isAdminMode } = useAppMode();

  const getCreatorContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-3xl min-h-screen">
      {/* Creator Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-purple-600 text-white px-8 py-4 rounded-full mb-6 shadow-lg">
          <User className="h-7 w-7" />
          <span className="font-bold text-xl">Creator Business Dashboard</span>
        </div>
        <h1 className="text-4xl font-bold text-black mb-3">Build Your Empire</h1>
        <p className="text-gray-600 text-xl max-w-2xl mx-auto">Professional creator tools for content creation, audience growth, and revenue optimization</p>
      </div>
      
      {/* Business Metrics */}
      <div className="bg-gradient-to-r from-white to-purple-50 rounded-3xl p-8 border-2 border-purple-200 shadow-xl">
        <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
          <TrendingUp className="h-6 w-6 text-purple-600" />
          Business Performance Dashboard
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl">
            <div className="text-4xl font-bold text-purple-700 mb-2">$12,847</div>
            <div className="text-gray-700 font-semibold">Monthly Revenue</div>
            <div className="text-green-600 text-sm font-medium mt-1">↗ +34.2% growth</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl">
            <div className="text-4xl font-bold text-blue-700 mb-2">4.2K</div>
            <div className="text-gray-700 font-semibold">Paying Subscribers</div>
            <div className="text-green-600 text-sm font-medium mt-1">↗ +287 this month</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl">
            <div className="text-4xl font-bold text-orange-700 mb-2">89</div>
            <div className="text-gray-700 font-semibold">Content Created</div>
            <div className="text-green-600 text-sm font-medium mt-1">↗ +23 this week</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl">
            <div className="text-4xl font-bold text-pink-700 mb-2">92.8%</div>
            <div className="text-gray-700 font-semibold">Satisfaction Rate</div>
            <div className="text-green-600 text-sm font-medium mt-1">↗ Industry leading</div>
          </div>
        </div>
      </div>
      
      {/* Creator Business Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <Card className="bg-gradient-to-br from-purple-600 to-purple-800 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-white text-xl">
              <PlusCircle className="h-7 w-7" />
              Content Studio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-purple-100 mb-6 text-lg">Professional video editing, thumbnails, and publishing tools</p>
            <div className="space-y-3">
              <Button className="w-full bg-white text-purple-700 hover:bg-purple-50 font-bold py-3">
                📹 Record Video
              </Button>
              <Button className="w-full bg-purple-500 text-white hover:bg-purple-400 font-bold py-3">
                ✂️ Edit Content
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-600 to-emerald-700 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-white text-xl">
              <BarChart3 className="h-7 w-7" />
              Revenue Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-100 mb-6 text-lg">Advanced business intelligence and earning optimization</p>
            <div className="space-y-3">
              <Button className="w-full bg-white text-green-700 hover:bg-green-50 font-bold py-3">
                📊 View Reports
              </Button>
              <Button className="w-full bg-green-500 text-white hover:bg-green-400 font-bold py-3">
                💰 Optimize Earnings
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600 to-cyan-700 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-white text-xl">
              <Users className="h-7 w-7" />
              Audience Manager
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-100 mb-6 text-lg">Subscriber management, engagement tools, and community building</p>
            <div className="space-y-3">
              <Button className="w-full bg-white text-blue-700 hover:bg-blue-50 font-bold py-3">
                👥 Manage Subscribers
              </Button>
              <Button className="w-full bg-blue-500 text-white hover:bg-blue-400 font-bold py-3">
                📢 Send Broadcast
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Business Operations */}
      <div className="bg-white rounded-3xl p-8 border-2 border-purple-200 shadow-xl">
        <h2 className="text-2xl font-bold text-black mb-6">Creator Business Operations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl border border-yellow-200">
            <h3 className="font-bold text-black mb-3 flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-600" />
              Monetization Hub
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subscription Revenue</span>
                <span className="font-bold text-green-600">$8,400</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tip Revenue</span>
                <span className="font-bold text-blue-600">$2,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Merchandise</span>
                <span className="font-bold text-purple-600">$1,600</span>
              </div>
            </div>
            <Button className="w-full mt-4 bg-yellow-600 text-white hover:bg-yellow-700 font-bold">
              Optimize Revenue
            </Button>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-red-50 p-6 rounded-2xl border border-pink-200">
            <h3 className="font-bold text-black mb-3 flex items-center gap-2">
              <Heart className="h-5 w-5 text-pink-600" />
              Engagement Metrics
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Average Watch Time</span>
                <span className="font-bold text-pink-600">8:34 min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Comments Rate</span>
                <span className="font-bold text-red-600">15.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shares</span>
                <span className="font-bold text-orange-600">847</span>
              </div>
            </div>
            <Button className="w-full mt-4 bg-pink-600 text-white hover:bg-pink-700 font-bold">
              Boost Engagement
            </Button>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200">
            <h3 className="font-bold text-black mb-3 flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-600" />
              Creator Tools
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Scheduled Posts</span>
                <span className="font-bold text-blue-600">12 queued</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Draft Content</span>
                <span className="font-bold text-cyan-600">7 drafts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Templates</span>
                <span className="font-bold text-green-600">23 saved</span>
              </div>
            </div>
            <Button className="w-full mt-4 bg-blue-600 text-white hover:bg-blue-700 font-bold">
              Manage Content
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const getSubscriberContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-3xl min-h-screen">
      {/* Subscriber Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full mb-6 shadow-lg">
          <UserCheck className="h-7 w-7" />
          <span className="font-bold text-xl">Subscriber Experience</span>
        </div>
        <h1 className="text-4xl font-bold text-black mb-3">Your Content Universe</h1>
        <p className="text-gray-600 text-xl max-w-2xl mx-auto">Discover, watch, and engage with exclusive content from your favorite creators</p>
      </div>

      {/* Live & Trending Content */}
      <div className="bg-gradient-to-r from-white to-blue-50 rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
        <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
          <Eye className="h-6 w-6 text-blue-600" />
          Live Now & Trending
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Live Content */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-500 font-bold">LIVE</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">@fashionista_alex</h3>
                  <p className="text-red-100">Summer Fashion Haul • 2.8K watching</p>
                </div>
              </div>
              <p className="text-red-100 mb-4">"Hey gorgeous subscribers! Trying on the cutest summer pieces just for you!"</p>
              <div className="flex gap-3">
                <Button className="bg-white text-red-500 hover:bg-red-50 font-bold flex-1">
                  🎥 Join Stream
                </Button>
                <Button className="bg-red-400 text-white hover:bg-red-300 font-bold flex-1">
                  💝 Send Gift
                </Button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-purple-500 font-bold">VIP</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">@makeup_queen_mia</h3>
                  <p className="text-purple-100">Exclusive Tutorial • Subscribers Only</p>
                </div>
              </div>
              <p className="text-purple-100 mb-4">"My secret makeup routine that took 10 years to perfect - just for my VIPs!"</p>
              <div className="flex gap-3">
                <Button className="bg-white text-purple-500 hover:bg-purple-50 font-bold flex-1">
                  ✨ Watch Now
                </Button>
                <Button className="bg-purple-400 text-white hover:bg-purple-300 font-bold flex-1">
                  💌 Save
                </Button>
              </div>
            </div>
          </div>

          {/* Trending Content */}
          <div className="space-y-4">
            <h3 className="font-bold text-black text-lg mb-4">🔥 Trending Now</h3>
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-4 border border-yellow-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                    #1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">Summer Glow Makeup</h4>
                    <p className="text-sm text-gray-600">@glam_goddess • 847K views</p>
                  </div>
                  <Button size="sm" className="bg-yellow-500 text-white">Watch</Button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                    #2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">Thrift Flip Challenge</h4>
                    <p className="text-sm text-gray-600">@eco_style • 623K views</p>
                  </div>
                  <Button size="sm" className="bg-green-500 text-white">Watch</Button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-4 border border-blue-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    #3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">Style Transformation</h4>
                    <p className="text-sm text-gray-600">@style_guru • 412K views</p>
                  </div>
                  <Button size="sm" className="bg-blue-500 text-white">Watch</Button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl p-4 border border-pink-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    #4
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">Date Night Outfits</h4>
                    <p className="text-sm text-gray-600">@romantic_looks • 389K views</p>
                  </div>
                  <Button size="sm" className="bg-pink-500 text-white">Watch</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Interaction Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
          <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
            <MessageCircle className="h-6 w-6 text-blue-600" />
            Social Interactions
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
              <h3 className="font-bold text-black mb-4 flex items-center gap-2">
                💬 Live Chat Rooms
                <Badge className="bg-purple-500 text-white animate-pulse">5 Active</Badge>
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">@fashionista_alex's Room</span>
                  <Badge className="bg-pink-500 text-white">1.2K online</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Style Q&A with @guru_sam</span>
                  <Badge className="bg-blue-500 text-white">847 online</Badge>
                </div>
              </div>
              <Button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold">
                💬 Join Conversations
              </Button>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200">
              <h3 className="font-bold text-black mb-4 flex items-center gap-2">
                🎁 Virtual Gifting
                <Badge className="bg-yellow-500 text-white">New!</Badge>
              </h3>
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">💝</div>
                  <div className="text-xs text-gray-600">$1</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">🌹</div>
                  <div className="text-xs text-gray-600">$3</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">✨</div>
                  <div className="text-xs text-gray-600">$5</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="text-2xl mb-1">👑</div>
                  <div className="text-xs text-gray-600">$10</div>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold">
                🎁 Send Gifts
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
          <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
            <Heart className="h-6 w-6 text-pink-600" />
            My Subscriptions
          </h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-pink-50 to-red-50 rounded-xl border border-pink-200">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                FA
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-black">@fashionista_alex</h3>
                <p className="text-gray-600">Premium Subscriber • Next payment: Aug 25</p>
                <Badge className="bg-pink-500 text-white mt-2">Active</Badge>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                MQ
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-black">@makeup_queen_mia</h3>
                <p className="text-gray-600">VIP Subscriber • Exclusive content access</p>
                <Badge className="bg-purple-500 text-white mt-2">VIP</Badge>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                ES
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-black">@eco_style</h3>
                <p className="text-gray-600">Sustainable Fashion • Weekly tutorials</p>
                <Badge className="bg-green-500 text-white mt-2">Eco</Badge>
              </div>
            </div>
          </div>

          <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3">
            🔍 Discover New Creators
          </Button>
        </div>
      </div>

      {/* Entertainment Hub */}
      <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
        <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
          <Star className="h-6 w-6 text-yellow-600" />
          Entertainment & Challenges
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-xl mb-3">🏆 Active Challenge</h3>
            <h4 className="font-bold mb-2">Summer Style Challenge</h4>
            <p className="text-yellow-100 text-sm mb-4">Show your best summer outfit! Winner gets $500 shopping spree.</p>
            <div className="flex items-center justify-between text-yellow-100 text-sm mb-4">
              <span>Ends in: 3 days</span>
              <span>847 entries</span>
            </div>
            <Button className="w-full bg-white text-orange-600 hover:bg-yellow-50 font-bold">
              🏆 Join Challenge
            </Button>
          </div>

          <div className="bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-xl mb-3">🎮 Interactive Games</h3>
            <h4 className="font-bold mb-2">Style Match</h4>
            <p className="text-pink-100 text-sm mb-4">Match celebrity outfits and win points to unlock exclusive content!</p>
            <div className="flex items-center justify-between text-pink-100 text-sm mb-4">
              <span>Your Score: 2,847</span>
              <span>Rank: #23</span>
            </div>
            <Button className="w-full bg-white text-purple-600 hover:bg-pink-50 font-bold">
              🎮 Play Now
            </Button>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-xl mb-3">🎉 Watch Parties</h3>
            <h4 className="font-bold mb-2">Fashion Week Live</h4>
            <p className="text-blue-100 text-sm mb-4">Watch fashion shows together with other subscribers!</p>
            <div className="flex items-center justify-between text-blue-100 text-sm mb-4">
              <span>Next: Tonight 8PM</span>
              <span>234 attending</span>
            </div>
            <Button className="w-full bg-white text-blue-600 hover:bg-cyan-50 font-bold">
              🎉 Join Party
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const getAdminContent = () => (
    <div className="space-y-8 bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-3xl min-h-screen">
      {/* Admin Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-red-600 text-white px-8 py-4 rounded-full mb-6 shadow-lg">
          <ShieldCheck className="h-7 w-7" />
          <span className="font-bold text-xl">System Administration</span>
        </div>
        <h1 className="text-4xl font-bold text-black mb-3">Platform Control Center</h1>
        <p className="text-gray-600 text-xl max-w-2xl mx-auto">Advanced platform monitoring, security management, and administrative oversight tools</p>
      </div>

      {/* Critical System Alerts */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl p-8 text-white shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <Shield className="h-6 w-6" />
          Security & System Alerts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-3">🚨 Critical Alerts</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-red-100">Security Incidents</span>
                <Badge className="bg-red-800 text-white">3 Active</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-red-100">System Errors</span>
                <Badge className="bg-yellow-600 text-white">12 Pending</Badge>
              </div>
            </div>
            <Button className="w-full mt-4 bg-red-800 text-white hover:bg-red-700 font-bold">
              🚨 Review Critical
            </Button>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-3">⚡ Performance</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-orange-100">Server Load</span>
                <Badge className="bg-green-600 text-white">Normal</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-100">Database Health</span>
                <Badge className="bg-green-600 text-white">Optimal</Badge>
              </div>
            </div>
            <Button className="w-full mt-4 bg-orange-700 text-white hover:bg-orange-600 font-bold">
              📊 View Metrics
            </Button>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-3">👥 User Activity</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-yellow-100">Active Sessions</span>
                <Badge className="bg-blue-600 text-white">47.3K</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-100">Violations</span>
                <Badge className="bg-red-600 text-white">23 Today</Badge>
              </div>
            </div>
            <Button className="w-full mt-4 bg-yellow-700 text-white hover:bg-yellow-600 font-bold">
              👮 Monitor Users
            </Button>
          </div>
        </div>
      </div>
      
      {/* Administrative Control Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="bg-gradient-to-br from-red-700 to-red-900 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-white text-xl">
              <Shield className="h-7 w-7" />
              Security Operations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-100 mb-6 text-lg">Advanced security monitoring, threat detection, and incident response</p>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-red-100">Active Threats</span>
                <Badge className="bg-red-800 text-white font-bold">7</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-100">Failed Logins</span>
                <Badge className="bg-orange-600 text-white font-bold">284</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-100">Blocked IPs</span>
                <Badge className="bg-yellow-600 text-white font-bold">45</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-white text-red-800 hover:bg-red-50 font-bold py-3">
                🛡️ Security Dashboard
              </Button>
              <Button className="w-full bg-red-600 text-white hover:bg-red-500 font-bold py-3">
                🚫 Block Threats
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-700 to-red-700 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-white text-xl">
              <Users className="h-7 w-7" />
              User Administration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-orange-100 mb-6 text-lg">Comprehensive user management, account oversight, and policy enforcement</p>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-orange-100">Total Users</span>
                <Badge className="bg-blue-600 text-white font-bold">847.3K</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-orange-100">Suspended</span>
                <Badge className="bg-red-600 text-white font-bold">127</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-orange-100">Pending Reviews</span>
                <Badge className="bg-yellow-600 text-white font-bold">89</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-white text-orange-800 hover:bg-orange-50 font-bold py-3">
                👥 User Database
              </Button>
              <Button className="w-full bg-orange-600 text-white hover:bg-orange-500 font-bold py-3">
                ⚖️ Review Appeals
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-700 to-red-700 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-white text-xl">
              <FileText className="h-7 w-7" />
              Content Moderation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-purple-100 mb-6 text-lg">AI-powered content analysis, policy enforcement, and community guideline management</p>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-purple-100">Review Queue</span>
                <Badge className="bg-red-600 text-white font-bold">156</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-100">Auto-Flagged</span>
                <Badge className="bg-orange-600 text-white font-bold">47</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-100">Policy Updates</span>
                <Badge className="bg-green-600 text-white font-bold">3 Pending</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-white text-purple-800 hover:bg-purple-50 font-bold py-3">
                🔍 Review Content
              </Button>
              <Button className="w-full bg-purple-600 text-white hover:bg-purple-500 font-bold py-3">
                📋 Update Policies
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Analytics & Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border-2 border-red-200 shadow-xl">
          <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
            <Database className="h-6 w-6 text-red-600" />
            Platform Analytics
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <h3 className="font-bold text-black mb-4">📊 Key Performance Indicators</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">99.97%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-3xl font-bold text-green-600">284K</div>
                  <div className="text-sm text-gray-600">Daily Active</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">$1.84M</div>
                  <div className="text-sm text-gray-600">Monthly Rev</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">12.4K</div>
                  <div className="text-sm text-gray-600">Creators</div>
                </div>
              </div>
              <Button className="w-full mt-4 bg-blue-600 text-white hover:bg-blue-700 font-bold">
                📈 Detailed Analytics
              </Button>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <h3 className="font-bold text-black mb-4">💰 Revenue & Finance</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2">
                  <span className="text-gray-700">Creator Payouts</span>
                  <span className="font-bold text-green-600">$847K</span>
                </div>
                <div className="flex justify-between items-center p-2">
                  <span className="text-gray-700">Platform Fee Revenue</span>
                  <span className="font-bold text-blue-600">$234K</span>
                </div>
                <div className="flex justify-between items-center p-2">
                  <span className="text-gray-700">Premium Subscriptions</span>
                  <span className="font-bold text-purple-600">$123K</span>
                </div>
              </div>
              <Button className="w-full mt-4 bg-green-600 text-white hover:bg-green-700 font-bold">
                💼 Financial Dashboard
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border-2 border-red-200 shadow-xl">
          <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
            <Settings className="h-6 w-6 text-orange-600" />
            System Configuration
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-6 border border-red-200">
              <h3 className="font-bold text-black mb-4">🔧 Platform Settings</h3>
              <div className="grid grid-cols-1 gap-3">
                <Button size="sm" className="bg-red-600 text-white hover:bg-red-700 justify-start">
                  🚨 Emergency Mode Toggle
                </Button>
                <Button size="sm" className="bg-orange-600 text-white hover:bg-orange-700 justify-start">
                  🔐 Security Configuration
                </Button>
                <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700 justify-start">
                  💳 Payment Settings
                </Button>
                <Button size="sm" className="bg-green-600 text-white hover:bg-green-700 justify-start">
                  📧 Notification Templates
                </Button>
                <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700 justify-start">
                  🎛️ Feature Flags
                </Button>
                <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700 justify-start">
                  📊 Analytics Config
                </Button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200">
              <h3 className="font-bold text-black mb-4">⚡ Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button size="sm" className="bg-red-600 text-white hover:bg-red-700 text-center p-4 h-auto flex-col gap-2">
                  <Shield className="h-6 w-6" />
                  Emergency Stop
                </Button>
                <Button size="sm" className="bg-orange-600 text-white hover:bg-orange-700 text-center p-4 h-auto flex-col gap-2">
                  <Users className="h-6 w-6" />
                  Bulk Action
                </Button>
                <Button size="sm" className="bg-green-600 text-white hover:bg-green-700 text-center p-4 h-auto flex-col gap-2">
                  <FileText className="h-6 w-6" />
                  Generate Report
                </Button>
                <Button size="sm" className="bg-purple-600 text-white hover:bg-purple-700 text-center p-4 h-auto flex-col gap-2">
                  <Database className="h-6 w-6" />
                  Backup System
                </Button>
              </div>
            </div>
          </div>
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