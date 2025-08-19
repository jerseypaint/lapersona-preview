import { useAuth } from "@/hooks/useAuth";
import SubscriberApp from "./apps/SubscriberApp";
import CreatorApp from "./apps/CreatorApp";
import AdminApp from "./apps/AdminApp";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, Users, Shield } from "lucide-react";

export default function RoleBasedApp() {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-black border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Route to different app experiences based on user role  
  const userRole = (user as any)?.role || "subscriber";

  switch (userRole) {
    case "creator":
      return <CreatorApp user={user} />;
    case "admin":
      return <AdminApp user={user} />;
    case "subscriber":
    default:
      return <SubscriberApp user={user} />;
  }
}

function LoginScreen() {
  // Mock login buttons for demonstration
  const handleLogin = (role: string) => {
    // In development, simulate login by updating localStorage
    localStorage.setItem('demo_user_role', role);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">Choose Your Role</h1>
          <p className="text-gray-600 text-lg">
            Experience how the platform looks for different user types
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Subscriber Login */}
          <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-blue-600">Subscriber</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Fan experience - discover content, follow creators, engage with community
              </p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>• Browse creator content</li>
                <li>• Join communities</li>
                <li>• Support creators</li>
                <li>• Watch live streams</li>
              </ul>
              <Button 
                onClick={() => handleLogin('subscriber')}
                className="w-full bg-blue-600 text-white hover:bg-blue-700"
              >
                Login as Subscriber
              </Button>
            </CardContent>
          </Card>

          {/* Creator Login */}
          <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl text-purple-600">Creator</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Business dashboard - create content, manage audience, track revenue
              </p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>• Upload content</li>
                <li>• Analytics dashboard</li>
                <li>• Revenue tracking</li>
                <li>• Audience management</li>
              </ul>
              <Button 
                onClick={() => handleLogin('creator')}
                className="w-full bg-purple-600 text-white hover:bg-purple-700"
              >
                Login as Creator
              </Button>
            </CardContent>
          </Card>

          {/* Admin Login */}
          <Card className="border-2 border-red-200 hover:border-red-400 transition-colors">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <CardTitle className="text-xl text-red-600">Admin</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Platform management - moderate content, manage users, system analytics
              </p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>• Content moderation</li>
                <li>• User management</li>
                <li>• Platform analytics</li>
                <li>• System monitoring</li>
              </ul>
              <Button 
                onClick={() => handleLogin('admin')}
                className="w-full bg-red-600 text-white hover:bg-red-700"
              >
                Login as Admin
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            This is a demo showing different user role experiences
          </p>
        </div>
      </div>
    </div>
  );
}