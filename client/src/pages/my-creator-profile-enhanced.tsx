import { useState, useCallback } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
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
  FileText, Hash, AtSign, AlertCircle, AlertTriangle, ArrowUpRight, ExternalLink,
  Lightbulb, TrendingDown, Bookmark, Download, RefreshCw,
  Upload, X, Save, Diamond, Brain, Database, Lock,
  Gift, Banknote, CreditCard, Receipt, ShoppingCart, Store,
  Play, Grid, Share, Info, Scissors, Wand2, Music, Flag, Layout,
  Timer, Medal, CheckCircle, XCircle, Filter, PartyPopper, 
  MessageSquareText, Users2, Mic2, Phone, PhoneCall,
  Tv, Clock3, Pause, SkipForward, Volume2, Square, Repeat,
  Type, Frame, Copy, ImageIcon, RotateCw, Truck,
  UserX, TestTube, UserPlus,
  MousePointer, Instagram, Twitter, Youtube, Linkedin,
  MicIcon, AudioLines, Waves, Sliders,
  QrCode, Calculator, Vote, Droplets, 
  ArrowDownLeft, GraduationCap, Leaf, Mail, UserCheck,
  MoreHorizontal, Maximize, Film, MessageSquareX, Gavel,
  History, Newspaper, Monitor, Headset, ChevronRight,
  ShieldCheck, MapPin, Calendar as CalendarIcon, Clock4,
  Zap as Lightning, PiggyBank, TrendingDown as TrendDown,
  Cog, RotateCcw, Archive, PieChart, Wrench, Tag, Percent,
  LineChart, TreePine
} from "lucide-react";
import { Link } from "wouter";

export default function MyCreatorProfileEnhanced() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [selectedTab, setSelectedTab] = useState("dashboard");
  
  // Dialog states for all modals
  const [dialogStates, setDialogStates] = useState({
    revenueAnalyticsDialog: false,
    charityDialog: false,
    tokenAnalyticsDialog: false,
    // Add other dialog states as needed
  });

  // Dialog management functions
  const openDialog = useCallback((dialogName: string) => {
    setDialogStates(prev => ({ ...prev, [dialogName]: true }));
  }, []);

  const closeDialog = useCallback((dialogName: string) => {
    setDialogStates(prev => ({ ...prev, [dialogName]: false }));
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-black border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-black mb-4">Please log in to access your creator profile</h1>
          <Button className="bg-black text-white">
            <Link href="/login">Log In</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          {/* Profile Info */}
          <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24 border-2 border-black">
              <AvatarImage src={user?.profileImageUrl || ""} />
              <AvatarFallback className="bg-gray-100 text-black text-lg font-bold">
                {user?.firstName?.[0] || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold text-black">
                  {user?.firstName} {user?.lastName}
                </h1>
                <Verified className="h-6 w-6 text-blue-500" />
              </div>
              <p className="text-gray-600 mb-2">@{user?.firstName?.toLowerCase() || "creator"}</p>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">347 followers</span>
                <span className="text-sm text-gray-600">89 following</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="flex gap-4 ml-auto">
            <Card className="border-2 border-black">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">$34.7K</div>
                  <div className="text-sm text-gray-600">Monthly Revenue</div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-black">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">4,892</div>
                  <div className="text-sm text-gray-600">Creator Tokens</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <Button 
            className="bg-black text-white no-hover-button flex items-center gap-2"
            onClick={() => openDialog('revenueAnalyticsDialog')}
          >
            <BarChart3 className="h-4 w-4" />
            Full Report
          </Button>
          <Button 
            variant="outline" 
            className="border-black text-black no-hover-button flex items-center gap-2"
            onClick={() => openDialog('charityDialog')}
          >
            <TreePine className="h-4 w-4" />
            Manage Charity
          </Button>
          <Button 
            variant="outline" 
            className="border-black text-black no-hover-button flex items-center gap-2"
            onClick={() => openDialog('tokenAnalyticsDialog')}
          >
            <Coins className="h-4 w-4" />
            Token Analytics
          </Button>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-gray-100">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="studio" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Video Studio
            </TabsTrigger>
            <TabsTrigger value="shop" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Shop
            </TabsTrigger>
            <TabsTrigger value="social" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Social
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Revenue
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Performance Overview */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Performance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Revenue Goal</span>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">86.7%</div>
                        <div className="text-xs text-green-500">$34.7K / $40K</div>
                      </div>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full bg-emerald-600 text-white no-hover-button">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Withdraw Earnings
                  </Button>
                  <Button variant="outline" className="w-full border-blue-500 text-blue-600 no-hover-button">
                    <FileText className="h-4 w-4 mr-2" />
                    Tax Report
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">New follower: @fashionista_2024</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Token purchase: 150 tokens</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">NFT minted: "Summer Collection #12"</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="studio" className="mt-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle>Video Studio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Create and manage your video content with AI-powered tools.</p>
                <Button className="bg-black text-white no-hover-button">
                  <Video className="h-4 w-4 mr-2" />
                  Create New Video
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shop" className="mt-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle>Shop Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Manage your products and sales.</p>
                <Button className="bg-black text-white no-hover-button">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social" className="mt-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle>Social Hub</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Connect with your community and manage interactions.</p>
                <Button className="bg-black text-white no-hover-button">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Open Chat Room
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="mt-6">
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle>Revenue Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Track your earnings and financial performance.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border border-gray-200 rounded">
                    <div className="text-2xl font-bold text-green-600">$34.7K</div>
                    <div className="text-sm text-gray-600">This Month</div>
                  </div>
                  <div className="text-center p-4 border border-gray-200 rounded">
                    <div className="text-2xl font-bold text-blue-600">$127.3K</div>
                    <div className="text-sm text-gray-600">Total Earned</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Revenue Analytics Dialog */}
      <Dialog open={dialogStates.revenueAnalyticsDialog} onOpenChange={() => closeDialog('revenueAnalyticsDialog')}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-black">
              <BarChart3 className="h-6 w-6" />
              Revenue Analytics Dashboard
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            {/* Revenue Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$34.7K</div>
                    <div className="text-sm text-gray-600">Monthly Revenue</div>
                    <div className="text-xs text-green-500 mt-1">+18.5% from last month</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">$127.3K</div>
                    <div className="text-sm text-gray-600">Total Revenue</div>
                    <div className="text-xs text-blue-500 mt-1">All time earnings</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">$8.9K</div>
                    <div className="text-sm text-gray-600">Average Monthly</div>
                    <div className="text-xs text-purple-500 mt-1">Past 6 months</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Streams */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Revenue Streams</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Creator Tokens</span>
                    <div className="text-right">
                      <span className="font-bold text-green-600">$18.4K</span>
                      <div className="text-xs text-gray-500">53% of total</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">NFT Sales</span>
                    <div className="text-right">
                      <span className="font-bold text-blue-600">$9.2K</span>
                      <div className="text-xs text-gray-500">27% of total</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Affiliate Revenue</span>
                    <div className="text-right">
                      <span className="font-bold text-purple-600">$4.8K</span>
                      <div className="text-xs text-gray-500">14% of total</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Charity Donations</span>
                    <div className="text-right">
                      <span className="font-bold text-red-600">$2.3K</span>
                      <div className="text-xs text-gray-500">6% of total</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('revenueAnalyticsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Charity Management Dialog */}
      <Dialog open={dialogStates.charityDialog} onOpenChange={() => closeDialog('charityDialog')}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-black">
              <TreePine className="h-6 w-6" />
              Charity Management Dashboard
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            {/* Charity Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$2,847</div>
                    <div className="text-sm text-gray-600">Total Donated</div>
                    <div className="text-xs text-green-500 mt-1">This month</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">147</div>
                    <div className="text-sm text-gray-600">Contributors</div>
                    <div className="text-xs text-blue-500 mt-1">Community supporters</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">3</div>
                    <div className="text-sm text-gray-600">Active Campaigns</div>
                    <div className="text-xs text-purple-500 mt-1">Ongoing fundraisers</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Active Campaigns */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Active Charity Campaigns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border border-gray-200 p-4 rounded">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-black">Ocean Cleanup Initiative</h4>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Raised</span>
                        <span className="text-sm font-bold">$1,240 / $2,000</span>
                      </div>
                      <Progress value={62} className="h-2" />
                      <div className="text-xs text-gray-500">62% complete • 23 days left</div>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 p-4 rounded">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-black">Education for All</h4>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Raised</span>
                        <span className="text-sm font-bold">$890 / $1,500</span>
                      </div>
                      <Progress value={59} className="h-2" />
                      <div className="text-xs text-gray-500">59% complete • 15 days left</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('charityDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Analytics Dialog */}
      <Dialog open={dialogStates.tokenAnalyticsDialog} onOpenChange={() => closeDialog('tokenAnalyticsDialog')}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-black">
              <Coins className="h-6 w-6" />
              Creator Token Analytics
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            {/* Token Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">4,892</div>
                    <div className="text-sm text-gray-600">Total Tokens</div>
                    <div className="text-xs text-yellow-500 mt-1">Current supply</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$3.76</div>
                    <div className="text-sm text-gray-600">Token Price</div>
                    <div className="text-xs text-green-500 mt-1">+12.3% today</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">272</div>
                    <div className="text-sm text-gray-600">Token Holders</div>
                    <div className="text-xs text-blue-500 mt-1">78.4% adoption</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button 
                variant="outline" 
                className="border-black text-black no-hover-button" 
                onClick={() => closeDialog('tokenAnalyticsDialog')}
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}