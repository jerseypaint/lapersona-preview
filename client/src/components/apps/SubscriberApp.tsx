import { Link, Route, Switch } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Home, Search, Heart, User, Play, TrendingUp, 
  Users, Crown, Bell, Settings, LogOut 
} from "lucide-react";

interface SubscriberAppProps {
  user: any;
}

export default function SubscriberApp({ user }: SubscriberAppProps) {
  const handleLogout = () => {
    localStorage.removeItem('demo_user_role');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Subscriber Header */}
      <header className="bg-white border-b-2 border-blue-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold text-blue-600">FashionSense</h1>
              <Badge className="bg-blue-100 text-blue-700">Subscriber View</Badge>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/feed">
                <Button variant="ghost" className="text-black hover:bg-blue-50">
                  <Home className="h-4 w-4 mr-2" />
                  Feed
                </Button>
              </Link>
              <Link href="/discover">
                <Button variant="ghost" className="text-black hover:bg-blue-50">
                  <Search className="h-4 w-4 mr-2" />
                  Discover
                </Button>
              </Link>
              <Link href="/creators">
                <Button variant="ghost" className="text-black hover:bg-blue-50">
                  <Crown className="h-4 w-4 mr-2" />
                  Creators
                </Button>
              </Link>
              <Link href="/trending">
                <Button variant="ghost" className="text-black hover:bg-blue-50">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </Button>
              </Link>
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-black hover:bg-blue-50">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-black hover:bg-blue-50">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-black hover:bg-blue-50">
                <User className="h-4 w-4" />
              </Button>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                size="sm"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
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
          <Route path="/feed" component={SubscriberFeed} />
          <Route path="/discover" component={SubscriberDiscover} />
          <Route path="/creators" component={SubscriberCreators} />
          <Route path="/trending" component={SubscriberTrending} />
          <Route component={SubscriberFeed} />
        </Switch>
      </main>
    </div>
  );
}

function SubscriberFeed() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">Your Feed</h2>
        <Badge className="bg-blue-100 text-blue-700">Following 47 creators</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="bg-white border-2 border-blue-200">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Crown className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-black">Creator {i}</h3>
                    <p className="text-sm text-gray-600">@creator{i} • 2 hours ago</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg mb-4 flex items-center justify-center">
                  <Play className="h-12 w-12 text-blue-600" />
                </div>
                <h4 className="font-bold text-black mb-2">Latest Fashion Haul - Summer Essentials</h4>
                <p className="text-gray-600 text-sm mb-4">Check out my latest finds from this week's shopping...</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="text-black hover:bg-blue-50">
                      <Heart className="h-4 w-4 mr-2" />
                      234
                    </Button>
                    <Button variant="ghost" size="sm" className="text-black hover:bg-blue-50">
                      <Users className="h-4 w-4 mr-2" />
                      45
                    </Button>
                  </div>
                  <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                    Watch
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-white border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-600">Live Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="flex-1">
                      <p className="font-medium text-black">Creator {i}</p>
                      <p className="text-xs text-gray-600">{234 + i * 100} watching</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-600">Trending Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["#SummerFashion", "#OOTD", "#StyleChallenge", "#CreatorCollab"].map((tag, i) => (
                  <Badge key={i} variant="outline" className="mr-2 border-blue-600 text-blue-600">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SubscriberDiscover() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">Discover Creators</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="bg-white border-2 border-blue-200">
            <CardContent className="p-6 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-bold text-black mb-2">Fashion Creator {i}</h3>
              <p className="text-gray-600 text-sm mb-4">{(i * 123).toLocaleString()} subscribers</p>
              <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                Follow
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SubscriberCreators() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">Your Creators</h2>
      <p className="text-gray-600">Creators you're following and supporting</p>
      <SubscriberDiscover />
    </div>
  );
}

function SubscriberTrending() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">Trending Content</h2>
      <SubscriberFeed />
    </div>
  );
}