import { Link, Route, Switch } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart3, Upload, Users, DollarSign, Settings, 
  Video, Image, Calendar, TrendingUp, Crown, LogOut,
  Eye, Heart, MessageCircle, Coins
} from "lucide-react";

interface CreatorAppProps {
  user: any;
}

export default function CreatorApp({ user }: CreatorAppProps) {
  const handleLogout = () => {
    localStorage.removeItem('demo_user_role');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Creator Header */}
      <header className="bg-white border-b-2 border-purple-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold text-purple-600">Creator Studio</h1>
              <Badge className="bg-purple-100 text-purple-700">Creator Dashboard</Badge>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard">
                <Button variant="ghost" className="text-black hover:bg-purple-50">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/content">
                <Button variant="ghost" className="text-black hover:bg-purple-50">
                  <Video className="h-4 w-4 mr-2" />
                  Content
                </Button>
              </Link>
              <Link href="/audience">
                <Button variant="ghost" className="text-black hover:bg-purple-50">
                  <Users className="h-4 w-4 mr-2" />
                  Audience
                </Button>
              </Link>
              <Link href="/revenue">
                <Button variant="ghost" className="text-black hover:bg-purple-50">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Revenue
                </Button>
              </Link>
            </nav>

            {/* Creator Menu */}
            <div className="flex items-center gap-4">
              <Button className="bg-purple-600 text-white hover:bg-purple-700">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
              <Button variant="ghost" size="sm" className="text-black hover:bg-purple-50">
                <Settings className="h-4 w-4" />
              </Button>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                size="sm"
                className="border-purple-600 text-purple-600 hover:bg-purple-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Switch Role
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Switch>
          <Route path="/dashboard" component={CreatorDashboard} />
          <Route path="/content" component={CreatorContent} />
          <Route path="/audience" component={CreatorAudience} />
          <Route path="/revenue" component={CreatorRevenue} />
          <Route component={CreatorDashboard} />
        </Switch>
      </main>
    </div>
  );
}

function CreatorDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">Creator Dashboard</h2>
        <Badge className="bg-purple-100 text-purple-700">Welcome back, Creator!</Badge>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white border-2 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Subscribers</p>
                <p className="text-2xl font-bold text-purple-600">847,263</p>
                <p className="text-xs text-green-600">↗ +5.2% this week</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Views (30d)</p>
                <p className="text-2xl font-bold text-purple-600">2.8M</p>
                <p className="text-xs text-green-600">↗ +12.4% vs last month</p>
              </div>
              <Eye className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Revenue (30d)</p>
                <p className="text-2xl font-bold text-purple-600">$34,789</p>
                <p className="text-xs text-green-600">↗ +8.7% vs last month</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Token Price</p>
                <p className="text-2xl font-bold text-purple-600">$0.0234</p>
                <p className="text-xs text-green-600">↗ +5.7% today</p>
              </div>
              <Coins className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">Recent Content Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "Spring Wardrobe Haul", views: "45.6K", likes: "3.2K", status: "Published 2 days ago" },
                { title: "Styling Tips Tutorial", views: "78.3K", likes: "5.8K", status: "Published 1 week ago" },
                { title: "Q&A Live Stream", views: "23.1K", likes: "1.9K", status: "Live 3 days ago" }
              ].map((content, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-black">{content.title}</h4>
                    <p className="text-sm text-gray-600">{content.status}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-purple-600">{content.views} views</p>
                    <p className="text-xs text-gray-600">{content.likes} likes</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="bg-purple-600 text-white hover:bg-purple-700 h-20 flex-col">
                <Video className="h-6 w-6 mb-2" />
                Upload Video
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 h-20 flex-col">
                <Image className="h-6 w-6 mb-2" />
                Create Post
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 h-20 flex-col">
                <Calendar className="h-6 w-6 mb-2" />
                Schedule Content
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 h-20 flex-col">
                <TrendingUp className="h-6 w-6 mb-2" />
                View Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CreatorContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">Content Management</h2>
        <Button className="bg-purple-600 text-white hover:bg-purple-700">
          <Upload className="h-4 w-4 mr-2" />
          New Content
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="bg-white border-2 border-purple-200">
            <CardContent className="p-4">
              <div className="aspect-video bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-black mb-2">Video Title {i}</h3>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span>{(i * 12.3).toFixed(1)}K views</span>
                <span>{i * 2} days ago</span>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 border-purple-600 text-purple-600">
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="flex-1 border-purple-600 text-purple-600">
                  Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CreatorAudience() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">Audience Insights</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">Subscriber Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">847,263</div>
                <div className="text-sm text-gray-600">Total Subscribers</div>
                <div className="text-sm text-green-600">+5.2% this week</div>
              </div>
              <div className="h-32 bg-purple-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">Engagement Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Average Likes</span>
                <span className="font-bold text-purple-600">4.2K</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Average Comments</span>
                <span className="font-bold text-purple-600">892</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Engagement Rate</span>
                <span className="font-bold text-purple-600">8.7%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Watch Time</span>
                <span className="font-bold text-purple-600">6:42</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CreatorRevenue() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">Revenue Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-black mb-2">$34,789</div>
            <div className="text-sm text-green-600">+8.7% vs last month</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">Token Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-black mb-2">$12,456</div>
            <div className="text-sm text-gray-600">4,892 tokens sold</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-600">VIP Subscriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-black mb-2">$18,340</div>
            <div className="text-sm text-gray-600">1,834 active VIPs</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}