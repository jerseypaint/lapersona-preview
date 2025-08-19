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
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-black mb-2">Creator Dashboard</h2>
        <p className="text-gray-600">Manage your content, audience, and revenue streams</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white border-2 border-black">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-purple-600">
              <PlusCircle className="h-5 w-5" />
              Create Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Upload videos, photos, and posts to engage your audience</p>
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              Create New Post
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-black">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-green-600">
              <BarChart3 className="h-5 w-5" />
              Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Followers</span>
                <span className="font-bold">24.3K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Engagement</span>
                <span className="font-bold text-green-600">+12.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Revenue</span>
                <span className="font-bold">$3,247</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-black">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-blue-600">
              <Users className="h-5 w-5" />
              Community
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Connect with your fans and build your community</p>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Manage Community
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const getSubscriberContent = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-black mb-2">Subscriber Hub</h2>
        <p className="text-gray-600">Discover content, interact with creators, and enjoy exclusive experiences</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white border-2 border-black">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-pink-600">
              <Heart className="h-5 w-5" />
              Followed Creators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">See latest content from creators you follow</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-200 rounded-full"></div>
                <span className="text-sm">@fashionista_alex</span>
                <Badge className="bg-green-100 text-green-800 text-xs">Live</Badge>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-200 rounded-full"></div>
                <span className="text-sm">@style_guru_sam</span>
                <Badge className="bg-gray-100 text-gray-800 text-xs">2h ago</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-black">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-orange-600">
              <MessageCircle className="h-5 w-5" />
              Chat Rooms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Join exclusive creator chat rooms and discussions</p>
            <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
              Join Conversations
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-black">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-yellow-600">
              <Star className="h-5 w-5" />
              Exclusive Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Access subscriber-only content and rewards</p>
            <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
              View Exclusive
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const getAdminContent = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-black mb-2">Admin Control Panel</h2>
        <p className="text-gray-600">Monitor platform activity, manage users, and configure system settings</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white border-2 border-red-500">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-600">
              <TrendingUp className="h-5 w-5" />
              Platform Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Users</span>
                <span className="font-bold">847K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Active Creators</span>
                <span className="font-bold">12.3K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Revenue</span>
                <span className="font-bold text-green-600">$1.2M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-500">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-600">
              <Shield className="h-5 w-5" />
              Content Moderation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Review flagged content and manage community guidelines</p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
              Review Queue
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-red-500">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-600">
              <Database className="h-5 w-5" />
              System Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Configure platform settings and manage infrastructure</p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
              System Settings
            </Button>
          </CardContent>
        </Card>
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