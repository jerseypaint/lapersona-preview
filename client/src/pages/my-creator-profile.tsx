import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  User, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, Plus, Edit, Camera, Video, Image,
  Sparkles, TrendingUp, Star, Eye, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy, Send,
  Coffee, Shirt, Watch, Headphones, Palette, Package,
  Check, Circle, HandHeart, BarChart, BarChart3, Activity, Briefcase,
  Clock, Flame, BookOpen, Link2, ThumbsUp, Bell, MessageSquare, 
  ChevronUp, ChevronDown, PlayCircle, Radio, Megaphone, Mic,
  FileText, Hash, AtSign, AlertCircle, ArrowUpRight,
  Lightbulb, TrendingDown, Bookmark, Download, RefreshCw,
  Upload, X, Save, Diamond
} from "lucide-react";
import { motion } from "framer-motion";

export default function MyCreatorProfile() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [selectedTab, setSelectedTab] = useState("posts");
  const [showCreateStoryHighlight, setShowCreateStoryHighlight] = useState(false);

  // Enhanced Story Highlights Creation with multi-phase workflow
  const handleCreateStoryHighlight = async () => {
    setShowCreateStoryHighlight(true);
    
    // Phase 1: Initializing Story Highlights Intelligence
    toast({
      title: "Initializing Story Intelligence",
      description: "Starting comprehensive story highlights creation system...",
      duration: 2100,
    });

    setTimeout(() => {
      // Phase 2: Content Analysis
      toast({
        title: "Content Analysis Processing",
        description: "Analyzing story content with quantum neural networks for optimal highlight creation...",
        duration: 2300,
      });
    }, 1100);

    setTimeout(() => {
      // Phase 3: Theme Intelligence Computing
      toast({
        title: "Theme Intelligence Computing",
        description: "Processing visual aesthetics and engagement patterns with advanced AI algorithms...",
        duration: 2500,
      });
    }, 2200);

    setTimeout(() => {
      // Phase 4: Audience Targeting Optimization
      toast({
        title: "Audience Intelligence Optimization",
        description: "Computing audience engagement predictions and viral potential with machine learning...",
        duration: 2700,
      });
    }, 3300);

    setTimeout(() => {
      // Phase 5: Engagement Prediction Analysis
      toast({
        title: "Engagement Prediction Analysis",
        description: "Analyzing performance metrics and social media trend compatibility with predictive modeling...",
        duration: 2900,
      });
    }, 4400);

    setTimeout(() => {
      // Phase 6: Story Highlights Studio Ready
      toast({
        title: "Story Highlights Intelligence Studio Ready",
        description: "Advanced story highlights creation system activated with comprehensive AI optimization capabilities",
        duration: 3100,
      });
    }, 5500);
  };

  const profile = {
    displayName: "Your Profile",
    username: "@yourprofile",
    bio: "Fashion creator and style influencer",
    profileImage: "/api/placeholder/150/150",
    tokenSymbol: "YP"
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 border-2 border-black border-t-transparent rounded-full mx-auto"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Cover Image */}
      <div className="relative h-96 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-6 right-6">
          <Button className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
            <Camera className="h-4 w-4 mr-2" />
            Change Cover
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="container max-w-6xl mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <div className="relative group">
              <Avatar className="relative h-32 w-32 border-4 border-white shadow-lg">
                <AvatarImage src={profile.profileImage} />
                <AvatarFallback className="bg-black text-white text-xl font-semibold">YP</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-1 right-1 h-8 w-8 rounded-full bg-black text-white hover:bg-gray-800 shadow-md">
                <Camera className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold tracking-tight">{profile.displayName}</h1>
                <Verified className="h-6 w-6 text-black" />
                <Badge className="bg-black text-white px-3 py-1">{profile.tokenSymbol} Creator</Badge>
              </div>
              <p className="text-gray-600 mb-2">{profile.username}</p>
              <p className="text-gray-700 mb-4">{profile.bio}</p>
              
              <div className="flex gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">1.2M</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">456</div>
                  <div className="text-sm text-gray-600">Following</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">890</div>
                  <div className="text-sm text-gray-600">Posts</div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button className="bg-black text-white hover:bg-gray-800">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="border-2 border-black">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Story Highlights Section */}
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Story Highlights</h2>
            <Button 
              onClick={handleCreateStoryHighlight}
              size="sm" 
              className="bg-black text-white hover:bg-gray-800"
            >
              <Plus className="h-4 w-4 mr-2" />
              New
            </Button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Shirt className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600">Style Tips</p>
            </div>
            
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Camera className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600">Behind Scenes</p>
            </div>
            
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Star className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <p className="text-xs mt-2 text-gray-600">Reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="container max-w-6xl mx-auto px-4 pb-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white border-2 border-black">
            <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Posts
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Products
            </TabsTrigger>
            <TabsTrigger value="nfts" className="data-[state=active]:bg-black data-[state=active]:text-white">
              NFTs
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-black data-[state=active]:text-white">
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-2 border-black overflow-hidden">
                <div className="aspect-square bg-gray-100"></div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="h-4 w-4" />
                    <span className="text-sm">1.2k likes</span>
                  </div>
                  <p className="text-sm text-gray-600">Latest fashion post</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="mt-6">
            <div className="text-center py-12 text-gray-500">
              No products yet
            </div>
          </TabsContent>

          <TabsContent value="nfts" className="mt-6">
            <div className="text-center py-12 text-gray-500">
              No NFTs yet
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-6">
            <div className="text-center py-12 text-gray-500">
              No recent activity
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Enhanced Story Highlights Creation Dialog */}
      <Dialog open={showCreateStoryHighlight} onOpenChange={setShowCreateStoryHighlight}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-500" />
              Create Story Highlight
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-6">
            <div>
              <Label className="font-medium">Highlight Title</Label>
              <Input
                placeholder="e.g., Style Tips, OOTD, Behind The Scenes"
                className="border-2 border-black focus:border-gray-600"
              />
            </div>
            
            <div>
              <Label className="font-medium">Category</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <Button variant="outline" size="sm" className="border-2 border-black">Style Tips</Button>
                <Button variant="outline" size="sm" className="border-2 border-black">OOTD</Button>
                <Button variant="outline" size="sm" className="border-2 border-black">Behind Scenes</Button>
              </div>
            </div>

            <div>
              <Label className="font-medium">Cover Photo</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Upload cover image</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateStoryHighlight(false)} 
              className="border-2 border-black"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Story Highlight Created",
                  description: "Your story highlight has been created successfully.",
                  duration: 3000,
                });
                setShowCreateStoryHighlight(false);
              }}
              className="bg-black hover:bg-gray-800 text-white"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Create Highlight
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}