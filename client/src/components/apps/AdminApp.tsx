import { Link, Route, Switch } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, Users, Flag, BarChart3, Settings, 
  AlertTriangle, CheckCircle, XCircle, Clock,
  TrendingUp, Database, Server, LogOut, Eye
} from "lucide-react";

interface AdminAppProps {
  user: any;
}

export default function AdminApp({ user }: AdminAppProps) {
  const handleLogout = () => {
    localStorage.removeItem('demo_user_role');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Admin Header */}
      <header className="bg-white border-b-2 border-red-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold text-red-600">Admin Panel</h1>
              <Badge className="bg-red-100 text-red-700">System Administrator</Badge>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/overview">
                <Button variant="ghost" className="text-black hover:bg-red-50">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Overview
                </Button>
              </Link>
              <Link href="/users">
                <Button variant="ghost" className="text-black hover:bg-red-50">
                  <Users className="h-4 w-4 mr-2" />
                  Users
                </Button>
              </Link>
              <Link href="/moderation">
                <Button variant="ghost" className="text-black hover:bg-red-50">
                  <Flag className="h-4 w-4 mr-2" />
                  Moderation
                </Button>
              </Link>
              <Link href="/system">
                <Button variant="ghost" className="text-black hover:bg-red-50">
                  <Server className="h-4 w-4 mr-2" />
                  System
                </Button>
              </Link>
            </nav>

            {/* Admin Menu */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-black hover:bg-red-50">
                <Settings className="h-4 w-4" />
              </Button>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                size="sm"
                className="border-red-600 text-red-600 hover:bg-red-50"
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
          <Route path="/overview" component={AdminOverview} />
          <Route path="/users" component={AdminUsers} />
          <Route path="/moderation" component={AdminModeration} />
          <Route path="/system" component={AdminSystem} />
          <Route component={AdminOverview} />
        </Switch>
      </main>
    </div>
  );
}

function AdminOverview() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">Platform Overview</h2>
        <Badge className="bg-red-100 text-red-700">Real-time monitoring</Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white border-2 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-red-600">2.8M</p>
                <p className="text-xs text-green-600">↗ +12.3% this month</p>
              </div>
              <Users className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Daily Active</p>
                <p className="text-2xl font-bold text-red-600">847K</p>
                <p className="text-xs text-green-600">↗ +5.7% vs yesterday</p>
              </div>
              <TrendingUp className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Content Items</p>
                <p className="text-2xl font-bold text-red-600">1.2M</p>
                <p className="text-xs text-blue-600">+2.3K today</p>
              </div>
              <Database className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Revenue (24h)</p>
                <p className="text-2xl font-bold text-red-600">$127K</p>
                <p className="text-xs text-green-600">↗ +8.4% vs yesterday</p>
              </div>
              <BarChart3 className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { service: "API Server", status: "healthy", uptime: "99.98%" },
                { service: "Database", status: "healthy", uptime: "99.95%" },
                { service: "CDN", status: "healthy", uptime: "99.99%" },
                { service: "Payment System", status: "warning", uptime: "99.87%" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    {item.status === "healthy" ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    )}
                    <span className="font-medium text-black">{item.service}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-red-600">{item.uptime}</span>
                    <p className="text-xs text-gray-600">uptime</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: "New creator registered", time: "2 min ago", type: "info" },
                { action: "Content flagged for review", time: "5 min ago", type: "warning" },
                { action: "Payment processed", time: "8 min ago", type: "success" },
                { action: "User reported spam", time: "12 min ago", type: "warning" },
                { action: "System backup completed", time: "15 min ago", type: "success" }
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3 p-2">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-black">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AdminUsers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">User Management</h2>
        <div className="flex gap-2">
          <Badge className="bg-green-100 text-green-700">2.1M Subscribers</Badge>
          <Badge className="bg-purple-100 text-purple-700">47K Creators</Badge>
          <Badge className="bg-red-100 text-red-700">12 Admins</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Stats */}
        <Card className="bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">User Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">New registrations (24h)</span>
                <span className="font-bold text-red-600">1,247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Active sessions</span>
                <span className="font-bold text-red-600">89,432</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Banned users</span>
                <span className="font-bold text-red-600">3,891</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Pending verifications</span>
                <span className="font-bold text-red-600">456</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Users */}
        <Card className="lg:col-span-2 bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Recent User Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-200 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-black">User {i + 1}</p>
                      <p className="text-xs text-gray-600">user{i + 1}@email.com</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={i % 3 === 0 ? "bg-green-100 text-green-700" : 
                                    i % 3 === 1 ? "bg-purple-100 text-purple-700" : 
                                    "bg-blue-100 text-blue-700"}>
                      {i % 3 === 0 ? "Creator" : i % 3 === 1 ? "VIP" : "Subscriber"}
                    </Badge>
                    <p className="text-xs text-gray-600 mt-1">{Math.floor(Math.random() * 30) + 1} min ago</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AdminModeration() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">Content Moderation</h2>
        <Badge className="bg-orange-100 text-orange-700">23 items pending review</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Moderation Queue */}
        <Card className="lg:col-span-3 bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Pending Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-red-200 rounded-lg flex items-center justify-center">
                      <Flag className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-black">Reported Content #{i + 1}</h4>
                      <p className="text-sm text-gray-600">Reported for: {
                        i % 3 === 0 ? "Inappropriate content" :
                        i % 3 === 1 ? "Spam/Self-promotion" :
                        "Copyright violation"
                      }</p>
                      <p className="text-xs text-gray-500">Reported {Math.floor(Math.random() * 12) + 1} hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="border-red-600 text-red-600">
                      <Eye className="h-4 w-4 mr-1" />
                      Review
                    </Button>
                    <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">
                      <XCircle className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Moderation Stats */}
        <Card className="bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Moderation Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">23</div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">156</div>
                <div className="text-sm text-gray-600">Approved Today</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">43</div>
                <div className="text-sm text-gray-600">Removed Today</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">12</div>
                <div className="text-sm text-gray-600">Appeals</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AdminSystem() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black">System Management</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Server Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">CPU Usage</span>
                <span className="font-bold text-red-600">23%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Memory Usage</span>
                <span className="font-bold text-red-600">67%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Disk Usage</span>
                <span className="font-bold text-red-600">45%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Network I/O</span>
                <span className="font-bold text-red-600">2.3 GB/s</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Database Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Queries/sec</span>
                <span className="font-bold text-red-600">1,247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Avg Response Time</span>
                <span className="font-bold text-red-600">23ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Active Connections</span>
                <span className="font-bold text-red-600">89</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Cache Hit Ratio</span>
                <span className="font-bold text-green-600">94.7%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}