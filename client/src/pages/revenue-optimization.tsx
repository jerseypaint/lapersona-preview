import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  DollarSign, TrendingUp, Target, Zap, Brain, Settings, Users, ShoppingCart,
  BarChart3, LineChart, PieChart, Activity, ArrowUpRight, ArrowDownRight,
  MousePointer, Eye, Share2, Link, Percent, Calculator, Crown,
  Sparkles, Trophy, Award, Gift, Heart, ThumbsUp, Clock, Bell, Filter,
  Search, Download, Upload, RefreshCw, Database, Server, Cpu, Gauge,
  Layers, Network, Workflow, Command, Archive, Bookmark, ExternalLink,
  ChevronRight, Plus, Minus, Edit, Copy, AlertTriangle, CheckCircle,
  Info, HelpCircle, Star, MapPin, Calendar, Phone, Mail, Globe,
  Facebook, Instagram, Twitter, Youtube, Linkedin, Camera,
  Video, Music, Mic, Headphones, Volume2, Megaphone, Radio, Tv,
  Monitor, Smartphone, Tablet, Laptop, Watch, Gamepad2, Joystick
} from 'lucide-react';
import { SiInstagram, SiTiktok, SiYoutube, SiLinkedin, SiFacebook } from "react-icons/si";

interface RevenueStream {
  id: string;
  name: string;
  type: 'affiliate' | 'commission' | 'subscription' | 'advertising' | 'direct';
  revenue: number;
  growth: number;
  conversionRate: number;
  impressions: number;
  clicks: number;
  conversions: number;
  averageOrderValue: number;
  monthlyTrend: Array<{ month: string; revenue: number; performance: number }>;
  topPerformers: Array<{ name: string; revenue: number; growth: number }>;
  optimizationScore: number;
  status: 'active' | 'paused' | 'testing' | 'optimizing';
  lastOptimized: string;
  potentialGains: number;
}

interface AIInsight {
  id: string;
  type: 'opportunity' | 'warning' | 'trend' | 'optimization';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  actionable: boolean;
  estimatedRevenue: number;
  timeframe: string;
  category: string;
  priority: number;
}

interface OptimizationStrategy {
  id: string;
  name: string;
  description: string;
  targetMetric: string;
  expectedLift: number;
  implementationTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
  status: 'pending' | 'testing' | 'active' | 'completed';
  results?: {
    actualLift: number;
    confidence: number;
    duration: string;
  };
}

interface CommissionTier {
  id: string;
  brandName: string;
  category: string;
  baseRate: number;
  tieredRates: Array<{ threshold: number; rate: number }>;
  currentTier: number;
  nextTierRevenue: number;
  specialOffers: string[];
  exclusiveDeals: boolean;
  cookieDuration: number;
  averageOrderValue: number;
  conversionRate: number;
  monthlyVolume: number;
  totalEarnings: number;
}

export default function RevenueOptimization() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [autoOptimize, setAutoOptimize] = useState(true);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null);
  const [showStrategyModal, setShowStrategyModal] = useState(false);
  const { toast } = useToast();

  // Mock revenue streams data
  const revenueStreams: RevenueStream[] = [
    {
      id: '1',
      name: 'Luxury Fashion Affiliates',
      type: 'affiliate',
      revenue: 125000,
      growth: 24.5,
      conversionRate: 3.8,
      impressions: 2850000,
      clicks: 84500,
      conversions: 3211,
      averageOrderValue: 450,
      monthlyTrend: [
        { month: 'Jan', revenue: 95000, performance: 85 },
        { month: 'Feb', revenue: 102000, performance: 88 },
        { month: 'Mar', revenue: 108000, performance: 91 },
        { month: 'Apr', revenue: 115000, performance: 93 },
        { month: 'May', revenue: 122000, performance: 96 },
        { month: 'Jun', revenue: 125000, performance: 98 }
      ],
      topPerformers: [
        { name: 'NET-A-PORTER', revenue: 35000, growth: 18.2 },
        { name: 'SSENSE', revenue: 28000, growth: 22.1 },
        { name: 'MATCHESFASHION', revenue: 25000, growth: 15.8 }
      ],
      optimizationScore: 94,
      status: 'active',
      lastOptimized: '2024-08-01',
      potentialGains: 15000
    },
    {
      id: '2',
      name: 'Creator Marketplace Commission',
      type: 'commission',
      revenue: 89000,
      growth: 31.2,
      conversionRate: 5.2,
      impressions: 1650000,
      clicks: 62000,
      conversions: 3224,
      averageOrderValue: 275,
      monthlyTrend: [
        { month: 'Jan', revenue: 55000, performance: 78 },
        { month: 'Feb', revenue: 61000, performance: 82 },
        { month: 'Mar', revenue: 68000, performance: 85 },
        { month: 'Apr', revenue: 75000, performance: 89 },
        { month: 'May', revenue: 82000, performance: 92 },
        { month: 'Jun', revenue: 89000, performance: 95 }
      ],
      topPerformers: [
        { name: 'Fashion Influencers', revenue: 42000, growth: 35.5 },
        { name: 'Style Consultants', revenue: 28000, growth: 28.7 },
        { name: 'Brand Ambassadors', revenue: 19000, growth: 29.3 }
      ],
      optimizationScore: 87,
      status: 'optimizing',
      lastOptimized: '2024-07-28',
      potentialGains: 22000
    },
    {
      id: '3',
      name: 'Premium Subscriptions',
      type: 'subscription',
      revenue: 67000,
      growth: 18.7,
      conversionRate: 12.5,
      impressions: 580000,
      clicks: 45000,
      conversions: 5625,
      averageOrderValue: 12,
      monthlyTrend: [
        { month: 'Jan', revenue: 52000, performance: 82 },
        { month: 'Feb', revenue: 55000, performance: 84 },
        { month: 'Mar', revenue: 58000, performance: 86 },
        { month: 'Apr', revenue: 61000, performance: 88 },
        { month: 'May', revenue: 64000, performance: 91 },
        { month: 'Jun', revenue: 67000, performance: 93 }
      ],
      topPerformers: [
        { name: 'AI Stylist Pro', revenue: 28000, growth: 22.1 },
        { name: 'Trend Predictor Plus', revenue: 21000, growth: 18.5 },
        { name: 'Virtual Closet Premium', revenue: 18000, growth: 15.2 }
      ],
      optimizationScore: 91,
      status: 'active',
      lastOptimized: '2024-07-25',
      potentialGains: 8000
    },
    {
      id: '4',
      name: 'Brand Partnerships & Ads',
      type: 'advertising',
      revenue: 156000,
      growth: 42.3,
      conversionRate: 2.1,
      impressions: 5200000,
      clicks: 125000,
      conversions: 2625,
      averageOrderValue: 595,
      monthlyTrend: [
        { month: 'Jan', revenue: 85000, performance: 75 },
        { month: 'Feb', revenue: 95000, performance: 78 },
        { month: 'Mar', revenue: 108000, performance: 82 },
        { month: 'Apr', revenue: 125000, performance: 87 },
        { month: 'May', revenue: 142000, performance: 91 },
        { month: 'Jun', revenue: 156000, performance: 95 }
      ],
      topPerformers: [
        { name: 'Luxury Brand Campaigns', revenue: 68000, growth: 45.2 },
        { name: 'Sponsored Content', revenue: 52000, growth: 38.7 },
        { name: 'Product Placements', revenue: 36000, growth: 44.1 }
      ],
      optimizationScore: 89,
      status: 'testing',
      lastOptimized: '2024-08-02',
      potentialGains: 35000
    }
  ];

  // Mock AI insights data
  const aiInsights: AIInsight[] = [
    {
      id: '1',
      type: 'opportunity',
      title: 'Luxury Affiliate Tier Upgrade Opportunity',
      description: 'Based on your performance metrics, you qualify for premium tier rates with 3 luxury brands, potentially increasing commission rates by 15-25%.',
      impact: 'high',
      confidence: 92,
      actionable: true,
      estimatedRevenue: 18500,
      timeframe: '2-4 weeks',
      category: 'Commission Optimization',
      priority: 1
    },
    {
      id: '2',
      type: 'trend',
      title: 'Sustainable Fashion Category Surge',
      description: 'Sustainable fashion affiliate links are showing 67% higher conversion rates than average. Consider expanding content in this category.',
      impact: 'high',
      confidence: 88,
      actionable: true,
      estimatedRevenue: 22000,
      timeframe: '4-6 weeks',
      category: 'Content Strategy',
      priority: 2
    },
    {
      id: '3',
      type: 'optimization',
      title: 'Mobile Conversion Rate Enhancement',
      description: 'Mobile users have 23% lower conversion rates. Implementing AMP pages and optimizing mobile checkout could boost revenue by 12-18%.',
      impact: 'medium',
      confidence: 85,
      actionable: true,
      estimatedRevenue: 14000,
      timeframe: '3-5 weeks',
      category: 'Technical Optimization',
      priority: 3
    },
    {
      id: '4',
      type: 'warning',
      title: 'Declining Performance in Footwear Category',
      description: 'Footwear affiliate performance dropped 15% this month. Market analysis suggests seasonal shift or increased competition.',
      impact: 'medium',
      confidence: 79,
      actionable: true,
      estimatedRevenue: -8500,
      timeframe: 'Immediate',
      category: 'Performance Alert',
      priority: 4
    }
  ];

  // Mock optimization strategies
  const optimizationStrategies: OptimizationStrategy[] = [
    {
      id: '1',
      name: 'Dynamic Commission Rate Optimization',
      description: 'AI-powered system that automatically negotiates and adjusts commission rates based on performance metrics and market conditions.',
      targetMetric: 'Average Commission Rate',
      expectedLift: 18,
      implementationTime: '2-3 weeks',
      difficulty: 'medium',
      status: 'testing',
      results: {
        actualLift: 15.2,
        confidence: 87,
        duration: '3 weeks'
      }
    },
    {
      id: '2',
      name: 'Predictive Content Placement',
      description: 'Machine learning algorithm that predicts optimal placement and timing for affiliate content based on user behavior patterns.',
      targetMetric: 'Click-through Rate',
      expectedLift: 25,
      implementationTime: '4-6 weeks',
      difficulty: 'hard',
      status: 'active'
    },
    {
      id: '3',
      name: 'Personalized Product Recommendations',
      description: 'Advanced recommendation engine that personalizes affiliate product suggestions based on individual user preferences and purchase history.',
      targetMetric: 'Conversion Rate',
      expectedLift: 32,
      implementationTime: '3-4 weeks',
      difficulty: 'medium',
      status: 'completed',
      results: {
        actualLift: 28.7,
        confidence: 94,
        duration: '4 weeks'
      }
    }
  ];

  // Mock commission tiers
  const commissionTiers: CommissionTier[] = [
    {
      id: '1',
      brandName: 'NET-A-PORTER',
      category: 'Luxury Fashion',
      baseRate: 8.5,
      tieredRates: [
        { threshold: 0, rate: 8.5 },
        { threshold: 10000, rate: 10.0 },
        { threshold: 25000, rate: 12.5 },
        { threshold: 50000, rate: 15.0 }
      ],
      currentTier: 2,
      nextTierRevenue: 15000,
      specialOffers: ['Early Access Sales', 'Exclusive Product Lines', 'VIP Customer Support'],
      exclusiveDeals: true,
      cookieDuration: 30,
      averageOrderValue: 485,
      conversionRate: 4.2,
      monthlyVolume: 35000,
      totalEarnings: 28500
    },
    {
      id: '2',
      brandName: 'SSENSE',
      category: 'Contemporary Fashion',
      baseRate: 7.0,
      tieredRates: [
        { threshold: 0, rate: 7.0 },
        { threshold: 8000, rate: 9.0 },
        { threshold: 20000, rate: 11.0 },
        { threshold: 40000, rate: 13.5 }
      ],
      currentTier: 2,
      nextTierRevenue: 8000,
      specialOffers: ['Seasonal Bonuses', 'Performance Incentives'],
      exclusiveDeals: false,
      cookieDuration: 14,
      averageOrderValue: 320,
      conversionRate: 3.8,
      monthlyVolume: 28000,
      totalEarnings: 22400
    },
    {
      id: '3',
      brandName: 'MATCHESFASHION',
      category: 'Designer Fashion',
      baseRate: 9.0,
      tieredRates: [
        { threshold: 0, rate: 9.0 },
        { threshold: 12000, rate: 11.5 },
        { threshold: 30000, rate: 14.0 },
        { threshold: 60000, rate: 17.0 }
      ],
      currentTier: 1,
      nextTierRevenue: 12000,
      specialOffers: ['New Collection Previews', 'Styling Services Access'],
      exclusiveDeals: true,
      cookieDuration: 45,
      averageOrderValue: 525,
      conversionRate: 3.5,
      monthlyVolume: 25000,
      totalEarnings: 25750
    }
  ];

  const totalRevenue = revenueStreams.reduce((sum, stream) => sum + stream.revenue, 0);
  const totalGrowth = revenueStreams.reduce((sum, stream) => sum + stream.growth, 0) / revenueStreams.length;
  const totalClicks = revenueStreams.reduce((sum, stream) => sum + stream.clicks, 0);
  const totalConversions = revenueStreams.reduce((sum, stream) => sum + stream.conversions, 0);
  const averageConversionRate = (totalConversions / totalClicks * 100);

  const handleOptimizeStream = (streamId: string) => {
    toast({
      title: "Optimization Started",
      description: "AI is analyzing performance data and implementing improvements",
    });
  };

  const handleApplyStrategy = (strategyId: string) => {
    toast({
      title: "Strategy Applied",
      description: "Optimization strategy has been activated and is being tested",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-green-900/30 to-blue-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                LAPERSONA Revenue Optimization
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                AI-powered revenue maximization and affiliate monetization intelligence
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                +{totalGrowth.toFixed(1)}% Growth
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 px-4 py-2">
                <DollarSign className="h-4 w-4 mr-2" />
                ${totalRevenue.toLocaleString()} Revenue
              </Badge>
              <Switch
                checked={autoOptimize}
                onCheckedChange={setAutoOptimize}
                className="data-[state=checked]:bg-green-600"
              />
              <span className="text-sm text-gray-400">Auto-Optimize</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="overview" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="streams" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Revenue Streams
            </TabsTrigger>
            <TabsTrigger value="insights" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Brain className="h-4 w-4 mr-2" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger value="strategies" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Target className="h-4 w-4 mr-2" />
              Strategies
            </TabsTrigger>
            <TabsTrigger value="commissions" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Percent className="h-4 w-4 mr-2" />
              Commissions
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <LineChart className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="automation" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Zap className="h-4 w-4 mr-2" />
              Automation
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Total Revenue</p>
                      <p className="text-3xl font-bold text-white">${(totalRevenue / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+{totalGrowth.toFixed(1)}% this month</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Clicks</p>
                      <p className="text-3xl font-bold text-white">{(totalClicks / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <MousePointer className="h-3 w-3 text-blue-400 mr-1" />
                        <span className="text-xs text-blue-400">Affiliate tracking active</span>
                      </div>
                    </div>
                    <MousePointer className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Conversions</p>
                      <p className="text-3xl font-bold text-white">{(totalConversions / 1000).toFixed(1)}K</p>
                      <div className="flex items-center mt-2">
                        <Target className="h-3 w-3 text-purple-400 mr-1" />
                        <span className="text-xs text-purple-400">{averageConversionRate.toFixed(1)}% rate</span>
                      </div>
                    </div>
                    <Target className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 border-yellow-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-300 text-sm font-medium">Optimization Score</p>
                      <p className="text-3xl font-bold text-white">92%</p>
                      <div className="flex items-center mt-2">
                        <Sparkles className="h-3 w-3 text-yellow-400 mr-1" />
                        <span className="text-xs text-yellow-400">AI-optimized</span>
                      </div>
                    </div>
                    <Brain className="h-10 w-10 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Streams Overview */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="h-6 w-6 mr-2 text-green-400" />
                  Revenue Streams Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {revenueStreams.map((stream) => (
                    <Card key={stream.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{stream.name}</h3>
                            <Badge className={`text-xs mt-1 ${
                              stream.type === 'affiliate' ? 'bg-blue-500/20 text-blue-400' :
                              stream.type === 'commission' ? 'bg-green-500/20 text-green-400' :
                              stream.type === 'subscription' ? 'bg-purple-500/20 text-purple-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {stream.type.charAt(0).toUpperCase() + stream.type.slice(1)}
                            </Badge>
                          </div>
                          <Badge className={`${
                            stream.status === 'active' ? 'bg-green-500/20 text-green-400' :
                            stream.status === 'optimizing' ? 'bg-blue-500/20 text-blue-400' :
                            stream.status === 'testing' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {stream.status.charAt(0).toUpperCase() + stream.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Revenue</span>
                            <span className="text-green-400 font-bold">${stream.revenue.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Growth</span>
                            <div className="flex items-center">
                              <ArrowUpRight className="h-3 w-3 text-green-400 mr-1" />
                              <span className="text-green-400 font-semibold">+{stream.growth}%</span>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Conversion Rate</span>
                            <span className="text-white font-semibold">{stream.conversionRate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Optimization Score</span>
                            <div className="flex items-center gap-2">
                              <Progress value={stream.optimizationScore} className="w-16 h-2" />
                              <span className="text-white text-sm">{stream.optimizationScore}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            className="flex-1 bg-green-600 hover:bg-green-700"
                            onClick={() => handleOptimizeStream(stream.id)}
                          >
                            <Zap className="h-4 w-4 mr-2" />
                            Optimize
                          </Button>
                          <Button size="sm" variant="outline" className="border-gray-600">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Revenue Streams Tab */}
          <TabsContent value="streams" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <DollarSign className="h-6 w-6 mr-2 text-green-400" />
                  Detailed Revenue Stream Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {revenueStreams.map((stream) => (
                  <Card key={stream.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-white font-bold text-xl">{stream.name}</h3>
                            <div className="flex items-center gap-2">
                              <Badge className={`${
                                stream.type === 'affiliate' ? 'bg-blue-500/20 text-blue-400' :
                                stream.type === 'commission' ? 'bg-green-500/20 text-green-400' :
                                stream.type === 'subscription' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {stream.type.toUpperCase()}
                              </Badge>
                              <Badge className="bg-green-500/20 text-green-400">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                +{stream.growth}%
                              </Badge>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-gray-700/50 rounded-lg p-3">
                              <p className="text-gray-400 text-sm">Revenue</p>
                              <p className="text-green-400 font-bold text-lg">${stream.revenue.toLocaleString()}</p>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-3">
                              <p className="text-gray-400 text-sm">Impressions</p>
                              <p className="text-blue-400 font-bold text-lg">{(stream.impressions / 1000000).toFixed(1)}M</p>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-3">
                              <p className="text-gray-400 text-sm">Clicks</p>
                              <p className="text-purple-400 font-bold text-lg">{(stream.clicks / 1000).toFixed(0)}K</p>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-3">
                              <p className="text-gray-400 text-sm">AOV</p>
                              <p className="text-yellow-400 font-bold text-lg">${stream.averageOrderValue}</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="text-white font-semibold">Top Performers</h4>
                            {stream.topPerformers.map((performer, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                                    index === 0 ? 'bg-yellow-500' :
                                    index === 1 ? 'bg-gray-400' : 'bg-amber-600'
                                  }`}>
                                    {index + 1}
                                  </div>
                                  <span className="text-white font-medium">{performer.name}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                  <span className="text-green-400 font-bold">${performer.revenue.toLocaleString()}</span>
                                  <div className="flex items-center">
                                    <ArrowUpRight className="h-3 w-3 text-green-400 mr-1" />
                                    <span className="text-green-400 text-sm">+{performer.growth}%</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="bg-green-900/30 rounded-lg p-4 border border-green-500/30">
                            <h4 className="text-green-400 font-semibold mb-2">Optimization Potential</h4>
                            <p className="text-2xl font-bold text-white mb-2">+${stream.potentialGains.toLocaleString()}</p>
                            <p className="text-gray-400 text-sm">Estimated additional monthly revenue</p>
                            <Progress value={stream.optimizationScore} className="mt-3" />
                            <p className="text-xs text-gray-400 mt-1">Current optimization: {stream.optimizationScore}%</p>
                          </div>

                          <Button className="w-full bg-green-600 hover:bg-green-700">
                            <Brain className="h-4 w-4 mr-2" />
                            Run AI Optimization
                          </Button>

                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Last Optimized</span>
                              <span className="text-white">{stream.lastOptimized}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Status</span>
                              <Badge className={`text-xs ${
                                stream.status === 'active' ? 'bg-green-500/20 text-green-400' :
                                stream.status === 'optimizing' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {stream.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-blue-400" />
                  AI-Powered Revenue Insights
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Advanced analytics and predictions to maximize your revenue potential
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiInsights.map((insight) => (
                    <Card key={insight.id} className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
                          onClick={() => { setSelectedInsight(insight); setShowInsightModal(true); }}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg ${
                              insight.type === 'opportunity' ? 'bg-green-500/20' :
                              insight.type === 'warning' ? 'bg-red-500/20' :
                              insight.type === 'trend' ? 'bg-blue-500/20' :
                              'bg-yellow-500/20'
                            }`}>
                              {insight.type === 'opportunity' && <TrendingUp className="h-4 w-4 text-green-400" />}
                              {insight.type === 'warning' && <AlertTriangle className="h-4 w-4 text-red-400" />}
                              {insight.type === 'trend' && <Activity className="h-4 w-4 text-blue-400" />}
                              {insight.type === 'optimization' && <Zap className="h-4 w-4 text-yellow-400" />}
                            </div>
                            <Badge className={`text-xs ${
                              insight.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                              insight.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {insight.impact.toUpperCase()} IMPACT
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="text-green-400 font-bold">
                              {insight.estimatedRevenue >= 0 ? '+' : ''}${insight.estimatedRevenue.toLocaleString()}
                            </p>
                            <p className="text-gray-400 text-xs">{insight.timeframe}</p>
                          </div>
                        </div>

                        <h3 className="text-white font-semibold text-lg mb-2">{insight.title}</h3>
                        <p className="text-gray-400 text-sm mb-4">{insight.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full"
                                style={{ width: `${insight.confidence}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-400">{insight.confidence}% confidence</span>
                          </div>
                          <Badge className="bg-blue-500/20 text-blue-400 text-xs">
                            {insight.category}
                          </Badge>
                        </div>

                        {insight.actionable && (
                          <Button size="sm" className="w-full mt-4 bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Take Action
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Commissions Tab */}
          <TabsContent value="commissions" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Percent className="h-6 w-6 mr-2 text-green-400" />
                  Commission Tier Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {commissionTiers.map((tier) => (
                  <Card key={tier.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center">
                            <Crown className="h-8 w-8 text-yellow-400" />
                          </div>
                          <div>
                            <h3 className="text-white font-bold text-xl">{tier.brandName}</h3>
                            <p className="text-gray-400">{tier.category}</p>
                            <Badge className="bg-blue-500/20 text-blue-400 text-xs mt-1">
                              Tier {tier.currentTier + 1} of {tier.tieredRates.length}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-bold text-2xl">
                            {tier.tieredRates[tier.currentTier].rate}%
                          </p>
                          <p className="text-gray-400 text-sm">Current Rate</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-gray-700/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Monthly Volume</p>
                          <p className="text-white font-bold">${tier.monthlyVolume.toLocaleString()}</p>
                        </div>
                        <div className="bg-gray-700/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Total Earnings</p>
                          <p className="text-green-400 font-bold">${tier.totalEarnings.toLocaleString()}</p>
                        </div>
                        <div className="bg-gray-700/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Conversion Rate</p>
                          <p className="text-blue-400 font-bold">{tier.conversionRate}%</p>
                        </div>
                        <div className="bg-gray-700/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">AOV</p>
                          <p className="text-purple-400 font-bold">${tier.averageOrderValue}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-white font-semibold">Commission Tier Progress</h4>
                        <div className="space-y-2">
                          {tier.tieredRates.map((rate, index) => (
                            <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                              index === tier.currentTier ? 'bg-green-900/30 border border-green-500/50' :
                              index < tier.currentTier ? 'bg-blue-900/20' : 'bg-gray-700/30'
                            }`}>
                              <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                  index === tier.currentTier ? 'bg-green-500 text-white' :
                                  index < tier.currentTier ? 'bg-blue-500 text-white' : 'bg-gray-600 text-gray-400'
                                }`}>
                                  {index + 1}
                                </div>
                                <span className="text-white">Tier {index + 1}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-gray-400 text-sm">
                                  ${rate.threshold.toLocaleString()}+ volume
                                </span>
                                <span className="text-white font-semibold">{rate.rate}%</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {tier.currentTier < tier.tieredRates.length - 1 && (
                          <div className="bg-blue-900/20 rounded-lg p-4 border border-blue-500/30">
                            <h5 className="text-blue-400 font-semibold mb-2">Next Tier Upgrade</h5>
                            <p className="text-white text-sm mb-2">
                              ${tier.nextTierRevenue.toLocaleString()} more to reach {tier.tieredRates[tier.currentTier + 1].rate}% commission
                            </p>
                            <Progress value={(tier.monthlyVolume / tier.tieredRates[tier.currentTier + 1].threshold) * 100} className="mt-2" />
                          </div>
                        )}

                        {tier.specialOffers.length > 0 && (
                          <div className="space-y-2">
                            <h5 className="text-white font-semibold">Special Benefits</h5>
                            <div className="flex flex-wrap gap-2">
                              {tier.specialOffers.map((offer, index) => (
                                <Badge key={index} className="bg-yellow-500/20 text-yellow-400">
                                  {offer}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Revenue Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-400">
                    <LineChart className="h-16 w-16 mr-4" />
                    <span>Revenue trend visualization would be displayed here</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Performance Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-400">
                    <PieChart className="h-16 w-16 mr-4" />
                    <span>Performance distribution chart would be displayed here</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="h-6 w-6 mr-2 text-blue-400" />
                  Optimization Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">Auto-Optimization</h4>
                      <p className="text-gray-400 text-sm">Automatically optimize revenue streams using AI</p>
                    </div>
                    <Switch checked={autoOptimize} onCheckedChange={setAutoOptimize} />
                  </div>

                  <Separator className="border-gray-700" />

                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">Optimization Frequency</h4>
                    <Select defaultValue="daily">
                      <SelectTrigger className="bg-gray-800 border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="hourly">Every Hour</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">Risk Tolerance</h4>
                    <Slider defaultValue={[75]} max={100} step={1} className="w-full" />
                    <p className="text-gray-400 text-sm">Higher values allow more aggressive optimization strategies</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Insight Modal */}
      {showInsightModal && selectedInsight && (
        <Dialog open={showInsightModal} onOpenChange={setShowInsightModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Brain className="h-6 w-6 text-blue-400" />
                AI Insight Details
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Detailed analysis and recommended actions for revenue optimization
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Badge className={`${
                  selectedInsight.type === 'opportunity' ? 'bg-green-500/20 text-green-400' :
                  selectedInsight.type === 'warning' ? 'bg-red-500/20 text-red-400' :
                  selectedInsight.type === 'trend' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {selectedInsight.type.toUpperCase()}
                </Badge>
                <Badge className={`${
                  selectedInsight.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                  selectedInsight.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  {selectedInsight.impact.toUpperCase()} IMPACT
                </Badge>
              </div>

              <div>
                <h3 className="text-white font-bold text-xl mb-3">{selectedInsight.title}</h3>
                <p className="text-gray-300 leading-relaxed">{selectedInsight.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Estimated Revenue Impact</p>
                  <p className="text-green-400 font-bold text-2xl">
                    {selectedInsight.estimatedRevenue >= 0 ? '+' : ''}${selectedInsight.estimatedRevenue.toLocaleString()}
                  </p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Implementation Timeframe</p>
                  <p className="text-white font-bold text-2xl">{selectedInsight.timeframe}</p>
                </div>
              </div>

              <div className="flex items-center justify-between bg-blue-900/20 rounded-lg p-4">
                <div>
                  <p className="text-blue-400 font-semibold">AI Confidence Score</p>
                  <p className="text-white text-sm">Based on historical data and market analysis</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-400 font-bold text-2xl">{selectedInsight.confidence}%</p>
                  <Progress value={selectedInsight.confidence} className="w-24 mt-2" />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowInsightModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Close
                </Button>
                {selectedInsight.actionable && (
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Implement Strategy
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}